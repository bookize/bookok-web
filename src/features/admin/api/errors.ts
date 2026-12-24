/** bookok-api 오류 `{ error, field?, reason? }`. 네트워크 실패는 status 0. */
export class AdminApiError extends Error {
	constructor(
		readonly status: number,
		readonly code: string,
		readonly field?: string,
		readonly reason?: string,
	) {
		super(errorMessage(status, code, field, reason));
		this.name = "AdminApiError";
	}
}

const FIELD_LABELS: Record<string, string> = {
	title: "제목",
	content: "내용",
	category: "카테고리",
	imageUrl: "이미지 주소",
	linkUrl: "링크 주소",
	expiresAt: "종료 시각",
	replyContent: "답변",
	q: "검색어",
	page: "페이지",
	postId: "글 번호",
};

const RATE_LIMIT_MESSAGES: Record<string, string> = {
	minute: "요청이 많아 잠시 쉬고 있어요. 1분 뒤 다시 시도해 주세요.",
	daily: "오늘 요청 한도를 모두 썼어요. 내일 다시 시도해 주세요.",
	global: "서비스 전체 요청 한도를 넘었어요. 내일 다시 시도해 주세요.",
};

function errorMessage(
	status: number,
	code: string,
	field?: string,
	reason?: string,
): string {
	if (code === "cannot_change_self") {
		return "자기 자신의 관리자 권한은 해제할 수 없어요.";
	}
	if (code === "account_deleted") {
		return "탈퇴 처리 중인 계정이에요.";
	}
	if (code === "result_unknown") {
		return "서버 응답을 받지 못했어요. 이미 저장됐을 수 있으니, 다시 시도하기 전에 목록을 새로 열어 확인해 주세요.";
	}
	switch (status) {
		case 0:
			return "서버에 연결하지 못했어요. 네트워크를 확인하고 다시 시도해 주세요.";
		case 400:
			return field
				? `입력한 값을 확인해 주세요. (${FIELD_LABELS[field] ?? field})`
				: "입력한 값을 확인해 주세요.";
		case 401:
			return "로그인이 만료됐어요. 다시 로그인해 주세요.";
		case 403:
			return "관리자 권한이 없어요.";
		case 404:
			return "대상을 찾을 수 없어요. 이미 지워졌을 수 있어요.";
		case 429:
			return (
				RATE_LIMIT_MESSAGES[reason ?? ""] ??
				"요청이 많아 잠시 쉬고 있어요. 잠시 후 다시 시도해 주세요."
			);
		case 503:
			return "서비스 점검 중이에요. 잠시 후 다시 시도해 주세요.";
		default:
			return `요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요. (${status})`;
	}
}

export function toAdminApiError(err: unknown): AdminApiError {
	return err instanceof AdminApiError
		? err
		: new AdminApiError(0, "network_error");
}
