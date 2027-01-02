"use client";

import { trackEvent } from "@shared/lib/analytics";
import { ArrowRight, Compass, RotateCcw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type PersonaKey = "healing" | "practical" | "intellectual" | "immersion";

interface TasteOption {
	label: string;
	sub: string;
	persona: PersonaKey;
}

interface TasteQuestion {
	id: string;
	badge: string;
	prompt: string;
	options: readonly TasteOption[];
}

interface PersonaResult {
	title: string;
	summary: string;
	tags: readonly string[];
	recommendedMood: string;
	accentBg: string;
	accentText: string;
}

const TASTE_QUESTIONS: readonly TasteQuestion[] = [
	{
		id: "taste-trigger",
		badge: "Q1 · 책을 펼치는 순간",
		prompt: "요즘 책을 읽고 싶다는 생각이 가장 먼저 드는 순간은 언제인가요?",
		options: [
			{
				label: "마음이 지쳐 조용한 위로가 필요할 때",
				sub: "번아웃이나 복잡한 감정을 차분히 다독이고 싶어요",
				persona: "healing",
			},
			{
				label: "당장 일이나 생활 속 문제를 풀고 싶을 때",
				sub: "커리어, 습관, 돈 관리처럼 바로 써먹을 해답이 필요해요",
				persona: "practical",
			},
			{
				label: "세상과 인간을 더 깊이 이해하고 싶을 때",
				sub: "새로운 관점과 탄탄한 생각의 틀을 넓히고 싶어요",
				persona: "intellectual",
			},
			{
				label: "시간 가는 줄 모르고 이야기에 빠지고 싶을 때",
				sub: "현실을 잠시 잊고 서사와 인물에 푹 몰입하고 싶어요",
				persona: "immersion",
			},
		],
	},
	{
		id: "taste-sentence",
		badge: "Q2 · 밑줄 긋는 문장",
		prompt:
			"책을 읽다 자연스럽게 멈춰 밑줄을 긋게 되는 문장은 어떤 느낌인가요?",
		options: [
			{
				label: "내 마음을 정확히 짚어 주는 다정한 문장",
				sub: "읽고 나면 한숨 돌리게 되는 공감과 여운",
				persona: "healing",
			},
			{
				label: "내일부터 바로 실천해 볼 수 있는 구체적인 원칙",
				sub: "명확한 프레임워크와 행동으로 이어지는 통찰",
				persona: "practical",
			},
			{
				label: "익숙한 상식을 뒤집어 주는 날카로운 질문",
				sub: "한참 멈춰 서서 내 생각을 정리하게 만드는 문장",
				persona: "intellectual",
			},
			{
				label: "장면이 눈앞에 그려지는 생생한 묘사와 대사",
				sub: "여운이 오래 남는 서사적 울림과 몰입감",
				persona: "immersion",
			},
		],
	},
	{
		id: "taste-weekend",
		badge: "Q3 · 주말 오후의 한 권",
		prompt: "여유로운 주말 오후, 카페에서 딱 한 권을 고른다면?",
		options: [
			{
				label: "가볍게 넘기며 마음을 쉬게 하는 시·에세이",
				sub: "부담 없이 호흡을 가다듬는 잔잔한 독서",
				persona: "healing",
			},
			{
				label: "일하는 방식과 루틴을 다듬는 경제·자기계발서",
				sub: "월요일을 조금 더 단단하게 맞이하는 실전 독서",
				persona: "practical",
			},
			{
				label: "깊은 사유를 이끄는 인문·역사·교양 과학서",
				sub: "시야를 한 뼘 넓혀 주는 밀도 높은 독서",
				persona: "intellectual",
			},
			{
				label: "끝까지 손에서 놓기 힘든 장편·단편 소설",
				sub: "다른 세계를 여행하듯 빠져드는 이야기 독서",
				persona: "immersion",
			},
		],
	},
];

const PERSONA_RESULTS: Record<PersonaKey, PersonaResult> = {
	healing: {
		title: "위로·치유형 독자",
		summary:
			"지친 일상에 따뜻한 쉼표를 주는 문장에서 큰 힘을 얻는 편이에요. 감정의 결을 섬세하게 어루만지는 에세이와 잔잔한 서사가 잘 어울려요.",
		tags: ["#에세이", "#위로", "#마음챙김"],
		recommendedMood: "마음을 천천히 회복시켜 주는 잔잔한 200쪽 안팎의 책",
		accentBg: "bg-rose-50 border-rose-200/80",
		accentText: "text-rose-700",
	},
	practical: {
		title: "실용·문제해결형 독자",
		summary:
			"지금 마주한 고민을 명쾌하게 정리하고 바로 행동으로 옮기는 독서를 선호해요. 구조가 분명하고 실행 팁이 뚜렷한 책에서 만족도가 높아요.",
		tags: ["#경제·경영", "#자기계발", "#루틴"],
		recommendedMood: "핵심 원리와 실천법이 목차에 선명하게 담긴 책",
		accentBg: "bg-sky-50 border-sky-200/80",
		accentText: "text-sky-700",
	},
	intellectual: {
		title: "지적 탐구형 독자",
		summary:
			"새로운 관점과 깊이 있는 생각을 즐기는 독자예요. 인문·철학·역사·과학처럼 시야를 넓히고 질문의 깊이를 더해 주는 책에서 만족도가 높아요.",
		tags: ["#인문", "#철학", "#사색"],
		recommendedMood: "관점을 확장하고 오래 곱씹을 수 있는 깊이 있는 교양서",
		accentBg: "bg-emerald-50 border-emerald-200/80",
		accentText: "text-[#2E5A44]",
	},
	immersion: {
		title: "몰입·스토리형 독자",
		summary:
			"이야기의 힘과 인물의 감정에 깊이 빠져드는 독자예요. 페이지가 술술 넘어가면서도 다 읽고 나면 긴 여운이 남는 서사를 좋아해요.",
		tags: ["#소설", "#서사", "#몰입"],
		recommendedMood: "첫 장부터 이야기에 빠져드는 밀도 높은 문학 작품",
		accentBg: "bg-violet-50 border-violet-200/80",
		accentText: "text-violet-700",
	},
};

function resolvePersona(picks: readonly PersonaKey[]): PersonaKey {
	const counts: Record<PersonaKey, number> = {
		healing: 0,
		practical: 0,
		intellectual: 0,
		immersion: 0,
	};
	for (const p of picks) {
		counts[p] += 1;
	}
	const order: PersonaKey[] = [
		"intellectual",
		"healing",
		"practical",
		"immersion",
	];
	let best: PersonaKey = picks[picks.length - 1] ?? "intellectual";
	let bestScore = -1;
	for (const key of order) {
		if (counts[key] > bestScore) {
			best = key;
			bestScore = counts[key];
		}
	}
	return best;
}

/** 북콕 랜딩 페이지용 무로그인 30초 독서 성향 맛보기 위젯 */
export default function QuickReadingTasteWidget() {
	const [stepIdx, setStepIdx] = useState(0);
	const [picks, setPicks] = useState<PersonaKey[]>([]);
	const questionHeadingRef = useRef<HTMLHeadingElement>(null);
	const resultHeadingRef = useRef<HTMLHeadingElement>(null);
	const hasInteractedRef = useRef(false);

	useEffect(() => {
		if (!hasInteractedRef.current) return;
		if (stepIdx >= TASTE_QUESTIONS.length) {
			resultHeadingRef.current?.focus();
		} else {
			questionHeadingRef.current?.focus();
		}
	}, [stepIdx]);

	const isCompleted = stepIdx >= TASTE_QUESTIONS.length;
	const currentQ =
		TASTE_QUESTIONS[Math.min(stepIdx, TASTE_QUESTIONS.length - 1)];

	const handleSelect = (persona: PersonaKey) => {
		if (stepIdx === 0) {
			trackEvent("bookok_taste_preview_start", { question_id: currentQ.id });
		}
		const nextPicks = [...picks, persona];
		if (stepIdx + 1 === TASTE_QUESTIONS.length) {
			const resultKey = resolvePersona(nextPicks);
			trackEvent("bookok_taste_preview_complete", {
				persona: resultKey,
			});
		}
		hasInteractedRef.current = true;
		setPicks(nextPicks);
		setStepIdx((prev) => prev + 1);
	};

	const handleReset = () => {
		hasInteractedRef.current = true;
		setStepIdx(0);
		setPicks([]);
	};

	const resultKey = isCompleted ? resolvePersona(picks) : null;
	const result = resultKey ? PERSONA_RESULTS[resultKey] : null;

	return (
		<section
			id="quick-trial"
			className="py-16 sm:py-24 bg-[#FDFDFD] border-t border-gray-100"
		>
			<div className="max-w-4xl mx-auto px-6">
				<div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
					<div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-black text-[#2E5A44]">
						<Sparkles size={14} className="text-[#01C54F]" aria-hidden="true" />
						로그인 없이 30초 체험
					</div>
					<h2 className="text-2xl sm:text-4xl font-black text-[#1A1A1A] tracking-tight break-keep">
						나의 독서 성향,{" "}
						<span className="text-[#01C54F]">3문항으로 먼저 맛보기</span>
					</h2>
					<p className="text-sm sm:text-base text-gray-500 font-medium break-keep">
						지금의 읽기 취향을 가볍게 골라 보세요. 북콕이 어떤 관점으로 책을
						추천해 드리는지 바로 경험할 수 있어요.
					</p>
				</div>

				<div className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_12px_40px_rgba(0,0,0,0.04)] p-6 sm:p-10">
					{!isCompleted ? (
						<div className="space-y-6">
							{/* Progress Header */}
							<div className="flex items-center justify-between gap-4">
								<span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F0FDF4] text-[#2E5A44] text-xs font-bold">
									{currentQ.badge}
								</span>
								<span className="text-xs font-bold text-gray-400">
									{stepIdx + 1} / {TASTE_QUESTIONS.length}
								</span>
							</div>

							{/* Progress Bar */}
							<div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
								<div
									className="h-full rounded-full bg-[#01C54F] transition-all duration-300"
									style={{
										width: `${((stepIdx + 1) / TASTE_QUESTIONS.length) * 100}%`,
									}}
								/>
							</div>

							<h3
								ref={questionHeadingRef}
								tabIndex={-1}
								className="text-lg sm:text-2xl font-black text-gray-900 leading-snug break-keep focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01C54F]/50 rounded-md"
							>
								{currentQ.prompt}
							</h3>

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
								{currentQ.options.map((opt) => (
									<button
										key={opt.label}
										type="button"
										onClick={() => handleSelect(opt.persona)}
										className="text-left p-4 sm:p-5 rounded-2xl border border-gray-200/80 bg-[#FDFDFD] hover:bg-[#F0FDF4]/70 hover:border-[#01C54F] transition-all group cursor-pointer"
									>
										<div className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-[#2E5A44] transition-colors break-keep">
											{opt.label}
										</div>
										<div className="text-xs text-gray-500 mt-1 leading-relaxed break-keep">
											{opt.sub}
										</div>
									</button>
								))}
							</div>
						</div>
					) : (
						result && (
							<div className="text-center space-y-6 py-2">
								<div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F0FDF4] text-[#2E5A44] text-xs font-bold">
									<Compass size={14} aria-hidden="true" />
									나의 독서 성향 미리보기
								</div>

								<div className="space-y-3 max-w-xl mx-auto">
									<h3
										ref={resultHeadingRef}
										tabIndex={-1}
										className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01C54F]/50 rounded-md"
									>
										{result.title}
									</h3>
									<p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed break-keep">
										{result.summary}
									</p>
								</div>

								<div className="flex flex-wrap items-center justify-center gap-2">
									{result.tags.map((tag) => (
										<span
											key={tag}
											className={`px-3 py-1 rounded-full border text-xs font-bold ${result.accentBg} ${result.accentText}`}
										>
											{tag}
										</span>
									))}
								</div>

								<div className="max-w-lg mx-auto rounded-2xl bg-gray-50 border border-gray-100 px-5 py-4 text-left">
									<div className="text-[11px] font-bold text-[#01C54F] uppercase tracking-wider mb-1">
										북콕 추천 방향
									</div>
									<div className="text-sm font-bold text-gray-800 break-keep">
										{result.recommendedMood}
									</div>
								</div>

								<div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
									<Link
										href="/recommend/"
										onClick={() =>
											trackEvent("bookok_landing_cta_click", {
												cta_location: "taste_preview_result",
												cta_label: "recommend_start",
											})
										}
										className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#01C54F] hover:bg-[#00b046] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#01C54F]/25 transition-all hover:scale-[1.02] no-underline"
									>
										지금 고민 적고 책 3권 추천받기
										<ArrowRight size={18} aria-hidden="true" />
									</Link>
									<button
										type="button"
										onClick={handleReset}
										className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 font-bold text-sm transition-colors cursor-pointer"
									>
										<RotateCcw size={15} aria-hidden="true" />
										다시 해보기
									</button>
								</div>
							</div>
						)
					)}
				</div>
			</div>
		</section>
	);
}
