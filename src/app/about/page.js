import { seoMetadata } from "@/lib/server/seo";
import AboutPageContent from "@/components/about/AboutPageContent";

// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/about");
}

export default function AboutPage() {
  return <AboutPageContent />;
}
