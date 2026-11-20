import "server-only";
import { getSectionContent } from "./content";
import { SEO_PAGES } from "@/lib/content/seoPages";
import { DEFAULT_SHARE_IMAGE, DEFAULT_SITE_NAME, SEO_GLOBAL_KEY, pageMetadata } from "@/lib/seo";

const filled = (s) => typeof s === "string" && s.trim() !== "";
const GA_ID = /^G-[A-Z0-9]{4,20}$/i; // Google Analytics 4 measurement ID
const GTM_ID = /^GTM-[A-Z0-9]{4,20}$/i; // Google Tag Manager container ID

/** The admin's saved "seo" section (page path -> fields, plus `_global`). */
export async function getSeoSection() {
  return (await getSectionContent("seo")) || {};
}

/** Site-wide SEO settings: site name, default share image, search console codes. */
export async function getSeoGlobal(section) {
  const g = (section || (await getSeoSection()))?.[SEO_GLOBAL_KEY] || {};
  const base = SEO_PAGES[SEO_GLOBAL_KEY] || {};
  const pick = (k) => (filled(g[k]) ? g[k].trim() : base[k] || "");
  return {
    siteName: pick("siteName") || DEFAULT_SITE_NAME,
    defaultImage: pick("defaultImage") || DEFAULT_SHARE_IMAGE,
    googleVerification: pick("googleVerification"),
    bingVerification: pick("bingVerification"),
    // only well-formed IDs reach the page, since they are written into a script
    gaId: GA_ID.test(pick("gaId")) ? pick("gaId").toUpperCase() : "",
    gtmId: GTM_ID.test(pick("gtmId")) ? pick("gtmId").toUpperCase() : "",
  };
}

/**
 * The SEO fields for one path: the admin's value where filled, otherwise `fallback`
 * (for pages, the defaults in seoPages.js; for blog posts, the post's own SEO).
 */
export function resolveSeo(saved = {}, fallback = {}) {
  const pick = (k) => (filled(saved[k]) ? saved[k].trim() : fallback[k]);
  return {
    title: pick("title"),
    description: pick("description"),
    keywords: pick("keywords"),
    canonical: pick("canonical"),
    image: pick("image"),
    ogTitle: pick("ogTitle"),
    ogDescription: pick("ogDescription"),
    // a checkbox ticked in the admin wins; otherwise the fallback's value
    noindex: saved.noindex === true || (saved.noindex !== false && !!fallback.noindex),
    nofollow: saved.nofollow === true || (saved.nofollow !== false && !!fallback.nofollow),
  };
}

/**
 * Metadata for a page: the admin's SEO fields from the "seo" section,
 * falling back field by field to the defaults in seoPages.js.
 */
export async function seoMetadata(path) {
  const section = await getSeoSection();
  const global = await getSeoGlobal(section);
  const seo = resolveSeo(section[path], SEO_PAGES[path]);
  return pageMetadata({
    ...seo,
    path,
    image: filled(seo.image) ? seo.image : global.defaultImage,
    siteName: global.siteName,
  });
}
