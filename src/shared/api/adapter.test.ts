import { describe, expect, it } from "vitest";
import {
	fromApiLibrariesResponse,
	fromApiRecommendationResponse,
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
	it("ranks items, keeps null pages empty, and maps known relax suggestions only", () => {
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
			relaxSuggestions: [
				{ field: "pageRange", value: "any", extraCount: 2 },
				{ field: "kdc", value: "1", extraCount: 1 },
				{ field: "pageRange", value: "bogus", extraCount: 1 },
				{ field: "pageRange", value: "toString", extraCount: 1 },
			],
		});

		expect(res.recommendations[0]).toMatchObject({
			rank: 1,
			pageCount: undefined,
		});
		expect(res.relaxSuggestions).toEqual([
			{ label: "분량 상관없이 보기 (+2권)", patch: { pageRange: "any" } },
		]);
	});

	it("defaults missing relaxSuggestions to an empty list", () => {
		const res = fromApiRecommendationResponse({
			requestId: "r",
			concernApplied: false,
			items: [],
		});
		expect(res.relaxSuggestions).toEqual([]);
	});
});
