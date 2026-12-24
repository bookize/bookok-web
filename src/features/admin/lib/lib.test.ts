import { describe, expect, it } from "vitest";
import type { AdminPopup } from "../api/client";
import { fromKstInput, toKstInput } from "./datetime";
import { popupChanges, toPopupForm, visiblePopupId } from "./popup";

const popup = (over: Partial<AdminPopup> = {}): AdminPopup => ({
	id: "a",
	title: "제목",
	content: "내용",
	imageUrl: null,
	linkUrl: "https://bookok.kr/",
	isActive: true,
	expiresAt: "2026-12-31T14:59:59Z",
	createdAt: "2026-12-24T00:00:00Z",
	...over,
});

describe("한국 시간 입력", () => {
	it("날짜가 바뀌는 시각도 양쪽으로 맞게 바꾼다", () => {
		expect(toKstInput("2026-12-31T15:30:00Z")).toBe("2027-01-01T00:30");
		expect(fromKstInput("2027-01-01T00:30")).toBe("2026-12-31T15:30:00.000Z");
	});

	it("빈 값은 종료 없음", () => {
		expect(toKstInput(null)).toBe("");
		expect(fromKstInput("")).toBeNull();
	});
});

describe("popupChanges", () => {
	it("손대지 않으면 보낼 것이 없다(종료 시각의 초가 잘리지 않는다)", () => {
		expect(popupChanges(popup(), toPopupForm(popup()))).toEqual({});
	});

	it("바꾼 칸만 보내고 비운 칸은 null로 지운다", () => {
		const form = { ...toPopupForm(popup()), title: "새 제목", linkUrl: "" };
		expect(popupChanges(popup(), form)).toEqual({
			title: "새 제목",
			linkUrl: null,
		});
	});
});

describe("visiblePopupId", () => {
	const now = Date.parse("2026-12-24T00:00:00Z");
	it("꺼졌거나 만료된 것을 건너뛴 첫 팝업", () => {
		const list = [
			popup({ id: "off", isActive: false }),
			popup({ id: "expired", expiresAt: "2026-12-23T00:00:00Z" }),
			popup({ id: "shown", expiresAt: null }),
			popup({ id: "older" }),
		];
		expect(visiblePopupId(list, now)).toBe("shown");
		expect(visiblePopupId([], now)).toBeNull();
	});
});
