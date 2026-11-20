import AdmissionsFees from "@/components/admissions/AdmissionsFees";
import { seoMetadata } from "@/lib/server/seo";

// Meta title / description are editable in the admin ("SEO (All Pages & Blogs)")
export function generateMetadata() {
  return seoMetadata("/fee-module");
}

// Fee plans and concessions come from the admin ("Admissions" section → fees)
export default function FeeModulePage() {
  return (
    // top padding keeps the section clear of the fixed navbar
    <main className="min-h-screen bg-white pt-20 sm:pt-24">
      <AdmissionsFees />
    </main>
  );
}
