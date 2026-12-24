"use client";

import { useAdminSession } from "@features/admin/AdminSession";
import {
	type AdminReport,
	adminApi,
	type ReportsQuery,
} from "@features/admin/api/client";
import { formatDateTime } from "@features/admin/lib/datetime";
import { REPORT_STATUS, REPORT_TYPE } from "@features/admin/lib/labels";
import { useAdminAction } from "@features/admin/lib/useAdminAction";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import { useUrlFilters } from "@features/admin/lib/useUrlFilters";
import {
	Badge,
	Button,
	Empty,
	ErrorNotice,
	FIELD,
	Field,
	Loading,
	Modal,
	PageHeader,
	Pager,
	SelectFilter,
} from "@features/admin/ui";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import HideButton from "./HideButton";

type Decision = "resolved" | "rejected";

export default function ReportsScreen() {
	const { get, page, key, set } = useUrlFilters();
	const { refresh } = useAdminSession();
	const [editing, setEditing] = useState<{
		report: AdminReport;
		decision: Decision;
	} | null>(null);
	const { data, error, loading, reload } = useAdminQuery(key, (signal) =>
		adminApi.reports(
			{
				status: (get("status") || undefined) as ReportsQuery["status"],
				type: (get("type") || undefined) as ReportsQuery["type"],
				page,
			},
			signal,
		),
	);

	return (
		<>
			<PageHeader
				title="신고·문의"
				description="대기 중인 것이 먼저 보여요. 답변은 신고하거나 문의한 회원의 앱에 보여요."
			>
				<div className="flex flex-wrap gap-3">
					<SelectFilter
						label="상태"
						value={get("status")}
						options={[
							["", "전체"],
							["pending", "대기"],
							["resolved", "처리됨"],
							["rejected", "반려"],
						]}
						onChange={(status) => set({ status })}
					/>
					<SelectFilter
						label="종류"
						value={get("type")}
						options={[
							["", "전체"],
							["report", "신고"],
							["inquiry", "문의"],
						]}
						onChange={(type) => set({ type })}
					/>
				</div>
			</PageHeader>

			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !data ? (
				<Loading />
			) : (
				<div aria-busy={loading}>
					{data.items.length === 0 ? (
						<Empty>조건에 맞는 신고·문의가 없어요.</Empty>
					) : (
						<ul className="space-y-3">
							{data.items.map((report) => (
								<ReportCard
									key={report.id}
									report={report}
									onDecide={(decision) => setEditing({ report, decision })}
									onChanged={reload}
								/>
							))}
						</ul>
					)}
					<Pager
						page={data.page}
						total={data.total}
						onChange={(p) => set({ page: p })}
					/>
				</div>
			)}

			{editing && (
				<DecisionModal
					{...editing}
					onClose={() => setEditing(null)}
					onSaved={() => {
						setEditing(null);
						reload();
						refresh();
					}}
				/>
			)}
		</>
	);
}

function ReportCard({
	report,
	onDecide,
	onChanged,
}: {
	report: AdminReport;
	onDecide: (decision: Decision) => void;
	onChanged: () => void;
}) {
	const status = REPORT_STATUS[report.status];
	const isPending = report.status === "pending";
	return (
		<li className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
			<div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
				<Badge tone={status.tone}>{status.label}</Badge>
				<Badge tone={report.type === "report" ? "red" : "blue"}>
					{REPORT_TYPE[report.type] ?? report.type}
				</Badge>
				<span>{report.reporterNickname ?? "닉네임 없음"}</span>
				<time dateTime={report.createdAt}>
					{formatDateTime(report.createdAt)}
				</time>
			</div>
			<h2 className="mt-2 font-semibold text-gray-900">{report.title}</h2>
			<p className="mt-1 whitespace-pre-wrap text-sm text-gray-700">
				{report.content}
			</p>

			<ReportTargetView report={report} onChanged={onChanged} />

			{report.replyContent && (
				<div className="mt-3 border-l-2 border-[#2E5A44] pl-3 text-sm">
					<p className="font-semibold text-gray-900">
						보낸 답변{" "}
						<span className="font-normal text-gray-500">
							{formatDateTime(report.updatedAt)}
						</span>
					</p>
					<p className="mt-0.5 whitespace-pre-wrap text-gray-700">
						{report.replyContent}
					</p>
				</div>
			)}

			<div className="mt-4 flex gap-2">
				{isPending ? (
					<>
						<Button variant="primary" onClick={() => onDecide("resolved")}>
							답변하고 처리
						</Button>
						<Button onClick={() => onDecide("rejected")}>반려</Button>
					</>
				) : (
					<Button
						onClick={() =>
							onDecide(report.status === "rejected" ? "rejected" : "resolved")
						}
					>
						결과·답변 고치기
					</Button>
				)}
			</div>
		</li>
	);
}

