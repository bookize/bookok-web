import { describe, expect, it } from "vitest";
import { rateLimitMessage } from "./recommendClient";

describe("rateLimitMessage", () => {
	it("maps each bookok-api 429 reason", () => {
		expect(rateLimitMessage("minute").reason).toBe("minute");
		expect(rateLimitMessage("daily").message).toContain("내일");
		expect(rateLimitMessage("global").message).toContain("마감");
	});

	it("falls back for a missing or unknown reason", () => {
		expect(rateLimitMessage(undefined).reason).toBeUndefined();
		expect(rateLimitMessage("other").message).toContain("잠시 후");
	});
});
