import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getIdToken } from "../auth/firebase";
import { adminApi, findCommentPage } from "./client";

vi.mock("../auth/firebase", () => ({ getIdToken: vi.fn() }));

const fetchMock = vi.fn<typeof fetch>();
const reply = (status: number, body: unknown) =>
	new Response(JSON.stringify(body), { status });

beforeEach(() => {
	vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.test");
	vi.stubGlobal("fetch", fetchMock);
	vi.mocked(getIdToken).mockImplementation(async (force) =>
		force ? "fresh" : "cached",
	);
});

afterEach(() => {
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
	vi.resetAllMocks();
});

const authOf = (call: number) =>
	new Headers(fetchMock.mock.calls[call][1]?.headers).get("Authorization");

describe("adminApi 요청", () => {
	it("토큰을 붙이고 빈 조건은 쿼리에서 뺀다(false는 보낸다)", async () => {
		fetchMock.mockResolvedValueOnce(
			reply(200, { page: 2, total: 0, items: [] }),
		);
		await adminApi.posts({ q: "", isDeleted: false, category: null, page: 2 });
		expect(fetchMock.mock.calls[0][0]).toBe(
			"https://api.test/api/v1/kids/admin/posts?isDeleted=false&page=2",
		);
		expect(authOf(0)).toBe("Bearer cached");
	});

	it("401이면 토큰을 새로 받아 한 번 더 부른다", async () => {
		fetchMock
			.mockResolvedValueOnce(reply(401, { error: "unauthorized" }))
			.mockResolvedValueOnce(reply(200, { items: [] }));
		await expect(adminApi.popups()).resolves.toEqual({ items: [] });
		expect([authOf(0), authOf(1)]).toEqual(["Bearer cached", "Bearer fresh"]);
	});

	it("두 번째도 401이면 더 부르지 않고 오류를 낸다", async () => {
		fetchMock.mockImplementation(async () =>
			reply(401, { error: "unauthorized" }),
		);
		await expect(adminApi.popups()).rejects.toMatchObject({ status: 401 });
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it("로그인하지 않았으면 서버를 부르지 않는다", async () => {
		vi.mocked(getIdToken).mockResolvedValue(null);
		await expect(adminApi.popups()).rejects.toMatchObject({ status: 401 });
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe("adminApi 오류", () => {
	it.each([
		[503, { error: "upstream_unavailable" }, "서비스 점검 중"],
		[429, { error: "rate_limited", reason: "minute" }, "1분 뒤"],
		[429, { error: "rate_limited", reason: "daily" }, "내일"],
		[400, { error: "invalid_input", field: "linkUrl" }, "링크 주소"],
		[400, { error: "cannot_change_self" }, "자기 자신"],
		[403, { error: "admin_required" }, "관리자 권한이 없어요"],
	])("%i %o", async (status, body, text) => {
		fetchMock.mockResolvedValueOnce(reply(status, body));
		await expect(adminApi.popups()).rejects.toMatchObject({
			status,
			code: body.error,
			message: expect.stringContaining(text),
		});
	});

	it("JSON이 아닌 오류와 연결 실패도 안내로 바꾼다", async () => {
		fetchMock.mockResolvedValueOnce(new Response("<html>", { status: 502 }));
		await expect(adminApi.popups()).rejects.toMatchObject({ status: 502 });
		fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));
		await expect(adminApi.popups()).rejects.toMatchObject({ status: 0 });
	});
});

describe("adminApi 응답을 못 받은 경우", () => {
	it("쓰기는 저장됐을 수 있다고 알리고, 읽기는 연결 실패로 알린다", async () => {
		fetchMock.mockRejectedValue(new DOMException("timeout", "TimeoutError"));
		await expect(
			adminApi.createNotice({
				category: "자유게시판",
				title: "a",
				content: "b",
			}),
		).rejects.toMatchObject({
			code: "result_unknown",
			message: expect.stringContaining("이미 저장됐을 수 있"),
		});
		await expect(adminApi.popups()).rejects.toMatchObject({
			code: "network_error",
		});
	});

	it("AbortSignal.any가 없는 브라우저에서도 부르고, 취소가 전달된다", async () => {
		const any = AbortSignal.any;
		Object.assign(AbortSignal, { any: undefined });
		try {
			fetchMock.mockResolvedValueOnce(reply(200, { items: [] }));
			const controller = new AbortController();
			await adminApi.popups(controller.signal);
			const sent = fetchMock.mock.calls[0][1]?.signal;
			expect(sent?.aborted).toBe(false);
			controller.abort();
			expect(sent?.aborted).toBe(true);
		} finally {
			Object.assign(AbortSignal, { any });
		}
	});
});

describe("findCommentPage", () => {
	const page = (ids: number[], total: number) =>
		reply(200, { page: 1, total, items: ids.map((id) => ({ id })) });

	it("댓글이 있는 쪽을 찾는다", async () => {
		fetchMock
			.mockResolvedValueOnce(page([9, 8], 25))
			.mockResolvedValueOnce(page([3], 25));
		await expect(findCommentPage(1, 3)).resolves.toBe(2);
	});

	it("끝까지 없으면 null", async () => {
		fetchMock.mockResolvedValueOnce(page([9], 1));
		await expect(findCommentPage(1, 3)).resolves.toBeNull();
	});
});
