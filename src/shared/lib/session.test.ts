import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSessionId } from "./session";

function stubStorage(initial: Record<string, string> = {}) {
	const store = new Map(Object.entries(initial));
	vi.stubGlobal("window", {
		localStorage: {
			getItem: (k: string) => store.get(k) ?? null,
			setItem: (k: string, v: string) => store.set(k, v),
		},
	});
}

describe("getSessionId", () => {
	beforeEach(() => stubStorage());
	afterEach(() => vi.unstubAllGlobals());

	it("creates an ID bookok-api accepts and reuses it", () => {
		const id = getSessionId();
		expect(id).toMatch(/^[A-Za-z0-9_-]{8,64}$/);
		expect(getSessionId()).toBe(id);
	});

	it("replaces a stored value bookok-api would reject", () => {
		stubStorage({ bookok_session_id: "bad id!" });
		expect(getSessionId()).toMatch(/^[A-Za-z0-9_-]{8,64}$/);
	});

	it("falls back to a per-tab ID when storage is blocked", () => {
		vi.stubGlobal("window", {
			localStorage: {
				getItem: () => {
					throw new Error("blocked");
				},
			},
		});
		const id = getSessionId();
		expect(id).toMatch(/^[A-Za-z0-9_-]{8,64}$/);
		expect(getSessionId()).toBe(id);
	});
});
