import { SITE_URL, getSectionContent } from "@/lib/server/content";
import { getSeoSection } from "@/lib/server/seo";

// Rebuilt every hour so new or edited blog posts get listed
export const revalidate = 3600;

const PAGES = [
  "",
  "/about",
  "/admissions",
  "/core-curriculum",
  "/beyond-academics",
  "/beyond-the-classroom",
  "/careers",
  "/alumni",
  "/blogs",
  "/contact-us",
  "/helpline-numbers",
  "/faq",
  "/achievements",
  "/press-coverage",
  "/fee-module",
  "/mpd",
  "/staff-details",
  "/transfer-certificate",
  "/2024-25",
  "/2025-26",
  "/annual-report",
  "/bharat-sports-club",
];

// Pages marked noindex, or whose canonical URL points elsewhere, are left out
function listed(seo, path) {
  const s = seo[path] || {};
  if (s.noindex === true) return false;
  const c = typeof s.canonical === "string" ? s.canonical.trim().replace(/\/$/, "") : "";
  return !c || c === path || c === `${SITE_URL}${path}`;
}

export default async function sitemap() {
  const [{ posts }, seo] = await Promise.all([getSectionContent("blogs"), getSeoSection()]);
  return [
    ...PAGES.filter((p) => listed(seo, p || "/")).map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: "weekly",
      priority: p === "" ? 1 : 0.8,
    })),
    ...posts
      .filter((p) => {
        if (!p.slug || p.draft) return false;
        const s = seo[`/blogs/${p.slug}`] || {};
        // an explicit choice in the SEO section wins over the post's own noindex
        if (s.noindex === false) return listed(seo, `/blogs/${p.slug}`);
        return !p.seo?.noindex && listed(seo, `/blogs/${p.slug}`);
      })
      .map((p) => ({
        url: `${SITE_URL}/blogs/${p.slug}`,
        lastModified: p.updatedAt || p.publishedAt || undefined,
        changeFrequency: "monthly",
        priority: 0.6,
      })),
  ];
}
