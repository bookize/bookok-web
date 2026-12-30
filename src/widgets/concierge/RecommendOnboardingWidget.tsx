"use client";

import RecommendForm from "@features/recommend-form/RecommendForm";
import { trackEvent } from "@shared/lib/analytics";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useConcierge } from "./ConciergeContext";
import CookieConsentBanner from "./CookieConsentBanner";

export default function RecommendOnboardingWidget() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const isEditing = searchParams?.get("edit") === "1";

	const {
		concern,
		age14Confirmed,
		isSubmitting,
		apiError,
		setAge14Confirmed,
		submitRecommendation,
	} = useConcierge();

	const handleSubmit = async (nextConcern: string) => {
		trackEvent("concierge_submit", {
			concern_length: nextConcern.length,
			is_edit: isEditing,
		});
		const promise = submitRecommendation(nextConcern);
		router.push("/recommend/result");
		const res = await promise;
		if (!res) {
			toast.info("추천 결과를 불러오는 중 문제가 발생했어요.");
		}
	};

	const serverError =
		apiError?.code === "invalid_input" && apiError.field === "concern"
			? apiError.message
			: null;

	return (
		<div className="min-h-[calc(100vh-68px)] bg-[#F9FAFB]">
			{/* PC Cookie Consent Bar */}
			<CookieConsentBanner variant="bar" />

			<div className="max-w-[880px] mx-auto px-4 sm:px-6 pt-10 sm:pt-[52px] pb-16 flex flex-col items-center">
				<span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold">
					AI 독서 추천 · Beta
				</span>
				<h1 className="mt-3.5 text-[28px] sm:text-[40px] font-bold leading-[1.3] text-[#111827] text-center tracking-[-0.02em]">
					어떤 책이 필요하세요?
				</h1>
				<p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.5] text-[#6B7280] text-center">
					주제나 지금의 고민을 적어주시면, 목차까지 읽고 딱 맞는 책 3권을
					골라드려요.
				</p>

				<div className="mt-8 w-full">
					<RecommendForm
						initialConcern={isEditing ? concern : ""}
						age14Confirmed={age14Confirmed}
						onAge14ConfirmedChange={setAge14Confirmed}
						isSubmitting={isSubmitting}
						serverError={serverError}
						onSubmit={handleSubmit}
					/>
				</div>

				{/* Mobile Cookie Consent Card */}
				<div className="mt-6 w-full">
					<CookieConsentBanner variant="card" />
				</div>

				<p className="mt-12 text-[12px] text-[#6B7280] text-center">
					AI가 생성한 추천 이유입니다. 제휴 링크를 통해 구매 시 북콕이 수수료를
					받을 수 있어요.
				</p>
			</div>
		</div>
	);
}
