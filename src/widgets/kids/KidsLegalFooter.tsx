import Link from "next/link";
import Yes24Attribution from "./Yes24Attribution";

/** 북콕 키즈 약관·개인정보 페이지 하단 공통 푸터 */
export default function KidsLegalFooter() {
	return (
		<footer className="bg-gray-50 border-t border-gray-100 py-10 px-6">
			<div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-gray-500">
				<div className="flex items-center gap-3">
					<Link
						href="/kids/"
						className="font-bold text-[#2E5A44] hover:underline no-underline"
					>
						BookOk Kids
					</Link>
					<span className="text-gray-300">|</span>
					<Link
						href="/kids/terms/"
						className="hover:text-[#01C54F] no-underline"
					>
						이용약관
					</Link>
					<span className="text-gray-300">|</span>
					<Link
						href="/kids/privacy/"
						className="hover:text-[#01C54F] no-underline"
					>
						개인정보처리방침
					</Link>
				</div>
				<p className="text-gray-400">
					상호명: 북콕 · 대표자: 이승준 · 문의: axw0208@gmail.com
				</p>
			</div>
			<Yes24Attribution className="mt-4" />
		</footer>
	);
}
