"use client";

import { CONCERN_MIN_LENGTH } from "@features/recommend-form/constants";
import {
	fetchRecommendations,
	submitRecommendationProfile,
} from "@shared/api/recommendClient";
import type {
	ConciergeApiError,
	FeedbackValue,
	RecommendationProfile,
	RecommendationResponse,
	RegionSelection,
} from "@shared/api/types";
import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useMemo,
	useState,
} from "react";

interface ConciergeContextValue {
	concern: string;
	/** Self-declared "14 or older" check; never sent to the server or stored. */
	age14Confirmed: boolean;
	/** Gender/age entered once per tab session; null keeps results blurred. */
	profile: RecommendationProfile | null;
	regionSelection: RegionSelection | null;
	lastResponse: RecommendationResponse | null;
	isSubmitting: boolean;
	apiError: ConciergeApiError | null;
	feedbackMap: Record<string, FeedbackValue>;
	setAge14Confirmed: (confirmed: boolean) => void;
	setRegionSelection: (region: RegionSelection | null) => void;
	setFeedbackLocked: (
		requestId: string,
		isbn: string,
		feedback: FeedbackValue,
	) => void;
	submitRecommendation: (
		concern: string,
	) => Promise<RecommendationResponse | null>;
	retryLastRecommendation: () => Promise<RecommendationResponse | null>;
	/** Sends the profile for `requestId`, then unlocks results even if sending fails. */
	submitProfile: (
		requestId: string,
		profile: RecommendationProfile,
		email?: string,
	) => Promise<{ sent: boolean }>;
}

const ConciergeContext = createContext<ConciergeContextValue | null>(null);

export function ConciergeProvider({ children }: { children: ReactNode }) {
	// Memory-only state per Notion 12/01 privacy policy (never persisted to localStorage/cookies)
	const [concern, setConcern] = useState("");
	const [age14Confirmed, setAge14Confirmed] = useState(false);
	const [profile, setProfile] = useState<RecommendationProfile | null>(null);
	const [regionSelection, setRegionSelection] =
		useState<RegionSelection | null>(null);
	const [lastResponse, setLastResponse] =
		useState<RecommendationResponse | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [apiError, setApiError] = useState<ConciergeApiError | null>(null);
	const [feedbackMap, setFeedbackMap] = useState<Record<string, FeedbackValue>>(
		{},
	);

	const submitRecommendation = useCallback(async (nextConcern: string) => {
		setConcern(nextConcern);
		setIsSubmitting(true);
		setApiError(null);

		try {
			const res = await fetchRecommendations({ concern: nextConcern });
			setLastResponse(res);
			return res;
		} catch (err) {
			setApiError(err as ConciergeApiError);
			return null;
		} finally {
			setIsSubmitting(false);
		}
	}, []);

	// Never retries with a concern the user did not write (e.g. after a reload
	// wiped memory-only state); callers send the user back to the form instead.
	const retryLastRecommendation = useCallback(async () => {
		if (concern.trim().length < CONCERN_MIN_LENGTH) return null;
		return submitRecommendation(concern);
	}, [concern, submitRecommendation]);

	const submitProfile = useCallback(
		async (
			requestId: string,
			nextProfile: RecommendationProfile,
			email?: string,
		) => {
			let sent = true;
			try {
				await submitRecommendationProfile({
					requestId,
					...nextProfile,
					email,
				});
			} catch {
				// Collection failure must not lock the user out of their results.
				sent = false;
			}
			setProfile(nextProfile);
			return { sent };
		},
		[],
	);

	const setFeedbackLocked = useCallback(
		(requestId: string, isbn: string, feedback: FeedbackValue) => {
			setFeedbackMap((prev) => ({
				...prev,
				[`${requestId}:${isbn}`]: feedback,
			}));
		},
		[],
	);

	const value = useMemo<ConciergeContextValue>(
		() => ({
			concern,
			age14Confirmed,
			profile,
			regionSelection,
			lastResponse,
			isSubmitting,
			apiError,
			feedbackMap,
			setAge14Confirmed,
			setRegionSelection,
			setFeedbackLocked,
			submitRecommendation,
			retryLastRecommendation,
			submitProfile,
		}),
		[
			concern,
			age14Confirmed,
			profile,
			regionSelection,
			lastResponse,
			isSubmitting,
			apiError,
			feedbackMap,
			setFeedbackLocked,
			submitRecommendation,
			retryLastRecommendation,
			submitProfile,
		],
	);

	return (
		<ConciergeContext.Provider value={value}>
			{children}
		</ConciergeContext.Provider>
	);
}

export function useConcierge(): ConciergeContextValue {
	const ctx = useContext(ConciergeContext);
	if (!ctx) {
		throw new Error("useConcierge must be used within ConciergeProvider");
	}
	return ctx;
}
