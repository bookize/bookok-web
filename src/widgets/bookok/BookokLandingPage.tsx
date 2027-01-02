"use client";

import { trackEvent } from "@shared/lib/analytics";
import Yes24Attribution from "@widgets/kids/Yes24Attribution";
import {
	ArrowRight,
	BarChart3,
	BookOpen,
	Check,
	CheckCircle2,
	MapPin,
	MessageCircle,
	Smartphone,
	Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import QuickReadingTasteWidget from "./QuickReadingTasteWidget";

const MobileMockup = ({
	src,
	alt,
	size = "default",
	priority = false,
}: {
	src: string;
	alt: string;
	size?: "default" | "compact";
	priority?: boolean;
}) => {
	const frameSizeClass =
		size === "compact"
			? "border-[8px] sm:border-[10px] rounded-[2.2rem] sm:rounded-[2.5rem] h-[430px] sm:h-[470px] w-[205px] sm:w-[225px]"
			: "border-[10px] sm:border-[12px] rounded-[2.5rem] sm:rounded-[3rem] h-[480px] sm:h-[580px] w-[230px] sm:w-[280px]";
	const islandSizeClass =
		size === "compact"
			? "top-[7px] sm:top-[8px] h-[12px] sm:h-[14px] w-[52px] sm:w-[60px]"
			: "top-[9px] sm:top-[11px] h-[14px] sm:h-[17px] w-[62px] sm:w-[76px]";
	const screenRadiusClass =
		size === "compact"
			? "rounded-[1.65rem] sm:rounded-[1.9rem]"
			: "rounded-[1.85rem] sm:rounded-[2.25rem]";

	return (
		<div
			className={`relative mx-auto border-slate-900 bg-slate-900 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.16)] transition-all duration-700 hover:scale-[1.03] hover:shadow-[0_30px_60px_-10px_rgba(1,197,79,0.18)] group ${frameSizeClass}`}
		>
			{/* iPhone 14 Pro Dynamic Island */}
			<div
				aria-hidden="true"
				className={`absolute left-1/2 -translate-x-1/2 bg-slate-950 rounded-full z-30 flex items-center justify-end pr-1.5 ${islandSizeClass}`}
			>
				<div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-800/90" />
			</div>

			{/* Screen Content Wrapper */}
			<div
				className={`overflow-hidden w-full h-full bg-[#FDFDFD] relative z-10 border border-slate-800/10 ${screenRadiusClass}`}
			>
				<Image
					src={src}
					alt={alt}
					fill
					className="object-cover object-top scale-[1.01]"
					sizes={
						size === "compact"
							? "(max-width: 640px) 205px, 225px"
							: "(max-width: 640px) 230px, 280px"
					}
					priority={priority}
				/>
			</div>

			{/* Glossy overlay effect */}
			<div
				className={`absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none z-20 ${screenRadiusClass}`}
			/>
		</div>
	);
};

// 일반 북콕 앱 스토어 링크 (출시 시 환경변수로 연결)
const BOOKOK_PLAY_STORE_URL =
	process.env.NEXT_PUBLIC_BOOKOK_PLAY_STORE_URL || "";
const BOOKOK_APP_STORE_URL = process.env.NEXT_PUBLIC_BOOKOK_APP_STORE_URL || "";

export default function BookokLandingPage() {
	const [scrollY, setScrollY] = useState(0);

	useEffect(() => {
		const handleScroll = () => {
			setScrollY(window.scrollY);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToSection = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	const hasPlayStore = Boolean(BOOKOK_PLAY_STORE_URL);
	const hasAppStore = Boolean(BOOKOK_APP_STORE_URL);
	const hasStoreLinks = hasPlayStore || hasAppStore;
	const hasAllStores = hasPlayStore && hasAppStore;
	const storeBadgeLabel = hasAllStores
		? "출시 중"
		: hasPlayStore
			? "Android 출시 · iOS 준비 중"
			: hasAppStore
				? "iOS 출시 · Android 준비 중"
				: "출시 준비 중";
	const storeBadgeClass = hasStoreLinks
		? "bg-[#01C54F]/10 text-[#2E5A44]"
		: "bg-amber-500/10 text-amber-600";

	return (
		<div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A] font-sans antialiased overflow-x-hidden">
			{/* ------------------ Header ------------------ */}
			<header
				className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
					scrollY > 20
						? "bg-white/85 backdrop-blur-md shadow-[0_1px_12px_rgba(0,0,0,0.05)] border-b border-gray-100/60 py-3 sm:py-4"
						: "bg-transparent py-5 sm:py-6"
				}`}
			>
				<div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-3">
					{/* Logo */}
					<button
						type="button"
						className="flex items-center gap-2.5 cursor-pointer"
						onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
					>
						<div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden shadow-sm shrink-0">
							<Image
								src="/images/bookok/bookok_b_logo.png"
								alt="Book,ok 로고"
								fill
								className="object-cover"
								sizes="36px"
								priority
							/>
						</div>
						<span className="text-xl sm:text-2xl font-black text-[#101828] tracking-tight">
							Book,ok
						</span>
					</button>

					{/* Navigation Menu */}
					<nav className="hidden md:flex items-center gap-8">
						<button
							type="button"
							onClick={() => scrollToSection("features")}
							className="text-sm font-bold text-gray-500 hover:text-[#01C54F] transition-colors cursor-pointer"
						>
							서비스 특징
						</button>
						<button
							type="button"
							onClick={() => scrollToSection("details")}
							className="text-sm font-bold text-gray-500 hover:text-[#01C54F] transition-colors cursor-pointer"
						>
							상세 기능
						</button>
						<button
							type="button"
							onClick={() => scrollToSection("comparison")}
							className="text-sm font-bold text-gray-500 hover:text-[#01C54F] transition-colors cursor-pointer"
						>
							서비스 비교
						</button>
						<button
							type="button"
							onClick={() => scrollToSection("services")}
							className="text-sm font-bold text-gray-500 hover:text-[#01C54F] transition-colors cursor-pointer"
						>
							북콕 서비스
						</button>
						<button
							type="button"
							onClick={() => scrollToSection("download")}
							className="text-sm font-bold text-gray-500 hover:text-[#01C54F] transition-colors cursor-pointer"
						>
							모바일 앱
						</button>
					</nav>

					{/* Actions: Kids link + AI Recommend CTA */}
					<div className="flex items-center gap-2 sm:gap-3">
						<Link
							href="/kids/"
							className="px-3.5 sm:px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 font-bold text-xs sm:text-sm transition-colors no-underline"
						>
							북콕 키즈
						</Link>
						<Link
							href="/recommend/"
							onClick={() =>
								trackEvent("bookok_landing_cta_click", {
									cta_location: "header",
									cta_label: "ai_recommend",
								})
							}
							className="px-4 sm:px-5 py-2.5 rounded-full bg-[#01C54F] text-white font-bold text-xs sm:text-sm hover:bg-[#00b046] transition-all hover:scale-105 shadow-md shadow-[#01C54F]/20 no-underline"
						>
							AI 책 추천
						</Link>
					</div>
				</div>
			</header>

			{/* ------------------ Hero Section ------------------ */}
			<section
				id="home"
				className="relative pt-32 sm:pt-40 pb-20 sm:pb-32 overflow-hidden flex items-center"
			>
				{/* Glow effect blobs */}
				<div className="absolute top-[-100px] right-[-100px] w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#01C54F]/10 rounded-full blur-[100px] pointer-events-none" />
				<div className="absolute bottom-[-100px] left-[-100px] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#2E5A44]/8 rounded-full blur-[100px] pointer-events-none" />

				<div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-16 items-center">
					{/* Hero Content */}
					<div className="lg:col-span-7 text-center lg:text-left space-y-6 sm:space-y-8 relative z-10">
						<div className="inline-flex items-center gap-2 px-4 py-2 bg-[#01C54F]/10 rounded-full text-xs sm:text-sm font-bold text-[#01C54F]">
							<span className="w-2 h-2 rounded-full bg-[#01C54F] animate-pulse" />
							당신의 AI 독서 에이전트
						</div>

						<h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.2] sm:leading-[1.15] tracking-tight break-keep">
							읽고 기록할수록
							<br />
							<span className="text-[#01C54F]">나를 더 잘 아는</span>
							<br className="hidden sm:block" /> AI 맞춤 독서 플랫폼.
						</h1>

						<p className="text-base sm:text-lg lg:text-xl text-gray-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 break-keep">
							지금의 고민에 꼭 맞는 실존 도서 추천부터 자동 독서 리포트, 독서
							성향 테스트, 주변 공공도서관 소장·대출 확인까지. 광고나 획일적인
							베스트셀러 나열 없이 나만의 독서 루틴을 설계합니다.
						</p>

						<div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
							<Link
								href="/recommend/"
								onClick={() =>
									trackEvent("bookok_landing_cta_click", {
										cta_location: "hero_primary",
										cta_label: "free_ai_recommend",
									})
								}
								className="px-8 py-4 bg-[#01C54F] text-white rounded-full font-bold text-base sm:text-lg hover:bg-[#00b046] transition-all hover:scale-105 shadow-lg shadow-[#01C54F]/30 flex items-center justify-center gap-2 group no-underline"
							>
								로그인 없이 AI 책 추천 받기
								<ArrowRight
									size={20}
									className="group-hover:translate-x-1 transition-transform"
									aria-hidden="true"
								/>
							</Link>
							<button
								type="button"
								onClick={() => {
									trackEvent("bookok_landing_cta_click", {
										cta_location: "hero_secondary",
										cta_label: "learn_more",
									});
									scrollToSection("features");
								}}
								className="px-8 py-4 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-full font-bold text-base sm:text-lg transition-all hover:scale-105 flex items-center justify-center cursor-pointer"
							>
								서비스 더 알아보기
							</button>
						</div>

						{/* Quick Metrics */}
						<div className="grid grid-cols-3 gap-4 pt-8 sm:pt-12 border-t border-gray-100 max-w-lg mx-auto lg:mx-0">
							<div>
								<div className="text-lg sm:text-2xl font-black text-gray-900">
									실존 서지
								</div>
								<div className="text-xs font-bold text-gray-400 mt-1">
									목차 기반 정밀 추천
								</div>
							</div>
							<div>
								<div className="text-lg sm:text-2xl font-black text-gray-900">
									전국 도서관
								</div>
								<div className="text-xs font-bold text-gray-400 mt-1">
									소장·대출 현황 연동
								</div>
							</div>
							<div>
								<div className="text-lg sm:text-2xl font-black text-gray-900">
									24/7
								</div>
								<div className="text-xs font-bold text-gray-400 mt-1">
									실시간 AI 사서
								</div>
							</div>
						</div>
					</div>

					{/* Hero Visual Mockup */}
					<div className="lg:col-span-5 relative flex justify-center items-center mt-10 lg:mt-0">
						{/* Overlapping Mockups */}
						<div className="relative w-full max-w-[340px] sm:max-w-[420px] aspect-[4/5] flex justify-center items-center">
							{/* Back Mockup (AI Librarian) */}
							<div className="absolute left-[-20px] sm:left-[-40px] top-[40px] rotate-[-8deg] opacity-80 scale-90 z-10 transition-all duration-500 hover:rotate-[-4deg] hover:opacity-100">
								<MobileMockup
									src="/images/bookok/ai_librarian.png"
									alt="북콕 AI 사서 대화형 도서 추천 화면"
									priority
								/>
							</div>

							{/* Front Mockup (Home Screen) */}
							<div className="absolute right-[-10px] sm:right-[-20px] top-0 rotate-[6deg] z-20 transition-all duration-500 hover:rotate-[3deg]">
								<MobileMockup
									src="/images/bookok/home.png"
									alt="북콕 홈 맞춤 추천 화면"
									priority
								/>
							</div>

							{/* Floating Badges */}
							<div className="absolute left-[-16px] sm:left-[-40px] bottom-[70px] sm:bottom-[80px] bg-white border border-gray-100 p-3 sm:p-4 rounded-2xl shadow-xl z-30 flex items-center gap-3 pointer-events-none">
								<div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#01C54F] flex items-center justify-center shrink-0">
									<BarChart3 size={20} aria-hidden="true" />
								</div>
								<div>
									<div className="text-[10px] sm:text-xs font-black text-[#01C54F]">
										자동 독서 분석
									</div>
									<div className="text-[11px] sm:text-sm font-black text-gray-900">
										월별 독서 리포트
									</div>
								</div>
							</div>

							<div className="absolute right-[-12px] sm:right-[-30px] bottom-[155px] sm:bottom-[170px] bg-white border border-gray-100 p-3 sm:p-4 rounded-2xl shadow-xl z-30 flex items-center gap-3 pointer-events-none">
								<div className="w-10 h-10 rounded-xl bg-[#E8F0EC] text-[#2E5A44] flex items-center justify-center shrink-0">
									<MapPin size={20} aria-hidden="true" />
								</div>
								<div>
									<div className="text-[10px] sm:text-xs font-black text-[#2E5A44]">
										주변 도서관 연동
									</div>
									<div className="text-[11px] sm:text-sm font-black text-gray-900">
										소장·대출 바로 확인
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ------------------ 30-Second Reading Taste Preview ------------------ */}
			<QuickReadingTasteWidget />

			{/* ------------------ Core Value Proposition (Intro) ------------------ */}
			<section
				id="features"
				className="py-20 sm:py-28 bg-gray-50/50 border-y border-gray-100"
			>
				<div className="max-w-7xl mx-auto px-6">
					<div className="text-center max-w-2xl mx-auto space-y-4 mb-16 sm:mb-24">
						<h2 className="text-xs font-black text-[#01C54F] uppercase tracking-[0.2em]">
							Book,ok Core Value
						</h2>
						<h3 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight break-keep">
							기존의 독서 기록 앱과
							<br />
							북콕(Book,ok)은 어떻게 다를까요?
						</h3>
						<p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed break-keep">
							책을 고르고, 읽고, 기록하고, 빌리는 과정이 따로 놀지 않도록.
							북콕은 나만의 취향 데이터와 실존 서지 연결을 통해 꾸준한 독서
							여정을 한곳에 담았습니다.
						</p>
					</div>

					<div className="grid md:grid-cols-3 gap-8 sm:gap-12">
						{/* Value Card 1 */}
						<div className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-gray-150/40 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_30px_rgba(1,197,79,0.06)] hover:border-[#01C54F]/20 transition-all duration-300 flex flex-col justify-between group">
							<div>
								<div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#01C54F] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
									<MessageCircle size={24} aria-hidden="true" />
								</div>
								<h4 className="text-lg sm:text-xl font-black text-gray-900 mb-3">
									실존 서지 기반 AI 맞춤 추천
								</h4>
								<p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-medium mb-6 break-keep">
									없는 책이나 부정확한 줄거리를 지어내지 않고, 실존 도서 서지와
									목차·주제 맥락을 살펴 지금 내 고민에 꼭 맞는 책을 이유와 함께
									추천합니다.
								</p>
							</div>
							<div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#01C54F]">
								<span>환각 없는 정밀 큐레이션</span>
								<Check size={16} aria-hidden="true" />
							</div>
						</div>

						{/* Value Card 2 */}
						<div className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-gray-150/40 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_30px_rgba(1,197,79,0.06)] hover:border-[#01C54F]/20 transition-all duration-300 flex flex-col justify-between group">
							<div>
								<div className="w-12 h-12 rounded-2xl bg-green-50 text-[#01C54F] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
									<BookOpen size={24} aria-hidden="true" />
								</div>
								<h4 className="text-lg sm:text-xl font-black text-gray-900 mb-3">
									자동 독서 리포트 &amp; 나만의 서재
								</h4>
								<p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-medium mb-6 break-keep">
									읽은 책과 평점을 간편하게 기록하면 월별 독서량, 연간 독서 목표
									달성률, 분야별 취향 분포까지 보기 좋은 리포트로 자동
									정리됩니다.
								</p>
							</div>
							<div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#01C54F]">
								<span>데이터 기반 서재 관리</span>
								<Check size={16} aria-hidden="true" />
							</div>
						</div>

						{/* Value Card 3 */}
						<div className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-gray-150/40 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_30px_rgba(1,197,79,0.06)] hover:border-[#01C54F]/20 transition-all duration-300 flex flex-col justify-between group">
							<div>
								<div className="w-12 h-12 rounded-2xl bg-[#E8F0EC] text-[#2E5A44] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
									<MapPin size={24} aria-hidden="true" />
								</div>
								<h4 className="text-lg sm:text-xl font-black text-gray-900 mb-3">
									주변 공공도서관 소장·대출 확인
								</h4>
								<p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-medium mb-6 break-keep">
									추천받은 책이 가까운 공공도서관에 소장되어 있는지, 전일(어제)
									기준 대출 가능 여부와 온라인 서점 상세 정보까지 한 번에
									확인합니다.
								</p>
							</div>
							<div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#01C54F]">
								<span>탐색에서 대출·구매까지</span>
								<Check size={16} aria-hidden="true" />
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ------------------ Detail Features (Showcases) ------------------ */}
			<section id="details" className="py-20 sm:py-32 space-y-24 sm:space-y-36">
				{/* Showcase 1: Onboarding + Personalized Home */}
				<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 sm:gap-16 items-center">
					<div className="lg:col-span-5 flex justify-center order-last lg:order-first">
						<div className="relative w-[280px] sm:w-[320px] h-[540px] sm:h-[580px] flex items-center justify-center">
							<div className="absolute left-[-16px] sm:left-[-28px] top-[24px] opacity-85 scale-95 z-10 hover:opacity-100 hover:z-30 transition-all duration-300">
								<MobileMockup
									src="/images/bookok/onboarding.png"
									alt="북콕 관심 분야 선택 온보딩 화면"
									size="compact"
								/>
							</div>
							<div className="absolute right-[-16px] sm:right-[-24px] bottom-[16px] z-20 hover:scale-[1.04] transition-transform duration-300">
								<MobileMockup
									src="/images/bookok/home.png"
									alt="북콕 성인 홈 맞춤 추천 화면"
									size="compact"
								/>
							</div>
						</div>
					</div>
					<div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
						<div className="inline-block px-3 py-1.5 bg-emerald-50 text-[#01C54F] rounded-full text-xs font-black">
							PERSONALIZED HOME
						</div>
						<h3 className="text-2xl sm:text-4xl font-black text-gray-900 leading-tight break-keep">
							관심 분야와 선호 분량에 맞춘
							<br />
							나만의 조용한 서재 홈
						</h3>
						<p className="text-base text-gray-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 break-keep">
							처음 시작할 때 연령대, 관심 분야(최대 3개), 편하게 읽는 분량만
							선택해 두세요. 북콕 홈이 내 취향과 이번 주 독서 챌린지에 맞춰 오늘
							읽을 책을 차분하게 큐레이션해 드립니다.
						</p>
						<div className="space-y-4 max-w-md mx-auto lg:mx-0">
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									연령·분야·분량 3단계 온보딩으로 즉시 개인화
								</p>
							</div>
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									인문·경제·에세이·자기계발 등 분야별 맞춤 도서 탐색
								</p>
							</div>
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									주간 독서 챌린지와 내 독서 성향 결과까지 한 화면에서 확인
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Showcase 2: Reading Report */}
				<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 sm:gap-16 items-center">
					<div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
						<div className="inline-block px-3 py-1.5 bg-green-50 text-[#01C54F] rounded-full text-xs font-black">
							READING REPORT
						</div>
						<h3 className="text-2xl sm:text-4xl font-black text-gray-900 leading-tight break-keep">
							읽은 책만 기록하면
							<br />
							자동으로 완성되는 독서 리포트
						</h3>
						<p className="text-base text-gray-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 break-keep">
							완독한 책과 별점을 가볍게 남기기만 하세요. 올해 읽은 권수, 평균
							평점, 연간 목표 달성률부터 월별 독서량 추이와 분야별 취향 분포까지
							북콕이 자동으로 분석해 드립니다.
						</p>
						<div className="space-y-4 max-w-md mx-auto lg:mx-0">
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									이번 달·올해·전체 기간별 독서량과 평균 평점 한눈에 비교
								</p>
							</div>
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									월별 독서 추이 그래프와 연간 독서 목표 달성률 관리
								</p>
							</div>
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									분야별·평점별 취향 분포와 내 서재·독서 캘린더 연동
								</p>
							</div>
						</div>
					</div>
					<div className="lg:col-span-5 flex justify-center">
						<MobileMockup
							src="/images/bookok/report.png"
							alt="북콕 독서 리포트 및 월별 독서량 차트 화면"
						/>
					</div>
				</div>

				{/* Showcase 3: AI Librarian */}
				<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 sm:gap-16 items-center">
					<div className="lg:col-span-5 flex justify-center order-last lg:order-first">
						<MobileMockup
							src="/images/bookok/ai_librarian.png"
							alt="북콕 AI 사서 고민 상담 및 책 추천 화면"
						/>
					</div>
					<div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
						<div className="inline-block px-3 py-1.5 bg-[#E8F0EC] text-[#2E5A44] rounded-full text-xs font-black">
							AI LIBRARIAN
						</div>
						<h3 className="text-2xl sm:text-4xl font-black text-gray-900 leading-tight break-keep">
							고민을 편하게 털어놓는
							<br />
							24시간 대화형 &apos;AI 사서&apos;
						</h3>
						<p className="text-base text-gray-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 break-keep">
							&quot;번아웃이 와서 아무 생각 없이 위로받고 싶어요&quot;,
							&quot;이직을 앞두고 일하는 기준을 다시 세우고 싶어요&quot; 지금의
							상황을 말하면 목차까지 살핀 실존 책 3권과 추천 이유를 바로 제안해
							드립니다.
						</p>
						<div className="space-y-4 max-w-md mx-auto lg:mx-0">
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									상황·감정·관심사 맥락을 이해하는 초개인화 도서 추천
								</p>
							</div>
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									추천 도서별 목차 기반 추천 이유 및 핵심 포인트 안내
								</p>
							</div>
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									추천 카드에서 바로 주변 도서관 소장 확인 및 서점 연결
								</p>
							</div>
						</div>
						<div className="pt-1">
							<p className="text-[11px] sm:text-xs text-gray-500 font-bold bg-gray-50 py-2.5 px-4 rounded-xl inline-block border border-gray-100">
								🔒 <span className="text-[#2E5A44]">안심 대화:</span> 앱 내 AI
								사서 대화 내용은 북콕 서버 및 기기에 저장되지 않으며, 화면을
								나가거나 새 채팅을 시작하면 앱 내 기록이 삭제됩니다. 답변 생성을
								위해 최근 대화 내역은 OpenAI로 전송되며, OpenAI는 오남용 감시를
								위해 최대 30일 보관할 수 있습니다.{" "}
								<Link href="/privacy/" className="underline">
									개인정보처리방침
								</Link>
							</p>
						</div>
					</div>
				</div>

				{/* Showcase 4: Reading Lab & Personality Test */}
				<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 sm:gap-16 items-center">
					<div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
						<div className="inline-block px-3 py-1.5 bg-emerald-50 text-[#01C54F] rounded-full text-xs font-black">
							READING LAB
						</div>
						<h3 className="text-2xl sm:text-4xl font-black text-gray-900 leading-tight break-keep">
							3분 테스트로 발견하는
							<br />
							나의 독서 성향과 맞춤 도서
						</h3>
						<p className="text-base text-gray-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 break-keep">
							12가지 질문으로 나의 독서 성향을 4가지 유형(위로·치유형,
							실용·문제해결형, 지적 탐구형, 몰입·스토리형)으로 분석해 드려요.
							주간 독서 챌린지와 함께 나에게 꼭 맞는 읽기 습관을 만들어 보세요.
						</p>
						<div className="space-y-4 max-w-md mx-auto lg:mx-0">
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									4가지 독서 성향 비율 분석과 핵심 키워드 리포트
								</p>
							</div>
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									내 성향에 가장 잘 어울리는 맞춤 도서 바로 추천
								</p>
							</div>
							<div className="flex items-start gap-3 text-left">
								<CheckCircle2
									className="text-[#01C54F] shrink-0 mt-0.5"
									size={20}
									aria-hidden="true"
								/>
								<p className="text-sm font-bold text-gray-700">
									부담 없이 이어 가는 &apos;이번 주 1권 기록하기&apos; 챌린지
								</p>
							</div>
						</div>
						<div className="pt-1">
							<p className="text-[11px] sm:text-xs text-gray-400 font-bold bg-gray-50 py-2.5 px-4 rounded-xl inline-block border border-gray-100">
								💡 <span className="text-[#01C54F]">안내:</span> 독서 연구소 및
								일부 진단 기능은 북콕 모바일 앱 출시와 함께 순차 제공될
								예정입니다.
							</p>
						</div>
					</div>
					<div className="lg:col-span-5 flex justify-center">
						<div className="relative w-[280px] sm:w-[320px] h-[540px] sm:h-[580px] flex items-center justify-center">
							<div className="absolute left-[-16px] sm:left-[-28px] top-[24px] opacity-85 scale-95 z-10 hover:opacity-100 hover:z-30 transition-all duration-300">
								<MobileMockup
									src="/images/bookok/reading_lab.png"
									alt="북콕 독서 연구소 및 주간 챌린지 화면"
									size="compact"
								/>
							</div>
							<div className="absolute right-[-16px] sm:right-[-24px] bottom-[16px] z-20 hover:scale-[1.04] transition-transform duration-300">
								<MobileMockup
									src="/images/bookok/personality_result.png"
									alt="북콕 나의 독서 성향 테스트 결과 화면"
									size="compact"
								/>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ------------------ Comparison Section ------------------ */}
			<section
				id="comparison"
				className="py-20 sm:py-28 bg-gray-50/50 border-y border-gray-100"
			>
				<div className="max-w-7xl mx-auto px-6">
					<div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
						<h2 className="text-xs font-black text-[#01C54F] uppercase tracking-[0.2em]">
							Service Comparison
						</h2>
						<h3 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight break-keep">
							독서 플랫폼 비교분석
						</h3>
						<p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed break-keep">
							기존 독서 기록 앱이나 범용 AI 챗봇과 비교해 보세요. 북콕은 실존
							도서 추천부터 기록·통계, 도서관 소장 확인까지 한 흐름으로
							이어집니다.
						</p>
					</div>

					<div className="overflow-x-auto rounded-[2.5rem] border border-gray-150/40 bg-white shadow-xl max-w-5xl mx-auto">
						<table className="w-full min-w-[700px] border-collapse text-left">
							<thead>
								<tr className="border-b border-gray-100 bg-gray-50/50">
									<th className="py-6 px-8 text-sm font-black text-gray-400">
										구분
									</th>
									<th className="py-6 px-8 text-sm font-black text-[#01C54F] bg-[#01C54F]/5 border-x border-[#01C54F]/10">
										북콕 (Book,ok)
									</th>
									<th className="py-6 px-8 text-sm font-black text-gray-600">
										일반 독서 기록 앱
									</th>
									<th className="py-6 px-8 text-sm font-black text-gray-600">
										범용 AI 챗봇
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-gray-100 text-sm font-bold text-gray-700">
								<tr>
									<td className="py-6 px-8 text-gray-400 font-bold">
										추천 방식
									</td>
									<td className="py-6 px-8 bg-[#01C54F]/5 border-x border-[#01C54F]/10 text-gray-900 font-extrabold">
										<span className="inline-flex items-center gap-2">
											<span className="w-1.5 h-1.5 rounded-full bg-[#01C54F] shrink-0" />
											실존 서지·목차 기반 고민 맞춤 추천
										</span>
									</td>
									<td className="py-6 px-8 font-medium text-gray-500">
										베스트셀러·인기순 위주 획일화 추천
									</td>
									<td className="py-6 px-8 font-medium text-gray-500">
										없는 책·잘못된 줄거리 생성(환각) 위험
									</td>
								</tr>
								<tr>
									<td className="py-6 px-8 text-gray-400 font-bold">
										독서 분석
									</td>
									<td className="py-6 px-8 bg-[#01C54F]/5 border-x border-[#01C54F]/10 text-gray-900 font-extrabold">
										월별 추이·목표·취향 분포 자동 리포트
									</td>
									<td className="py-6 px-8 font-medium text-gray-500">
										단순 권수·목록 저장 위주
									</td>
									<td className="py-6 px-8 font-medium text-gray-500">
										개인 서재·독서 통계 누적 불가
									</td>
								</tr>
								<tr>
									<td className="py-6 px-8 text-gray-400 font-bold">
										도서관 연계
									</td>
									<td className="py-6 px-8 bg-[#01C54F]/5 border-x border-[#01C54F]/10 text-gray-900 font-extrabold">
										주변 공공도서관 소장·대출 현황 확인
									</td>
									<td className="py-6 px-8 font-medium text-gray-500">
										서점 구매 링크 중심 제공
									</td>
									<td className="py-6 px-8 font-medium text-gray-500">
										실제 도서관 소장 여부 조회 불가
									</td>
								</tr>
								<tr>
									<td className="py-6 px-8 text-gray-400 font-bold">
										이용 시작
									</td>
									<td className="py-6 px-8 bg-[#01C54F]/5 border-x border-[#01C54F]/10 text-gray-900 font-extrabold">
										<span className="text-[#01C54F]">
											로그인 없이 웹 추천 바로 무료 체험
										</span>
										<span className="text-xs text-gray-400 font-medium block mt-1">
											(핵심 추천·기록·도서관 조회 무료)
										</span>
									</td>
									<td className="py-6 px-8 font-medium text-gray-500">
										회원가입·구독 결제 후 주요 기능 개방
									</td>
									<td className="py-6 px-8 font-medium text-gray-500">
										매번 프롬프트 작성 필요 · 유료 플랜
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</section>

			{/* ------------------ Bookok Services & Web Try CTA ------------------ */}
			<section id="services" className="py-20 sm:py-32 relative">
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#01C54F]/10 rounded-full blur-[100px] pointer-events-none" />

				<div className="max-w-5xl mx-auto px-6 relative z-10 space-y-12">
					{/* Main Web Try Highlight Card */}
					<div className="bg-gradient-to-br from-[#01C54F]/10 via-white to-white border-[2px] border-[#01C54F]/20 rounded-[3rem] sm:rounded-[3.5rem] p-8 sm:p-16 shadow-2xl relative overflow-hidden text-center">
						<div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-[#01C54F]/10 rounded-full blur-2xl pointer-events-none" />
						<div className="absolute bottom-[-50px] left-[-50px] w-48 h-48 bg-[#2E5A44]/10 rounded-full blur-2xl pointer-events-none" />

						<div className="max-w-2xl mx-auto space-y-6 sm:space-y-8">
							<span className="inline-flex items-center gap-1.5 bg-[#01C54F]/10 text-[#01C54F] border border-[#01C54F]/20 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-wider">
								<Sparkles size={14} aria-hidden="true" />
								지금 바로 무료로 경험하세요
							</span>

							<h2 className="text-2xl sm:text-4xl font-black text-gray-900 leading-tight tracking-tight break-keep">
								로그인도, 복잡한 설정도 없이
								<br />
								<span className="text-[#01C54F]">
									오늘의 고민에 맞는 책 3권
								</span>
								을
								<br />
								지금 바로 추천받아 보세요.
							</h2>

							<p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed max-w-lg mx-auto break-keep">
								지금 웹에서 고민 한 줄을 남기면, 목차까지 읽고 고른 맞춤 도서
								3권과 가까운 도서관 소장 정보를 바로 확인하실 수 있어요.
							</p>

							<div className="bg-white rounded-[2rem] border border-gray-150/40 p-6 sm:p-8 text-left space-y-4 shadow-sm max-w-lg mx-auto">
								<h4 className="text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-50 pb-3 mb-2">
									지금 바로 이용할 수 있는 북콕 서비스
								</h4>

								<div className="flex items-start gap-4">
									<div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#01C54F] font-bold text-xs shrink-0 flex items-center justify-center">
										1
									</div>
									<div>
										<h5 className="text-sm sm:text-base font-black text-gray-900 flex flex-wrap items-center gap-2">
											AI 고민 맞춤 도서 추천 웹
											<span className="text-[10px] bg-[#01C54F]/10 text-[#01C54F] px-2.5 py-0.5 rounded-full font-bold">
												바로 체험 가능
											</span>
										</h5>
										<p className="text-gray-400 text-[11px] sm:text-xs font-medium leading-relaxed mt-1 break-keep">
											로그인 없이 고민을 입력하고 실존 책 3권 처방과 주변
											공공도서관 소장·전일 기준 대출 가능 여부를 바로
											확인합니다.
										</p>
									</div>
								</div>

								<div className="flex items-start gap-4">
									<div className="w-7 h-7 rounded-lg bg-[#E8F0EC] text-[#2E5A44] font-bold text-xs shrink-0 flex items-center justify-center">
										2
									</div>
									<div>
										<h5 className="text-sm sm:text-base font-black text-gray-900 flex flex-wrap items-center gap-2">
											북콕 성인 모바일 앱 (iOS · Android)
											<span
												className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${storeBadgeClass}`}
											>
												{storeBadgeLabel}
											</span>
										</h5>
										<p className="text-gray-400 text-[11px] sm:text-xs font-medium leading-relaxed mt-1 break-keep">
											{hasAllStores
												? "독서 기록장, 월별 독서 리포트, 독서 캘린더, 24시간 AI 사서, 독서 성향 테스트까지 모바일 앱에서 바로 이용할 수 있습니다."
												: hasPlayStore
													? "독서 기록장, 월별 독서 리포트, 독서 캘린더, 24시간 AI 사서, 독서 성향 테스트를 Google Play에서 바로 이용할 수 있으며, iOS 앱은 출시 준비 중입니다."
													: hasAppStore
														? "독서 기록장, 월별 독서 리포트, 독서 캘린더, 24시간 AI 사서, 독서 성향 테스트를 App Store에서 바로 이용할 수 있으며, Android 앱은 출시 준비 중입니다."
														: "독서 기록장, 월별 독서 리포트, 독서 캘린더, 24시간 AI 사서, 독서 성향 테스트까지 모바일 앱으로 곧 만나보실 수 있습니다."}
										</p>
									</div>
								</div>
							</div>

							<div className="pt-4">
								<Link
									href="/recommend/"
									onClick={() =>
										trackEvent("bookok_landing_cta_click", {
											cta_location: "highlight_card",
											cta_label: "start_web_recommend",
										})
									}
									className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 sm:px-12 py-5 bg-[#01C54F] text-white rounded-full font-bold text-lg sm:text-xl hover:bg-[#00b046] transition-all hover:scale-105 shadow-xl shadow-[#01C54F]/30 no-underline"
								>
									AI 책 추천 지금 시작하기
									<ArrowRight size={20} aria-hidden="true" />
								</Link>
								<div className="text-[10px] sm:text-xs text-gray-400 font-bold mt-4 flex items-center justify-center gap-1.5">
									<span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
									회원가입 없이 무료로 3권 맞춤 추천 &amp; 도서관 소장 확인
									<span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
								</div>
							</div>
						</div>
					</div>

					{/* Bookok Family Cards (Web MVP + BookOk Kids) */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div className="rounded-[2.2rem] bg-white border border-gray-100 p-8 flex flex-col justify-between gap-6 shadow-sm hover:border-[#01C54F]/30 transition-colors">
							<div>
								<span className="inline-block rounded-full px-3 py-1 text-xs font-bold mb-4 bg-[#2E5A44] text-white">
									바로 체험
								</span>
								<h3 className="text-xl font-black text-[#1A1A1A] mb-2">
									AI 도서 추천 웹
								</h3>
								<p className="text-sm text-gray-500 leading-relaxed break-keep">
									로그인 없이 지금의 고민을 입력하고 목차까지 살펴 고른 맞춤
									도서 3권과 주변 공공도서관 소장 정보를 바로 확인해 보세요.
								</p>
							</div>
							<Link
								href="/recommend/"
								className="inline-flex items-center gap-1.5 text-sm font-black text-[#01C54F] hover:underline no-underline"
							>
								추천 받아보기
								<ArrowRight size={15} aria-hidden="true" />
							</Link>
						</div>

						<div className="rounded-[2.2rem] bg-white border border-gray-100 p-8 flex flex-col justify-between gap-6 shadow-sm hover:border-[#01C54F]/30 transition-colors">
							<div>
								<span className="inline-block rounded-full px-3 py-1 text-xs font-bold mb-4 bg-[#01C54F] text-white">
									어린이 · 학부모
								</span>
								<h3 className="text-xl font-black text-[#1A1A1A] mb-2">
									북콕 키즈 (BookOk Kids)
								</h3>
								<p className="text-sm text-gray-500 leading-relaxed break-keep">
									유아부터 초등까지 우리 아이 맞춤 도서 추천, AI 문해력 진단,
									4주 독서 플랜, 부모 커뮤니티까지 키즈 전용 앱으로 만나 보세요.
								</p>
							</div>
							<Link
								href="/kids/"
								className="inline-flex items-center gap-1.5 text-sm font-black text-[#01C54F] hover:underline no-underline"
							>
								북콕 키즈 보러 가기
								<ArrowRight size={15} aria-hidden="true" />
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* ------------------ Mobile App Section ------------------ */}
			<section
				id="download"
				className="py-20 sm:py-28 bg-gray-50/50 border-t border-gray-100"
			>
				<div className="max-w-4xl mx-auto px-6 text-center">
					<span className="inline-block px-3 py-1 rounded-full bg-[#01C54F]/10 text-[#01C54F] text-xs font-black tracking-wider mb-4">
						MOBILE APP
					</span>
					<h2 className="text-3xl sm:text-4xl font-black text-[#101828] tracking-tight mb-4 break-keep">
						{hasStoreLinks ? (
							<>
								지금 <span className="text-[#01C54F]">북콕 모바일 앱</span>을
								만나보세요
							</>
						) : (
							<>
								북콕은 곧 <span className="text-[#01C54F]">모바일 앱</span>
								으로도 만나보실 수 있어요
							</>
						)}
					</h2>
					<p className="text-gray-500 font-medium leading-relaxed mb-10 break-keep">
						책을 읽는 순간 바로 기록하고, 월별 독서 리포트와 AI 사서를 주머니
						속에서 이용하세요.
						<br className="hidden sm:block" />
						{hasAllStores
							? "iOS · Android 스토어에서 북콕 앱을 설치해 바로 시작할 수 있습니다."
							: hasPlayStore
								? "Android(Google Play)에서 먼저 이용할 수 있으며, iOS 앱은 출시를 준비하고 있습니다."
								: hasAppStore
									? "iOS(App Store)에서 먼저 이용할 수 있으며, Android 앱은 출시를 준비하고 있습니다."
									: "iOS · Android 정식 출시를 준비하고 있으며, 지금 웹에서 AI 추천을 먼저 써보실 수 있습니다."}
					</p>

					{hasStoreLinks ? (
						<div className="flex flex-col sm:flex-row items-center justify-center gap-3">
							{BOOKOK_PLAY_STORE_URL && (
								<a
									href={BOOKOK_PLAY_STORE_URL}
									target="_blank"
									rel="noopener noreferrer"
									onClick={() =>
										trackEvent("app_download_click", {
											store: "google_play",
											location: "bookok_landing_download",
										})
									}
									className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#101828] text-white font-bold hover:bg-black transition-all hover:scale-[1.03] shadow-lg no-underline"
								>
									<span className="text-xs font-medium text-gray-300">
										Android
									</span>
									<span>Google Play에서 받기</span>
								</a>
							)}
							{BOOKOK_APP_STORE_URL && (
								<a
									href={BOOKOK_APP_STORE_URL}
									target="_blank"
									rel="noopener noreferrer"
									onClick={() =>
										trackEvent("app_download_click", {
											store: "app_store",
											location: "bookok_landing_download",
										})
									}
									className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#101828] text-white font-bold hover:bg-black transition-all hover:scale-[1.03] shadow-lg no-underline"
								>
									<span className="text-xs font-medium text-gray-300">iOS</span>
									<span>App Store에서 받기</span>
								</a>
							)}
							{hasPlayStore && !hasAppStore && (
								<span className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#101828]/80 text-white/90 font-bold text-sm">
									<Smartphone
										size={16}
										className="text-[#01C54F]"
										aria-hidden="true"
									/>
									<span>iOS 앱 출시 준비 중</span>
								</span>
							)}
							{hasAppStore && !hasPlayStore && (
								<span className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#101828]/80 text-white/90 font-bold text-sm">
									<Smartphone
										size={16}
										className="text-[#01C54F]"
										aria-hidden="true"
									/>
									<span>Android 앱 출시 준비 중</span>
								</span>
							)}
						</div>
					) : (
						<div className="flex flex-col sm:flex-row items-center justify-center gap-3">
							<Link
								href="/recommend/"
								onClick={() =>
									trackEvent("bookok_landing_cta_click", {
										cta_location: "download_section",
										cta_label: "try_web_recommend",
									})
								}
								className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#01C54F] text-white font-bold hover:bg-[#00b046] transition-all hover:scale-[1.03] shadow-lg shadow-[#01C54F]/25 no-underline"
							>
								<span>웹에서 AI 책 추천 먼저 써보기</span>
								<ArrowRight size={18} aria-hidden="true" />
							</Link>
							<span className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#101828]/90 text-white/90 font-bold text-sm">
								<Smartphone
									size={16}
									className="text-[#01C54F]"
									aria-hidden="true"
								/>
								<span>iOS · Android 앱 출시 준비 중</span>
							</span>
						</div>
					)}

					<p className="mt-6 text-xs text-gray-400 font-medium">
						아이용 독서 앱을 찾고 계시다면{" "}
						<Link
							href="/kids/"
							className="text-[#01C54F] font-bold hover:underline no-underline"
						>
							북콕 키즈(iOS · Android 출시 완료)
						</Link>
						를 바로 설치하실 수 있어요.
					</p>
				</div>
			</section>

			{/* ------------------ Footer ------------------ */}
			<footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-20 px-6">
				<div className="max-w-7xl mx-auto">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
						<div>
							<button
								type="button"
								className="flex items-center gap-2.5 cursor-pointer mb-6"
								onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
							>
								<div className="relative w-7 h-7 rounded-lg overflow-hidden shadow-sm shrink-0">
									<Image
										src="/images/bookok/bookok_b_logo.png"
										alt="Book,ok 로고"
										fill
										className="object-cover"
										sizes="28px"
									/>
								</div>
								<span className="text-lg font-black text-[#101828] tracking-tight">
									Book,ok
								</span>
							</button>
							<p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6 font-medium break-keep">
								오늘의 취향과 고민에 꼭 맞는 AI 도서 추천부터 독서 기록, 자동
								리포트, 주변 도서관 소장 확인까지 나만의 독서 여정을 함께합니다.
							</p>
							<div className="flex flex-wrap items-center gap-x-4 gap-y-2">
								<Link
									href="/recommend/"
									className="text-gray-500 hover:text-[#01C54F] text-xs font-bold transition-colors no-underline"
								>
									AI 도서 추천
								</Link>
								<span className="text-gray-200 text-xs">|</span>
								<Link
									href="/kids/"
									className="text-gray-500 hover:text-[#01C54F] text-xs font-bold transition-colors no-underline"
								>
									북콕 키즈
								</Link>
								<span className="text-gray-200 text-xs">|</span>
								<Link
									href="/terms/"
									className="text-gray-400 hover:text-[#01C54F] text-xs font-bold transition-colors no-underline"
								>
									이용약관
								</Link>
								<span className="text-gray-200 text-xs">|</span>
								<Link
									href="/privacy/"
									className="text-[#01C54F] hover:underline text-xs font-black transition-colors no-underline"
								>
									개인정보처리방침
								</Link>
							</div>
						</div>

						<div className="text-left md:text-right font-medium">
							<h4 className="text-xs font-black text-gray-300 uppercase tracking-widest mb-6">
								Service Information
							</h4>
							<ul className="space-y-3">
								<li className="text-gray-400 text-xs leading-relaxed">
									<span className="font-bold text-gray-500">상호명:</span> 북콕{" "}
									<span className="mx-2">|</span>
									<span className="font-bold text-gray-500">대표자:</span>{" "}
									이승준 <span className="mx-2">|</span>
									<span className="font-bold text-gray-500">도메인:</span>{" "}
									bookok.kr
								</li>
								<li className="text-gray-400 text-xs leading-relaxed">
									<span className="font-bold text-gray-500">
										외부 API 연동:
									</span>{" "}
									YES24, 도서관 정보나루, OpenAI
								</li>
								<li className="text-gray-400 text-xs leading-relaxed">
									<span className="font-bold text-gray-500">문의:</span>{" "}
									<a
										href="mailto:dltmdwns00@bookok.kr"
										className="hover:text-[#01C54F] underline underline-offset-2"
									>
										dltmdwns00@bookok.kr
									</a>
								</li>
								<li className="text-gray-400 text-xs leading-relaxed">
									© {new Date().getFullYear()} 북콕. All rights reserved.
								</li>
							</ul>
						</div>
					</div>

					<div className="pt-8 border-t border-gray-100">
						<Yes24Attribution className="!text-left !text-[10px] mb-2" />
						<p className="text-[10px] text-gray-300 leading-normal font-medium break-keep">
							도서관 소장·대출 가능 여부는 국립중앙도서관 도서관 정보나루 전일
							기준 데이터를 바탕으로 제공되며, 실시간 현황과 다를 수 있습니다.
							AI 도서 추천 및 분석 결과는 참고용으로 제공되며, 본 서비스는
							대한민국 개인정보보호법을 준수합니다.
						</p>
					</div>
				</div>
			</footer>
		</div>
	);
}
