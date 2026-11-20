"use client";

import { Trophy, Medal, Star } from "lucide-react";
import InfoHero from "@/components/info/InfoHero";
import { useContent } from "@/lib/content/store";

const filled = (s) => typeof s === "string" && s.trim() !== "";

function MedalList({ items = [], className }) {
  return (
    <ul className={`space-y-2 text-sm ${className}`}>
      {items.filter(filled).map((it, i) => (
        <li key={`${i}-${it}`} className="flex gap-2">
          <Medal className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          {it}
        </li>
      ))}
    </ul>
  );
}

const BG = {
  white: { section: "bg-white", heading: "text-[#1e3a8a]", text: "text-slate-600", card: "bg-slate-50 ring-1 ring-slate-200", name: "text-slate-900", sub: "text-slate-500", list: "text-slate-600" },
  light: { section: "bg-slate-50", heading: "text-[#1e3a8a]", text: "text-slate-600", card: "bg-white ring-1 ring-slate-200 shadow-md", name: "text-slate-900", sub: "text-slate-500", list: "text-slate-600" },
  dark: { section: "bg-[#0a1226] text-white", heading: "text-white", text: "text-slate-300", card: "bg-white/5 border border-white/10", name: "text-white", sub: "text-yellow-400", list: "text-slate-300" },
};

