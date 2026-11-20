// Shown when a page is shared on WhatsApp / Facebook / X and the page has no image of its own
export const DEFAULT_SHARE_IMAGE = "/school-building.webp";
export const DEFAULT_SITE_NAME = "The Bharat School";

// Key in the "seo" section that holds site-wide settings (all other keys are page paths)
export const SEO_GLOBAL_KEY = "_global";

const filled = (s) => typeof s === "string" && s.trim() !== "";

/** Comma separated keywords (or an array) -> clean array, or undefined when empty. */
export function keywordList(value) {
  const list = (Array.isArray(value) ? value : String(value ?? "").split(","))
    .map((k) => String(k).trim())
    .filter(Boolean);
  return list.length ? list : undefined;
}

/**
 * A blog post's SEO before any edit in the SEO section: the post's own `seo` fields,
 * else its title / excerpt / cover. Used by the blog page and as placeholders in the admin.
 */
export function blogSeoDefaults(post) {
  const seo = post?.seo || {};
  // the excerpt (which can be a whole article typed in the admin) is trimmed
  // to the ~160 characters search engines show
  const excerpt = post?.excerpt || "";
  const short = excerpt.length <= 160 ? excerpt : excerpt.slice(0, excerpt.lastIndexOf(" ", 157)) + "…";
  return {
    title: seo.title || `${post?.title || ""} | ${DEFAULT_SITE_NAME}`,
    description: seo.description || short,
    keywords: (post?.tags || []).join(", "),
    canonical: "",
    image: seo.ogImage || post?.coverImage || "",
    ogTitle: "",
    ogDescription: "",
    noindex: !!seo.noindex,
    nofollow: false,
  };
}

/**
 * Builds page metadata with a canonical URL, robots, Open Graph and Twitter tags.
 * `title` is used as-is (no template), so pass the full title.
 * `canonical` may be a path ("/about") or a full URL; it defaults to the page's own path.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  canonical,
  keywords,
  ogTitle,
  ogDescription,
  noindex = false,
  nofollow = false,
  siteName = DEFAULT_SITE_NAME,
  type = "website",
  imageAlt,
  extraOpenGraph,
}) {
  const url = filled(canonical) ? canonical.trim() : path;
  const shareImage = filled(image) ? image : DEFAULT_SHARE_IMAGE;
  const socialTitle = filled(ogTitle) ? ogTitle.trim() : title;
  const socialDescription = filled(ogDescription) ? ogDescription.trim() : description;
  return {
    title: { absolute: title },
    description,
    keywords: keywordList(keywords),
    alternates: { canonical: url },
    robots: {
      index: !noindex,
      follow: !nofollow,
      ...(noindex ? {} : { "max-image-preview": "large" }),
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName,
      type,
      locale: "en_IN",
      images: [{ url: shareImage, ...(imageAlt ? { alt: imageAlt } : {}) }],
      ...extraOpenGraph,
    },
    twitter: { card: "summary_large_image", title: socialTitle, description: socialDescription, images: [shareImage] },
  };
}
