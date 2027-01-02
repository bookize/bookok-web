import BookokLegalFooter from "@widgets/bookok/BookokLegalFooter";
import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const EFFECTIVE_DATE = "2026년 12월 30일";
const CONTACT_EMAIL = "dltmdwns00@bookok.kr";

const CONSIGNEES = [
	{
		name: "Google Cloud / Firebase",
		task: "회원 인증(Firebase Auth), 서버·데이터베이스 운영 및 푸시 알림 발송 (국외 이전 포함)",
	},
	{
		name: "OpenAI, Inc.",
		task: "AI 사서·독서 성향/인사이트 분석 및 맞춤형 도서 추천 처리 (국외 이전 포함)",
	},
	{
		name: "Neon, Inc.",
		task: "비로그인 웹 도서 추천(/recommend) 데이터 저장·운영 (국외 이전 포함)",
	},
	{
		name: "Vercel Inc.",
		task: "웹 서비스(bookok.kr) 호스팅 및 콘텐츠 전송 (국외 이전 포함)",
	},
	{
		name: "예스이십사(주) (YES24)",
		task: "도서 정보 검색, 표지·상세 정보 제공 연동",
	},
	{
		name: "국립중앙도서관 (도서관 정보나루)",
		task: "주변 공공도서관 소장 현황 및 대출 가능 여부 조회 연동",
	},
];

const OVERSEAS_TRANSFERS = [
	{
		recipient: "Google Cloud / Firebase (Google LLC)",
		country: "미국 등 Google 글로벌 리전 (주요 서버: 서울)",
		items: "이메일, 인증 식별자(UID), 인증 제공자 정보, 푸시 토큰, 서비스 로그",
		method: "서비스 이용 시 네트워크(HTTPS)를 통한 실시간 전송·저장",
		retention:
			"회원 탈퇴 유예기간(7일) 경과 후 파기 시까지 (재시도 기록 완료 후 1일)",
	},
	{
		recipient: "OpenAI, Inc.",
		country: "미국",
		items:
			"추천 고민 문구, AI 사서 질문 및 최근 대화 내역(일시 전송), 독서 기록 요약(권수·평점·분야)",
		method: "AI 기능 요청 시 API(HTTPS)를 통한 실시간 전송",
		retention:
			"응답 생성 후 즉시 폐기 (단, OpenAI 오남용 감시 정책에 따라 최대 30일 보관 후 삭제)",
	},
	{
		recipient: "Neon, Inc.",
		country: "미국 등 Neon 클라우드 리전",
		items:
			"비로그인 웹 추천 고민 원문, 성별·연령대, 앱 출시 알림 이메일(선택), 피드백·클릭 기록",
		method: "웹 추천 이용 시 네트워크(HTTPS)를 통한 실시간 전송·저장",
		retention:
			"고민 원문·LLM 추천 이유는 90일 후 자동 삭제, 출시 알림 이메일은 안내 발송 완료 후 일괄 파기(익명 집계 항목은 비식별 보관)",
	},
	{
		recipient: "Vercel Inc.",
		country: "미국 등 Vercel 글로벌 엣지 리전",
		items: "웹 접속 로그(IP, 브라우저 정보, 요청 경로 등)",
		method: "웹 페이지 접속 시 네트워크(HTTPS)를 통한 실시간 전송",
		retention:
			"서비스 운영 및 보안·장애 분석 목적 달성 시까지 (제공자 로그 보관 정책에 따름)",
	},
];

const RETENTION_ROWS = [
	{
		item: "회원 계정, 독서 기록·목표, 온보딩 조건, 스크랩, 독자 리뷰, 자주 가는 도서관, 연구소 결과, 알림 설정·푸시 토큰, 문의 내역",
		period:
			"회원 탈퇴 요청 후 7일 유예기간 경과 시 영구 삭제 (유예 기간 내 철회·복구 가능)",
		note: "외부 계정 삭제 재시도 기록은 삭제 완료 후 1일 보관",
	},
	{
		item: "AI 사서 대화 메시지",
		period: "서버·기기 미저장 (화면 이탈·새 채팅 시 앱 내 기록 삭제)",
		note: "응답 생성 시 최근 대화만 OpenAI에 일시 전송. OpenAI는 최대 30일 보관 가능 (제3자 제공·국외 이전 항목 참조)",
	},
	{
		item: "비로그인 웹 추천(/recommend) 고민 원문 및 LLM 추천 이유",
		period: "수집일로부터 90일 후 자동 삭제",
		note: "익명 집계용 순위·피드백·클릭·성별·연령대는 비식별 상태로 보관",
	},
	{
		item: "비로그인 웹 추천 앱 출시 알림 이메일(선택)",
		period: "앱 출시 안내 발송 완료 후 일괄 파기",
		note: "출시 안내 외 다른 목적으로 사용하지 않음",
	},
	{
		item: "웹·앱 접속 기록 (통신비밀보호법)",
		period: "3개월",
		note: "법령상 보존 의무",
	},
	{
		item: "소비자 불만·분쟁처리 기록 / 표시·광고 기록 (전자상거래법, 해당 시)",
		period: "3년 / 6개월",
		note: "법령상 보존 의무",
	},
];

