import { useEffect, useEffectEvent, useState } from "react";
import { type AdminApiError, toAdminApiError } from "../api/errors";

type Settled<T> = {
	key: string;
	requestKey: string;
	data?: T;
	error?: AdminApiError;
};

/**
 * `key`가 바뀌면 다시 읽는다. 늦게 온 이전 응답은 버린다.
 * `reload()`는 지금 내용을 둔 채 다시 읽는다.
 */
export function useAdminQuery<T>(
	key: string,
	load: (signal: AbortSignal) => Promise<T>,
) {
	const [version, setVersion] = useState(0);
	const [settled, setSettled] = useState<Settled<T> | null>(null);
	const requestKey = `${key}#${version}`;
	const run = useEffectEvent(load);

	useEffect(() => {
		const controller = new AbortController();
		run(controller.signal).then(
			(data) => {
				if (!controller.signal.aborted) setSettled({ key, requestKey, data });
			},
			(err: unknown) => {
				if (!controller.signal.aborted) {
					setSettled({ key, requestKey, error: toAdminApiError(err) });
				}
			},
		);
		return () => controller.abort();
	}, [key, requestKey]);

	const current = settled?.key === key ? settled : null;
	return {
		data: current?.data,
		error: current?.error,
		loading: settled?.requestKey !== requestKey,
		reload: () => setVersion((v) => v + 1),
	};
}
