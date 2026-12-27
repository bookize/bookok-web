"use client";

import { type AdminPopup, adminApi } from "@features/admin/api/client";
import { formatDateTime } from "@features/admin/lib/datetime";
import {
	isExpired,
	type PopupForm,
	popupChanges,
	toPopupBody,
	toPopupForm,
	visiblePopupId,
} from "@features/admin/lib/popup";
import { useAdminAction } from "@features/admin/lib/useAdminAction";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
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
} from "@features/admin/ui";
import { Plus } from "lucide-react";
import { type FormEvent, useState } from "react";

export default function PopupsScreen() {
	const [editing, setEditing] = useState<AdminPopup | "new" | null>(null);
	const { data, error, loading, reload } = useAdminQuery(
		"popups",
		async (signal) => {
			const { items } = await adminApi.popups(signal);
			const now = Date.now();
			return { items, now, visibleId: visiblePopupId(items, now) };
		},
	);

	return (
		<>
			<PageHeader
				title="팝업"
				description="켜져 있고 끝나지 않은 팝업 중 가장 최근에 만든 하나만 앱에 보여요."
			>
				<Button variant="primary" onClick={() => setEditing("new")}>
					<Plus size={16} aria-hidden />
					팝업 만들기
				</Button>
			</PageHeader>

			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !data ? (
				<Loading />
			) : data.items.length === 0 ? (
				<Empty>아직 만든 팝업이 없어요.</Empty>
			) : (
				<ul
					aria-busy={loading}
					className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white"
				>
					{data.items.map((popup) => (
						<PopupItem
							key={popup.id}
							popup={popup}
							visible={popup.id === data.visibleId}
							expired={isExpired(popup, data.now)}
							onEdit={() => setEditing(popup)}
							onChanged={reload}
						/>
					))}
				</ul>
			)}

			{editing && (
				<PopupModal
					popup={editing === "new" ? null : editing}
					onClose={() => setEditing(null)}
					onSaved={() => {
						setEditing(null);
						reload();
					}}
				/>
			)}
		</>
	);
}

function PopupItem({
	popup,
	visible,
	expired,
	onEdit,
	onChanged,
}: {
	popup: AdminPopup;
	visible: boolean;
	expired: boolean;
	onEdit: () => void;
	onChanged: () => void;
}) {
	const { pending, run } = useAdminAction();
	const toggle = async () => {
		const ok = await run(
			() => adminApi.updatePopup(popup.id, { isActive: !popup.isActive }),
			popup.isActive ? "팝업을 껐어요." : "팝업을 켰어요.",
		);
		if (ok) onChanged();
	};

	return (
		<li className="flex flex-wrap items-center gap-4 p-4">
			{popup.imageUrl && (
				// biome-ignore lint/performance/noImgElement: 관리자가 넣은 임의의 외부 주소라 next/image 허용 목록에 둘 수 없다
				<img
					src={popup.imageUrl}
					alt=""
					referrerPolicy="no-referrer"
					className="h-20 w-28 rounded-lg border border-gray-200 bg-gray-100 object-cover"
				/>
			)}
			<div className="min-w-0 flex-1 basis-64">
				<div className="flex flex-wrap items-center gap-2">
					<h2 className="font-semibold text-gray-900">{popup.title}</h2>
					{visible && <Badge tone="green">앱에 보이는 중</Badge>}
					<Badge>{popup.isActive ? "켜짐" : "꺼짐"}</Badge>
					{expired && <Badge tone="amber">기간 끝남</Badge>}
				</div>
				{popup.content && (
					<p className="mt-1 line-clamp-2 whitespace-pre-wrap text-sm text-gray-700">
						{popup.content}
					</p>
				)}
				{popup.linkUrl && (
					<a
						href={popup.linkUrl}
						target="_blank"
						rel="noreferrer"
						className="mt-1 block truncate text-xs text-[#2E5A44] underline"
					>
						{popup.linkUrl}
					</a>
				)}
				<p className="mt-1 text-xs text-gray-500">
					{formatDateTime(popup.createdAt)} 만듦 ·{" "}
					{popup.expiresAt
						? `${formatDateTime(popup.expiresAt)}까지`
						: "종료 시각 없음"}
				</p>
			</div>
			<div className="flex gap-2">
				<Button onClick={onEdit}>고치기</Button>
				<Button disabled={pending} onClick={toggle}>
					{popup.isActive ? "끄기" : "켜기"}
				</Button>
			</div>
		</li>
	);
}

