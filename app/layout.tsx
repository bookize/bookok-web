import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Toaster } from "sonner";
import "./globals.css";

const pretendard = localFont({
	src: [
		{
			path: "../public/fonts/Pretendard-Regular.subset.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../public/fonts/Pretendard-Medium.subset.woff2",
			weight: "500",
			style: "normal",
		},
		{
			path: "../public/fonts/Pretendard-SemiBold.subset.woff2",
			weight: "600",
			style: "normal",
		},
		{
			path: "../public/fonts/Pretendard-Bold.subset.woff2",
			weight: "700",
			style: "normal",
		},
		{
			path: "../public/fonts/Pretendard-ExtraBold.subset.woff2",
			weight: "800",
			style: "normal",
		},
		{
			path: "../public/fonts/Pretendard-Black.subset.woff2",
			weight: "900",
			style: "normal",
		},
	],
	variable: "--font-pretendard",
	display: "swap",
	fallback: ["-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
});

// GTM은 NEXT_PUBLIC_GTM_ID가 있을 때만 붙인다.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
};

export const metadata: Metadata = {
	title: "Book,ok | AI 북 컨시어지 · Beta",
	description:
		"지금의 고민과 상황을 알려 주시면, 목차까지 읽고 책을 골라 드려요.",
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="ko" className={pretendard.variable}>
			<body className="antialiased">
				{GTM_ID && (
					<Script id="gtm-init" strategy="afterInteractive">
						{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
					</Script>
				)}
				{children}
				<Toaster position="bottom-center" richColors closeButton />
			</body>
		</html>
	);
}
