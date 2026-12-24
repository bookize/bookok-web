import { useState } from "react";
import { toast } from "sonner";
import { toAdminApiError } from "../api/errors";

/** 저장 요청 한 건. 진행 중에는 `pending`이고, 결과는 토스트로 알린다. 성공하면 true. */
export function useAdminAction() {
	const [pending, setPending] = useState(false);
	const run = async (
		action: () => Promise<unknown>,
		success: string,
	): Promise<boolean> => {
		setPending(true);
		try {
			await action();
			toast.success(success);
			return true;
		} catch (err) {
			toast.error(toAdminApiError(err).message);
			return false;
		} finally {
			setPending(false);
		}
	};
	return { pending, run };
}
