"use client";

import { adminApi } from "@features/admin/api/client";
import { formatDateTime } from "@features/admin/lib/datetime";
import { useAdminAction } from "@features/admin/lib/useAdminAction";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import {
	Badge,
	Button,
	Empty,
	ErrorNotice,
	Loading,
	Pager,
} from "@features/admin/ui";
import { ArrowLeft, Megaphone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import CommentItem from "./CommentItem";
import HideButton from "./HideButton";
import PostImage from "./PostImage";

export default function PostDetailScreen({ postId }: { postId: number }) {
	const {
		data: post,
		error,
		reload,
	} = useAdminQuery(`post:${postId}`, (signal) =>
		adminApi.post(postId, signal),
	);
	const { pending, run } = useAdminAction();

	const toggleNotice = async (isNotice: boolean) => {
		const ok = await run(
			() => adminApi.updatePost(postId, { isNotice }),
			isNotice ? "공지로 지정했어요." : "공지를 해제했어요.",
		);
		if (ok) reload();
	};

	return (
		<>
			<Link
				href="/admin/posts/"
				className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-900"
			>
				<ArrowLeft size={15} aria-hidden />글 목록
			</Link>
			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !post ? (
				<Loading />
			) : (
				<>
					<article className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
						<div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
							{post.isNotice && <Badge tone="blue">공지</Badge>}
							<Badge tone={post.isDeleted ? "gray" : "green"}>
								{post.isDeleted ? "숨김" : "공개 중"}
							</Badge>
							{post.reportCount > 0 && (
								<Badge tone="red">신고 {post.reportCount}</Badge>
							)}
							<span>{post.category}</span>
							<span>{post.authorNickname}</span>
							<time dateTime={post.createdAt}>
								{formatDateTime(post.createdAt)}
							</time>
						</div>
						<h1 className="mt-2 text-xl font-bold text-gray-900">
							{post.title}
						</h1>
						<p className="mt-3 whitespace-pre-wrap text-gray-800">
							{post.content}
						</p>
						{post.imageUrl && <PostImage postId={post.id} />}
						<p className="mt-4 text-xs text-gray-500 tabular-nums">
							조회 {post.viewCount} · 좋아요 {post.likeCount} · 댓글{" "}
							{post.commentCount}
						</p>
						<div className="mt-4 flex flex-wrap gap-2 border-t border-gray-200 pt-4">
							<HideButton
								kind="post"
								id={post.id}
								isDeleted={post.isDeleted}
								onDone={reload}
							/>
							<Button
								disabled={pending}
								onClick={() => toggleNotice(!post.isNotice)}
							>
								<Megaphone size={15} aria-hidden />
								{post.isNotice ? "공지 해제" : "공지로 지정"}
							</Button>
						</div>
					</article>
					<PostComments postId={postId} />
				</>
			)}
		</>
	);
}

function PostComments({ postId }: { postId: number }) {
	const [page, setPage] = useState(1);
	const { data, error, reload } = useAdminQuery(
		`post-comments:${postId}:${page}`,
		(signal) => adminApi.comments({ postId, page }, signal),
	);
	return (
		<section className="mt-6">
			<h2 className="mb-3 font-bold text-gray-900">댓글</h2>
			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !data ? (
				<Loading />
			) : data.items.length === 0 ? (
				<Empty>댓글이 없어요.</Empty>
			) : (
				<>
					<ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
						{data.items.map((comment) => (
							<CommentItem
								key={comment.id}
								comment={comment}
								onChanged={reload}
							/>
						))}
					</ul>
					<Pager page={data.page} total={data.total} onChange={setPage} />
				</>
			)}
		</section>
	);
}
