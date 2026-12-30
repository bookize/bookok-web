import { describe, expect, it } from "vitest";
import { AGE_GROUPS } from "./constants";

describe("AGE_GROUPS", () => {
	it("만 14세 미만인 어린이를 선택지에 두지 않는다", () => {
		expect(AGE_GROUPS.map((group) => group.label)).toEqual([
			"청소년",
			"20대",
			"30대",
			"40대",
			"50대",
			"60대 이상",
		]);
	});
});
