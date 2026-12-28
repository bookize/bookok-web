"use client";

import { AdminSessionContext } from "@features/admin/AdminSession";
import { adminApi } from "@features/admin/api/client";
import type { AdminApiError } from "@features/admin/api/errors";
import {
	isFirebaseConfigured,
	signOutAdmin,
	type User,
	watchUser,
} from "@features/admin/auth/firebase";
import { requestKakaoAccountSwitch } from "@features/admin/auth/kakaoLogin";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import { Button, Loading } from "@features/admin/ui";
import { usePathname } from "next/navigation";
import { type ReactNode, Suspense, useEffect, useState } from "react";
import AdminShell from "./AdminShell";
import LoginScreen from "./LoginScreen";

const KAKAO_CALLBACK_PATH = "/admin/kakao/callback";

/**
 * /admin 전체의 보호 레이아웃. 브라우저에서만 로그인과 권한을 확인한다.
 * 관리자 판단은 서버가 한다(GET /stats가 403이면 권한 없음). 확인 전에는 children을 그리지 않는다.
 * 로그인을 마치는 카카오 콜백 화면만 예외다.
 */
export default function AdminGate({ children }: { children: ReactNode }) {
	// undefined: 로그인 상태를 아직 모름(서버 렌더링 포함)
	const pathname = usePathname();
	const [user, setUser] = useState<User | null | undefined>(undefined);

	useEffect(() => (isFirebaseConfigured ? watchUser(setUser) : undefined), []);

	if (!isFirebaseConfigured) {
		return (
			<Notice title="로그인 설정이 없어요">
				NEXT_PUBLIC_FIREBASE_* 환경변수를 넣고 다시 빌드해 주세요.
			</Notice>
		);
	}
	if (pathname.replace(/\/+$/, "") === KAKAO_CALLBACK_PATH) return children;
	if (user === undefined) return <Loading label="로그인 확인 중" />;
	if (user === null) return <LoginScreen />;
	return (
		<PermissionGate
			key={user.uid}
			account={user.email ?? user.displayName ?? ""}
		>
			{children}
		</PermissionGate>
	);
}

function PermissionGate({
	account,
	children,
}: {
	account: string;
	children: ReactNode;
}) {
	const { data, error, reload, loading } = useAdminQuery(
		"session",
		async (signal) => {
			// 첫 로그인이면 서버가 회원 행을 만든다. 동시에 부르지 않고 권한부터 확인한다.
			const stats = await adminApi.stats({}, signal);
			return { stats, me: await adminApi.me(signal) };
		},
	);
	// 화면을 쓰는 중 대기 건수를 다시 읽다 실패해도 쓰던 화면은 닫지 않는다
	const [last, setLast] = useState(data);
	if (data && data !== last) setLast(data);
	const session = data ?? last;

	if (session && error?.status !== 401 && error?.status !== 403) {
		return (
			<AdminSessionContext
				value={{
					me: session.me,
					pendingReports: session.stats.pendingReports,
					refresh: reload,
				}}
			>
				<AdminShell account={account}>
					<Suspense fallback={<Loading />}>{children}</Suspense>
				</AdminShell>
			</AdminSessionContext>
		);
	}
	if (!error) return <Loading label="권한 확인 중" />;
	return (
		<Notice title={noticeTitle(error)}>
			<span className="block">{noticeBody(error)}</span>
			{account && (
				<span className="mt-1 block break-all">로그인한 계정: {account}</span>
			)}
			<span className="mt-5 flex justify-center gap-2">
				<Button disabled={loading} onClick={reload}>
					다시 확인
				</Button>
				<Button
					variant="primary"
					onClick={() => {
						requestKakaoAccountSwitch();
						void signOutAdmin();
					}}
				>
					다른 계정으로 로그인
				</Button>
			</span>
		</Notice>
	);
}

function noticeTitle(error: AdminApiError): string {
	if (error.code === "account_deleted") return "탈퇴 처리 중인 계정이에요";
	if (error.status === 403) return "관리자 권한이 없어요";
	if (error.status === 401) return "로그인이 만료됐어요";
	if (error.status === 503) return "서비스 점검 중이에요";
	return "관리자 화면을 열지 못했어요";
}

function noticeBody(error: AdminApiError): string {
	if (error.code === "account_deleted") {
		return "앱에서 탈퇴를 취소한 뒤 다시 로그인해 주세요.";
	}
	if (error.status === 403) {
		return "다른 관리자에게 관리자 지정을 요청해 주세요.";
	}
	if (error.status === 503) return "잠시 후 다시 시도해 주세요.";
	return error.message;
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
	return (
		<main className="flex min-h-dvh items-center justify-center bg-gray-55 p-4">
			<div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center">
				<h1 className="mb-2 text-lg font-bold text-gray-900">{title}</h1>
				<div className="text-sm text-gray-600">{children}</div>
			</div>
		</main>
	);
}
