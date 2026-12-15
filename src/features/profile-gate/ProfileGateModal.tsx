"use client";

import { AGE_GROUPS, GENDERS } from "@features/recommend-form/constants";
import type {
	AgeGroup,
	Gender,
	RecommendationProfile,
} from "@shared/api/types";
import { Loader2 } from "lucide-react";
import {
	type KeyboardEvent,
	type RefObject,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ProfileGateModalProps {
	isSubmitting?: boolean;
	onSubmit: (profile: RecommendationProfile, email?: string) => void;
}

/**
 * Figma P-2 "정보입력 유도 오버레이": blocks the blurred Top 3 until
 * gender and age group are entered. Has no close button on purpose.
 */
export default function ProfileGateModal({
	isSubmitting = false,
	onSubmit,
}: ProfileGateModalProps) {
	const [gender, setGender] = useState<Gender | null>(null);
	const [ageGroup, setAgeGroup] = useState<AgeGroup | null>(null);
	const [email, setEmail] = useState("");
	const [emailError, setEmailError] = useState<string | null>(null);
	const firstFieldRef = useRef<HTMLButtonElement>(null);
	const titleId = useId();
	const descId = useId();

	useEffect(() => {
		firstFieldRef.current?.focus({ preventScroll: true });
	}, []);

	const canSubmit = Boolean(gender && ageGroup) && !isSubmitting;

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!gender || !ageGroup || isSubmitting) return;
		const trimmedEmail = email.trim();
		if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
			setEmailError("이메일 형식을 확인해 주세요.");
			return;
		}
		onSubmit({ gender, ageGroup }, trimmedEmail || undefined);
	};

	return (
		<div
			// Inline overlay, not a modal: the page around it stays usable, so no aria-modal.
			role="dialog"
			aria-labelledby={titleId}
			aria-describedby={descId}
			className="w-full max-w-[460px] bg-white rounded-[24px] border border-[#E5E7EB] shadow-[0_16px_40px_rgba(17,24,39,0.14)] px-5 sm:px-7 pt-7 pb-6"
		>
			<form onSubmit={handleSubmit} noValidate className="space-y-[18px]">
				<header className="flex flex-col items-center gap-2 text-center">
					<span className="px-3 py-[5px] rounded-full bg-[#ECFDF5] border border-[#16A34A]/25 text-[12px] font-bold text-[#15803D]">
						맞춤 추천 도서 3권이 준비되었어요
					</span>
					<h2
						id={titleId}
						className="text-[19px] sm:text-[21px] font-bold text-[#111827]"
					>
						추천 결과를 확인해 볼까요?
					</h2>
					<p
						id={descId}
						className="text-[13px] leading-[19px] text-[#6B7280] break-keep"
					>
						성별과 연령대를 입력하시면 블러가 해제되어
						<br />
						나에게 꼭 맞는 도서 결과를 바로 볼 수 있어요.
					</p>
				</header>

				{/* 성별 */}
				<fieldset className="space-y-2">
					<legend className="w-full flex items-center justify-between mb-2">
						<span className="text-[13px] font-bold text-[#111827]">성별</span>
						<span className="text-[11px] font-bold text-[#16A34A]">필수</span>
					</legend>
					<ChipRadioGroup
						label="성별"
						options={GENDERS}
						value={gender}
						onChange={setGender}
						firstRef={firstFieldRef}
						className="flex gap-2"
						chipClassName="flex-1 min-h-[40px] px-3 rounded-[12px] text-[13px]"
					/>
				</fieldset>

				{/* 연령대 */}
				<fieldset className="space-y-2">
					<legend className="w-full flex items-center justify-between mb-2">
						<span className="text-[13px] font-bold text-[#111827]">연령대</span>
						<span className="text-[11px] font-bold text-[#16A34A]">필수</span>
					</legend>
					<ChipRadioGroup
						label="연령대"
						options={AGE_GROUPS}
						value={ageGroup}
						onChange={setAgeGroup}
						className="flex flex-wrap gap-1.5"
						chipClassName="min-h-[28px] px-3 rounded-full text-[12px]"
					/>
				</fieldset>

				{/* 이메일 (선택) */}
				<div className="space-y-1.5">
					<div className="flex items-center justify-between">
						<label
							htmlFor="profile-gate-email"
							className="text-[13px] font-bold text-[#111827]"
						>
							이메일
						</label>
						<span className="px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[11px] font-bold text-[#6B7280]">
							선택
						</span>
					</div>
					<input
						id="profile-gate-email"
						type="email"
						inputMode="email"
						autoComplete="email"
						maxLength={254}
						value={email}
						onChange={(e) => {
							setEmail(e.target.value);
							if (emailError) setEmailError(null);
						}}
						placeholder="example@bookok.kr"
						aria-invalid={Boolean(emailError)}
						aria-describedby="profile-gate-email-help"
						className={`w-full min-h-[42px] px-3.5 rounded-[12px] border bg-white text-[13px] text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors ${
							emailError
								? "border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/15"
								: "border-[#E5E7EB] focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/15"
						}`}
					/>
					<p
						id="profile-gate-email-help"
						role={emailError ? "alert" : undefined}
						className={`text-[11px] ${emailError ? "font-semibold text-[#DC2626]" : "text-[#6B7280]"}`}
					>
						{emailError ??
							"앱 출시 시 안내 및 맞춤 도서 소식 등 마케팅 알림을 보내드려요."}
					</p>
				</div>

				<button
					type="submit"
					disabled={!canSubmit}
					className="w-full min-h-[46px] rounded-[14px] bg-[#16A34A] hover:bg-[#15803D] text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:bg-[#16A34A]/40 disabled:cursor-not-allowed"
				>
					{isSubmitting && <Loader2 size={16} className="animate-spin" />}
					<span>추천 도서 결과 보기</span>
				</button>

				<div className="pt-1 space-y-2.5">
					<div className="h-px bg-[#F3F4F6]" />
					<p className="text-[11px] leading-4 text-[#6B7280] text-center break-keep">
						서비스 개선 및 통계 분석을 위해 입력하신 성별·연령대와 추천 도서
						정보가 수집됩니다. 이메일은 선택 입력 시 앱 출시 안내에만 쓰고,
						안내를 보낸 뒤 파기합니다.
					</p>
				</div>
			</form>
		</div>
	);
}

