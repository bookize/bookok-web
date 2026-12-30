import Yes24Attribution from "@widgets/kids/Yes24Attribution";
import Link from "next/link";

/** 일반 북콕(Bookok) 랜딩·약관·개인정보 페이지 하단 공통 푸터 */
export default function BookokLegalFooter() {
	return (
		<footer className="bg-gray-50 border-t border-gray-100 py-10 px-6">
			<div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-gray-500">
				<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
					<Link
						href="/"
						className="font-bold text-[#2E5A44] hover:underline no-underline"
					>
						북콕
					</Link>
					<span className="text-gray-300">|</span>
					<Link
						href="/recommend/"
						className="hover:text-[#01C54F] no-underline"
					>
						AI 도서 추천
					</Link>
					<span className="text-gray-300">|</span>
					<Link href="/kids/" className="hover:text-[#01C54F] no-underline">
						북콕 키즈
					</Link>
					<span className="text-gray-300">|</span>
					<Link href="/terms/" className="hover:text-[#01C54F] no-underline">
						이용약관
					</Link>
					<span className="text-gray-300">|</span>
					<Link
						href="/privacy/"
						className="hover:text-[#01C54F] no-underline font-semibold text-gray-700"
					>
						개인정보처리방침
					</Link>
				</div>
				<p className="text-gray-400">
					상호명: 북콕 · 대표자: 이승준 · 문의:{" "}
					<a
						href="mailto:dltmdwns00@bookok.kr"
						className="hover:text-[#2E5A44] underline underline-offset-2"
					>
						dltmdwns00@bookok.kr
					</a>
				</p>
			</div>
			<Yes24Attribution className="mt-4" />
		</footer>
	);
}
