// 키즈 관리자 API(/api/v1/kids/admin/*) 호출을 모은 모듈. /admin 화면은 여기만 부른다.
// 타입은 openapi에서 만든다(npm run gen:admin-api).
import { apiUrl } from "@shared/lib/api";
import { getIdToken } from "../auth/firebase";
import { AdminApiError } from "./errors";
import type { components, operations } from "./schema";

type Schemas = components["schemas"];
export type Me = Schemas["MeResponse"];
export type AdminStats = Schemas["AdminStatsResponse"];
export type LiteracyItems = Schemas["LiteracyItemsResponse"];
export type AdminUser = Schemas["AdminUser"];
export type AdminReport = Schemas["AdminReport"];
export type AdminPost = Schemas["AdminPost"];
export type AdminComment = Schemas["AdminComment"];
export type AdminPopup = Schemas["AdminPopup"];
export type PostCategory = Schemas["CreateNoticeRequest"]["category"];

type Query<Op extends keyof operations> = NonNullable<
	operations[Op]["parameters"]["query"]
>;
export type StatsQuery = Query<"stats_api_v1_kids_admin_stats_get">;
export type StatsPeriod = NonNullable<StatsQuery["period"]>;
export type UsersQuery = Query<"list_users_api_v1_kids_admin_users_get">;
export type ReportsQuery = Query<"list_reports_api_v1_kids_admin_reports_get">;
export type PostsQuery = Query<"list_posts_api_v1_kids_admin_posts_get">;
export type CommentsQuery =
	Query<"list_comments_api_v1_kids_admin_comments_get">;

const BASE = "/api/v1/kids/admin";
const TIMEOUT_MS = 20_000;

/** 목록 한 쪽의 건수. 응답에는 없는 서버 상수다(bookok-api kids/admin/schemas.py PAGE_SIZE). */
export const PAGE_SIZE = 20;

type RequestOptions = {
	method?: "GET" | "POST" | "PATCH";
	query?: object;
	body?: unknown;
	signal?: AbortSignal;
};

async function idToken(forceRefresh: boolean): Promise<string> {
	let token: string | null;
	try {
		token = await getIdToken(forceRefresh);
	} catch (err) {
		if ((err as { code?: string })?.code === "auth/network-request-failed") {
			throw new AdminApiError(0, "network_error");
		}
		throw new AdminApiError(401, "unauthorized");
	}
	if (!token) throw new AdminApiError(401, "unauthorized");
	return token;
}

function withQuery(path: string, query: object = {}): string {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(query)) {
		if (value !== undefined && value !== null && value !== "") {
			params.set(key, String(value));
		}
	}
	const text = params.toString();
	return text ? `${path}?${text}` : path;
}

async function toError(res: Response): Promise<AdminApiError> {
	let body: { error?: string; field?: string | null; reason?: string | null } =
		{};
	try {
		body = (await res.json()) ?? {};
	} catch {
		// JSON이 아닌 오류 본문은 상태 코드로만 안내한다
	}
	return new AdminApiError(
		res.status,
		body.error ?? "unknown",
		body.field ?? undefined,
		body.reason ?? undefined,
	);
}

/** 시간 초과와 호출한 쪽의 취소를 합친다. AbortSignal.any는 Safari 17.4부터라 쓰지 않는다. */
function withTimeout(signal?: AbortSignal): AbortSignal {
	const timeout = AbortSignal.timeout(TIMEOUT_MS);
	if (!signal) return timeout;
	const controller = new AbortController();
	const abort = () => controller.abort();
	for (const source of [signal, timeout]) {
		if (source.aborted) abort();
		source.addEventListener("abort", abort, { once: true });
	}
	return controller.signal;
}

/** 응답을 못 받은 오류. 쓰기는 서버에 저장됐을 수도 있어 다르게 안내한다. */
const noResponse = (method: RequestOptions["method"] = "GET") =>
	new AdminApiError(0, method === "GET" ? "network_error" : "result_unknown");

