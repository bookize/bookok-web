/** 키즈 앱과 같은 규칙: `@`가 없으면 아이디로 보고 `<아이디>@bookok.app`으로 바꾼다. */
export function toLoginEmail(idOrEmail: string): string {
	const id = idOrEmail.trim();
	return id.includes("@") ? id : `${id.toLowerCase()}@bookok.app`;
}

/** Firebase·카카오 로그인 오류 안내 문구. 사용자가 팝업을 닫은 경우는 null(안내하지 않음). */
export function loginErrorMessage(err: unknown): string | null {
	const code = (err as { code?: string } | null)?.code ?? "";
	switch (code) {
		case "auth/popup-closed-by-user":
		case "auth/cancelled-popup-request":
		case "auth/user-cancelled":
			return null;
		case "auth/popup-blocked":
			return "브라우저가 로그인 팝업을 막았어요. 팝업을 허용한 뒤 다시 시도해 주세요.";
		case "auth/invalid-credential":
		case "auth/wrong-password":
		case "auth/user-not-found":
		case "auth/invalid-email":
			return "아이디 또는 비밀번호가 올바르지 않아요.";
		case "auth/too-many-requests":
		case "kakao/rate_limited":
			return "시도 횟수가 너무 많아요. 잠시 후 다시 시도해 주세요.";
		case "auth/network-request-failed":
			return "네트워크 연결을 확인해 주세요.";
		case "auth/user-disabled":
		case "kakao/account_disabled":
			return "사용이 정지된 계정이에요.";
		case "auth/account-exists-with-different-credential":
			return "같은 이메일로 가입한 다른 로그인 방법이 있어요. 그 방법으로 로그인해 주세요.";
		case "auth/unauthorized-domain":
			return "이 주소는 Firebase 로그인 승인 도메인에 없어요. Firebase 콘솔에서 추가해 주세요.";
		case "kakao/cancelled":
			return "카카오 로그인을 취소했어요.";
		case "kakao/invalid-state":
		case "kakao/kakao_login_failed":
			return "카카오 로그인이 만료됐거나 올바르지 않아요. 처음부터 다시 로그인해 주세요.";
		case "kakao/upstream_unavailable":
			return "지금은 카카오 로그인을 쓸 수 없어요. 잠시 후 다시 시도하거나 다른 방법으로 로그인해 주세요.";
		default:
			return `로그인하지 못했어요. 다시 시도해 주세요.${code ? ` (${code})` : ""}`;
	}
}
