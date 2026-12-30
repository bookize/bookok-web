import BookokLegalFooter from "@widgets/bookok/BookokLegalFooter";
import {
	ArrowRight,
	BarChart3,
	BookOpen,
	MapPin,
	MessageCircle,
	Smartphone,
	Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const FEATURES = [
	{
		icon: MessageCircle,
		title: "AI 사서 대화형 도서 추천",
		description:
			"지금의 고민과 상황, 읽고 싶은 분위기를 편하게 말해 주세요. 목차와 내용까지 살펴 딱 맞는 책을 이유와 함께 추천해 드려요.",
	},
	{
		icon: BookOpen,
		title: "독서 기록장 & 나만의 서재",
		description:
			"읽은 책, 읽고 있는 책, 읽고 싶은 책을 간편하게 기록하고 평점과 서평을 한곳에 모아 관리할 수 있어요.",
	},
	{
		icon: BarChart3,
		title: "한눈에 보는 독서 통계",
		description:
			"월별·연간 독서량과 선호 분야 흐름을 정리해 나의 독서 취향이 어떻게 쌓여 가는지 보여드려요.",
	},
	{
		icon: MapPin,
		title: "주변 도서관 소장·대출 확인",
		description:
			"추천받은 책이 가까운 공공도서관에 있는지, 전일(어제) 기준 대출 가능 여부를 확인하고 도서관 홈페이지로 연결할 수 있어요.",
	},
];

const SERVICES = [
	{
		badge: "바로 체험",
		title: "AI 도서 추천 MVP",
		description:
			"로그인 없이 지금의 고민을 입력하고 맞춤 도서 추천과 주변 도서관 소장 정보를 바로 확인해 보세요.",
		href: "/recommend/",
		cta: "추천 받아보기",
		accent: "bg-[#2E5A44] text-white",
	},
	{
		badge: "어린이 · 학부모",
		title: "북콕 키즈",
		description:
			"우리 아이 맞춤 도서 추천부터 AI 문해력 진단, 4주 독서 플랜, 부모 커뮤니티까지 키즈 전용 서비스로 만나 보세요.",
		href: "/kids/",
		cta: "북콕 키즈 가기",
		accent: "bg-[#01C54F] text-white",
	},
];

export default function BookokLandingPage() {
	return (
		<div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A] flex flex-col">
			{/* Header */}
			<header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-gray-100">
				<div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
					<Link
						href="/"
						className="flex items-center gap-2.5 no-underline text-[#1A1A1A]"
					>
						<span className="relative w-8 h-8 rounded-xl bg-white border border-gray-100 shadow-xs p-1 flex items-center justify-center">
							<Image
								src="/images/logo_transparent_v2.png"
								alt="북콕 로고"
								width={24}
								height={24}
								className="object-contain"
								priority
							/>
						</span>
						<span className="font-extrabold text-lg tracking-tight text-[#2E5A44]">
							북콕
						</span>
					</Link>

					<nav className="flex items-center gap-5 text-sm font-semibold text-gray-600">
						<a
							href="#features"
							className="hidden sm:inline hover:text-[#2E5A44] transition-colors no-underline"
						>
							주요 기능
						</a>
						<Link
							href="/kids/"
							className="hover:text-[#01C54F] transition-colors no-underline"
						>
							키즈
						</Link>
						<Link
							href="/recommend/"
							className="inline-flex items-center gap-1.5 rounded-full bg-[#2E5A44] hover:bg-[#234736] text-white px-4 py-2 text-xs sm:text-sm font-bold transition-colors no-underline"
						>
							AI 추천
							<ArrowRight size={14} aria-hidden="true" />
						</Link>
					</nav>
				</div>
			</header>

			<main className="flex-1">
				{/* Hero */}
				<section className="relative overflow-hidden bg-gradient-to-b from-[#E8F0EC]/60 via-[#FDFDFD] to-[#FDFDFD] pt-16 pb-20 sm:pt-24 sm:pb-24 px-6">
					<div className="max-w-5xl mx-auto text-center">
						<div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0EC] text-[#2E5A44] px-3.5 py-1.5 text-xs font-bold mb-6">
							<Sparkles size={14} aria-hidden="true" />
							당신의 독서 에이전트
						</div>
						<h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A1A] leading-[1.2] mb-5">
							읽고 기록할수록
							<br />
							<span className="text-[#2E5A44]">나를 더 잘 아는</span> 독서
							플랫폼
						</h1>
						<p className="max-w-xl mx-auto text-base sm:text-lg text-gray-600 leading-relaxed mb-9">
							오늘의 취향과 고민에 꼭 맞는 책 추천부터 독서 기록, 통계, 주변
							도서관 소장 확인까지. 북콕 하나로 나만의 독서 루틴을 시작하세요.
						</p>

						<div className="flex flex-col sm:flex-row items-center justify-center gap-3">
							<Link
								href="/recommend/"
								className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-base px-7 py-4 shadow-sm transition-colors no-underline"
							>
								로그인 없이 AI 책 추천 받기
								<ArrowRight size={18} aria-hidden="true" />
							</Link>
							<Link
								href="/kids/"
								className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 text-[#1A1A1A] font-bold text-base px-7 py-4 transition-colors no-underline"
							>
								북콕 키즈 보러 가기
							</Link>
						</div>

						<p className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
							<Smartphone size={14} aria-hidden="true" />
							북콕 일반 앱 (iOS · Android) 정식 출시 준비 중
						</p>
					</div>
				</section>

				{/* Features */}
				<section id="features" className="py-16 sm:py-20 px-6 bg-white">
					<div className="max-w-5xl mx-auto">
						<div className="text-center mb-12">
							<p className="text-xs font-bold uppercase tracking-wider text-[#16A34A] mb-2">
								Core Features
							</p>
							<h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A]">
								독서의 시작부터 기록까지
							</h2>
						</div>

						<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
							{FEATURES.map((feature) => {
								const Icon = feature.icon;
								return (
									<div
										key={feature.title}
										className="rounded-2xl border border-gray-100 bg-[#FDFDFD] p-6 sm:p-7 hover:border-[#2E5A44]/20 transition-colors"
									>
										<div className="w-11 h-11 rounded-xl bg-[#E8F0EC] text-[#2E5A44] flex items-center justify-center mb-4">
											<Icon size={22} aria-hidden="true" />
										</div>
										<h3 className="text-lg font-bold text-[#1A1A1A] mb-2">
											{feature.title}
										</h3>
										<p className="text-sm text-gray-600 leading-relaxed">
											{feature.description}
										</p>
									</div>
								);
							})}
						</div>
					</div>
				</section>

				{/* Service Navigation */}
				<section className="py-16 sm:py-20 px-6 bg-[#F6F7F8]">
					<div className="max-w-5xl mx-auto">
						<div className="text-center mb-10">
							<h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A]">
								지금 이용할 수 있는 북콕 서비스
							</h2>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
							{SERVICES.map((svc) => (
								<div
									key={svc.href}
									className="rounded-3xl bg-white border border-gray-100 p-7 flex flex-col justify-between gap-6 shadow-xs"
								>
									<div>
										<span
											className={`inline-block rounded-full px-3 py-1 text-xs font-bold mb-4 ${svc.accent}`}
										>
											{svc.badge}
										</span>
										<h3 className="text-xl font-black text-[#1A1A1A] mb-2">
											{svc.title}
										</h3>
										<p className="text-sm text-gray-600 leading-relaxed">
											{svc.description}
										</p>
									</div>
									<Link
										href={svc.href}
										className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E5A44] hover:underline no-underline"
									>
										{svc.cta}
										<ArrowRight size={15} aria-hidden="true" />
									</Link>
								</div>
							))}
						</div>
					</div>
				</section>
			</main>

			<BookokLegalFooter />
		</div>
	);
}
