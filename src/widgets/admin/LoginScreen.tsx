"use client";

import {
	signInWithGoogle,
	signInWithPassword,
} from "@features/admin/auth/firebase";
import {
	isKakaoLoginAvailable,
	startKakaoLogin,
} from "@features/admin/auth/kakaoLogin";
import { loginErrorMessage } from "@features/admin/auth/loginEmail";
import { Button, FIELD, Field } from "@features/admin/ui";
import { type FormEvent, useState } from "react";

export default function LoginScreen() {
	const [pending, setPending] = useState(false);
	const [error, setError] = useState<string | null>(null);

	// 성공하면 AdminGate가 로그인 상태를 보고 화면을 바꾼다
	const attempt = async (signIn: () => Promise<void>) => {
		setPending(true);
		setError(null);
		try {
			await signIn();
		} catch (err) {
			setError(loginErrorMessage(err));
		} finally {
			setPending(false);
		}
	};

	const submit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = new FormData(e.currentTarget);
		void attempt(() =>
			signInWithPassword(String(form.get("id")), String(form.get("password"))),
		);
	};

	return (
		<main className="flex min-h-dvh items-center justify-center bg-gray-55 p-4">
			<div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
				<h1 className="text-xl font-bold text-gray-900">북콕 키즈 관리자</h1>
				<p className="mt-1 mb-6 text-sm text-gray-600">
					관리자로 지정된 계정으로 로그인해 주세요.
				</p>
				<form onSubmit={submit} className="space-y-4">
					<Field label="아이디 또는 이메일">
						<input
							name="id"
							required
							autoComplete="username"
							autoCapitalize="none"
							className={FIELD}
						/>
					</Field>
					<Field label="비밀번호">
						<input
							name="password"
							type="password"
							required
							autoComplete="current-password"
							className={FIELD}
						/>
					</Field>
					{error && (
						<p role="alert" className="text-sm font-medium text-red-700">
							{error}
						</p>
					)}
					<Button
						type="submit"
						variant="primary"
						disabled={pending}
						className="min-h-11 w-full"
					>
						로그인
					</Button>
				</form>
				<div className="my-5 flex items-center gap-3 text-xs text-gray-500">
					<span className="h-px flex-1 bg-gray-200" />
					또는
					<span className="h-px flex-1 bg-gray-200" />
				</div>
				<div className="space-y-2">
					<Button
						disabled={pending}
						onClick={() => attempt(signInWithGoogle)}
						className="min-h-11 w-full"
					>
						Google로 로그인
					</Button>
					{isKakaoLoginAvailable() && (
						<button
							type="button"
							disabled={pending}
							onClick={() => attempt(startKakaoLogin)}
							className="min-h-11 w-full rounded-lg bg-[#FEE500] text-sm font-semibold text-[#191919] hover:bg-[#F5DC00] disabled:opacity-50"
						>
							카카오로 로그인
						</button>
					)}
				</div>
			</div>
		</main>
	);
}
