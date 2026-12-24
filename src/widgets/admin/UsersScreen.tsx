"use client";

import { useAdminSession } from "@features/admin/AdminSession";
import { type AdminUser, adminApi } from "@features/admin/api/client";
import { formatDate } from "@features/admin/lib/datetime";
import { AUTH_PROVIDER } from "@features/admin/lib/labels";
import { useAdminAction } from "@features/admin/lib/useAdminAction";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import { toFlag, useUrlFilters } from "@features/admin/lib/useUrlFilters";
import {
	Badge,
	Button,
	Empty,
	ErrorNotice,
	Loading,
	Modal,
	PageHeader,
	Pager,
	SearchBox,
	SelectFilter,
} from "@features/admin/ui";
import { useState } from "react";

export default function UsersScreen() {
	const { get, page, key, set } = useUrlFilters();
	const { me } = useAdminSession();
	const [target, setTarget] = useState<AdminUser | null>(null);
	const { data, error, loading, reload } = useAdminQuery(key, (signal) =>
		adminApi.users(
			{
				q: get("q") || undefined,
				isAdmin: toFlag(get("isAdmin")),
				page,
			},
			signal,
		),
	);

	return (
		<>
			<PageHeader title="회원" description="가입 최신순이에요." />
			<div className="mb-4 flex flex-wrap items-center gap-3">
				<SearchBox
					label="닉네임 검색"
					value={get("q")}
					onSearch={(q) => set({ q })}
				/>
				<SelectFilter
					label="권한"
					value={get("isAdmin")}
					options={[
						["", "전체"],
						["true", "관리자만"],
						["false", "일반 회원만"],
					]}
					onChange={(isAdmin) => set({ isAdmin })}
				/>
			</div>

			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !data ? (
				<Loading />
			) : (
				<div aria-busy={loading}>
					{data.items.length === 0 ? (
						<Empty>조건에 맞는 회원이 없어요.</Empty>
					) : (
						<div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
							<table className="w-full text-left text-sm whitespace-nowrap">
								<thead className="border-b border-gray-200 text-xs text-gray-500">
									<tr>
										<th className="px-4 py-3 font-semibold">닉네임</th>
										<th className="px-4 py-3 font-semibold">가입 경로</th>
										<th className="px-4 py-3 font-semibold">가입일</th>
										<th className="px-4 py-3 text-right font-semibold">자녀</th>
										<th className="px-4 py-3 text-right font-semibold">글</th>
										<th className="px-4 py-3 font-semibold">관리자</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-200">
									{data.items.map((user) => (
										<tr key={user.id}>
											<td className="px-4 py-3">
												<span className="mr-2 font-semibold text-gray-900">
													{user.nickname ?? "닉네임 없음"}
												</span>
												<span className="inline-flex gap-1">
													{user.isAdmin && <Badge tone="blue">관리자</Badge>}
													{user.id === me.id && <Badge>나</Badge>}
													{user.deletedAt && (
														<Badge tone="red">탈퇴 대기</Badge>
													)}
												</span>
											</td>
											<td className="px-4 py-3 text-gray-700">
												{AUTH_PROVIDER[user.authProvider] ?? user.authProvider}
											</td>
											<td className="px-4 py-3 text-gray-700">
												{formatDate(user.createdAt)}
											</td>
											<td className="px-4 py-3 text-right tabular-nums">
												{user.childCount}
											</td>
											<td className="px-4 py-3 text-right tabular-nums">
												{user.postCount}
											</td>
											<td className="px-4 py-2">
												{user.id === me.id ? (
													<span className="text-xs text-gray-500">
														내 권한은 해제할 수 없어요
													</span>
												) : (
													<Button
														variant={user.isAdmin ? "danger" : "secondary"}
														onClick={() => setTarget(user)}
													>
														{user.isAdmin ? "관리자 해제" : "관리자 지정"}
													</Button>
												)}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
					<Pager
						page={data.page}
						total={data.total}
						onChange={(p) => set({ page: p })}
					/>
				</div>
			)}

			{target && (
				<RoleModal
					user={target}
					onClose={() => setTarget(null)}
					onSaved={() => {
						setTarget(null);
						reload();
					}}
				/>
			)}
		</>
	);
}

function RoleModal({
	user,
	onClose,
	onSaved,
}: {
	user: AdminUser;
	onClose: () => void;
	onSaved: () => void;
}) {
	const { pending, error, run } = useAdminAction({ inlineError: true });
	// 실패했어도 서버에는 저장됐을 수 있어, 닫을 때 목록을 다시 읽는다
	const close = error ? onSaved : onClose;
	const isAdmin = !user.isAdmin;
	const label = isAdmin ? "관리자 지정" : "관리자 해제";

	const save = async () => {
		const ok = await run(
			() => adminApi.updateUser(user.id, { isAdmin }),
			isAdmin ? "관리자로 지정했어요." : "관리자를 해제했어요.",
		);
		if (ok) onSaved();
	};

	return (
		<Modal title={label} pending={pending} error={error} onClose={close}>
			<p className="text-sm text-gray-700">
				<strong className="font-semibold">
					{user.nickname ?? "닉네임 없음"}
				</strong>{" "}
				({AUTH_PROVIDER[user.authProvider] ?? user.authProvider},{" "}
				{formatDate(user.createdAt)} 가입) 회원
				{isAdmin
					? "이 신고·글·회원·팝업을 모두 관리할 수 있게 돼요."
					: "은 이제 이 화면을 쓸 수 없어요."}
			</p>
			<div className="mt-5 flex justify-end gap-2">
				<Button disabled={pending} onClick={close}>
					취소
				</Button>
				<Button
					variant={isAdmin ? "primary" : "danger"}
					disabled={pending}
					onClick={save}
				>
					{label}
				</Button>
			</div>
		</Modal>
	);
}
