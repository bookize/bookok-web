import type { AdminReport, PostCategory } from "../api/client";

export const POST_CATEGORIES = [
	"유아동 독서 고민",
	"유아동 교육 고민",
	"자유게시판",
] as const satisfies readonly PostCategory[];

export const REPORT_STATUS: Record<
	AdminReport["status"],
	{ label: string; tone: "amber" | "green" | "gray" }
> = {
	pending: { label: "대기", tone: "amber" },
	resolved: { label: "처리됨", tone: "green" },
	rejected: { label: "반려", tone: "gray" },
};

export const REPORT_TYPE: Record<string, string> = {
	report: "신고",
	inquiry: "문의",
};

export const AUTH_PROVIDER: Record<string, string> = {
	google: "Google",
	apple: "Apple",
	kakao: "카카오",
	email: "이메일",
};

export const LITERACY_AREA: Record<string, string> = {
	vocabulary: "어휘",
	factual: "사실",
	inferential: "추론",
	critical: "비판",
};

export const gradeLabel = (grade: number | null) =>
	grade === null ? "학년 없음" : grade === 0 ? "유아" : `${grade}학년`;
