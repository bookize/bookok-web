import { describe, expect, it } from "vitest";
import { loginErrorMessage, toLoginEmail } from "./loginEmail";

describe("toLoginEmail", () => {
	it("아이디만 쓰면 소문자로 바꿔 @bookok.app을 붙인다", () => {
		expect(toLoginEmail("  Admin01 ")).toBe("admin01@bookok.app");
	});

	it("이메일은 앞뒤 공백만 지운다", () => {
		expect(toLoginEmail(" Someone@Example.com ")).toBe("Someone@Example.com");
	});
});

describe("loginErrorMessage", () => {
	it("사용자가 팝업을 닫으면 안내하지 않는다", () => {
		expect(loginErrorMessage({ code: "auth/popup-closed-by-user" })).toBeNull();
	});

	it("모르는 오류는 코드를 함께 보여 준다", () => {
		expect(loginErrorMessage({ code: "auth/internal-error" })).toContain(
			"auth/internal-error",
		);
	});

	it.each([
		["kakao/cancelled", "취소했어요"],
		["kakao/invalid-state", "처음부터 다시 로그인"],
		["kakao/kakao_login_failed", "처음부터 다시 로그인"],
		["kakao/account_disabled", "사용이 정지된 계정"],
		["kakao/rate_limited", "시도 횟수가 너무 많아요"],
		["kakao/upstream_unavailable", "지금은 카카오 로그인을 쓸 수 없어요"],
		["kakao/invalid_input", "(kakao/invalid_input)"],
	])("%s를 안내한다", (code, text) => {
		expect(loginErrorMessage({ code })).toContain(text);
	});
});
