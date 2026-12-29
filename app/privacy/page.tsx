import BookokLegalFooter from "@widgets/bookok/BookokLegalFooter";
import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const EFFECTIVE_DATE = "2026년 12월 13일";

const CONSIGNEES = [
	{
		name: "Google Cloud / Firebase",
		task: "회원 인증(Firebase Auth), 서버·데이터베이스 운영 (국외 이전 포함)",
	},
	{
		name: "OpenAI, Inc.",
		task: "AI 사서·독서 성향 분석 및 맞춤형 도서 추천 처리 (국외 이전 포함)",
	},
	{
		name: "Google LLC (Gemini)",
		task: "도서 추천 알고리즘 및 텍스트 분석 처리 (국외 이전 포함)",
	},
	{
		name: "예스이십사(주) (YES24)",
		task: "도서 정보 검색 및 상세 정보 제공 연동",
	},
];

export const metadata: Metadata = {
	title: "개인정보 처리방침 | 북콕",
	description: "북콕(일반 앱) 개인정보 처리방침",
};

export default function PrivacyPage() {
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
					개인정보 처리방침
				</h1>
				<p className="text-gray-400 mb-12">시행일자: {EFFECTIVE_DATE}</p>

				<div className="prose prose-slate max-w-none space-y-10">
					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							1. 개인정보의 수집 항목 및 방법
						</h2>
						<p className="text-gray-600 leading-relaxed mb-3">
							&apos;북콕&apos;(이하 &apos;회사&apos;)은 소셜 로그인을 통한
							회원가입 및 독서 기록 서비스 제공을 위해 아래와 같은 개인정보를
							수집합니다. 본 서비스는 일반(성인) 독서인을 대상으로 하며, 만 14세
							미만 아동의 개인정보를 의도적으로 수집하지 않습니다.
						</p>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>
								<strong>소셜 로그인 (구글, 애플):</strong> 이메일 주소,
								이름(또는 닉네임), 프로필 이미지, 서비스 식별자(UID)
							</li>
							<li>
								<strong>서비스 이용 과정:</strong> 독서 기록(도서 정보, 읽은
								날짜, 평점, 서평), 관심 도서, AI 추천·사서 요청 내용, 서비스
								방문 기록, 기기 및 오류 로그 정보
							</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							2. 개인정보의 이용 목적
						</h2>
						<p className="text-gray-600 leading-relaxed mb-3">
							회사는 수집한 개인정보를 다음의 목적을 위해 활용합니다.
						</p>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>사용자 식별, 인증 및 회원 관리</li>
							<li>독서 기록 저장, 서재 및 독서 통계 제공</li>
							<li>AI를 활용한 맞춤형 도서 추천 및 AI 사서 기능 제공</li>
							<li>YES24 Open API를 통한 도서 정보 검색 및 상세 정보 제공</li>
							<li>서비스 안정성 확보, 오류 분석 및 신규 기능 개선</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							3. 개인정보의 제3자 제공 및 처리위탁 (국외 이전 포함)
						</h2>
						<p className="text-gray-600 leading-relaxed">
							회사는 법령에 근거가 있거나 이용자의 별도 동의가 있는 경우를
							제외하고 개인정보를 제3자에게 제공하지 않으며, 원활한 서비스
							제공을 위해 아래와 같이 외부 전문 업체에 개인정보 처리를 위탁하고
							있습니다. Google Cloud/Firebase, OpenAI, Google Gemini 처리
							과정에서 데이터가 해외 서버로 전송·저장될 수 있습니다.
						</p>
						<div className="mt-4 overflow-hidden border border-gray-100 rounded-xl">
							<table className="min-w-full divide-y divide-gray-100">
								<thead className="bg-gray-50">
									<tr>
										<th className="w-[38%] px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">
											수탁업체
										</th>
										<th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">
											위탁 업무 내용
										</th>
									</tr>
								</thead>
								<tbody className="bg-white divide-y divide-gray-100 text-sm">
									{CONSIGNEES.map((row) => (
										<tr key={row.name}>
											<td className="px-4 py-3 font-medium text-gray-800 align-top">
												{row.name}
											</td>
											<td className="px-4 py-3 text-gray-600 leading-relaxed">
												{row.task}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							3-1. 외부 쇼핑몰(예스24) 이동 안내
						</h2>
						<p className="text-gray-600 leading-relaxed">
							서비스 내 &quot;구매하기&quot; 버튼을 누르면 예스24 웹사이트로
							이동하며, 이후의 주문·결제 및 개인정보 처리에는 예스24의
							개인정보처리방침이 적용됩니다. 회사는 구매자의 주문·결제 정보를
							수집하거나 보관하지 않습니다. 해당 링크는 예스24 애드온 제휴
							링크로, 구매가 이루어지면 회사가 예스24로부터 일정 수수료를
							지급받을 수 있습니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							4. 개인정보의 보유 및 파기
						</h2>
						<p className="text-gray-600 leading-relaxed">
							이용자의 개인정보는 원칙적으로 개인정보의 수집 및 이용 목적이
							달성되면 지체 없이 파기하며, 회원 탈퇴의 경우 탈퇴 요청 후 7일간의
							유예 기간이 지난 뒤 관련 데이터를 영구 삭제합니다(유예 기간 내
							요청 철회·복구 가능). 전자적 파일 형태의 정보는 복구할 수 없는
							기술적 방법을 사용하여 영구 삭제합니다. 단, 관계법령에 의해 보존할
							필요가 있는 경우 해당 법령에서 정한 기간 동안 보관합니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							5. 이용자의 권리와 계정 삭제 방법
						</h2>
						<p className="text-gray-600 leading-relaxed mb-3">
							이용자는 언제든지 자신의 개인정보를 열람·정정·삭제 요청하거나
							처리정지를 요구할 수 있으며, 앱 내{" "}
							<strong>MY &gt; 계정 삭제(회원 탈퇴)</strong> 또는 아래 개인정보
							보호책임자 이메일을 통해 계정 및 관련 독서 기록의 삭제를 요청할 수
							있습니다.
						</p>
						<p className="text-gray-600 leading-relaxed">
							이메일로 삭제를 요청하시는 경우 가입한 계정 이메일 주소를 함께
							기재해 주시면 본인 확인 후 지체 없이 처리합니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							6. 개인정보 보호책임자 및 문의처
						</h2>
						<div className="rounded-xl bg-[#F9FAFB] p-5 text-sm leading-relaxed text-gray-700">
							<p>
								개인정보 처리에 관한 문의, 열람·정정·삭제 요청 및 불만 처리 등은
								아래 연락처로 문의해 주시기 바랍니다.
							</p>
							<ul className="mt-2 space-y-1">
								<li>상호: 북콕</li>
								<li>담당 부서: 서비스 운영팀</li>
								<li>개인정보 보호책임자: 이승준</li>
								<li>
									이메일:{" "}
									<a
										href="mailto:axw0208@gmail.com"
										className="font-semibold text-[#2E5A44] underline underline-offset-2"
									>
										axw0208@gmail.com
									</a>
								</li>
							</ul>
						</div>
					</section>

					<section className="border-t border-gray-100 pt-6 text-xs leading-relaxed text-gray-500">
						<p>
							본 개인정보 처리방침은 {EFFECTIVE_DATE}부터 시행됩니다. 법령·정책
							또는 보안 기술의 변경에 따라 내용이 추가·삭제·수정될 경우 서비스
							내 공지사항 또는 본 페이지를 통해 안내합니다.
						</p>
					</section>
				</div>
			</main>
			<BookokLegalFooter />
		</div>
	);
}
