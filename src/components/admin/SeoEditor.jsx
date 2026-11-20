"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, BarChart3, ChevronDown, ChevronRight, ExternalLink, Globe, RotateCcw, Search } from "lucide-react";
import { ImageField } from "./FieldEditor";
import { getContent } from "@/lib/content/store";
import { SEO_PAGES } from "@/lib/content/seoPages";
import { SEO_GLOBAL_KEY, blogSeoDefaults } from "@/lib/seo";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://thebharatschool.com").replace(/\/$/, "");
const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");

const PAGE_NAMES = {
  "/": "Home",
  "/about": "About Us",
  "/admissions": "Admissions",
  "/fee-module": "Fee Structure",
  "/core-curriculum": "Core Curriculum",
  "/beyond-academics": "Beyond Academics",
  "/beyond-the-classroom": "Beyond the Classroom",
  "/achievements": "Achievements",
  "/careers": "Careers",
  "/alumni": "Alumni",
  "/blogs": "Blogs (listing page)",
  "/contact-us": "Contact Us",
  "/helpline-numbers": "Helpline Numbers",
  "/faq": "FAQ",
  "/press-coverage": "Press Coverage",
  "/bharat-sports-club": "Bharat Sports Club",
  "/mpd": "Mandatory Public Disclosure",
  "/staff-details": "Staff Details",
  "/transfer-certificate": "Transfer Certificate",
  "/2024-25": "TC 2024-25",
  "/2025-26": "TC 2025-26",
  "/annual-report": "Annual Report",
};

const TITLE_RANGE = [30, 60];
const DESC_RANGE = [70, 160];

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#1e3a8a] focus:ring-2 focus:ring-[#1e3a8a]/15";

const str = (v) => (typeof v === "string" ? v : "");
const filled = (v) => str(v).trim() !== "";

// Search Console gives a whole <meta> tag; keep only its content value
function verificationCode(v) {
  const m = String(v).match(/content\s*=\s*["']([^"']+)["']/i);
  return m ? m[1] : v;
}

function canonicalProblem(v) {
  const c = str(v).trim();
  if (!c) return "";
  if (c.startsWith("/") || /^https?:\/\/[^\s/]+\.[^\s]+/i.test(c)) return "";
  return 'The canonical URL must start with "/" or "https://".';
}

/** Final values that will be used on the site: the admin's entry, else the fallback. */
function effective(entry = {}, fallback = {}) {
  const pick = (k) => (filled(entry[k]) ? entry[k].trim() : str(fallback[k]));
  return {
    title: pick("title"),
    description: pick("description"),
    canonical: pick("canonical"),
    keywords: pick("keywords"),
    image: pick("image"),
    noindex: typeof entry.noindex === "boolean" ? entry.noindex : !!fallback.noindex,
    nofollow: typeof entry.nofollow === "boolean" ? entry.nofollow : !!fallback.nofollow,
  };
}

function issuesOf(eff) {
  const out = [];
  if (!eff.title) out.push("Title missing");
  else if (eff.title.length > TITLE_RANGE[1]) out.push("Title too long");
  if (!eff.description) out.push("Description missing");
  else if (eff.description.length > DESC_RANGE[1]) out.push("Description too long");
  if (canonicalProblem(eff.canonical)) out.push("Invalid canonical");
  return out;
}

/* ---------- small pieces ---------- */

function Counter({ length, range }) {
  const [min, max] = range;
  const tone = length === 0 ? "text-slate-400" : length < min || length > max ? "text-amber-600" : "text-emerald-600";
  return (
    <span className={`text-[11px] font-semibold ${tone}`}>
      {length} / {max}
    </span>
  );
}

function Label({ children, right, hint }) {
  return (
    <div className="mb-1 flex items-end justify-between gap-2">
      <div>
        <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">{children}</span>
        {hint && <span className="block text-[11px] text-slate-400">{hint}</span>}
      </div>
      {right}
    </div>
  );
}

function Toggle({ checked, onChange, label, hint }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white p-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#1e3a8a]" />
      <span>
        <span className="block text-sm font-semibold text-slate-800">{label}</span>
        <span className="block text-[11px] text-slate-500">{hint}</span>
      </span>
    </label>
  );
}

