import BookokLegalFooter from "@widgets/bookok/BookokLegalFooter";
import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const EFFECTIVE_DATE = "2026년 12월 30일";

export const metadata: Metadata = {
	title: "서비스 이용약관 | 북콕",
	description: "북콕(일반 앱) 서비스 이용약관",
};

export default function TermsPage() {
	return (
		<div className="min-h-screen bg-[#FDFDFD] flex flex-col">
			<main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 lg:py-20">
				<Link
					href="/"
					className="inline-flex items-center gap-2 text-gray-400 hover:text-[#2E5A44] font-bold mb-8 transition-colors group no-underline"
				>
					<ChevronLeft
						size={20}
						className="group-hover:-translate-x-1 transition-transform"
						aria-hidden="true"
					/>
					북콕 홈으로 돌아가기
				</Link>

				<h1 className="text-3xl font-black text-gray-900 mb-2">
					서비스 이용약관
				</h1>
				<p className="text-gray-400 mb-12">시행일자: {EFFECTIVE_DATE}</p>

				<div className="prose prose-slate max-w-none space-y-10">
					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제1조 (목적)
						</h2>
						<p className="text-gray-600 leading-relaxed">
							본 약관은 &apos;북콕&apos;(이하 &apos;회사&apos;)이 제공하는 독서
							기록, 통계 및 AI 도서 추천 서비스(이하 &apos;서비스&apos;)의
							이용과 관련하여 회사와 회원 간의 권리, 의무 및 책임사항을 규정함을
							목적으로 합니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제2조 (용어의 정의)
						</h2>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>
								&apos;회원&apos;이라 함은 소셜 계정 연동을 통해 서비스에
								가입하여 본 약관에 동의한 이용자를 말합니다.
							</li>
							<li>
								&apos;독서 기록&apos;이라 함은 회원이 서비스에 저장한 도서 정보,
								읽은 날짜, 평점, 서평 등의 데이터를 말합니다.
							</li>
							<li>
								&apos;AI 추천 결과&apos;라 함은 인공지능 기술을 활용하여
								사용자의 요청이나 독서 데이터를 바탕으로 생성된 추천 및 분석
								결과를 말합니다.
							</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제3조 (이용계약 체결)
						</h2>
						<p className="text-gray-600 leading-relaxed">
							이용계약은 회원이 본 약관 및 개인정보 처리방침에 동의하고, 구글
							또는 애플 등 소셜 로그인 계정을 통한 가입 신청에 대하여 회사가
							승낙함으로써 체결됩니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제4조 (서비스의 내용 및 외부 API 활용)
						</h2>
						<p className="text-gray-600 leading-relaxed mb-3">
							회사는 회원에게 다음과 같은 서비스를 제공합니다.
						</p>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>
								도서 검색 및 상세 정보 조회 (YES24 API 활용, 도서 정보 제공:
								예스24)
							</li>
							<li>
								독서 기록 저장, 서재 관리 및 연·월·카테고리별 독서 통계 제공
							</li>
							<li>
								맞춤형 도서 추천 및 AI 사서 기능 제공 (OpenAI, Gemini API 활용)
							</li>
						</ul>
						<p className="mt-4 text-sm text-gray-500">
							※ AI 추천 및 분석 결과는 알고리즘에 따라 생성되며, 정보
							참고용으로만 제공됩니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제4조의2 (외부 쇼핑몰 연결 및 제휴 링크 안내)
						</h2>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>
								서비스는 도서 상세 화면 등에서 예스24(예스이십사(주))의 해당
								도서 상품 상세페이지로 연결되는 링크를 제공합니다.
							</li>
							<li>
								해당 링크는 예스24 애드온 제휴 링크로, 회원이 링크를 통해
								예스24에서 주문하는 경우 회사가 예스24로부터 일정 수수료를
								지급받을 수 있습니다.
							</li>
							<li>
								구매 및 결제는 예스24의 서비스 이용약관과 정책에 따라 예스24에서
								이루어지며, 상품 정보·가격·재고·배송·교환·환불 등에 관한 책임은
								예스24에 있습니다. 회사는 회원의 주문·결제 정보를 수집하거나
								보관하지 않습니다.
							</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제5조 (회원의 의무)
						</h2>
						<p className="text-gray-600 leading-relaxed mb-3">
							회원은 서비스 이용 시 다음 행위를 하여서는 안 됩니다.
						</p>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>타인의 소셜 계정 정보를 도용하는 행위</li>
							<li>
								회사가 제공하는 정보를 무단으로 복제, 배포 또는 상업적으로
								이용하는 행위
							</li>
							<li>
								자동화된 수단 등을 이용해 서비스 운영을 방해하거나 회사의 명예를
								손상시키는 행위
							</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제6조 (회원 탈퇴 및 데이터 삭제)
						</h2>
						<p className="text-gray-600 leading-relaxed">
							회원은 언제든지 앱 내 계정 삭제 기능 또는 이메일 요청을 통해
							이용계약을 해지(회원 탈퇴)할 수 있습니다. 탈퇴 요청 후 7일간의
							유예 기간 동안은 계정을 복구할 수 있으며, 유예 기간이 경과하면
							관련 법령에 따라 보존해야 하는 정보를 제외하고 회원의 개인정보 및
							독서 기록은 영구 삭제됩니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제7조 (면책조항)
						</h2>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>
								회사는 천재지변, 기간통신사업자의 서비스 중단 등 불가항력으로
								인하여 서비스를 제공할 수 없는 경우에는 책임을 지지 않습니다.
							</li>
							<li>
								회사는 외부 API(YES24, OpenAI, Gemini)의 오류나 일시적 중단으로
								인한 결과에 대해 책임을 지지 않습니다.
							</li>
							<li>
								회원은 AI가 생성한 추천·분석 결과를 참고 자료로 활용하며, 이에
								기반한 판단의 책임은 회원 본인에게 있습니다.
							</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제8조 (준거법 및 재판관할)
						</h2>
						<p className="text-gray-600 leading-relaxed">
							본 약관의 해석 및 회사와 회원 간의 분쟁에 대해서는 대한민국 법령을
							준거법으로 하며, 관할 법원은 민사소송법에 따릅니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							제9조 (문의처)
						</h2>
						<div className="rounded-xl bg-[#F9FAFB] p-5 text-sm leading-relaxed text-gray-700">
							<ul className="space-y-1">
								<li>상호명: 북콕</li>
								<li>대표자: 이승준</li>
								<li>
									이메일:{" "}
									<a
										href="mailto:dltmdwns00@bookok.kr"
										className="font-semibold text-[#2E5A44] underline underline-offset-2"
									>
										dltmdwns00@bookok.kr
									</a>
								</li>
							</ul>
						</div>
					</section>
				</div>
			</main>
			<BookokLegalFooter />
		</div>
	);
}
