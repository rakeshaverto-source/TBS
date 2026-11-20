import { seoMetadata } from "@/lib/server/seo";

// The page itself is a client component, so its SEO metadata lives here.
// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/beyond-the-classroom");
}

export default function Layout({ children }) {
  return children;
}