function GooglePreview({ path, eff }) {
  const url = eff.canonical ? (eff.canonical.startsWith("/") ? SITE_HOST + eff.canonical : eff.canonical.replace(/^https?:\/\//, "")) : SITE_HOST + path;
  const crumbs = url.replace(/\/$/, "").split("/").filter(Boolean);
  const title = eff.title.length > 60 ? eff.title.slice(0, 58) + "…" : eff.title;
  const desc = eff.description.length > 160 ? eff.description.slice(0, 157) + "…" : eff.description;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-2 text-[10px] font-black uppercase tracking-widest text-slate-400">Google preview</div>
      <div className="truncate text-xs text-slate-600">{crumbs.join(" › ")}</div>
      <div className="mt-0.5 truncate text-lg leading-snug text-[#1a0dab]">{title || "(no title)"}</div>
      <div className="mt-0.5 line-clamp-2 text-sm text-slate-600">{desc || "(no description)"}</div>
      {eff.noindex && (
        <div className="mt-2 inline-flex items-center gap-1 rounded bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-600">
          noindex: this page will not appear in Google
        </div>
      )}
    </div>
  );
}

/* ---------- one page / post ---------- */

function EntryForm({ path, entry = {}, fallback, onChange, onReset, isBlog }) {
  const eff = effective(entry, fallback);
  const set = (k, v) => onChange({ ...entry, [k]: v });
  // For blog posts, empty fields fall back to the post's own SEO (shown as grey placeholder).
  // For pages, the defaults are already filled in; an emptied field also falls back to them.
  const ph = (k) => str(fallback[k]);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <div>
          <Label right={<Counter length={eff.title.length} range={TITLE_RANGE} />} hint="The blue heading in Google results. 50–60 characters works best.">
            Meta title
          </Label>
          <input className={inputCls} value={str(entry.title)} placeholder={ph("title")} onChange={(e) => set("title", e.target.value)} />
        </div>

        <div>
          <Label right={<Counter length={eff.description.length} range={DESC_RANGE} />} hint="The text under the title. 120–160 characters works best.">
            Meta description
          </Label>
          <textarea
            rows={3}
            className={`${inputCls} resize-y leading-relaxed`}
            value={str(entry.description)}
            placeholder={ph("description")}
            onChange={(e) => set("description", e.target.value)}
          />
        </div>

        <div>
          <Label hint={`Leave empty to use this page's own URL: ${SITE_URL}${path}`}>Canonical URL</Label>
          <input
            className={inputCls}
            value={str(entry.canonical)}
            placeholder={ph("canonical") || `${SITE_URL}${path}`}
            onChange={(e) => set("canonical", e.target.value)}
          />
          {canonicalProblem(entry.canonical) && <p className="mt-1 text-xs text-red-600">{canonicalProblem(entry.canonical)}</p>}
          {filled(entry.canonical) && !canonicalProblem(entry.canonical) && entry.canonical.trim().replace(/\/$/, "") !== path && entry.canonical.trim().replace(/\/$/, "") !== `${SITE_URL}${path}` && (
            <p className="mt-1 text-xs text-amber-600">The canonical points to another URL, so this page will be removed from the sitemap.</p>
          )}
        </div>

        <div>
          <Label hint="Separate with commas, e.g. cbse school panchkula, best school tricity">Keywords</Label>
          <input className={inputCls} value={str(entry.keywords)} placeholder={ph("keywords")} onChange={(e) => set("keywords", e.target.value)} />
        </div>

        <div>
          <Label hint="Image shown when the page is shared on WhatsApp / Facebook / X (1200×630 works best). Leave empty to use the default share image.">
            Share image (OG image)
          </Label>
          <ImageField value={str(entry.image)} onChange={(v) => set("image", v)} />
          {!filled(entry.image) && ph("image") && <p className="mt-1 text-[11px] text-slate-400">Currently used: {ph("image")}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label hint="Leave empty to use the meta title">Social title (OG title)</Label>
            <input className={inputCls} value={str(entry.ogTitle)} placeholder={eff.title} onChange={(e) => set("ogTitle", e.target.value)} />
          </div>
          <div>
            <Label hint="Leave empty to use the meta description">Social description</Label>
            <input className={inputCls} value={str(entry.ogDescription)} placeholder={eff.description} onChange={(e) => set("ogDescription", e.target.value)} />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Toggle checked={eff.noindex} onChange={(v) => set("noindex", v)} label="Noindex" hint="Keep this page out of Google search (also removes it from the sitemap)" />
          <Toggle checked={eff.nofollow} onChange={(v) => set("nofollow", v)} label="Nofollow" hint="Tell Google not to follow the links on this page" />
        </div>
      </div>

      <div className="space-y-3">
        <GooglePreview path={path} eff={eff} />
        <div className="flex flex-wrap gap-2">
          <a href={path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
            <ExternalLink className="h-3.5 w-3.5" /> View page
          </a>
          <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-red-600">
            <RotateCcw className="h-3.5 w-3.5" /> {isBlog ? "Use the post's own SEO" : "Reset to default"}
          </button>
        </div>
        {isBlog && (
          <p className="text-[11px] leading-relaxed text-slate-500">
            Grey text comes from the post&apos;s own SEO (Blogs section). Anything you fill in here overrides it.
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------- site-wide settings ---------- */

function GlobalSettings({ value, onChange }) {
  const g = value || {};
  const base = SEO_PAGES[SEO_GLOBAL_KEY];
  const set = (k, v) => onChange({ ...g, [k]: v });
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="flex items-center gap-2 text-sm font-black text-slate-800">
        <Globe className="h-4 w-4 text-[#1e3a8a]" /> Site-wide SEO settings
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <Label hint="Site name shown when pages are shared">Site name</Label>
          <input className={inputCls} value={str(g.siteName)} placeholder={base.siteName} onChange={(e) => set("siteName", e.target.value)} />
        </div>
        <div className="sm:row-span-2">
          <Label hint="Used for pages that have no share image of their own">Default share image</Label>
          <ImageField value={str(g.defaultImage)} onChange={(v) => set("defaultImage", v)} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#1e3a8a] hover:underline">
          sitemap.xml <ExternalLink className="h-3 w-3" />
        </a>
        <span className="text-slate-300">·</span>
        <a href="/robots.txt" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#1e3a8a] hover:underline">
          robots.txt <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

// Pull the ID out of whatever was pasted (the ID itself or Google's whole snippet)
const extractId = (v, re) => String(v).match(re)?.[0]?.toUpperCase() ?? v.trim();
const GA_RE = /G-[A-Z0-9]{4,20}/i;
const GTM_RE = /GTM-[A-Z0-9]{4,20}/i;

function Status({ value, valid, okText }) {
  if (!str(value).trim()) return <span className="text-[11px] font-semibold text-slate-400">Not set</span>;
  return valid ? (
    <span className="text-[11px] font-semibold text-emerald-600">✓ {okText}</span>
  ) : (
    <span className="text-[11px] font-semibold text-red-600">Invalid format</span>
  );
}

function TrackingSettings({ value, onChange }) {
  const g = value || {};
  const set = (k, v) => onChange({ ...g, [k]: v });
  const ga = str(g.gaId);
  const gtm = str(g.gtmId);
  const gsc = str(g.googleVerification);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="flex items-center gap-2 text-sm font-black text-slate-800">
        <BarChart3 className="h-4 w-4 text-[#1e3a8a]" /> Google Search Console &amp; Analytics
      </h2>
      <p className="mt-1 text-xs text-slate-500">Paste the code or ID and click Save. It is added to every page of the website automatically.</p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <div>
          <Label
            right={<Status value={gsc} valid={/^[A-Za-z0-9_-]{10,}$/.test(gsc.trim())} okText="Added" />}
            hint="Search Console → Settings → Ownership verification → HTML tag. Paste the whole tag or just its content code."
          >
            Google Search Console
          </Label>
          <input className={inputCls} value={gsc} placeholder={'<meta name="google-site-verification" content="…" />'} onChange={(e) => set("googleVerification", verificationCode(e.target.value))} />
        </div>

        <div>
          <Label
            right={<Status value={ga} valid={/^G-[A-Z0-9]{4,20}$/i.test(ga.trim())} okText="Tracking on" />}
            hint="Analytics → Admin → Data streams → your website → Measurement ID. You can also paste the whole gtag snippet."
          >
            Google Analytics (GA4)
          </Label>
          <input className={inputCls} value={ga} placeholder="G-XXXXXXXXXX" onChange={(e) => set("gaId", extractId(e.target.value, GA_RE))} />
        </div>

        <div>
          <Label
            right={<Status value={gtm} valid={/^GTM-[A-Z0-9]{4,20}$/i.test(gtm.trim())} okText="Tracking on" />}
            hint="Optional. Only if you use Tag Manager. Do not add the same Analytics ID inside Tag Manager and above, or visits are counted twice."
          >
            Google Tag Manager
          </Label>
          <input className={inputCls} value={gtm} placeholder="GTM-XXXXXXX" onChange={(e) => set("gtmId", extractId(e.target.value, GTM_RE))} />
        </div>

        <div>
          <Label right={<Status value={str(g.bingVerification)} valid okText="Added" />} hint="Optional. The msvalidate.01 code from Bing Webmaster Tools.">
            Bing Webmaster Tools
          </Label>
          <input className={inputCls} value={str(g.bingVerification)} placeholder="ABC123…" onChange={(e) => set("bingVerification", verificationCode(e.target.value))} />
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-500">
        After saving, verify in Search Console and submit the sitemap: <span className="font-mono text-slate-700">{SITE_URL}/sitemap.xml</span>
      </div>
    </div>
  );
}

/* ---------- main ---------- */

const FILTERS = [
  { key: "all", label: "All" },
  { key: "pages", label: "Pages" },
  { key: "blogs", label: "Blogs" },
  { key: "issues", label: "Issues" },
  { key: "noindex", label: "Noindex" },
];

export default function SeoEditor({ value, onChange }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);

  const blogs = getContent("blogs");

  // every page and blog post, with what it falls back to when a field is empty
  const rows = useMemo(() => {
    const pages = Object.keys(SEO_PAGES)
      .filter((p) => p !== SEO_GLOBAL_KEY)
      .map((path) => ({ path, name: PAGE_NAMES[path] || path, kind: "page", fallback: SEO_PAGES[path] }));
    const posts = blogs?.posts || [];
    const blogRows = posts
      .filter((p) => p.slug)
      .map((p) => ({ path: `/blogs/${p.slug}`, name: p.title || p.slug, kind: "blog", fallback: blogSeoDefaults(p) }));
    return [...pages, ...blogRows];
  }, [blogs]);

  const setEntry = (path, entry) => {
    const next = { ...value };
    // a blog entry with nothing filled in is dropped, so the post's own SEO applies again
    const empty = Object.values(entry).every((v) => v === "" || v === undefined);
    if (empty && !SEO_PAGES[path]) delete next[path];
    else next[path] = entry;
    onChange(next);
  };

  const resetEntry = (path) => {
    if (!confirm("Reset this page's SEO to the default?")) return;
    const next = { ...value };
    if (SEO_PAGES[path]) next[path] = structuredClone(SEO_PAGES[path]);
    else delete next[path];
    onChange(next);
  };

  const q = query.trim().toLowerCase();
  const shown = rows
    .map((r) => ({ ...r, eff: effective(value[r.path], r.fallback) }))
    .filter((r) => {
      if (filter === "pages" && r.kind !== "page") return false;
      if (filter === "blogs" && r.kind !== "blog") return false;
      if (filter === "issues" && !issuesOf(r.eff).length) return false;
      if (filter === "noindex" && !r.eff.noindex) return false;
      return !q || r.path.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.eff.title.toLowerCase().includes(q);
    });

  const count = (k) => (k === "all" ? rows.length : rows.filter((r) => {
    const eff = effective(value[r.path], r.fallback);
    if (k === "pages") return r.kind === "page";
    if (k === "blogs") return r.kind === "blog";
    if (k === "issues") return issuesOf(eff).length > 0;
    return eff.noindex;
  }).length);

  return (
    <div className="space-y-5">
      <TrackingSettings value={value[SEO_GLOBAL_KEY]} onChange={(g) => onChange({ ...value, [SEO_GLOBAL_KEY]: g })} />
      <GlobalSettings value={value[SEO_GLOBAL_KEY]} onChange={(g) => onChange({ ...value, [SEO_GLOBAL_KEY]: g })} />

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className={`${inputCls} pl-9`} value={query} placeholder="Search pages, blogs or URLs…" onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${filter === f.key ? "bg-[#1e3a8a] text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
              >
                {f.label} <span className="opacity-70">{count(f.key)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {shown.length === 0 && <p className="py-6 text-center text-sm text-slate-400">Nothing found.</p>}
          {shown.map((r) => {
            const issues = issuesOf(r.eff);
            const isOpen = open === r.path;
            const custom = filled(r.eff.canonical) && r.eff.canonical.replace(/\/$/, "") !== r.path && r.eff.canonical.replace(/\/$/, "") !== `${SITE_URL}${r.path}`;
            return (
              <div key={r.path} className="rounded-xl border border-slate-200 bg-white">
                <button type="button" onClick={() => setOpen(isOpen ? null : r.path)} className="flex w-full items-center gap-2 px-3 py-2.5 text-left">
                  {isOpen ? <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" /> : <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />}
                  <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${r.kind === "blog" ? "bg-violet-50 text-violet-600" : "bg-blue-50 text-[#1e3a8a]"}`}>
                    {r.kind}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-slate-800">{r.name}</span>
                    <span className="block truncate text-[11px] text-slate-400">{r.path}</span>
                  </span>
                  <span className="hidden shrink-0 flex-wrap justify-end gap-1 sm:flex">
                    {r.eff.noindex && <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-600">noindex</span>}
                    {r.eff.nofollow && <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-600">nofollow</span>}
                    {custom && <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">canonical →</span>}
                    {r.kind === "blog" && value[r.path] && <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">edited</span>}
                  </span>
                  {issues.length > 0 && (
                    <span title={issues.join(", ")} className="shrink-0 text-amber-500">
                      <AlertTriangle className="h-4 w-4" />
                    </span>
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 p-3 sm:p-4">
                    {issues.length > 0 && (
                      <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">{issues.join(" · ")}</p>
                    )}
                    <EntryForm
                      path={r.path}
                      entry={value[r.path]}
                      fallback={r.fallback}
                      isBlog={r.kind === "blog"}
                      onChange={(e) => setEntry(r.path, e)}
                      onReset={() => resetEntry(r.path)}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
