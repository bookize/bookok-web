// Figma P-1 (concern input) / P-2 (profile gate) constants

import type { AgeGroup, FeedbackValue, Gender } from "@shared/api/types";

export interface AgeGroupOption {
	value: AgeGroup;
	label: string;
}

export const AGE_GROUPS: AgeGroupOption[] = [
	{ value: "child", label: "어린이" },
	{ value: "teen", label: "청소년" },
	{ value: "20s", label: "20대" },
	{ value: "30s", label: "30대" },
	{ value: "40s", label: "40대" },
	{ value: "50s", label: "50대" },
	{ value: "60s_plus", label: "60대 이상" },
];

export interface GenderOption {
	value: Gender;
	label: string;
}

export const GENDERS: GenderOption[] = [
	{ value: "female", label: "여성" },
	{ value: "male", label: "남성" },
	{ value: "none", label: "선택 안 함" },
];

export interface ExampleConcern {
	tag: string;
	text: string;
}

export const EXAMPLE_CONCERNS: ExampleConcern[] = [
	{ tag: "자기계발", text: "일잘러가 되고 싶은데 뻔한 자기계발서는 싫어요" },
	{ tag: "위로·에세이", text: "번아웃이 와서 아무 생각 없이 위로받고 싶어요" },
	{ tag: "가볍게", text: "요즘 집중력이 떨어져서 가볍게 읽을 책이 필요해요" },
	{ tag: "육아·가족", text: "아이와 함께 읽을 만한 책을 찾고 있어요" },
];

export const CONCERN_MIN_LENGTH = 10;
export const CONCERN_MAX_LENGTH = 500;

export const FEEDBACK_OPTIONS: Array<{ value: FeedbackValue; label: string }> =
	[
		{ value: "like", label: "딱 내 얘기예요" },
		{ value: "already_read", label: "이미 읽었어요" },
		{ value: "dislike", label: "조금 안 맞아요" },
	];

export const DISLIKE_REASON_CHIPS: string[] = [
	"너무 어려움",
	"주제가 다름",
	"분량 안 맞음",
	"이미 아는 내용",
];
