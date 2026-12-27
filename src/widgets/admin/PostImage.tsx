"use client";

import { adminApi } from "@features/admin/api/client";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import { Button, Loading } from "@features/admin/ui";
import { useEffect, useRef } from "react";

/** 토큰 헤더로 받은 이미지를 blob URL로 보여 준다. */
export default function PostImage({ postId }: { postId: number }) {
	const { data, error, reload } = useAdminQuery(
		`post-image:${postId}`,
		(signal) => adminApi.postImage(postId, signal),
	);

	if (error) {
		return (
			<div className="mt-4 rounded-lg bg-gray-100 p-4 text-sm text-gray-600">
				<p className="mb-2">
					{error.status === 404
						? "이미지 파일을 찾을 수 없어요."
						: `이미지를 불러오지 못했어요. ${error.message}`}
				</p>
				<Button onClick={reload}>다시 시도</Button>
			</div>
		);
	}
	return data ? <BlobImage blob={data} /> : <Loading label="이미지 여는 중" />;
}

function BlobImage({ blob }: { blob: Blob }) {
	const ref = useRef<HTMLImageElement>(null);

	useEffect(() => {
		const url = URL.createObjectURL(blob);
		if (ref.current) ref.current.src = url;
		return () => URL.revokeObjectURL(url);
	}, [blob]);

	return (
		// biome-ignore lint/performance/noImgElement: blob URL은 next/image로 최적화할 수 없다
		<img
			ref={ref}
			alt="글에 붙은 이미지"
			className="mt-4 max-h-[32rem] max-w-full rounded-lg border border-gray-200"
		/>
	);
}
