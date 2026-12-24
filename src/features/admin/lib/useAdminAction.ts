import { useState } from "react";
import { toast } from "sonner";
import { type AdminApiError, toAdminApiError } from "../api/errors";

/**
 * 저장 요청 한 건. 진행 중에는 `pending`이고, 성공하면 true.
 * 결과는 토스트로 알린다. 단 모달은 토스트를 가리므로, 모달에서는 `inlineError`로 토스트를 끄고
 * `error`를 `Modal`에 넘겨 창 안에 보여 준다.
 */
export function useAdminAction({ inlineError = false } = {}) {
	const [pending, setPending] = useState(false);
	const [error, setError] = useState<AdminApiError | null>(null);
	const run = async (
		action: () => Promise<unknown>,
		success: string,
	): Promise<boolean> => {
		setPending(true);
		setError(null);
		try {
			await action();
			toast.success(success);
			return true;
		} catch (err) {
			const failure = toAdminApiError(err);
			setError(failure);
			if (!inlineError) toast.error(failure.message);
			return false;
		} finally {
			setPending(false);
		}
	};
	return { pending, error, run };
}
