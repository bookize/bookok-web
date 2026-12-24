// 관리자 화면의 시각은 보는 사람의 시간대와 상관없이 한국 시간으로 보여 주고 받는다.
const DATE_TIME = new Intl.DateTimeFormat("ko-KR", {
	timeZone: "Asia/Seoul",
	dateStyle: "medium",
	timeStyle: "short",
});
const DATE = new Intl.DateTimeFormat("ko-KR", {
	timeZone: "Asia/Seoul",
	dateStyle: "medium",
});

export const formatDateTime = (iso: string) => DATE_TIME.format(new Date(iso));
export const formatDate = (iso: string) => DATE.format(new Date(iso));

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** ISO 시각 → `<input type="datetime-local">` 값(한국 시간). */
export function toKstInput(iso: string | null): string {
	if (!iso) return "";
	return new Date(new Date(iso).getTime() + KST_OFFSET_MS)
		.toISOString()
		.slice(0, 16);
}

/** `<input type="datetime-local">` 값(한국 시간) → 시간대가 있는 ISO 시각. 비었으면 null. */
export function fromKstInput(value: string): string | null {
	return value ? new Date(`${value}+09:00`).toISOString() : null;
}
