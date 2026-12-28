// 카카오 로그인. 인증 코드를 bookok-api로 보내 Firebase 커스텀 토큰을 받는다(bookok-api #119).
// Firebase `oidc.kakao`의 클라이언트 ID는 키즈 앱의 네이티브 앱 키라서 웹 팝업 로그인에는 쓸 수 없다.
import { apiUrl } from "@shared/lib/api";
import { signInWithToken } from "./firebase";

const AUTHORIZE_URL = "https://kauth.kakao.com/oauth/authorize";
const STORAGE_KEY = "kakao-login";
const SWITCH_KEY = "kakao-login-switch";
const TIMEOUT_MS = 20_000;

type Pending = { state: string; nonce: string };

/** `code`는 loginErrorMessage가 안내 문구로 바꾼다. */
export class KakaoLoginError extends Error {
	constructor(readonly code: string) {
		super(code);
		this.name = "KakaoLoginError";
	}
}

// Redirect URI는 카카오 콘솔·bookok-api에 등록한 값과 글자까지 같아야 해서 현재 주소로 만들지 않는다.
function kakaoConfig() {
	return {
		restApiKey: process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY ?? "",
		redirectUri: process.env.NEXT_PUBLIC_KAKAO_REDIRECT_URI ?? "",
	};
}

/** 설정이 없거나, 콜백 주소와 다른 사이트(미리보기 배포 등)라 돌아올 수 없으면 false. */
export function isKakaoLoginAvailable(): boolean {
	const { restApiKey, redirectUri } = kakaoConfig();
	if (!restApiKey) return false;
	try {
		return new URL(redirectUri).origin === window.location.origin;
	} catch {
		return false;
	}
}

/**
 * 다음 카카오 로그인에서 계정을 다시 입력하게 한다. Firebase에서 로그아웃해도 브라우저의 카카오
 * 로그인은 남아 있어, 이렇게 하지 않으면 같은 계정으로 바로 돌아온다. 로그인에 성공하면 풀린다.
 */
export function requestKakaoAccountSwitch(): void {
	window.sessionStorage.setItem(SWITCH_KEY, "1");
}

/** 같은 탭에서 카카오 로그인 화면으로 이동한다. */
export async function startKakaoLogin(): Promise<void> {
	const { restApiKey, redirectUri } = kakaoConfig();
	const pending: Pending = {
		state: crypto.randomUUID(),
		nonce: crypto.randomUUID(),
	};
	window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pending));
	const params = new URLSearchParams({
		client_id: restApiKey,
		redirect_uri: redirectUri,
		response_type: "code",
		scope: "openid",
		...pending,
	});
	if (window.sessionStorage.getItem(SWITCH_KEY)) params.set("prompt", "login");
	window.location.assign(`${AUTHORIZE_URL}?${params}`);
}

let completion: Promise<void> | null = null;

/** 콜백 페이지에서 로그인을 마친다. 인증 코드는 한 번만 쓸 수 있어 페이지마다 한 번만 실행한다. */
export function completeKakaoLogin(): Promise<void> {
	completion ??= complete();
	return completion;
}

async function complete(): Promise<void> {
	const params = new URLSearchParams(window.location.search);
	const pending = takePending();
	// 인증 코드를 주소창과 방문 기록에 남기지 않는다
	window.history.replaceState(
		window.history.state,
		"",
		window.location.pathname,
	);

	if (!pending || params.get("state") !== pending.state) {
		throw new KakaoLoginError("kakao/invalid-state");
	}
	const error = params.get("error");
	if (error) {
		throw new KakaoLoginError(
			error === "access_denied" ? "kakao/cancelled" : `kakao/${error}`,
		);
	}
	const code = params.get("code");
	if (!code) throw new KakaoLoginError("kakao/invalid-state");
	await signInWithToken(await exchange(code, pending.nonce));
	window.sessionStorage.removeItem(SWITCH_KEY);
}

function takePending(): Pending | null {
	const saved = window.sessionStorage.getItem(STORAGE_KEY);
	window.sessionStorage.removeItem(STORAGE_KEY);
	return saved ? (JSON.parse(saved) as Pending) : null;
}

async function exchange(code: string, nonce: string): Promise<string> {
	let res: Response;
	try {
		res = await fetch(apiUrl("/api/v1/auth/kakao"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				code,
				redirectUri: kakaoConfig().redirectUri,
				nonce,
			}),
			cache: "no-store",
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
	} catch {
		throw new KakaoLoginError("auth/network-request-failed");
	}
	const body: { customToken?: string; error?: string } | null = await res
		.json()
		.catch(() => null);
	if (!res.ok || !body?.customToken) {
		throw new KakaoLoginError(`kakao/${body?.error ?? `http-${res.status}`}`);
	}
	return body.customToken;
}
