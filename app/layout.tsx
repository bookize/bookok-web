import { GoogleTagManager } from "@shared/ui/GoogleTagManager";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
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

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
};

export const metadata: Metadata = {
	title: "Book,ok",
	description:
		"지금의 고민과 상황을 알려 주시면, 목차까지 읽고 책을 골라 드려요.",
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="ko" className={pretendard.variable}>
			<body className="antialiased">
				<GoogleTagManager />
				{children}
				<Toaster position="bottom-center" richColors closeButton />
			</body>
		</html>
	);
}
