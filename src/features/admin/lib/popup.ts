import type { AdminPopup } from "../api/client";
import { fromKstInput, toKstInput } from "./datetime";

export type PopupForm = {
	title: string;
	content: string;
	imageUrl: string;
	linkUrl: string;
	expiresAt: string;
	isActive: boolean;
};

export function toPopupForm(popup: AdminPopup | null): PopupForm {
	return {
		title: popup?.title ?? "",
		content: popup?.content ?? "",
		imageUrl: popup?.imageUrl ?? "",
		linkUrl: popup?.linkUrl ?? "",
		expiresAt: toKstInput(popup?.expiresAt ?? null),
		isActive: popup?.isActive ?? true,
	};
}

/** 서버로 보낼 값. 비운 칸은 null(지우기). */
export function toPopupBody(form: PopupForm) {
	return {
		title: form.title.trim(),
		content: form.content.trim() || null,
		imageUrl: form.imageUrl.trim() || null,
		linkUrl: form.linkUrl.trim() || null,
		expiresAt: fromKstInput(form.expiresAt),
		isActive: form.isActive,
	};
}

/**
 * 고칠 때는 바꾼 칸만 보낸다. 종료 시각은 입력 칸이 분 단위라, 손대지 않았는데 초가 잘린 값을
 * 보내지 않게 하려는 것이기도 하다.
 */
export function popupChanges(before: AdminPopup, form: PopupForm) {
	const original = toPopupForm(before);
	const body = toPopupBody(form);
	return Object.fromEntries(
		Object.entries(body).filter(
			([key]) =>
				form[key as keyof PopupForm] !== original[key as keyof PopupForm],
		),
	) as Partial<typeof body>;
}

export const isExpired = (popup: AdminPopup, now: number) =>
	popup.expiresAt !== null && new Date(popup.expiresAt).getTime() <= now;

/** 앱에 지금 보이는 팝업: 켜져 있고 만료되지 않은 것 중 가장 최근 하나(목록은 최신순). */
export function visiblePopupId(
	popups: AdminPopup[],
	now: number,
): string | null {
	return popups.find((p) => p.isActive && !isExpired(p, now))?.id ?? null;
}
