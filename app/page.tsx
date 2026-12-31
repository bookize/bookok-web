import BookokLandingPage from "@widgets/bookok/BookokLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "북콕 | 당신의 AI 독서 에이전트",
	description:
		"오늘의 취향과 고민에 꼭 맞는 AI 도서 추천부터 독서 기록장, 자동 독서 리포트, 독서 성향 테스트, 주변 도서관 소장 확인까지. 나만의 독서 플랫폼 북콕.",
	openGraph: {
		title: "북콕 (Book,ok) | 당신의 AI 독서 에이전트",
		description:
			"고민에 꼭 맞는 실존 도서 추천, 자동 독서 리포트, 주변 공공도서관 소장·대출 확인까지 한 곳에서.",
		type: "website",
		locale: "ko_KR",
		siteName: "Book,ok",
	},
};

export default function HomePage() {
	return <BookokLandingPage />;
}
