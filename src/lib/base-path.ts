/**
 * Optional URL prefix for hosting the export under a sub-path, e.g. a GitHub
 * Pages project site at https://<user>.github.io/<repo>/. Set
 * NEXT_PUBLIC_BASE_PATH at build time (next.config.ts passes it to Next).
 */
const raw = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const BASE_PATH =
  raw && raw !== "/" ? `/${raw.replace(/^\/+|\/+$/g, "")}` : "";

/** Add the deployment base path to a root-relative internal path or public asset. */
export function withBasePath(path: string): string {
  if (!BASE_PATH || !path || !path.startsWith("/") || path.startsWith("//")) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}

/** Add the deployment base path to every URL candidate in an image `srcSet`. */
export function withBasePathSrcSet(srcSet?: string): string | undefined {
  if (!srcSet) return srcSet;
  return srcSet
    .split(",")
    .map((candidate) => candidate.trim())
    .filter(Boolean)
    .map((candidate) => {
      const [url, ...descriptor] = candidate.split(/\s+/);
      return [withBasePath(url), ...descriptor].join(" ");
    })
    .join(", ");
}

/** Remove the deployment base path from a browser pathname. */
export function stripBasePath(pathname: string): string {
  if (!BASE_PATH) return pathname;
  if (pathname === BASE_PATH) return "/";
  return pathname.startsWith(`${BASE_PATH}/`)
    ? pathname.slice(BASE_PATH.length)
    : pathname;
}