/** ID 토큰을 붙여 부른다. 401이면 토큰을 새로 받아 한 번만 더 부른다. */
async function request(
	path: string,
	{ method = "GET", query, body, signal }: RequestOptions = {},
): Promise<Response> {
	const url = apiUrl(withQuery(path, query));
	const combined = withTimeout(signal);
	const send = async (forceRefresh: boolean) => {
		const token = await idToken(forceRefresh);
		try {
			return await fetch(url, {
				method,
				headers: {
					Authorization: `Bearer ${token}`,
					...(body === undefined ? {} : { "Content-Type": "application/json" }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				cache: "no-store",
				signal: combined,
			});
		} catch {
			throw noResponse(method);
		}
	};

	let res = await send(false);
	if (res.status === 401) res = await send(true);
	if (!res.ok) throw await toError(res);
	return res;
}

async function json<T>(path: string, options?: RequestOptions): Promise<T> {
	const res = await request(path, options);
	try {
		return (await res.json()) as T;
	} catch {
		throw noResponse(options?.method);
	}
}

export const adminApi = {
	me: (signal?: AbortSignal) => json<Me>("/api/v1/me", { signal }),

	stats: (query: StatsQuery = {}, signal?: AbortSignal) =>
		json<AdminStats>(`${BASE}/stats`, { query, signal }),
	literacyItems: (gradeLevel: number | null, signal?: AbortSignal) =>
		json<LiteracyItems>(`${BASE}/literacy-items`, {
			query: { gradeLevel },
			signal,
		}),

	users: (query: UsersQuery, signal?: AbortSignal) =>
		json<Schemas["AdminUserListResponse"]>(`${BASE}/users`, { query, signal }),
	updateUser: (id: string, body: Schemas["UpdateUserRequest"]) =>
		json<AdminUser>(`${BASE}/users/${encodeURIComponent(id)}`, {
			method: "PATCH",
			body,
		}),

	reports: (query: ReportsQuery, signal?: AbortSignal) =>
		json<Schemas["AdminReportListResponse"]>(`${BASE}/reports`, {
			query,
			signal,
		}),
	updateReport: (id: string, body: Schemas["UpdateReportRequest"]) =>
		json<AdminReport>(`${BASE}/reports/${encodeURIComponent(id)}`, {
			method: "PATCH",
			body,
		}),

	posts: (query: PostsQuery, signal?: AbortSignal) =>
		json<Schemas["AdminPostListResponse"]>(`${BASE}/posts`, { query, signal }),
	post: (id: number, signal?: AbortSignal) =>
		json<AdminPost>(`${BASE}/posts/${id}`, { signal }),
	createNotice: (body: Schemas["CreateNoticeRequest"]) =>
		json<AdminPost>(`${BASE}/posts`, { method: "POST", body }),
	updatePost: (id: number, body: Schemas["UpdatePostRequest"]) =>
		json<AdminPost>(`${BASE}/posts/${id}`, { method: "PATCH", body }),
	/** 토큰 헤더가 필요해 `<img src>`로 바로 못 연다. Blob으로 받아 blob URL로 보여 준다. */
	postImage: async (id: number, signal?: AbortSignal) => {
		const res = await request(`${BASE}/posts/${id}/image`, { signal });
		try {
			return await res.blob();
		} catch {
			throw new AdminApiError(0, "network_error");
		}
	},

	comments: (query: CommentsQuery, signal?: AbortSignal) =>
		json<Schemas["AdminCommentListResponse"]>(`${BASE}/comments`, {
			query,
			signal,
		}),
	updateComment: (id: number, body: Schemas["UpdateCommentRequest"]) =>
		json<AdminComment>(`${BASE}/comments/${id}`, { method: "PATCH", body }),

	popups: (signal?: AbortSignal) =>
		json<Schemas["AdminPopupListResponse"]>(`${BASE}/popups`, { signal }),
	createPopup: (body: Schemas["CreatePopupRequest"]) =>
		json<AdminPopup>(`${BASE}/popups`, { method: "POST", body }),
	updatePopup: (id: string, body: Schemas["UpdatePopupRequest"]) =>
		json<AdminPopup>(`${BASE}/popups/${encodeURIComponent(id)}`, {
			method: "PATCH",
			body,
		}),
};

/** 글의 댓글 목록에서 이 댓글이 있는 쪽을 찾는다. 댓글 하나만 읽는 API가 없다. */
export async function findCommentPage(
	postId: number,
	commentId: number,
	signal?: AbortSignal,
): Promise<number | null> {
	for (let page = 1; ; page++) {
		const res = await adminApi.comments({ postId, page }, signal);
		if (res.items.some((c) => c.id === commentId)) return page;
		if (res.items.length === 0 || page * PAGE_SIZE >= res.total) return null;
	}
}
