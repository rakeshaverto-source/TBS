import InfoHero from "@/components/info/InfoHero";
import PressGallery from "@/components/info/PressGallery";
import { pressImages, pressClippings } from "@/data/pressCoverageData";
import { seoMetadata } from "@/lib/server/seo";

// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/press-coverage");
}

export default function PressCoveragePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <InfoHero
        crumbs={[{ label: "Press Coverage" }]}
        eyebrow="In The News"
        title="Press"
        highlight="Coverage"
        text="Our students, events and achievements as covered by newspapers across the Tricity."
      />
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PressGallery clippings={pressClippings} images={pressImages} />
        </div>
      </section>
    </div>
  );
}
