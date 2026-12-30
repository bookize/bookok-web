// Figma P-1 (concern input) / P-2 (profile gate) constants

import type { AgeGroup, FeedbackValue, Gender } from "@shared/api/types";

export interface AgeGroupOption {
	value: AgeGroup;
	label: string;
}

export const AGE_GROUPS: AgeGroupOption[] = [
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

export const EXAMPLE_CONCERNS: string[] = [
	"일잘러가 되고 싶은데 뻔한 자기계발서는 싫어요",
	"번아웃이 와서 아무 생각 없이 위로받고 싶어요",
	"요즘 집중력이 떨어져서 가볍게 읽을 책이 필요해요",
	"아이와 함께 읽을 만한 책을 찾고 있어요",
];

export const CONCERN_MIN_LENGTH = 10;
export const CONCERN_MAX_LENGTH = 500;

/** 고민 제출 전 만 14세 이상 확인 문구. PM·법무 확인 전 초안(bookok-api #36, #97). */
export const AGE14_COPY = {
	required: "[필수]",
	label: "만 14세 이상입니다",
	privacyNotice:
		"입력한 고민은 책 추천을 위해 외부 AI(OpenAI)로 전송되고, 90일 동안 보관한 뒤 삭제돼요. 이름, 학교, 연락처는 적지 마세요.",
	privacyLink: "개인정보 처리방침",
	under14Notice: "만 14세 미만이라면 보호자와 함께 북콕 키즈를 이용해 주세요.",
	kidsLink: "북콕 키즈 보기",
};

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
