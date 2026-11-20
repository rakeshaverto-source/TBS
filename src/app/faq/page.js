import FaqContent from "@/components/info/FaqContent";
import { seoMetadata } from "@/lib/server/seo";

// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/faq");
}

export default function FaqPage() {
  return <FaqContent />;
}
