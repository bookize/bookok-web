import type { NextConfig } from "next";

// bookok-api는 브라우저가 직접 호출한다(NEXT_PUBLIC_API_BASE_URL, src/shared/lib/api.ts).
// Next.js가 중계하면 모든 사용자가 Vercel IP로 보여 비로그인 호출 제한이 서비스 전체에 걸리므로 rewrites를 두지 않는다.
const nextConfig: NextConfig = {
	trailingSlash: true,
	images: {
		unoptimized: true,
		remotePatterns: [
			{ protocol: "https", hostname: "image.yes24.com" },
			{ protocol: "https", hostname: "*.yes24.com" },
		],
	},
};

export default nextConfig;
