// Cloudinary serves the original upload (often a multi-MB phone photo) unless the URL
// asks for a transformation. These helpers request a resized copy in the best format
// the browser supports (WebP/AVIF), which is what makes blog pages load fast on phones.

const UPLOAD = "/image/upload/";

/** `url` resized to at most `width` px wide; other URLs are returned unchanged. */
export function cdnImage(url, width) {
  if (typeof url !== "string" || !url.includes("res.cloudinary.com") || !url.includes(UPLOAD)) return url;
  const [base, rest] = url.split(UPLOAD);
  // leave URLs that already carry a transformation (e.g. "w_800,..." before the version)
  if (/^[a-z]{1,3}_[^/]*\//.test(rest)) return url;
  return `${base}${UPLOAD}f_auto,q_auto,c_limit,w_${width}/${rest}`;
}

/** A `srcSet` string for `url` at the given widths, or undefined for non-Cloudinary URLs. */
export function cdnSrcSet(url, widths) {
  if (cdnImage(url, widths[0]) === url) return undefined;
  return widths.map((w) => `${cdnImage(url, w)} ${w}w`).join(", ");
}