const REMEDY_AGENCIES = [
	{
		name: "개인정보분쟁조정위원회",
		tel: "1833-6972",
		url: "https://www.kopico.go.kr",
	},
	{
		name: "개인정보침해신고센터 (KISA)",
		tel: "118",
		url: "https://privacy.kisa.or.kr",
	},
	{ name: "대검찰청 사이버수사과", tel: "1301", url: "https://www.spo.go.kr" },
	{ name: "경찰청 사이버수사국", tel: "182", url: "https://ecrm.police.go.kr" },
];

export const metadata: Metadata = {
	title: "개인정보 처리방침 | 북콕",
	description: "북콕(일반 앱 및 웹 도서 추천) 개인정보 처리방침",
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
							&apos;북콕&apos;(이하 &apos;회사&apos;)은 일반(성인) 앱 및 웹 도서
							추천 서비스(<code>bookok.kr/recommend</code>) 제공을 위해 아래와
							같이 필요한 최소한의 개인정보를 수집합니다.
						</p>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>
								<strong>소셜 로그인 (구글, 애플, 카카오):</strong> Firebase
								Auth를 통해 이메일 주소, 서비스 식별자(UID), 인증 제공자 정보,
								제공자별 기본 프로필(이름·프로필 이미지 등)을 처리합니다.{" "}
								<span className="font-semibold text-gray-800">
									회사의 서비스 데이터베이스에는 이메일·이름·프로필 이미지를
									저장하지 않으며,
								</span>{" "}
								식별자(Firebase UID), 닉네임, 인증 제공자, 약관 동의 이력만 최소
								보관합니다.
							</li>
							<li>
								<strong>일반 앱(북콕) 서비스 이용:</strong> 독서 기록(ISBN, 직접
								입력 도서 제목·저자·카테고리, 읽은 날짜, 평점, 후기), 연간 독서
								목표, 온보딩·추천 기본 조건(연령대, 관심 분야 최대 3개, 선호
								분량), 스크랩(찜한 도서), 공개 독자 리뷰(평점, 서평, 작성
								닉네임), 자주 가는 도서관(최대 3곳), 독서 연구소(주간 챌린지
								진행 집계, 독서 성향 테스트·미니 진단 응답 및 결과), 알림
								설정·푸시 토큰(FCM/APNs)·알림 내역, 문의하기 내용, 기기 및 오류
								로그
							</li>
							<li>
								<strong>비로그인 웹 도서 추천(/recommend):</strong> 고민 원문,
								성별·연령대, 앱 출시 알림 이메일(선택 입력 시), 추천 피드백 및
								구매 클릭 기록, 호출 제한용 익명 세션 식별자(
								<code>X-Session-Id</code>, 서버 미저장)
							</li>
							<li>
								<strong>AI 사서 대화:</strong> 대화 내용은{" "}
								<span className="font-semibold text-gray-800">
									서버 및 기기에 저장하지 않으며
								</span>
								, 채팅 화면을 나가거나 새 채팅을 시작하면 앱 내 대화 기록이
								삭제됩니다. 다만 답변 생성을 위해 최근 대화 내역이 API 요청으로
								일시 전송되며, OpenAI는 오남용 감시 정책에 따라 이 내용을 최대
								30일 보관할 수 있습니다.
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
							<li>
								사용자 식별, 소셜 로그인 인증 및 회원 관리(탈퇴·복구 포함)
							</li>
							<li>
								독서 기록 저장, 내 서재·캘린더, 연간 목표 및 독서 통계 제공
							</li>
							<li>
								온보딩 조건·독서 기록 기반 맞춤형 도서 추천, AI 사서 상담 및 AI
								독서 인사이트 제공
							</li>
							<li>
								독서 연구소(주간 챌린지, 독서 성향 테스트, 미니 진단) 제공
							</li>
							<li>
								YES24 Open API를 통한 도서 정보 검색·상세 제공 및 정보나루 API를
								통한 주변 도서관 소장·대출 가능 여부 조회
							</li>
							<li>
								독서 리마인더 푸시 알림 발송, 문의 응대, 웹 추천 이용자 대상 앱
								출시 안내 이메일 발송(선택 동의 시)
							</li>
							<li>
								부정 이용 방지(호출 제한), 서비스 안정성 확보 및 오류 분석
							</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							3. 개인정보의 제3자 제공 및 처리위탁
						</h2>
						<p className="text-gray-600 leading-relaxed">
							회사는 법령에 근거가 있거나 이용자의 별도 동의가 있는 경우를
							제외하고 개인정보를 제3자에게 제공하지 않으며, 원활한 서비스
							제공을 위해 아래와 같이 외부 전문 업체에 개인정보 처리를 위탁하고
							있습니다.
						</p>
						<div className="mt-4 overflow-x-auto border border-gray-100 rounded-xl">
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
							3-1. 개인정보의 국외 이전 (개인정보 보호법 제28조의8)
						</h2>
						<p className="text-gray-600 leading-relaxed">
							회사는 인증·호스팅 및 AI 기능 제공을 위해 아래와 같이 개인정보를
							국외로 이전하고 있습니다. 이용자는 AI 기능 미이용 또는 회원 탈퇴,
							아래 보호책임자 이메일을 통한 요청으로 국외 이전을 거부할 수
							있으며, 거부 시 해당 기능(로그인 또는 AI 추천·사서·인사이트)의
							이용이 제한될 수 있습니다.
						</p>
						<div className="mt-4 overflow-x-auto border border-gray-100 rounded-xl">
							<table className="min-w-full divide-y divide-gray-100 text-sm">
								<thead className="bg-gray-50">
									<tr>
										<th className="px-4 py-3 text-left text-xs font-bold text-gray-500">
											이전받는 자
										</th>
										<th className="px-4 py-3 text-left text-xs font-bold text-gray-500">
											이전 국가
										</th>
										<th className="px-4 py-3 text-left text-xs font-bold text-gray-500">
											이전 항목
										</th>
										<th className="px-4 py-3 text-left text-xs font-bold text-gray-500">
											일시 및 방법
										</th>
										<th className="px-4 py-3 text-left text-xs font-bold text-gray-500">
											보유 및 이용 기간
										</th>
									</tr>
								</thead>
								<tbody className="bg-white divide-y divide-gray-100">
									{OVERSEAS_TRANSFERS.map((row) => (
										<tr key={row.recipient}>
											<td className="px-4 py-3 font-medium text-gray-800 align-top">
												{row.recipient}
											</td>
											<td className="px-4 py-3 text-gray-600 align-top">
												{row.country}
											</td>
											<td className="px-4 py-3 text-gray-600 align-top">
												{row.items}
											</td>
											<td className="px-4 py-3 text-gray-600 align-top">
												{row.method}
											</td>
											<td className="px-4 py-3 text-gray-600 align-top">
												{row.retention}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							3-2. 외부 쇼핑몰(예스24) 이동 및 제휴 링크 안내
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
						<p className="text-gray-600 leading-relaxed mb-4">
							회사는 원칙적으로 수집 및 이용 목적이 달성되면 지체 없이 파기하며,
							전자적 파일 형태의 정보는 복구할 수 없는 기술적 방법으로 영구
							삭제합니다. 항목별 보유 기간은 아래와 같습니다.
						</p>
						<div className="overflow-x-auto border border-gray-100 rounded-xl">
							<table className="min-w-full divide-y divide-gray-100 text-sm">
								<thead className="bg-gray-50">
									<tr>
										<th className="w-[42%] px-4 py-3 text-left text-xs font-bold text-gray-500">
											구분 / 항목
										</th>
										<th className="px-4 py-3 text-left text-xs font-bold text-gray-500">
											보유·파기 기간
										</th>
										<th className="px-4 py-3 text-left text-xs font-bold text-gray-500">
											비고
										</th>
									</tr>
								</thead>
								<tbody className="bg-white divide-y divide-gray-100">
									{RETENTION_ROWS.map((row) => (
										<tr key={row.item}>
											<td className="px-4 py-3 font-medium text-gray-800 align-top">
												{row.item}
											</td>
											<td className="px-4 py-3 text-gray-600 align-top">
												{row.period}
											</td>
											<td className="px-4 py-3 text-gray-500 align-top">
												{row.note}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							5. 만 14세 미만 아동의 개인정보 처리
						</h2>
						<p className="text-gray-600 leading-relaxed">
							본 서비스(일반 앱 및 <code>/recommend</code>)는 만 14세 이상
							이용자를 대상으로 하며, 만 14세 미만 아동의 개인정보를 의도적으로
							수집하지 않습니다. 비로그인 웹 추천에서는 고민 전송 전 만 14세
							이상 확인 절차를 거치며, 만 14세 미만 아동은 법정대리인(보호자)과
							함께{" "}
							<Link
								href="/kids/"
								className="font-semibold text-[#2E5A44] underline underline-offset-2"
							>
								북콕 키즈
							</Link>
							를 이용해 주시기 바랍니다.
						</p>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							6. 자동 수집 장치(쿠키·로컬 스토리지·익명 세션 ID·GTM) 및 거부
							방법
						</h2>
						<p className="text-gray-600 leading-relaxed mb-3">
							회사는 서비스의 안정적 운영과 호출 제한(어뷰징 방지)을 위해
							브라우저·앱의 로컬 저장소(Local Storage 등)를 사용합니다. 웹 추천
							요청 시 브라우저 로컬 저장소의 익명 세션 식별자(
							<code>bookok_session_id</code>)를 <code>X-Session-Id</code> 헤더로
							전송하며, 해당 식별자는 개인을 직접 식별하지 않고 서버에 저장되지
							않습니다.
						</p>
						<ul className="list-disc pl-5 space-y-2 text-gray-600">
							<li>
								<strong>Google Tag Manager (GTM) 및 쿠키:</strong> 운영 환경에서
								GTM(<code>NEXT_PUBLIC_GTM_ID</code>)이 활성화된 경우{" "}
								<code>/admin</code>을 제외한 웹 페이지에서 개인정보 키를 제외한
								비식별 이용 통계 이벤트를 수집할 수 있습니다.
							</li>
							<li>
								<strong>거부 방법:</strong> 이용자는 브라우저 설정에서
								쿠키·사이트 데이터 차단/삭제, 광고·추적 차단 설정 또는 기기 OS의
								앱 저장소 삭제를 통해 저장·수집을 거부하거나 초기화할 수
								있습니다.
							</li>
							<li>
								저장을 거부할 경우 일부 추천 설정 유지 등이 제한될 수 있습니다.
							</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							7. 이용자의 권리와 삭제 요청 방법
						</h2>
						<p className="text-gray-600 leading-relaxed mb-3">
							이용자는 언제든지 자신의 개인정보를 열람·정정·삭제 요청하거나
							처리정지를 요구할 수 있으며, 회원은 앱 내{" "}
							<strong>MY &gt; 계정 삭제(회원 탈퇴)</strong> 또는 아래 개인정보
							보호책임자 이메일을 통해 계정 및 관련 독서 기록의 삭제를 요청할 수
							있습니다. 탈퇴 요청 후 7일 이내에는 동일 계정으로 복구할 수
							있습니다.
						</p>
						<ul className="list-disc pl-5 space-y-2 text-gray-600 mb-3">
							<li>
								<strong>회원 계정 삭제 요청:</strong> 이메일로 요청하시는 경우
								가입한 계정 이메일 주소를 함께 기재해 주시면 본인 확인 후 지체
								없이 처리합니다.
							</li>
							<li>
								<strong>
									비로그인 웹 추천(/recommend) 이용자 — 출시 알림 이메일 삭제:
								</strong>{" "}
								입력한 이메일 주소를 기재해{" "}
								<a
									href={`mailto:${CONTACT_EMAIL}`}
									className="font-semibold text-[#2E5A44] underline underline-offset-2"
								>
									{CONTACT_EMAIL}
								</a>
								로 요청하시면 확인 후 지체 없이 파기합니다.
							</li>
							<li>
								<strong>
									비로그인 웹 추천(/recommend) 이용자 — 고민 원문·추천 기록 조기
									삭제:
								</strong>{" "}
								추천을 받은 대략적 일시와 고민 문구 일부를 기재해{" "}
								<a
									href={`mailto:${CONTACT_EMAIL}`}
									className="font-semibold text-[#2E5A44] underline underline-offset-2"
								>
									{CONTACT_EMAIL}
								</a>
								로 요청하시면 확인 후 지체 없이 삭제합니다(별도 요청이 없어도
								수집일로부터 90일 경과 시 자동 삭제).
							</li>
						</ul>
					</section>

					<section>
						<h2 className="text-xl font-bold text-[#2E5A44] mb-4">
							8. 개인정보 보호책임자 및 권익침해 구제 방법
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
										href={`mailto:${CONTACT_EMAIL}`}
										className="font-semibold text-[#2E5A44] underline underline-offset-2"
									>
										{CONTACT_EMAIL}
									</a>
								</li>
							</ul>
						</div>
						<p className="mt-4 text-sm text-gray-600 leading-relaxed">
							개인정보 침해에 대한 신고나 상담이 필요하신 경우에는 아래 기관에
							문의하실 수 있습니다.
						</p>
						<ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-gray-600">
							{REMEDY_AGENCIES.map((agency) => (
								<li key={agency.name}>
									{agency.name}: 국번없이 {agency.tel} (
									<a
										href={agency.url}
										target="_blank"
										rel="noopener noreferrer"
										className="underline underline-offset-2 hover:text-[#2E5A44]"
									>
										{agency.url}
									</a>
									)
								</li>
							))}
						</ul>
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
