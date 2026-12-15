/**
 * bookok-api 주소를 붙인 요청 URL.
 *
 * 브라우저가 bookok-api를 직접 호출한다(Next.js 중계 안 함). 중계하면 서버에는 모든 사용자가
 * Vercel IP 하나로 보여 비로그인 호출 제한이 서비스 전체에 걸린다(bookok-api #49, #55).
 * 주소는 `NEXT_PUBLIC_API_BASE_URL`(지금은 Cloud Run `run.app`, 나중에 `api.bookok.kr`).
 *
 * @example
 * apiUrl('/api/v1/recommendations') // 'https://…run.app/api/v1/recommendations'
 */
export function apiUrl(path: string): string {
	const base = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/+$/, "");
	return `${base}${path}`;
}
