// GTM dataLayer 이벤트 전송 (웹 전용). 개인정보 키는 보내기 전에 걸러낸다.

export type AppEnv = "production" | "preview" | "development";

const PII_BLOCKLIST = new Set([
    "email",
    "phone",
    "name",
    "nickname",
    "birthdate",
    "message",
    "content",
    "concern",
    "password",
]);

declare global {
    interface Window {
        dataLayer?: Array<Record<string, unknown>>;
    }
}

export function getAppEnv(): AppEnv {
    if (typeof window === "undefined") return "development";
    const host = window.location.hostname.toLowerCase();
    if (host === "bookok.kr" || host === "www.bookok.kr") return "production";
    if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) return "development";
    return "preview";
}

export function getDeviceType(): string {
    if (typeof window === "undefined") return "desktop_web";
    const ua = navigator.userAgent.toLowerCase();
    if (/mobile|iphone|ipod|android.*mobile|windows phone/i.test(ua)) return "mobile_web";
    if (/ipad|android(?!.*mobile)|tablet/i.test(ua)) return "tablet_web";
    return "desktop_web";
}

export function sanitizeParams(params: Record<string, unknown> = {}): Record<string, unknown> {
    const clean: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(params)) {
        if (value === undefined) continue;
        if (PII_BLOCKLIST.has(key.toLowerCase())) continue;
        clean[key] = value;
    }
    return clean;
}

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
    if (typeof window === "undefined") return;
    try {
        const appEnv = getAppEnv();
        const payload: Record<string, unknown> = {
            event: name,
            ...sanitizeParams(params),
            device_type: getDeviceType(),
            app_env: appEnv,
            ...(appEnv !== "production" ? { debug_mode: true } : {}),
        };
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(payload);
        if (appEnv === "development") console.debug("[BookOk Analytics]", payload);
    } catch {
        // 분석 실패는 사용자 경험에 영향을 주지 않는다
    }
}
