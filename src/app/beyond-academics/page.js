import { seoMetadata } from "@/lib/server/seo";
import BeyondAcademicsPage from "@/components/beyond-academics/BeyondAcademicsPage";

// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/beyond-academics");
}

export default function Page() {
  return <BeyondAcademicsPage />;
}