/** A section added in the admin with "Add new section" (layout: cards / list / highlight). */
function ExtraSection({ section }) {
  const c = BG[section.background] || BG.white;
  const items = (section.items || []).filter((it) => filled(it?.name) || filled(it?.photo));
  if (!filled(section.heading) && !items.length) return null;

  return (
    <section className={`py-16 sm:py-20 ${c.section}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {filled(section.heading) && <h2 className={`text-3xl sm:text-4xl font-black tracking-tight text-center ${c.heading}`}>{section.heading}</h2>}
        {filled(section.text) && <p className={`mt-3 text-center max-w-2xl mx-auto whitespace-pre-line ${c.text}`}>{section.text}</p>}

        {section.layout === "cards" && (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {items.map((it, i) => (
              <figure key={`${i}-${it.name}`} className={`rounded-3xl overflow-hidden text-center ${c.card}`}>
                {it.photo && (
                  <div className="aspect-square bg-gradient-to-b from-blue-50 to-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={it.photo} alt={`${it.name} at The Bharat School`} loading="lazy" className="w-full h-full object-cover object-top" />
                  </div>
                )}
                <figcaption className="p-4">
                  {filled(it.score) && <div className="text-2xl sm:text-3xl font-black text-[#e1251b]">{it.score}</div>}
                  <div className={`font-bold ${c.name}`}>{it.name}</div>
                  {filled(it.subtitle) && <div className={`text-xs font-bold uppercase tracking-wider mt-1 ${c.sub}`}>{it.subtitle}</div>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {section.layout === "list" && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            {items.map((it, i) => (
              <div key={`${i}-${it.name}`} className={`rounded-2xl p-6 ${c.card}`}>
                <h3 className={`text-xl font-black mb-3 ${c.name}`}>{it.name}</h3>
                <MedalList items={it.points} className={c.list} />
              </div>
            ))}
          </div>
        )}

        {section.layout === "highlight" && (
          <div className="mt-12 space-y-12">
            {items.map((it, i) => (
              <div key={`${i}-${it.name}`} className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
                {it.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.photo} alt={it.name} loading="lazy" className="lg:col-span-2 w-full rounded-3xl object-cover shadow-2xl" />
                )}
                <div className={it.photo ? "lg:col-span-3" : "lg:col-span-5"}>
                  <h3 className={`text-3xl font-black ${c.name}`}>{it.name}</h3>
                  {filled(it.title) && <p className="text-[#e1251b] font-bold mt-1">{it.title}</p>}
                  {filled(it.description) && <p className={`mt-4 leading-relaxed whitespace-pre-line ${c.text}`}>{it.description}</p>}
                  {(it.points || []).some(filled) && <MedalList items={it.points} className={`mt-5 ${c.list}`} />}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// Achievements page body; all data comes from the admin-editable "achievements" section.
export default function AchievementsContent() {
  const { hero = {}, cbse = {}, distinction = {}, sports = {}, extraSections = [] } = useContent("achievements") || {};
  const subjects = (distinction.subjects || [])
    .map((s) => ({ ...s, students: s?.students || [] }))
    .filter((s) => filled(s.subject) && s.students.some((st) => filled(st?.name)));
  const groups = (cbse.groups || []).filter((g) => filled(g?.title) || g?.toppers?.some((t) => filled(t?.name)));
  const star = sports.star || {};
  const achievers = (sports.achievers || []).filter((s) => filled(s?.name));
  const hasStar = filled(star.name);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <InfoHero crumbs={[{ label: "Achievements" }]} eyebrow={hero.eyebrow} title={hero.title} highlight={hero.highlight} text={hero.text} />

      {/* CBSE Results */}
      {groups.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {cbse.heading && <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a8a] tracking-tight text-center mb-12">{cbse.heading}</h2>}
            <div className="space-y-12">
              {groups.map((group, gi) => (
                <div key={`${gi}-${group.title}`}>
                  <h3 className="flex items-center gap-3 text-xl font-black text-slate-900 mb-5">
                    <Trophy className="w-6 h-6 text-amber-500" />
                    {group.title}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                    {(group.toppers || []).filter((t) => filled(t?.name)).map((t, i) => (
                      <figure key={`${i}-${t.name}`} className="rounded-3xl bg-white ring-1 ring-slate-200 shadow-md overflow-hidden text-center">
                        <div className="relative aspect-square bg-gradient-to-b from-blue-50 to-white">
                          {t.photo && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={t.photo} alt={`${t.name}, ${group.title} topper at The Bharat School`} loading="lazy" className="w-full h-full object-contain" />
                          )}
                          {i === 0 && <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-400 text-[10px] font-black uppercase text-slate-900">Topper</span>}
                        </div>
                        <figcaption className="p-4">
                          {t.score && <div className="text-2xl sm:text-3xl font-black text-[#e1251b]">{t.score}</div>}
                          <div className="font-bold text-slate-900">{t.name}</div>
                          {t.stream && <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">{t.stream}</div>}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 100% Distinction */}
      {subjects.length > 0 && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {distinction.heading && <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a8a] tracking-tight text-center">{distinction.heading}</h2>}
            {distinction.text && <p className="mt-3 text-center text-slate-600 max-w-2xl mx-auto">{distinction.text}</p>}
            <div className="mt-12 space-y-12">
              {subjects.map((s, si) => (
                <div key={`${si}-${s.subject}`}>
                  <h3 className="flex flex-wrap items-center gap-3 text-xl font-black text-slate-900 mb-5">
                    <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
                    {s.subject}
                    <span className="px-2.5 py-1 rounded-full bg-[#e1251b] text-[11px] font-black uppercase tracking-wider text-white">100/100</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {s.students.filter((st) => filled(st?.name)).map((st, i) => (
                      <figure key={`${i}-${st.name}`} className="rounded-2xl bg-slate-50 ring-1 ring-slate-200 overflow-hidden text-center">
                        <div className="aspect-[4/5] bg-gradient-to-b from-blue-50 to-white">
                          {st.photo && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={st.photo} alt={`${st.name}, 100/100 in ${s.subject} at The Bharat School`} loading="lazy" className="w-full h-full object-cover object-top" />
                          )}
                        </div>
                        <figcaption className="p-3 font-bold text-sm text-slate-900">{st.name}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sports */}
      {(hasStar || achievers.length > 0) && (
        <section className="py-16 sm:py-20 bg-[#0a1226] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {sports.heading && <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-center mb-12">{sports.heading}</h2>}

            {hasStar && (
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start mb-12">
                {star.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={star.photo} alt={star.name} loading="lazy" className="lg:col-span-2 w-full rounded-3xl object-cover shadow-2xl" />
                )}
                <div className={star.photo ? "lg:col-span-3" : "lg:col-span-5"}>
                  <h3 className="text-3xl font-black">{star.name}</h3>
                  {star.title && <p className="text-yellow-400 font-bold mb-6">{star.title}</p>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(star.levels || []).filter((l) => filled(l?.level) || l?.items?.some(filled)).map((l, i) => (
                      <div key={`${i}-${l.level}`} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                        {l.level && <div className="text-xs font-black uppercase tracking-[0.2em] text-yellow-300 mb-3">{l.level}</div>}
                        <MedalList items={l.items} className="text-slate-200" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {achievers.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {achievers.map((s, i) => (
                  <div key={`${i}-${s.name}`} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                    <h3 className="text-xl font-black mb-3">{s.name}</h3>
                    <MedalList items={s.items} className="text-slate-300" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Sections added in the admin */}
      {(Array.isArray(extraSections) ? extraSections : []).map((s, i) => (
        <ExtraSection key={i} section={s || {}} />
      ))}
    </div>
  );
}
