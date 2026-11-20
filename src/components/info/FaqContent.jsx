"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import InfoHero from "@/components/info/InfoHero";
import { useContent } from "@/lib/content/store";

// FAQ page body; all text comes from the admin-editable "faq" section.
export default function FaqContent() {
  const { hero = {}, items = [], cta = {} } = useContent("faq") || {};
  const list = items.filter((f) => f?.question?.trim());
  // questions are grouped under their category (in order of first appearance) and numbered 1..n
  const groups = [];
  list.forEach((f, i) => {
    const category = (f.category || "").trim();
    let g = groups.find((x) => x.category === category);
    if (!g) groups.push((g = { category, items: [] }));
    g.items.push({ f, n: i + 1 });
  });
  let n = 0;
  groups.forEach((g) => g.items.forEach((it) => (it.n = ++n)));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <InfoHero crumbs={[{ label: "FAQ" }]} eyebrow={hero.eyebrow} title={hero.title} highlight={hero.highlight} text={hero.text} />

      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {groups.map((g, gi) => (
            <div key={`${gi}-${g.category}`} className={gi ? "mt-12" : ""}>
              {g.category && (
                <h2 className="flex items-center gap-3 mb-4 text-xs font-black uppercase tracking-[0.2em] text-[#e1251b]">
                  <span className="w-6 h-0.5 bg-[#e1251b]" />
                  {g.category}
                </h2>
              )}
              <div className="space-y-3">
                {g.items.map(({ f, n }) => (
                  <details key={`${n}-${f.question}`} className="group rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm open:shadow-lg open:ring-[#1e3a8a]/30 transition" open={n === 1}>
                    <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                      <span className="w-8 h-8 rounded-full bg-blue-50 text-[#1e3a8a] text-xs font-black flex items-center justify-center shrink-0">{n}</span>
                      <h3 className="flex-1 text-base sm:text-lg font-bold text-slate-900">{f.question}</h3>
                      <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="px-5 sm:px-6 pb-6 pl-[4.25rem] sm:pl-[4.5rem] text-slate-600 leading-relaxed whitespace-pre-line">{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}

          {(cta.text || cta.buttonLabel || cta.secondaryLabel) && (
            <div className="mt-10 rounded-2xl bg-[#0a1226] text-white p-6 sm:p-8 flex flex-wrap items-center gap-4">
              {cta.text && <p className="flex-1 min-w-[200px] font-semibold">{cta.text}</p>}
              {cta.buttonLabel && cta.buttonLink && (
                <Link href={cta.buttonLink} className="px-6 py-3 rounded-full bg-[#e1251b] text-sm font-bold hover:bg-red-600 transition-colors">
                  {cta.buttonLabel}
                </Link>
              )}
              {cta.secondaryLabel && cta.secondaryLink && (
                <a href={cta.secondaryLink} target="_blank" rel="noopener" className="px-6 py-3 rounded-full bg-white/10 text-sm font-bold hover:bg-white/20 transition-colors">
                  {cta.secondaryLabel}
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
