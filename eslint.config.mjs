import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// 일반 린트·포맷은 Biome이 맡는다. ESLint는 Biome에 없는 React Hooks(React Compiler 포함)와
// Next 규칙만 돌린다.
const KEEP = ["react-hooks/", "@next/next/"];
const onlyKept = (configs) =>
	configs.map((c) =>
		c.rules
			? {
					...c,
					rules: Object.fromEntries(
						Object.entries(c.rules).filter(([k]) =>
							KEEP.some((p) => k.startsWith(p)),
						),
					),
				}
			: c,
	);

export default defineConfig([
	...onlyKept(nextVitals),
	// Biome's lint/performance/noImgElement covers this; keeping both makes suppressions collide.
	{ rules: { "@next/next/no-img-element": "off" } },
	globalIgnores([
		".next/**",
		"out/**",
		"build/**",
		"next-env.d.ts",
		"node_modules/**",
	]),
]);
