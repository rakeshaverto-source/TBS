import InfoHero from "@/components/info/InfoHero";
import PdfDocument from "@/components/info/PdfDocument";
import { DOCUMENTS } from "@/data/schoolInfoData";
import { seoMetadata } from "@/lib/server/seo";

// Meta title / description are editable in the admin ("SEO (Meta Tags)")
export function generateMetadata() {
  return seoMetadata("/annual-report");
}

export default function AnnualReportPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <InfoHero crumbs={[{ label: "Annual Report" }]} title="Annual" highlight="Report" text="A look back at the academic year 2025-26 at The Bharat School." />
      <PdfDocument title={DOCUMENTS.annualReport.title} file={DOCUMENTS.annualReport.file} />
    </div>
  );
}
