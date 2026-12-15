// API client for Book,ok Adult Book Concierge (/recommend)
// Calls bookok-api directly from the browser (NEXT_PUBLIC_API_BASE_URL, /api/v1/*),
// or uses mock responses when NEXT_PUBLIC_API_MOCK !== 'false'.

import { apiUrl } from "@shared/lib/api";
import { getSessionId } from "@shared/lib/session";
import {
	fromApiLibrariesResponse,
	fromApiRecommendationResponse,
	toApiFeedbackBody,
	toApiProfileBody,
	toApiRecommendationRequest,
} from "./adapter";
import { getMockLibraries, getMockRecommendations } from "./mock";
import {
	ConciergeApiError,
	type FeedbackRequest,
	type LibraryAvailabilityResponse,
	type ProfileSubmitRequest,
	type RateLimitReason,
	type RecommendationRequest,
	type RecommendationResponse,
} from "./types";

// First request of the day can be slow (Data4Library up to ~13s uncached + YES24 + LLM).
const DEFAULT_TIMEOUT_MS = 45000;

export function isConciergeMockMode(): boolean {
	return process.env.NEXT_PUBLIC_API_MOCK !== "false";
}

const RATE_LIMIT_MESSAGES: Record<RateLimitReason, string> = {
	minute: "요청이 많아 잠시 쉬고 있어요. 1분 뒤 다시 시도해 주세요.",
	daily: "오늘 추천을 모두 사용했어요. 내일 다시 이용해 주세요.",
	global: "오늘은 추천 요청이 많아 마감됐어요. 내일 다시 이용해 주세요.",
};

/** 429 `reason`별 안내 문구(bookok-api docs/03-api-spec.md). 모르는 값은 `minute` 문구로. */
export function rateLimitMessage(reason: string | null | undefined): {
	reason?: RateLimitReason;
	message: string;
} {
	if (reason === "minute" || reason === "daily" || reason === "global") {
		return { reason, message: RATE_LIMIT_MESSAGES[reason] };
	}
	return {
		message: "요청이 많아 잠시 쉬고 있어요. 잠시 후 다시 시도해 주세요.",
	};
}

async function parseErrorResponse(res: Response): Promise<ConciergeApiError> {
	// bookok-api errors are `{ error, field?, reason? }`; user-facing text comes from the status below.
	let body: { error?: string; field?: string | null; reason?: string | null } =
		{};
	try {
		body = (await res.json()) as typeof body;
	} catch {
		// Ignore non-JSON error body
	}

	if (res.status === 400 || res.status === 422) {
		return new ConciergeApiError(
			res.status,
			"invalid_input",
			"입력한 조건을 다시 확인해 주세요.",
			body.field ?? undefined,
		);
	}
	if (res.status === 429) {
		const { reason, message } = rateLimitMessage(body.reason);
		return new ConciergeApiError(
			429,
			"rate_limited",
			message,
			undefined,
			reason,
		);
	}
	if (res.status === 409) {
		return new ConciergeApiError(
			409,
			"already_submitted",
			"이미 피드백을 남기셨어요.",
		);
	}
	if (res.status === 404) {
		return new ConciergeApiError(
			404,
			"not_found",
			"요청 대상을 찾을 수 없어요.",
		);
	}
	return new ConciergeApiError(
		res.status || 503,
		"upstream_unavailable",
		"도서 추천 서버와 연결이 원활하지 않아요. 잠시 후 다시 시도해 주세요.",
	);
}

/**
 * S2. Request book recommendations (POST /api/v1/recommendations)
 * Sends the anonymous `X-Session-Id` used by the non-login rate limit.
 */
