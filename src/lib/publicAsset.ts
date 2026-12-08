/** Keep public assets under the app's deployment path, including GitHub Pages. */
export function publicAsset(url: string): string {
  if (!url.startsWith("/") || url.startsWith("//")) return url;
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
}
