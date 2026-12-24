import { createContext, useContext } from "react";
import type { Me } from "./api/client";

export type AdminSession = {
	me: Me;
	pendingReports: number;
	/** 신고를 처리한 뒤 메뉴의 대기 건수를 다시 읽는다 */
	refresh: () => void;
};

export const AdminSessionContext = createContext<AdminSession | null>(null);

export function useAdminSession(): AdminSession {
	const session = useContext(AdminSessionContext);
	if (!session) throw new Error("AdminGate 안에서만 쓸 수 있다");
	return session;
}
