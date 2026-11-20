import { seoMetadata } from "@/lib/server/seo";

// The blogs list page is a client component, so its SEO metadata lives here.
// Title and description carried over from the old site's /our-blogs/ page (Yoast).
// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/blogs");
}

export default function BlogsLayout({ children }) {
  return children;
}
