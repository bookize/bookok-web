import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const signInWithToken = vi.hoisted(() => vi.fn());
vi.mock("./firebase", () => ({ signInWithToken }));

const REDIRECT_URI = "https://www.bookok.kr/admin/kakao/callback";
const fetchMock = vi.fn<typeof fetch>();
const assign = vi.fn();
const replaceState = vi.fn();
let storage: Map<string, string>;

const reply = (status: number, body: unknown) =>
	new Response(JSON.stringify(body), { status });

function openPage(search = "", origin = "https://www.bookok.kr") {
	vi.stubGlobal("window", {
		location: { origin, search, pathname: "/admin/kakao/callback/", assign },
		history: { state: null, replaceState },
		sessionStorage: {
			getItem: (key: string) => storage.get(key) ?? null,
			setItem: (key: string, value: string) => storage.set(key, value),
			removeItem: (key: string) => storage.delete(key),
		},
	});
}

const load = () => import("./kakaoLogin");
const save = () =>
	storage.set("kakao-login", JSON.stringify({ state: "s1", nonce: "n1" }));

beforeEach(() => {
	vi.resetModules();
	storage = new Map();
	vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.test");
	vi.stubEnv("NEXT_PUBLIC_KAKAO_REST_API_KEY", "rest-key");
	vi.stubEnv("NEXT_PUBLIC_KAKAO_REDIRECT_URI", REDIRECT_URI);
	vi.stubGlobal("fetch", fetchMock);
	openPage();
});

afterEach(() => {
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
	vi.resetAllMocks();
});

describe("isKakaoLoginAvailable", () => {
	it("설정이 있고 같은 사이트면 켜진다", async () => {
		expect((await load()).isKakaoLoginAvailable()).toBe(true);
	});

	it.each([
		["NEXT_PUBLIC_KAKAO_REST_API_KEY", ""],
		["NEXT_PUBLIC_KAKAO_REDIRECT_URI", ""],
		["NEXT_PUBLIC_KAKAO_REDIRECT_URI", "주소 아님"],
	])("%s가 '%s'이면 숨긴다", async (name, value) => {
		vi.stubEnv(name, value);
		expect((await load()).isKakaoLoginAvailable()).toBe(false);
	});

	it("콜백 주소와 다른 사이트면 숨긴다", async () => {
		openPage("", "https://preview.vercel.app");
		expect((await load()).isKakaoLoginAvailable()).toBe(false);
	});
});

describe("startKakaoLogin", () => {
	it("state와 nonce를 저장하고 카카오 인가 주소로 이동한다", async () => {
		await (await load()).startKakaoLogin();
		const url = new URL(assign.mock.calls[0][0]);
		const saved = JSON.parse(storage.get("kakao-login") ?? "{}");
		expect(url.origin + url.pathname).toBe(
			"https://kauth.kakao.com/oauth/authorize",
		);
		expect(saved.state).toBeTruthy();
		expect(saved.nonce).toBeTruthy();
		expect(saved.state).not.toBe(saved.nonce);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			client_id: "rest-key",
			redirect_uri: REDIRECT_URI,
			response_type: "code",
			scope: "openid",
			state: saved.state,
			nonce: saved.nonce,
		});
	});
});

describe("requestKakaoAccountSwitch", () => {
	const promptOf = (call: number) =>
		new URL(assign.mock.calls[call][0]).searchParams.get("prompt");

	it("로그인에 성공할 때까지 카카오 계정을 다시 입력하게 한다", async () => {
		const { requestKakaoAccountSwitch, startKakaoLogin } = await load();
		requestKakaoAccountSwitch();
		await startKakaoLogin();
		await startKakaoLogin();
		expect([promptOf(0), promptOf(1)]).toEqual(["login", "login"]);

		save();
		openPage("?code=c1&state=s1");
		fetchMock.mockResolvedValueOnce(reply(200, { customToken: "t1" }));
		const next = await load();
		await next.completeKakaoLogin();
		await next.startKakaoLogin();
		expect(promptOf(2)).toBeNull();
	});
});

describe("completeKakaoLogin", () => {
	it("코드를 서버로 보내고 받은 토큰으로 로그인한다", async () => {
		save();
		openPage("?code=c1&state=s1");
		fetchMock.mockResolvedValueOnce(reply(200, { customToken: "t1" }));
		await (await load()).completeKakaoLogin();

		const [url, init] = fetchMock.mock.calls[0];
		expect(url).toBe("https://api.test/api/v1/auth/kakao");
		expect(init?.method).toBe("POST");
		expect(init?.signal).toBeInstanceOf(AbortSignal);
		expect(JSON.parse(String(init?.body))).toEqual({
			code: "c1",
			redirectUri: REDIRECT_URI,
			nonce: "n1",
		});
		expect(signInWithToken).toHaveBeenCalledWith("t1");
		expect(replaceState).toHaveBeenCalledWith(
			null,
			"",
			"/admin/kakao/callback/",
		);
		expect(storage.size).toBe(0);
	});

	it("두 번 불러도 코드는 한 번만 보낸다", async () => {
		save();
		openPage("?code=c1&state=s1");
		fetchMock.mockResolvedValue(reply(200, { customToken: "t1" }));
		const { completeKakaoLogin } = await load();
		await Promise.all([completeKakaoLogin(), completeKakaoLogin()]);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it.each([
		["state가 다름", true, "?code=c1&state=other"],
		["저장한 값이 없음", false, "?code=c1&state=s1"],
		["주소로 바로 열거나 새로고침함", false, ""],
		["취소 응답의 state가 다름", true, "?error=access_denied&state=other"],
	])("%s: 서버를 부르지 않는다", async (_, saved, search) => {
		if (saved) save();
		openPage(search);
		await expect((await load()).completeKakaoLogin()).rejects.toMatchObject({
			code: "kakao/invalid-state",
		});
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("카카오에서 취소하면 취소로 알린다", async () => {
		save();
		openPage("?error=access_denied&state=s1");
		await expect((await load()).completeKakaoLogin()).rejects.toMatchObject({
			code: "kakao/cancelled",
		});
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it.each([
		[reply(401, { error: "kakao_login_failed" }), "kakao/kakao_login_failed"],
		[new Response("<html>", { status: 502 }), "kakao/http-502"],
	])("API 오류를 코드로 바꾼다", async (response, code) => {
		save();
		openPage("?code=c1&state=s1");
		fetchMock.mockResolvedValueOnce(response);
		await expect((await load()).completeKakaoLogin()).rejects.toMatchObject({
			code,
		});
		expect(signInWithToken).not.toHaveBeenCalled();
	});

	it("서버에 연결하지 못하면 네트워크 오류로 알린다", async () => {
		save();
		openPage("?code=c1&state=s1");
		fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));
		await expect((await load()).completeKakaoLogin()).rejects.toMatchObject({
			code: "auth/network-request-failed",
		});
	});
});
