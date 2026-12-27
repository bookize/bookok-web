"use client";

import { adminApi } from "@features/admin/api/client";
import { useAdminAction } from "@features/admin/lib/useAdminAction";
import { Button } from "@features/admin/ui";
import { Eye, EyeOff } from "lucide-react";

/** 글·댓글 숨기기와 복구. 되돌릴 수 있어 따로 묻지 않는다. */
export default function HideButton({
	kind,
	id,
	isDeleted,
	onDone,
}: {
	kind: "post" | "comment";
	id: number;
	isDeleted: boolean;
	onDone: () => void;
}) {
	const { pending, run } = useAdminAction();
	const noun = kind === "post" ? "글" : "댓글";

	const toggle = async () => {
		const body = { isDeleted: !isDeleted };
		const ok = await run(
			() =>
				kind === "post"
					? adminApi.updatePost(id, body)
					: adminApi.updateComment(id, body),
			isDeleted ? `${noun}을 복구했어요.` : `${noun}을 숨겼어요.`,
		);
		if (ok) onDone();
	};

	return (
		<Button
			variant={isDeleted ? "secondary" : "danger"}
			disabled={pending}
			onClick={toggle}
		>
			{isDeleted ? (
				<Eye size={15} aria-hidden />
			) : (
				<EyeOff size={15} aria-hidden />
			)}
			{noun} {isDeleted ? "복구" : "숨기기"}
		</Button>
	);
}
