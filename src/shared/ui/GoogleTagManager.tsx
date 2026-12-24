"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

// GTM은 NEXT_PUBLIC_GTM_ID가 있을 때만 붙인다.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/** 회원 정보를 다루는 /admin에는 외부 태그를 붙이지 않는다. */
export function GoogleTagManager() {
	const pathname = usePathname();
	if (!GTM_ID || /^\/admin(\/|$)/.test(pathname ?? "")) return null;
	return (
		<Script id="gtm-init" strategy="afterInteractive">
			{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
		</Script>
	);
}
