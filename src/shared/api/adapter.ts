// FE ↔ bookok-api contract adapter (live mode only; mock mode keeps using FE models).
// Source of truth for the wire format: bookok-api `openapi.json` / docs/03-api-spec.md.

import type {
	AgeGroup,
	ClickEventPayload,
	FeedbackRequest,
	LibraryAvailabilityResponse,
	ProfileSubmitRequest,
	RecommendationRequest,
	RecommendationResponse,
	RecommendedBookItem,
} from "./types";

/* ───────────────────────── Request ───────────────────────── */

export interface ApiRecommendationRequest {
	concern: string;
}

// pending bookok-api: POST /recommendations takes `concern` only (ageGroup/kdc/pageRange dropped).
export function toApiRecommendationRequest(
	req: RecommendationRequest,
): ApiRecommendationRequest {
	return { concern: req.concern.trim() };
}

/**
 * FE age option → Data4Library age code (kept for the profile body).
 * 어린이=초등(8, 유아 제외), 청소년=14, 60대 이상=60.
 */
const AGE_CODE: Record<AgeGroup, string> = {
	child: "8",
	teen: "14",
	"20s": "20",
	"30s": "30",
	"40s": "40",
	"50s": "50",
	"60s_plus": "60",
};

export interface ApiProfileBody {
	gender: ProfileSubmitRequest["gender"];
	ageGroup: string;
	email?: string;
}

// pending bookok-api: POST /recommendations/{requestId}/profile (path not final).
export function toApiProfileBody(req: ProfileSubmitRequest): ApiProfileBody {
	const email = req.email?.trim();
	return {
		gender: req.gender,
		ageGroup: AGE_CODE[req.ageGroup],
		...(email ? { email } : {}),
	};
}

/* ───────────────────────── Response ───────────────────────── */

interface ApiRecommendItem {
	isbn: string;
	title: string;
	author: string;
	coverUrl: string;
	pages: number | null;
	reason: string;
	reasonType: "llm" | "template";
	buyUrl: string;
}

export interface ApiRecommendResponse {
	requestId: string;
	concernApplied: boolean;
	items: ApiRecommendItem[];
}

export function fromApiRecommendationResponse(
	res: ApiRecommendResponse,
): RecommendationResponse {
	const recommendations: RecommendedBookItem[] = (res.items ?? [])
		.slice(0, 3)
		.map((it, i) => ({
			rank: (i + 1) as 1 | 2 | 3,
			isbn: it.isbn,
			title: it.title,
			author: it.author,
			coverUrl: it.coverUrl,
			pageCount: it.pages ?? undefined,
			reason: it.reason,
			reasonType: it.reasonType,
			buyUrl: it.buyUrl,
		}));

	return {
		requestId: res.requestId,
		concernApplied: res.concernApplied,
		recommendations,
	};
}

/* ───────────────────────── Libraries ───────────────────────── */

interface ApiLibraryItem {
	name: string;
	address: string;
	homepage: string | null;
	latitude: number | null;
	longitude: number | null;
	/** true: 대출 가능, false: 대출 중, null: 이 도서관만 확인 실패(소장은 맞음) */
	loanAvailable: boolean | null;
}

export interface ApiLibrariesResponse {
	status: LibraryAvailabilityResponse["status"];
	baseDate: string;
	libraries: ApiLibraryItem[];
}

/** BE only lists libraries that hold the book, so every item has `hasBook: true`. */
export function fromApiLibrariesResponse(
	res: ApiLibrariesResponse,
): LibraryAvailabilityResponse {
	return {
		status: res.status,
		baseDate: res.baseDate,
		libraries: (res.libraries ?? []).map((lib) => ({
			libName: lib.name,
			address: lib.address,
			homepage: lib.homepage ?? undefined,
			hasBook: true,
			loanAvailable: lib.loanAvailable === true,
			unavailable: lib.loanAvailable == null,
			fallbackCoords:
				typeof lib.latitude === "number" && typeof lib.longitude === "number"
					? { lat: lib.latitude, lng: lib.longitude }
					: undefined,
		})),
	};
}

/* ───────────────────────── Engagement ───────────────────────── */

export function toApiFeedbackBody(payload: FeedbackRequest) {
	// `reasonChip` is not stored by BE, so it is not sent.
	return {
		requestId: payload.requestId,
		isbn: payload.isbn,
		vote: payload.feedback,
	};
}

/**
 * Only the YES24 purchase link is collected (BE `target: "buy"`).
 * Library homepage / directions clicks and e-book clicks are not collected.
 */
export function toApiClickBody(payload: ClickEventPayload) {
	if (payload.target !== "yes24_addon" || !payload.requestId) return null;
	return {
		requestId: payload.requestId,
		isbn: payload.isbn,
		target: "buy" as const,
	};
}
