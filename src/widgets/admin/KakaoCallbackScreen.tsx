"use client";

import { completeKakaoLogin } from "@features/admin/auth/kakaoLogin";
import { loginErrorMessage } from "@features/admin/auth/loginEmail";
import { Button, Loading } from "@features/admin/ui";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

/** 카카오가 인증 코드를 붙여 돌려보내는 화면. 로그인을 마치면 /admin으로 간다. */
export default function KakaoCallbackScreen() {
	const router = useRouter();
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		completeKakaoLogin().then(
			() => router.replace("/admin"),
			(err) => setError(loginErrorMessage(err)),
		);
	}, [router]);

	if (!error) return <Loading label="카카오 로그인 중" />;
	return (
		<main className="flex min-h-dvh items-center justify-center bg-gray-55 p-4">
			<div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center">
				<h1 className="mb-2 text-lg font-bold text-gray-900">
					카카오로 로그인하지 못했어요
				</h1>
				<p role="alert" className="mb-5 text-sm text-gray-600">
					{error}
				</p>
				<Button variant="primary" onClick={() => router.replace("/admin")}>
					다시 로그인
				</Button>
			</div>
		</main>
	);
}
