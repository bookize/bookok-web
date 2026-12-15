import { afterEach, describe, expect, it, vi } from "vitest";
import { apiUrl } from "./api";

describe("apiUrl", () => {
	afterEach(() => vi.unstubAllEnvs());

	it("prefixes the bookok-api base URL without a trailing slash", () => {
		vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.example.com/");
		expect(apiUrl("/api/v1/recommendations")).toBe(
			"https://api.example.com/api/v1/recommendations",
		);
	});

	it("keeps the query string as is", () => {
		vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.example.com");
		expect(apiUrl("/api/v1/books/1/libraries?region=11010")).toBe(
			"https://api.example.com/api/v1/books/1/libraries?region=11010",
		);
	});
});
