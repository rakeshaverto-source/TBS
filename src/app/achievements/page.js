import AchievementsContent from "@/components/info/AchievementsContent";
import { seoMetadata } from "@/lib/server/seo";

// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/achievements");
}

export default function AchievementsPage() {
  return <AchievementsContent />;
}
