import KidsLandingPage from "@widgets/kids/KidsLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "북콕 키즈 | 우리 아이 맞춤 독서 플랫폼",
	description:
		"도서관 사서 추천 필독서부터 AI 독서 성향 진단, 24시간 AI 사서까지. 우리 아이 평생 문해력을 키우는 AI 맞춤 독서 플랫폼.",
};

export default function KidsPage() {
	return <KidsLandingPage />;
}
