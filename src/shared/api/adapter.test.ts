import { describe, expect, it } from "vitest";
import {
	fromApiLibrariesResponse,
	fromApiRecommendationResponse,
	toApiProfileBody,
	toApiRecommendationRequest,
} from "./adapter";

describe("fromApiLibrariesResponse", () => {
	it("maps bookok-api fields and loan states", () => {
		const res = fromApiLibrariesResponse({
			status: "ok",
			baseDate: "2026-12-09",
			libraries: [
				{
					name: "정독도서관",
					address: "종로",
					homepage: "http://x",
					latitude: 37.5,
					longitude: 126.9,
					loanAvailable: true,
				},
				{
					name: "종로도서관",
					address: "종로",
					homepage: null,
					latitude: null,
					longitude: null,
					loanAvailable: false,
				},
				{
					name: "확인불가",
					address: "a",
					homepage: null,
					latitude: 1,
					longitude: null,
					loanAvailable: null,
				},
				// OpenAPI `partial` example omits `loanAvailable` instead of sending null
				{
					name: "생략됨",
					address: "b",
					homepage: null,
					latitude: null,
					longitude: null,
					loanAvailable: undefined as unknown as null,
				},
			],
		});

		expect(res.libraries[0]).toEqual({
			libName: "정독도서관",
			address: "종로",
			homepage: "http://x",
			hasBook: true,
			loanAvailable: true,
			unavailable: false,
			fallbackCoords: { lat: 37.5, lng: 126.9 },
		});
		expect(res.libraries[1]).toMatchObject({
			loanAvailable: false,
			unavailable: false,
			homepage: undefined,
		});
		expect(res.libraries[1].fallbackCoords).toBeUndefined();
		// null = only this library's loan check failed; holding is still valid
		expect(res.libraries[2]).toMatchObject({
			hasBook: true,
			loanAvailable: false,
			unavailable: true,
		});
		expect(res.libraries[2].fallbackCoords).toBeUndefined();
		expect(res.libraries[3]).toMatchObject({
			hasBook: true,
			loanAvailable: false,
			unavailable: true,
		});
		expect(res.libraries[3].fallbackCoords).toBeUndefined();
	});
});

describe("fromApiRecommendationResponse", () => {
	it("ranks items and keeps null pages empty", () => {
		const res = fromApiRecommendationResponse({
			requestId: "r",
			concernApplied: true,
			items: [
				{
					isbn: "1",
					title: "t",
					author: "a",
					coverUrl: "c",
					pages: null,
					reason: "r",
					reasonType: "llm",
					buyUrl: "b",
				},
			],
		});

		expect(res.recommendations[0]).toMatchObject({
			rank: 1,
			pageCount: undefined,
		});
	});
});

describe("toApiRecommendationRequest", () => {
	it("sends the trimmed concern only", () => {
		expect(
			toApiRecommendationRequest({ concern: "  이직 고민이에요  " }),
		).toEqual({ concern: "이직 고민이에요" });
	});
});

describe("toApiProfileBody", () => {
	it("maps age group to the age code and omits a blank email", () => {
		expect(
			toApiProfileBody({
				requestId: "r",
				gender: "none",
				ageGroup: "60s_plus",
				email: "   ",
			}),
		).toEqual({ gender: "none", ageGroup: "60" });
	});

	it("keeps a trimmed email when given", () => {
		expect(
			toApiProfileBody({
				requestId: "r",
				gender: "female",
				ageGroup: "child",
				email: " a@b.kr ",
			}),
		).toEqual({ gender: "female", ageGroup: "8", email: "a@b.kr" });
	});
});
