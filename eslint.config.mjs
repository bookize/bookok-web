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
	// Biome auto-enables these via core/react/next domains; turning them off avoids duplicate warnings and colliding suppressions.
	{
		rules: {
			"@next/next/no-img-element": "off",
			"@next/next/google-font-display": "off",
			"@next/next/no-head-element": "off",
			"@next/next/no-sync-scripts": "off",
			"react-hooks/rules-of-hooks": "off",
			"react-hooks/exhaustive-deps": "off",
		},
	},
	globalIgnores([
		".next/**",
		"out/**",
		"build/**",
		"next-env.d.ts",
		"node_modules/**",
	]),
]);
