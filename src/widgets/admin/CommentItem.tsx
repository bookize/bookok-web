"use client";

import type { AdminComment } from "@features/admin/api/client";
import { formatDateTime } from "@features/admin/lib/datetime";
import { Badge } from "@features/admin/ui";
import Link from "next/link";
import HideButton from "./HideButton";

export default function CommentItem({
	comment,
	highlighted = false,
	showPost = false,
	onChanged,
}: {
	comment: AdminComment;
	highlighted?: boolean;
	showPost?: boolean;
	onChanged: () => void;
}) {
	return (
		<li
			// 신고에서 넘어온 댓글이 화면 밖에 있으면 보이는 곳까지 옮긴다
			ref={highlighted ? scrollIntoView : undefined}
			aria-current={highlighted || undefined}
			className={`flex flex-wrap items-center gap-3 p-4 first:rounded-t-xl last:rounded-b-xl ${highlighted ? "bg-amber-50" : ""}`}
		>
			<div className="min-w-0 flex-1 basis-64">
				<div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
					{highlighted && <Badge tone="amber">신고된 댓글</Badge>}
					{comment.isDeleted && <Badge>숨김</Badge>}
					{comment.reportCount > 0 && (
						<Badge tone="red">신고 {comment.reportCount}</Badge>
					)}
					{comment.parentId !== null && <Badge>답글</Badge>}
					<span>{comment.authorNickname}</span>
					<time dateTime={comment.createdAt}>
						{formatDateTime(comment.createdAt)}
					</time>
				</div>
				<p className="mt-1.5 whitespace-pre-wrap text-sm text-gray-900">
					{comment.content}
				</p>
				{showPost && (
					<Link
						href={`/admin/posts/${comment.postId}/`}
						className="mt-1 block truncate text-xs text-gray-600 hover:underline"
					>
						글: {comment.postTitle}
					</Link>
				)}
			</div>
			<HideButton
				kind="comment"
				id={comment.id}
				isDeleted={comment.isDeleted}
				onDone={onChanged}
			/>
		</li>
	);
}

function scrollIntoView(node: HTMLLIElement | null) {
	node?.scrollIntoView({ block: "center", behavior: "instant" });
}
