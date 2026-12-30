"use client";

import { ArrowRight, ChevronRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { toast } from "sonner";
import {
	AGE14_COPY,
	CONCERN_MAX_LENGTH,
	CONCERN_MIN_LENGTH,
	EXAMPLE_CONCERNS,
} from "./constants";

const PROCESS_STEPS = ["고민 입력", "목차까지 분석", "맞춤 도서 3권 추천"];

interface RecommendFormProps {
	initialConcern?: string;
	age14Confirmed: boolean;
	onAge14ConfirmedChange: (confirmed: boolean) => void;
	isSubmitting?: boolean;
	serverError?: string | null;
	onSubmit: (concern: string) => void;
}

export default function RecommendForm({
	initialConcern = "",
	age14Confirmed,
	onAge14ConfirmedChange,
	isSubmitting = false,
	serverError,
	onSubmit,
}: RecommendFormProps) {
	const [concern, setConcern] = useState(initialConcern);
	const [error, setError] = useState<string | null>(null);
	const textareaRef = useRef<HTMLTextAreaElement>(null);

	const handleSelectExample = (text: string) => {
		setConcern(text);
		setError(null);
		textareaRef.current?.focus();
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (isSubmitting || !age14Confirmed) return;

		const trimmed = concern.trim();
		let nextError: string | null = null;
		if (trimmed.length < CONCERN_MIN_LENGTH) {
			nextError = `고민이나 읽고 싶은 주제를 ${CONCERN_MIN_LENGTH}자 이상 적어 주세요.`;
		} else if (trimmed.length > CONCERN_MAX_LENGTH) {
			nextError = `최대 ${CONCERN_MAX_LENGTH}자까지 입력할 수 있어요.`;
		}

		if (nextError) {
			setError(nextError);
			textareaRef.current?.focus();
			toast.error(nextError);
			return;
		}

		onSubmit(trimmed);
	};

	const shownError = error || serverError;

	return (
		<form onSubmit={handleSubmit} noValidate className="w-full">
			{/* 입력 카드 */}
			<div
				className={`bg-white rounded-[24px] border shadow-[0_12px_32px_rgba(17,24,39,0.06)] pt-5 sm:pt-6 pb-4 sm:pb-5 pl-5 sm:pl-6 pr-4 sm:pr-5 space-y-4 transition-colors ${
					shownError ? "border-[#DC2626]" : "border-[#E5E7EB]"
				}`}
			>
				<label htmlFor="concierge-concern-input" className="sr-only">
					지금 읽고 싶은 주제나 고민
				</label>
				<textarea
					id="concierge-concern-input"
					ref={textareaRef}
					value={concern}
					maxLength={CONCERN_MAX_LENGTH}
					onChange={(e) => {
						setConcern(e.target.value);
						if (error) setError(null);
					}}
					placeholder="예) 일잘러가 되고 싶은데 뻔한 자기계발서는 싫어요"
					rows={3}
					aria-invalid={Boolean(shownError)}
					aria-describedby={shownError ? "concierge-concern-error" : undefined}
					className="block w-full h-[84px] resize-none bg-transparent text-[16px] sm:text-[17px] leading-[1.5] text-[#111827] placeholder:text-[#9CA3AF] outline-none"
				/>

				<div className="h-px bg-[#F3F4F6]" />

				{/* 만 14세 이상 확인 */}
				<div className="space-y-2">
					<label
						htmlFor="concierge-age14"
						className="inline-flex items-center gap-2 py-1 text-[14px] font-bold text-[#111827] cursor-pointer"
					>
						<input
							id="concierge-age14"
							type="checkbox"
							required
							checked={age14Confirmed}
							onChange={(e) => onAge14ConfirmedChange(e.target.checked)}
							aria-describedby="concierge-age14-privacy concierge-age14-under14"
							className="w-[18px] h-[18px] shrink-0 accent-[#16A34A] cursor-pointer"
						/>
						<span>
							<span className="text-[#15803D]">{AGE14_COPY.required}</span>{" "}
							{AGE14_COPY.label}
						</span>
					</label>
					<div className="space-y-1 text-[12px] leading-[1.6] text-[#6B7280] break-keep">
						<p id="concierge-age14-privacy">
							{AGE14_COPY.privacyNotice}{" "}
							{/* 같은 탭에서 열면 메모리에만 있는 고민과 체크가 사라진다. */}
							<Link
								href="/privacy/"
								target="_blank"
								rel="noopener"
								aria-label={`${AGE14_COPY.privacyLink} (새 탭)`}
								className="font-semibold text-[#374151] underline underline-offset-2"
							>
								{AGE14_COPY.privacyLink}
							</Link>
						</p>
						<p id="concierge-age14-under14">
							{AGE14_COPY.under14Notice}{" "}
							<Link
								href="/kids/"
								className="font-semibold text-[#374151] underline underline-offset-2"
							>
								{AGE14_COPY.kidsLink}
							</Link>
						</p>
					</div>
				</div>

				<div className="flex items-center justify-between gap-3">
					<p
						id="concierge-concern-error"
						role={shownError ? "alert" : undefined}
						className="min-w-0 text-[12px] font-semibold text-[#DC2626]"
					>
						{shownError}
					</p>
					<div className="flex items-center gap-3.5 shrink-0">
						<span className="text-[12px] text-[#9CA3AF] tabular-nums">
							{concern.length} / {CONCERN_MAX_LENGTH}
						</span>
						<button
							type="submit"
							disabled={isSubmitting || !age14Confirmed}
							className="min-h-[41px] pl-[18px] pr-4 rounded-[14px] bg-[#16A34A] hover:bg-[#15803D] text-white text-[14px] font-bold inline-flex items-center gap-1.5 transition-colors active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
						>
							<span>{isSubmitting ? "찾고 있어요" : "추천받기"}</span>
							{isSubmitting ? (
								<Loader2 size={16} className="animate-spin" />
							) : (
								<ArrowRight size={16} />
							)}
						</button>
					</div>
				</div>
			</div>

			{/* 예시 고민 */}
			<section className="mt-9 space-y-3" aria-labelledby="example-heading">
				<div className="flex items-center justify-between gap-3">
					<h2
						id="example-heading"
						className="text-[15px] font-bold text-[#111827]"
					>
						이런 고민으로 시작해 보세요
					</h2>
					<span className="text-[12px] text-[#9CA3AF]">
						누르면 입력창에 채워져요
					</span>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					{EXAMPLE_CONCERNS.map((example) => {
						const active = concern.trim() === example;
						return (
							<button
								key={example}
								type="button"
								onClick={() => handleSelectExample(example)}
								aria-pressed={active}
								className={`group flex items-center gap-3 rounded-[16px] border bg-white pl-5 pr-4 py-4 text-left transition-colors cursor-pointer ${
									active
										? "border-[#16A34A] bg-[#F0FDF4]"
										: "border-[#E5E7EB] hover:border-[#D1D5DB]"
								}`}
							>
								<span className="flex-1 min-w-0 text-[14px] font-medium leading-[1.45] text-[#111827]">
									{example}
								</span>
								<ArrowRight
									size={16}
									className="shrink-0 text-[#9CA3AF] group-hover:text-[#16A34A] transition-colors"
								/>
							</button>
						);
					})}
				</div>
			</section>

			{/* 추천 과정 */}
			<ol className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
				{PROCESS_STEPS.map((step, i) => (
					<li key={step} className="flex items-center gap-2">
						{i > 0 && (
							<ChevronRight
								size={16}
								aria-hidden
								className="text-[#D1D5DB] mr-2"
							/>
						)}
						<span className="px-[7px] py-0.5 rounded-[6px] bg-[#111827] text-[11px] font-bold text-white">
							#{i + 1}
						</span>
						<span className="text-[13px] font-medium text-[#374151]">
							{step}
						</span>
					</li>
				))}
			</ol>
		</form>
	);
}
