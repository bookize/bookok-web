// 비로그인 추천 호출 제한용 익명 ID(bookok-api `X-Session-Id`).
// 브라우저마다 하나 만들어 localStorage에 둔다. 서버는 제한을 세는 데만 쓰고 저장하지 않는다.

const STORAGE_KEY = "bookok_session_id";
// bookok-api가 받는 형식: [A-Za-z0-9_-] 8~64자
const VALID_ID = /^[A-Za-z0-9_-]{8,64}$/;

let memoryId: string | null = null;

function newId(): string {
	if (
		typeof crypto !== "undefined" &&
		typeof crypto.randomUUID === "function"
	) {
		return crypto.randomUUID();
	}
	return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
}

/** 익명 세션 ID. 저장소를 쓸 수 없으면(사파리 개인 정보 보호 모드 등) 이 탭 동안만 쓰는 ID를 준다. */
export function getSessionId(): string {
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved && VALID_ID.test(saved)) return saved;
		const id = newId();
		window.localStorage.setItem(STORAGE_KEY, id);
		return id;
	} catch {
		memoryId ??= newId();
		return memoryId;
	}
}