interface ChipRadioGroupProps<T extends string> {
	label: string;
	options: ReadonlyArray<{ value: T; label: string }>;
	value: T | null;
	onChange: (value: T) => void;
	firstRef?: RefObject<HTMLButtonElement | null>;
	className: string;
	chipClassName: string;
}

const NEXT_KEYS = new Set(["ArrowRight", "ArrowDown"]);
const PREV_KEYS = new Set(["ArrowLeft", "ArrowUp"]);

/**
 * Chip-styled radio group with WAI-ARIA radio keyboard behavior: one tab stop
 * (the checked chip, or the first when none is checked) and arrow keys that
 * move focus and selection together, wrapping at either end.
 */
function ChipRadioGroup<T extends string>({
	label,
	options,
	value,
	onChange,
	firstRef,
	className,
	chipClassName,
}: ChipRadioGroupProps<T>) {
	const chipRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const checkedIndex = options.findIndex((o) => o.value === value);
	const tabStop = Math.max(checkedIndex, 0);

	const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
		let step = 0;
		if (NEXT_KEYS.has(e.key)) step = 1;
		else if (PREV_KEYS.has(e.key)) step = -1;
		else return;
		e.preventDefault();
		const next = (i + step + options.length) % options.length;
		onChange(options[next].value);
		chipRefs.current[next]?.focus();
	};

	return (
		<div className={className} role="radiogroup" aria-label={label}>
			{options.map((option, i) => {
				const selected = value === option.value;
				return (
					// biome-ignore lint/a11y/useSemanticElements: chip-styled radio; swapping to <input type="radio"> is a UI rework.
					<button
						key={option.value}
						ref={(el) => {
							chipRefs.current[i] = el;
							if (i === 0 && firstRef) firstRef.current = el;
						}}
						type="button"
						role="radio"
						aria-checked={selected}
						tabIndex={i === tabStop ? 0 : -1}
						onClick={() => onChange(option.value)}
						onKeyDown={(e) => handleKeyDown(e, i)}
						className={`${chipClassName} border transition-colors cursor-pointer ${
							selected
								? "bg-[#ECFDF5] border-[#16A34A] text-[#15803D] font-bold"
								: "bg-white border-[#E5E7EB] text-[#374151] hover:border-[#D1D5DB]"
						}`}
					>
						{option.label}
					</button>
				);
			})}
		</div>
	);
}
