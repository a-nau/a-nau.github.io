/** Site path without the deployment base (e.g. "/website/blog" → "/blog") */
export function withoutBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "")
  if (!base || !pathname.startsWith(base)) return pathname
  return pathname.slice(base.length) || "/"
}
