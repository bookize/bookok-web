"use client";

import {
	adminApi,
	type PostCategory,
	type PostsQuery,
} from "@features/admin/api/client";
import { formatDateTime } from "@features/admin/lib/datetime";
import { POST_CATEGORIES } from "@features/admin/lib/labels";
import { useAdminAction } from "@features/admin/lib/useAdminAction";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import { toFlag, useUrlFilters } from "@features/admin/lib/useUrlFilters";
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
	SearchBox,
	SelectFilter,
} from "@features/admin/ui";
import { Plus } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import HideButton from "./HideButton";

export default function PostsScreen() {
	const { get, page, key, set } = useUrlFilters();
	const [writing, setWriting] = useState(false);
	const { data, error, loading, reload } = useAdminQuery(key, (signal) =>
		adminApi.posts(
			{
				q: get("q") || undefined,
				category: (get("category") || undefined) as PostsQuery["category"],
				isNotice: toFlag(get("isNotice")),
				isDeleted: toFlag(get("isDeleted")),
				page,
			},
			signal,
		),
	);

	return (
		<>
			<PageHeader title="글" description="숨긴 글도 함께 보여요.">
				<Button variant="primary" onClick={() => setWriting(true)}>
					<Plus size={16} aria-hidden />
					공지 쓰기
				</Button>
			</PageHeader>
			<div className="mb-4 flex flex-wrap items-center gap-3">
				<SearchBox
					label="제목·본문 검색"
					value={get("q")}
					onSearch={(q) => set({ q })}
				/>
				<SelectFilter
					label="카테고리"
					value={get("category")}
					options={[
						["", "전체"],
						...POST_CATEGORIES.map((c) => [c, c] as const),
					]}
					onChange={(category) => set({ category })}
				/>
				<SelectFilter
					label="공지"
					value={get("isNotice")}
					options={[
						["", "전체"],
						["true", "공지만"],
						["false", "공지 아님"],
					]}
					onChange={(isNotice) => set({ isNotice })}
				/>
				<SelectFilter
					label="상태"
					value={get("isDeleted")}
					options={[
						["", "전체"],
						["false", "공개 중"],
						["true", "숨김"],
					]}
					onChange={(isDeleted) => set({ isDeleted })}
				/>
			</div>

			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !data ? (
				<Loading />
			) : (
				<div aria-busy={loading}>
					{data.items.length === 0 ? (
						<Empty>조건에 맞는 글이 없어요.</Empty>
					) : (
						<ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
							{data.items.map((post) => (
								<li
									key={post.id}
									className="flex flex-wrap items-center gap-3 p-4"
								>
									<div className="min-w-0 flex-1 basis-64">
										<div className="flex flex-wrap items-center gap-2">
											{post.isNotice && <Badge tone="blue">공지</Badge>}
											{post.isDeleted && <Badge>숨김</Badge>}
											{post.reportCount > 0 && (
												<Badge tone="red">신고 {post.reportCount}</Badge>
											)}
											<Link
												href={`/admin/posts/${post.id}/`}
												className="min-w-0 truncate font-semibold text-gray-900 hover:underline"
											>
												{post.title}
											</Link>
										</div>
										<p className="mt-1 text-xs text-gray-500">
											{post.category} · {post.authorNickname} ·{" "}
											{formatDateTime(post.createdAt)}
										</p>
										<p className="mt-0.5 text-xs text-gray-500 tabular-nums">
											조회 {post.viewCount} · 좋아요 {post.likeCount} · 댓글{" "}
											{post.commentCount}
											{post.imageUrl && " · 이미지 있음"}
										</p>
									</div>
									<HideButton
										kind="post"
										id={post.id}
										isDeleted={post.isDeleted}
										onDone={reload}
									/>
								</li>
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

			{writing && (
				<NoticeModal
					onClose={() => setWriting(false)}
					onSaved={() => {
						setWriting(false);
						reload();
					}}
				/>
			)}
		</>
	);
}

function NoticeModal({
	onClose,
	onSaved,
}: {
	onClose: () => void;
	onSaved: () => void;
}) {
	const [category, setCategory] = useState<PostCategory>("자유게시판");
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const { pending, error, run } = useAdminAction({ inlineError: true });
	// 실패했어도 서버에는 저장됐을 수 있어, 닫을 때 목록을 다시 읽는다
	const close = error ? onSaved : onClose;

	const submit = async (e: FormEvent) => {
		e.preventDefault();
		const ok = await run(
			() =>
				adminApi.createNotice({
					category,
					title: title.trim(),
					content: content.trim(),
				}),
			"공지를 올렸어요.",
		);
		if (ok) onSaved();
	};

	return (
		<Modal title="공지 쓰기" pending={pending} error={error} onClose={close}>
			<form onSubmit={submit} className="space-y-4">
				<p className="text-sm text-gray-600">
					작성자는 ‘북콕 운영팀’으로 보이고, 커뮤니티 목록 맨 위에 올라가요.
				</p>
				<Field label="카테고리">
					<select
						value={category}
						onChange={(e) => setCategory(e.target.value as PostCategory)}
						className={FIELD}
					>
						{POST_CATEGORIES.map((c) => (
							<option key={c}>{c}</option>
						))}
					</select>
				</Field>
				<Field label="제목">
					<input
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						maxLength={100}
						className={FIELD}
					/>
				</Field>
				<Field label="내용">
					<textarea
						value={content}
						onChange={(e) => setContent(e.target.value)}
						maxLength={5000}
						rows={8}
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
						disabled={pending || !title.trim() || !content.trim()}
					>
						공지 올리기
					</Button>
				</div>
			</form>
		</Modal>
	);
}