export async function fetchRecommendations(
	payload: RecommendationRequest,
	externalSignal?: AbortSignal,
): Promise<RecommendationResponse> {
	if (isConciergeMockMode()) {
		await new Promise((resolve) => setTimeout(resolve, 850));
		return getMockRecommendations(payload);
	}

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

	const onAbort = () => controller.abort();
	externalSignal?.addEventListener("abort", onAbort, { once: true });

	try {
		const res = await fetch(apiUrl("/api/v1/recommendations"), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Session-Id": getSessionId(),
			},
			body: JSON.stringify(toApiRecommendationRequest(payload)),
			signal: controller.signal,
		});

		if (!res.ok) {
			throw await parseErrorResponse(res);
		}

		return fromApiRecommendationResponse(await res.json());
	} catch (err) {
		if (err instanceof ConciergeApiError) {
			throw err;
		}
		if (err instanceof DOMException && err.name === "AbortError") {
			throw new ConciergeApiError(
				408,
				"timeout",
				"추천 응답이 평소보다 오래 걸리고 있어요. 다시 시도해 주세요.",
			);
		}
		throw new ConciergeApiError(
			503,
			"network",
			"네트워크 연결이 불안정해요. 잠시 후 다시 시도해 주세요.",
		);
	} finally {
		clearTimeout(timeoutId);
		externalSignal?.removeEventListener("abort", onAbort);
	}
}

/**
 * S2-1. Submit gender/age (+ optional email) that unlocks the blurred results
 * (POST /api/v1/recommendations/{requestId}/profile).
 */
export async function submitRecommendationProfile(
	payload: ProfileSubmitRequest,
): Promise<void> {
	if (isConciergeMockMode()) {
		await new Promise((resolve) => setTimeout(resolve, 400));
		return;
	}

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), 10000);

	try {
		const res = await fetch(
			apiUrl(
				`/api/v1/recommendations/${encodeURIComponent(payload.requestId)}/profile`,
			),
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(toApiProfileBody(payload)),
				signal: controller.signal,
			},
		);
		if (!res.ok) {
			throw await parseErrorResponse(res);
		}
	} catch (err) {
		if (err instanceof ConciergeApiError) throw err;
		throw new ConciergeApiError(
			503,
			"network",
			"네트워크 연결이 불안정해요. 잠시 후 다시 시도해 주세요.",
		);
	} finally {
		clearTimeout(timeoutId);
	}
}

/**
 * S4. Fetch library holdings & loan availability (GET /api/v1/books/{isbn}/libraries?region=)
 */
export async function fetchBookLibraries(
	isbn: string,
	regionCode: string,
): Promise<LibraryAvailabilityResponse> {
	if (isConciergeMockMode()) {
		await new Promise((resolve) => setTimeout(resolve, 350));
		return getMockLibraries(isbn, regionCode);
	}

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), 12000);

	try {
		const params = new URLSearchParams({ region: regionCode });
		const res = await fetch(
			apiUrl(
				`/api/v1/books/${encodeURIComponent(isbn)}/libraries?${params.toString()}`,
			),
			{ signal: controller.signal },
		);

		if (!res.ok) {
			return {
				status: "unavailable",
				baseDate: new Date().toISOString().slice(0, 10),
				libraries: [],
			};
		}

		return fromApiLibrariesResponse(await res.json());
	} catch {
		return {
			status: "unavailable",
			baseDate: new Date().toISOString().slice(0, 10),
			libraries: [],
		};
	} finally {
		clearTimeout(timeoutId);
	}
}

/**
 * S5. Submit per-book recommendation feedback (POST /api/v1/recommendations/{requestId}/feedback)
 * Returns 'submitted' on 200/204, 'already_submitted' on 409, or 'ignored' on 404.
 */
export async function submitFeedback(
	payload: FeedbackRequest,
): Promise<"submitted" | "already_submitted" | "ignored"> {
	if (isConciergeMockMode()) {
		await new Promise((resolve) => setTimeout(resolve, 180));
		return "submitted";
	}

	// BE stores one vote per book and no dislike reason, so the follow-up chip is not sent.
	if (payload.reasonChip) return "ignored";

	try {
		const { requestId, ...body } = toApiFeedbackBody(payload);
		const res = await fetch(
			apiUrl(
				`/api/v1/recommendations/${encodeURIComponent(requestId)}/feedback`,
			),
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(body),
			},
		);

		if (res.status === 204 || res.ok) return "submitted";
		if (res.status === 409) return "already_submitted";
		if (res.status === 404) return "ignored";
		throw await parseErrorResponse(res);
	} catch (err) {
		if (err instanceof ConciergeApiError && err.code === "already_submitted") {
			return "already_submitted";
		}
		throw err;
	}
}
