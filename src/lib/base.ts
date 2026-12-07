/** Public path prefix. `/` in the preview, `/opo-check-in/` on GitHub Pages. */
export function asset(path: string): string {
  if (!path || /^(https?:|data:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || "/";
  return base + path.replace(/^\//, "");
}

/** In-site link, including the Pages prefix. Hash-only links stay as they are. */
export function sitePath(path: string): string {
  if (path.startsWith("#")) return path;
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  const hashAt = path.indexOf("#");
  const hash = hashAt >= 0 ? path.slice(hashAt) : "";
  const pathname = hashAt >= 0 ? path.slice(0, hashAt) : path;
  const normalized = pathname === "" || pathname === "/" ? "/" : pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (normalized === "/") return `${base || "/"}${hash}`;
  return `${base}${normalized}${hash}`;
}
