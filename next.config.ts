import type { NextConfig } from "next";

const target = process.env.API_PROXY_TARGET;

const nextConfig: NextConfig = {
	trailingSlash: true,
	images: {
		unoptimized: true,
		remotePatterns: [
			{ protocol: "https", hostname: "image.yes24.com" },
			{ protocol: "https", hostname: "*.yes24.com" },
		],
	},
	// bookok-api(FastAPI) 프록시. 필요한 4개 경로만 연다(`/api/*` 전체를 넘기지 않는다).
	// trailingSlash: true 라서 source 는 슬래시로 끝나고, FastAPI 라우트는 슬래시가 없으므로
	// destination 은 슬래시 없이 보낸다(있으면 FastAPI 가 307 으로 백엔드 주소를 노출).
	...(target
		? {
				async rewrites() {
					return [
						{
							source: "/api/recommendations/",
							destination: `${target}/api/recommendations`,
						},
						{ source: "/api/feedback/", destination: `${target}/api/feedback` },
						{ source: "/api/clicks/", destination: `${target}/api/clicks` },
						{
							source: "/api/recommendations/:id/profile/",
							destination: `${target}/api/recommendations/:id/profile`,
						},
						{
							source: "/api/books/:isbn/libraries/",
							destination: `${target}/api/books/:isbn/libraries`,
						},
					];
				},
			}
		: {}),
};

export default nextConfig;
