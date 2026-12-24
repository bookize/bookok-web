// bookok-api의 OpenAPI에서 /admin이 쓰는 경로만 골라 TypeScript 타입을 만든다.
// 사용: npm run gen:admin-api (다른 서버: OPENAPI_URL=http://localhost:8000/openapi.json)
import { writeFile } from "node:fs/promises";
import openapiTS, { astToString } from "openapi-typescript";

const SOURCE = process.env.OPENAPI_URL ?? "https://api.bookok.kr/openapi.json";
const OUTPUT = new URL("../src/features/admin/api/schema.ts", import.meta.url);

const isUsed = (path) =>
	path.startsWith("/api/v1/kids/admin/") || path === "/api/v1/me";

const res = await fetch(SOURCE);
if (!res.ok) throw new Error(`OpenAPI를 받지 못했습니다: ${res.status}`);
const spec = await res.json();

const paths = Object.fromEntries(
	Object.entries(spec.paths).filter(([path]) => isUsed(path)),
);
if (Object.keys(paths).length < 2) {
	throw new Error("OpenAPI에 관리자 경로가 없습니다.");
}

// 고른 경로가 참조하는 스키마만 남긴다
const schemas = {};
const visit = (node) => {
	if (Array.isArray(node)) return node.forEach(visit);
	if (node === null || typeof node !== "object") return;
	const name =
		typeof node.$ref === "string" &&
		node.$ref.match(/^#\/components\/schemas\/(.+)$/)?.[1];
	if (name && !(name in schemas)) {
		schemas[name] = spec.components.schemas[name];
		visit(schemas[name]);
	}
	Object.values(node).forEach(visit);
};
visit(paths);

const ast = await openapiTS({
	...spec,
	paths,
	components: { ...spec.components, schemas },
});
await writeFile(
	OUTPUT,
	`// npm run gen:admin-api로 만든 파일. 손으로 고치지 않는다.\n\n${astToString(ast)}`,
);
console.log(
	`경로 ${Object.keys(paths).length}개, 스키마 ${Object.keys(schemas).length}개`,
);