function PopupModal({
	popup,
	onClose,
	onSaved,
}: {
	popup: AdminPopup | null;
	onClose: () => void;
	onSaved: () => void;
}) {
	const [form, setForm] = useState<PopupForm>(() => toPopupForm(popup));
	const { pending, error, run } = useAdminAction({ inlineError: true });
	// 실패했어도 서버에는 저장됐을 수 있어, 닫을 때 목록을 다시 읽는다
	const close = error ? onSaved : onClose;
	const change = (patch: Partial<PopupForm>) =>
		setForm((prev) => ({ ...prev, ...patch }));

	const submit = async (e: FormEvent) => {
		e.preventDefault();
		if (!popup) {
			const ok = await run(
				() => adminApi.createPopup(toPopupBody(form)),
				"팝업을 만들었어요.",
			);
			if (ok) onSaved();
			return;
		}
		const changes = popupChanges(popup, form);
		if (Object.keys(changes).length === 0) return close();
		const ok = await run(
			() => adminApi.updatePopup(popup.id, changes),
			"팝업을 고쳤어요.",
		);
		if (ok) onSaved();
	};

	return (
		<Modal
			title={popup ? "팝업 고치기" : "팝업 만들기"}
			pending={pending}
			error={error}
			onClose={close}
		>
			<form onSubmit={submit} className="space-y-4">
				<Field label="제목">
					<input
						value={form.title}
						onChange={(e) => change({ title: e.target.value })}
						maxLength={100}
						required
						className={FIELD}
					/>
				</Field>
				<Field label="내용 (선택)">
					<textarea
						value={form.content}
						onChange={(e) => change({ content: e.target.value })}
						maxLength={2000}
						rows={4}
						className={FIELD}
					/>
				</Field>
				<Field label="이미지 주소 (선택)" hint="https:// 주소만 쓸 수 있어요.">
					<input
						type="url"
						pattern="https://.*"
						title="https://로 시작하는 주소"
						value={form.imageUrl}
						onChange={(e) => change({ imageUrl: e.target.value })}
						placeholder="https://"
						className={FIELD}
					/>
				</Field>
				<Field
					label="누르면 열 주소 (선택)"
					hint="https:// 주소만 쓸 수 있어요."
				>
					<input
						type="url"
						pattern="https://.*"
						title="https://로 시작하는 주소"
						value={form.linkUrl}
						onChange={(e) => change({ linkUrl: e.target.value })}
						placeholder="https://"
						className={FIELD}
					/>
				</Field>
				<Field
					label="종료 시각 (선택)"
					hint="한국 시간. 비우면 끌 때까지 보여요."
				>
					<input
						type="datetime-local"
						max="9999-12-31T23:59"
						value={form.expiresAt}
						onChange={(e) => change({ expiresAt: e.target.value })}
						className={FIELD}
					/>
				</Field>
				<label className="flex min-h-9 items-center gap-2 text-sm font-semibold text-gray-800">
					<input
						type="checkbox"
						checked={form.isActive}
						onChange={(e) => change({ isActive: e.target.checked })}
						className="size-4 accent-[#2E5A44]"
					/>
					앱에 켜기
				</label>
				<div className="flex justify-end gap-2">
					<Button disabled={pending} onClick={close}>
						취소
					</Button>
					<Button
						type="submit"
						variant="primary"
						disabled={pending || !form.title.trim()}
					>
						{popup ? "저장" : "만들기"}
					</Button>
				</div>
			</form>
		</Modal>
	);
}
