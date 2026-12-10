// FE ↔ bookok-api contract adapter (live mode only; mock mode keeps using FE models).
// Source of truth for the wire format: bookok-api `openapi.json` / docs/03-api-spec.md.

import type {
  AgeGroup,
  ClickEventPayload,
  FeedbackRequest,
  LibraryAvailabilityResponse,
  PageRange,
  RecommendationRequest,
  RecommendationResponse,
  RecommendedBookItem,
  RelaxSuggestion,
} from "./types";

/* ───────────────────────── Request ───────────────────────── */

/**
 * FE age option → Data4Library age code.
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

/** FE category id → KDC main class (0~9). Several categories share one class. */
const CATEGORY_KDC: Record<string, string> = {
  novel: "8",
  essay: "8",
  humanities: "1",
  history: "9",
  society: "3",
  economy: "3",
  self_dev: "1",
  psychology: "1",
  science: "4",
  it: "5",
  art: "6",
  health: "5",
};

const MAX_KDC = 3;

export interface ApiRecommendationRequest {
  ageGroup: string;
  kdc: string[];
  pageRange: RecommendationRequest["pageRange"];
  concern: string;
}

export function toApiRecommendationRequest(req: RecommendationRequest): ApiRecommendationRequest {
  // BE rejects duplicate KDC codes, so de-duplicate while keeping the user's order.
  const kdc = Array.from(
    new Set(req.categories.map((id) => CATEGORY_KDC[id]).filter((c): c is string => Boolean(c)))
  ).slice(0, MAX_KDC);

  return {
    ageGroup: AGE_CODE[req.ageGroup],
    kdc,
    pageRange: req.pageRange,
    concern: req.concern.trim(),
    // `region` is intentionally not sent: BE only needs it for /libraries.
  };
}

/** BE field names → FE form field names (used for inline server-side errors). */
const FIELD_ALIAS: Record<string, string> = { kdc: "categories" };

export function toFormField(apiField?: string | null): string | undefined {
  if (!apiField) return undefined;
  return FIELD_ALIAS[apiField] ?? apiField;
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

interface ApiRelaxSuggestion {
  field: string;
  value: string;
  extraCount: number;
}

export interface ApiRecommendResponse {
  requestId: string;
  concernApplied: boolean;
  items: ApiRecommendItem[];
  relaxSuggestions?: ApiRelaxSuggestion[];
}

const PAGE_RANGE_LABEL: Record<PageRange, string> = {
  "0-200": "200쪽 이하",
  "201-350": "200~350쪽",
  "351+": "350쪽 이상",
  any: "분량 상관없이",
};

// shortcut: only `pageRange` suggestions are mapped; BE does not emit any yet (always []).
// Add other fields here once bookok-api documents them.
function fromApiRelaxSuggestion(s: ApiRelaxSuggestion): RelaxSuggestion | null {
  if (s.field === "pageRange" && Object.hasOwn(PAGE_RANGE_LABEL, s.value)) {
    const value = s.value as PageRange;
    return { label: `${PAGE_RANGE_LABEL[value]} 보기 (+${s.extraCount}권)`, patch: { pageRange: value } };
  }
  return null;
}

export function fromApiRecommendationResponse(res: ApiRecommendResponse): RecommendationResponse {
  const recommendations: RecommendedBookItem[] = (res.items ?? []).slice(0, 3).map((it, i) => ({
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
    relaxSuggestions: (res.relaxSuggestions ?? [])
      .map(fromApiRelaxSuggestion)
      .filter((s): s is RelaxSuggestion => s !== null),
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
export function fromApiLibrariesResponse(res: ApiLibrariesResponse): LibraryAvailabilityResponse {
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
  return { requestId: payload.requestId, isbn: payload.isbn, vote: payload.feedback };
}

/**
 * Only the YES24 purchase link is collected (BE `target: "buy"`).
 * Library homepage / directions clicks and e-book clicks are not collected.
 */
export function toApiClickBody(payload: ClickEventPayload) {
  if (payload.target !== "yes24_addon" || !payload.requestId) return null;
  return { requestId: payload.requestId, isbn: payload.isbn, target: "buy" as const };
}
