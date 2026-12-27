"use client";

import { useAdminSession } from "@features/admin/AdminSession";
import { signOutAdmin } from "@features/admin/auth/firebase";
import {
	BarChart3,
	FileText,
	Flag,
	LogOut,
	Megaphone,
	MessageSquare,
	Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const MENU = [
	{ href: "/admin/reports/", label: "신고·문의", icon: Flag },
	{ href: "/admin/posts/", label: "글", icon: FileText },
	{ href: "/admin/comments/", label: "댓글", icon: MessageSquare },
	{ href: "/admin/users/", label: "회원", icon: Users },
	{ href: "/admin/popups/", label: "팝업", icon: Megaphone },
	{ href: "/admin/stats/", label: "통계", icon: BarChart3 },
];

export default function AdminShell({
	account,
	children,
}: {
	account: string;
	children: ReactNode;
}) {
	const pathname = usePathname();
	const { me, pendingReports } = useAdminSession();

	return (
		<div className="min-h-dvh bg-gray-55 lg:flex">
			<aside className="border-b border-gray-200 bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-56 lg:shrink-0 lg:flex-col lg:border-r lg:border-b-0">
				<div className="flex items-center justify-between px-4 pt-3 lg:px-5 lg:pt-6 lg:pb-4">
					<p className="font-bold text-gray-900">북콕 키즈 관리자</p>
					<SignOutButton className="lg:hidden" />
				</div>
				<nav
					aria-label="관리자 메뉴"
					className="scrollbar-hide flex gap-1 overflow-x-auto p-2 lg:flex-1 lg:flex-col lg:px-3"
				>
					{MENU.map(({ href, label, icon: Icon }) => {
						const active = `${pathname}/`.startsWith(href);
						return (
							<Link
								key={href}
								href={href}
								aria-current={active ? "page" : undefined}
								className={`flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-semibold ${
									active
										? "bg-[#2E5A44] text-white"
										: "text-gray-700 hover:bg-gray-100"
								}`}
							>
								<Icon size={17} aria-hidden />
								{label}
								{href === "/admin/reports/" && pendingReports > 0 && (
									<span className="ml-auto rounded-full bg-red-600 px-2 text-xs leading-5 text-white tabular-nums">
										<span className="sr-only">대기 </span>
										{pendingReports}
									</span>
								)}
							</Link>
						);
					})}
				</nav>
				<div className="hidden border-t border-gray-200 p-4 lg:block">
					<p className="truncate text-sm font-semibold text-gray-900">
						{me.nickname ?? "닉네임 없음"}
					</p>
					<p className="mb-2 truncate text-xs text-gray-500">{account}</p>
					<SignOutButton />
				</div>
			</aside>
			<main className="mx-auto w-full min-w-0 max-w-6xl p-4 lg:p-8">
				{children}
			</main>
		</div>
	);
}

function SignOutButton({ className = "" }: { className?: string }) {
	return (
		<button
			type="button"
			onClick={() => signOutAdmin()}
			className={`inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-gray-900 ${className}`}
		>
			<LogOut size={15} aria-hidden />
			로그아웃
		</button>
	);
}
