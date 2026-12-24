"use client";

import { adminApi, findCommentPage } from "@features/admin/api/client";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import { toFlag, useUrlFilters } from "@features/admin/lib/useUrlFilters";
import {
	Button,
	Empty,
	ErrorNotice,
	Loading,
	PageHeader,
	Pager,
	SelectFilter,
} from "@features/admin/ui";
import CommentItem from "./CommentItem";

/** `?postId=&commentId=`로 오면(신고에서 이동) 그 댓글이 있는 쪽을 찾아 강조한다. */
export default function CommentsScreen() {
	const { get, page, key, set } = useUrlFilters();
	const postId = Number(get("postId")) || undefined;
	const commentId = Number(get("commentId")) || undefined;
	const isDeleted = toFlag(get("isDeleted"));

	const { data, error, loading, reload } = useAdminQuery(
		key,
		async (signal) => {
			const lookUp = postId && commentId && !get("page");
			const found = lookUp
				? await findCommentPage(postId, commentId, signal)
				: page;
			const list = await adminApi.comments(
				{ postId, isDeleted, page: found ?? 1 },
				signal,
			);
			return { ...list, notFound: found === null };
		},
	);

	return (
		<>
			<PageHeader title="댓글" description="숨긴 댓글도 함께 보여요.">
				<div className="flex flex-wrap items-center gap-3">
					{postId && (
						<Button onClick={() => set({ postId: null, commentId: null })}>
							{postId}번 글의 댓글만 보는 중 · 전체 보기
						</Button>
					)}
					<SelectFilter
						label="상태"
						value={get("isDeleted")}
						options={[
							["", "전체"],
							["false", "공개 중"],
							["true", "숨김"],
						]}
						onChange={(value) => set({ isDeleted: value, commentId: null })}
					/>
				</div>
			</PageHeader>

			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !data ? (
				<Loading />
			) : (
				<div aria-busy={loading}>
					{data.notFound && (
						<p
							role="status"
							className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900"
						>
							신고된 댓글을 찾을 수 없어요. 지워졌을 수 있어요.
						</p>
					)}
					{data.items.length === 0 ? (
						<Empty>조건에 맞는 댓글이 없어요.</Empty>
					) : (
						<ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
							{data.items.map((comment) => (
								<CommentItem
									key={comment.id}
									comment={comment}
									highlighted={comment.id === commentId}
									showPost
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
		</>
	);
}
