import InfoHero from "@/components/info/InfoHero";
import PdfDocument from "@/components/info/PdfDocument";
import { DOCUMENTS } from "@/data/schoolInfoData";
import { seoMetadata } from "@/lib/server/seo";

// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/2024-25");
}

export default function Tc2024Page() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <InfoHero crumbs={[{ label: "Transfer Certificate", href: "/transfer-certificate" }, { label: "2024-25" }]} title="Transfer Certificates" highlight="2024-25" />
      <PdfDocument title={DOCUMENTS.tc2024.title} file={DOCUMENTS.tc2024.file} />
    </div>
  );
}