function ReportTargetView({
	report,
	onChanged,
}: {
	report: AdminReport;
	onChanged: () => void;
}) {
	const { target, targetType } = report;
	if (targetType !== "post" && targetType !== "comment") return null;
	const noun = targetType === "post" ? "글" : "댓글";
	if (!target) {
		return (
			<p className="mt-3 rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-600">
				신고한 {noun}을 찾을 수 없어요. 작성자가 탈퇴해 지워졌을 수 있어요.
			</p>
		);
	}
	const { postId, commentId } = target;
	return (
		<section
			aria-label={`신고한 ${noun}`}
			className="mt-3 rounded-lg bg-gray-55 p-3 text-sm"
		>
			<div className="flex flex-wrap items-center gap-2">
				<span className="font-semibold text-gray-900">신고한 {noun}</span>
				<Badge tone={target.isDeleted ? "gray" : "green"}>
					{target.isDeleted ? "숨김" : "공개 중"}
				</Badge>
				<span className="text-xs text-gray-500">{target.authorNickname}</span>
			</div>
			<p className="mt-1.5 text-gray-600">{target.postTitle}</p>
			<p className="mt-0.5 line-clamp-4 whitespace-pre-wrap text-gray-900">
				{target.content}
			</p>
			<div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
				<HideButton
					kind={commentId === null ? "post" : "comment"}
					id={commentId ?? postId}
					isDeleted={target.isDeleted}
					onDone={onChanged}
				/>
				{commentId !== null && (
					<Link
						href={`/admin/comments/?postId=${postId}&commentId=${commentId}`}
						className="font-semibold text-[#2E5A44] underline underline-offset-2"
					>
						댓글로 이동
					</Link>
				)}
				<Link
					href={`/admin/posts/${postId}/`}
					className="font-semibold text-[#2E5A44] underline underline-offset-2"
				>
					글로 이동
				</Link>
			</div>
		</section>
	);
}

function DecisionModal({
	report,
	decision: initial,
	onClose,
	onSaved,
}: {
	report: AdminReport;
	decision: Decision;
	onClose: () => void;
	onSaved: () => void;
}) {
	const [decision, setDecision] = useState<Decision>(initial);
	const [reply, setReply] = useState(report.replyContent ?? "");
	const { pending, error, run } = useAdminAction({ inlineError: true });
	// 실패했어도 서버에는 저장됐을 수 있어, 닫을 때 목록을 다시 읽는다
	const close = error ? onSaved : onClose;
	const needsReply = decision === "resolved" && !reply.trim();

	const submit = async (e: FormEvent) => {
		e.preventDefault();
		const ok = await run(
			() =>
				adminApi.updateReport(report.id, {
					status: decision,
					replyContent: reply.trim() || null,
				}),
			decision === "resolved" ? "처리했어요." : "반려했어요.",
		);
		if (ok) onSaved();
	};

	return (
		<Modal
			title={`${REPORT_TYPE[report.type] ?? "신고"} 결과 남기기`}
			pending={pending}
			error={error}
			onClose={close}
		>
			<form onSubmit={submit} className="space-y-4">
				<p className="line-clamp-3 rounded-lg bg-gray-55 p-3 text-sm text-gray-700">
					<strong className="font-semibold">{report.title}</strong>
					<br />
					{report.content}
				</p>
				<fieldset className="flex gap-5 text-sm">
					<legend className="mb-1.5 font-semibold text-gray-800">결과</legend>
					{(["resolved", "rejected"] as const).map((value) => (
						<label key={value} className="flex min-h-9 items-center gap-2">
							<input
								type="radio"
								name="decision"
								checked={decision === value}
								onChange={() => setDecision(value)}
								className="size-4 accent-[#2E5A44]"
							/>
							{value === "resolved" ? "처리" : "반려"}
						</label>
					))}
				</fieldset>
				<Field
					label={decision === "resolved" ? "답변" : "답변 (선택)"}
					hint="회원의 앱에 그대로 보여요. 최대 2,000자."
				>
					<textarea
						value={reply}
						onChange={(e) => setReply(e.target.value)}
						maxLength={2000}
						rows={6}
						className={FIELD}
					/>
				</Field>
				<div className="flex justify-end gap-2">
					<Button disabled={pending} onClick={close}>
						취소
					</Button>
					<Button
						type="submit"
						variant="primary"
						disabled={pending || needsReply}
					>
						{decision === "resolved" ? "답변하고 처리" : "반려"}
					</Button>
				</div>
			</form>
		</Modal>
	);
}
