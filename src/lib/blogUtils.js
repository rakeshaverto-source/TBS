// Helpers shared by the blog pages and the admin blog editor (browser + server safe).

/** "My First Post!" -> "my-first-post" */
export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
    .replace(/-+$/, "");
}

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Imported WordPress slugs can contain percent-encoded emoji; compare in decoded form. */
export function normalizeSlug(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/** "6 min read" from article HTML (about 200 words a minute). */
export function readTimeOf(html) {
  const words = String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/** ISO date -> "November 17, 2026" (the format used on the blog cards). */
export function displayDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Kolkata" });
}

/** Paragraph array (older admin posts) -> HTML */
export function paragraphsToHtml(paragraphs) {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return (paragraphs || []).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("\n");
}

const EMBED_HOSTS = /^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com|google\.com\/maps|maps\.google\.com)\//i;

/**
 * Removes anything that could run code from article HTML: scripts, event handlers,
 * javascript: links, forms, and iframes other than YouTube / Vimeo / Google Maps.
 */
export function sanitizeHtml(html) {
  return String(html || "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<\/?(script|style|object|embed|applet|meta|link|base|form|input|button|textarea|select)\b[^>]*>/gi, "")
    .replace(/<iframe\b([^>]*)>([\s\S]*?)<\/iframe\s*>/gi, (m, attrs) => {
      const src = attrs.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1] || "";
      return EMBED_HOSTS.test(src) ? m : "";
    })
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(href|src|xlink:href)\s*=\s*(["'])\s*(javascript|vbscript|data:text\/html)[^"']*\2/gi, ' $1="#"')
    .trim();
}
