import BookokLandingPage from "@widgets/bookok/BookokLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "북콕 | 당신의 독서 에이전트",
	description:
		"오늘의 취향과 고민에 꼭 맞는 AI 도서 추천부터 독서 기록장, 독서 통계, 주변 도서관 소장 확인까지. 나만의 독서 플랫폼 북콕.",
};

export default function HomePage() {
	return <BookokLandingPage />;
}
