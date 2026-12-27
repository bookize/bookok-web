import AdminGate from "@widgets/admin/AdminGate";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "북콕 키즈 관리자",
	description: null,
	robots: { index: false, follow: false },
};

export default function AdminLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return <AdminGate>{children}</AdminGate>;
}
