// API & Domain Contract Types for Book,ok Adult Book Concierge (/recommend)

export type AgeGroup = "child" | "teen" | "20s" | "30s" | "40s" | "50s" | "60s_plus";

export type PageRange = "0-200" | "201-350" | "351+" | "any";

export type FeedbackValue = "like" | "already_read" | "dislike";

export interface RegionSelection {
  regionCode: string;
  subRegionCode: string; // 5-digit Data4Library dtl_region code
  label: string;         // e.g., "서울 강남구"
  coords?: { lat: number; lng: number };
}

export interface RecommendationRequest {
  ageGroup: AgeGroup;
  categories: string[]; // 1~3 category IDs (Figma 12 categories)
  pageRange: PageRange;
  concern: string;      // 10~500 characters
  region?: string;      // optional 5-digit dtl_region code (never persisted)
}

export interface RelaxSuggestion {
  label: string;
  patch: Partial<RecommendationRequest>;
}

export interface RecommendedBookItem {
  rank: 1 | 2 | 3;
  isbn: string; // ISBN13
  title: string;
  author: string;
  coverUrl: string;
  pageCount?: number;
  reason: string;
  reasonType: "llm" | "template";
  buyUrl: string;
}

export interface RecommendationResponse {
  requestId: string;
  concernApplied: boolean;
  recommendations: RecommendedBookItem[];
  relaxSuggestions?: RelaxSuggestion[];
}

export interface LibraryItem {
  libCode?: string;
  libName: string;
  address: string;
  homepage?: string;
  tel?: string;
  operatingTime?: string;
  closed?: string;
  hasBook: boolean;
  loanAvailable: boolean;
  unavailable?: boolean;
  // bookok-api latitude/longitude, used for the directions link
  fallbackCoords?: { lat: number; lng: number };
}

export interface LibraryAvailabilityResponse {
  status: "ok" | "none" | "unavailable";
  baseDate: string; // YYYY-MM-DD (typically yesterday)
  libraries: LibraryItem[];
}

export interface FeedbackRequest {
  requestId: string;
  isbn: string;
  feedback: FeedbackValue;
  reasonChip?: string;
}

export interface ClickEventPayload {
  requestId?: string;
  isbn: string;
  target: "yes24_addon" | "library_homepage" | "library_directions";
  libName?: string;
}

export type ApiErrorCode =
  | "invalid_input"
  | "rate_limited"
  | "upstream_unavailable"
  | "not_found"
  | "already_submitted"
  | "timeout"
  | "network";

export class ConciergeApiError extends Error {
  status: number;
  code: ApiErrorCode;
  field?: string;

  constructor(status: number, code: ApiErrorCode, message: string, field?: string) {
    super(message);
    this.status = status;
    this.code = code;
    this.field = field;
    this.name = "ConciergeApiError";
  }
}
