// Non-blocking outbound click tracking via navigator.sendBeacon (S6)
// Only the YES24 purchase link is collected (bookok-api `target: "buy"`).

import { toApiClickBody } from "@shared/api/adapter";
import type { ClickEventPayload } from "@shared/api/types";
import { apiUrl } from "@shared/lib/api";

export function trackOutboundClick(payload: ClickEventPayload): void {
	if (typeof window === "undefined") return;

	// In mock mode without a live backend, skip network beacon calls
	if (process.env.NEXT_PUBLIC_API_MOCK !== "false") {
		return;
	}

	const apiBody = toApiClickBody(payload);
	if (!apiBody) return; // library / e-book clicks are not collected

	try {
		const { requestId, ...rest } = apiBody;
		const url = apiUrl(
			`/api/v1/recommendations/${encodeURIComponent(requestId)}/clicks`,
		);
		const body = JSON.stringify(rest);

		if (
			typeof navigator !== "undefined" &&
			typeof navigator.sendBeacon === "function"
		) {
			// Send a plain string (text/plain): bookok-api reads it as JSON, and an
			// application/json Blob would need a CORS preflight that sendBeacon cannot do.
			const sent = navigator.sendBeacon(url, body);
			if (sent) return;
		}

		void fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body,
			keepalive: true,
		}).catch(() => {});
	} catch {
		// Never block outbound user navigation on telemetry failure
	}
}
