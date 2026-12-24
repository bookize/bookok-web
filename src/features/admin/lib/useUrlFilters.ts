import { usePathname, useRouter, useSearchParams } from "next/navigation";

/** 목록 조건을 주소에 둔다. 새로고침·뒤로 가기·링크 이동에 그대로 남는다. */
export function useUrlFilters() {
	const params = useSearchParams();
	const pathname = usePathname();
	const router = useRouter();

	/** 조건을 바꾼다. `page`를 함께 주지 않으면 1쪽으로 돌아간다. 빈 값은 지운다. */
	const set = (changes: Record<string, string | number | null>) => {
		const next = new URLSearchParams(params);
		next.delete("page");
		for (const [key, value] of Object.entries(changes)) {
			if (value === null || value === "") next.delete(key);
			else next.set(key, String(value));
		}
		const query = next.toString();
		router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
	};

	return {
		get: (key: string) => params.get(key) ?? "",
		page: Math.max(1, Number(params.get("page")) || 1),
		/** useAdminQuery의 key로 쓴다 */
		key: params.toString(),
		set,
	};
}

/** 주소의 "true"/"false"를 API 조건으로. 그 밖에는 조건 없음. */
export const toFlag = (value: string): boolean | undefined =>
	value === "true" ? true : value === "false" ? false : undefined;
