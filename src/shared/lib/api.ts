/**
 * Normalizes API paths to end with a slash (next.config `trailingSlash: true`),
 * so requests hit the `/api/*` rewrites without a 308 redirect.
 *
 * @example
 * apiUrl('/api/recommendations')       // '/api/recommendations/'
 * apiUrl('/api/books/1/libraries?r=1') // '/api/books/1/libraries/?r=1'
 */
export function apiUrl(path: string): string {
	if (!path) return path;
	const [pathname, search] = path.split("?");
	let normalizedPath = pathname;
	if (
		normalizedPath &&
		!normalizedPath.endsWith("/") &&
		!normalizedPath.split("/").pop()?.includes(".")
	) {
		normalizedPath = `${normalizedPath}/`;
	}
	return `${normalizedPath}${search ? `?${search}` : ""}`;
}
