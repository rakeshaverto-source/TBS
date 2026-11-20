"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, Braces, CheckCircle2, ExternalLink, Eye, EyeOff, Loader2, Pencil, Plus, Save, Search, Star, Tag, Trash2, X,
} from "lucide-react";
import { ImageField } from "./FieldEditor";
import RichTextEditor from "./RichTextEditor";
import { getContent, saveContent, useContent } from "@/lib/content/store";
import { SLUG_PATTERN, displayDate, normalizeSlug, readTimeOf, sanitizeHtml, slugify } from "@/lib/blogUtils";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#1e3a8a] focus:ring-2 focus:ring-[#1e3a8a]/15";

const PAGE_SIZE = 30;
const str = (v) => (typeof v === "string" ? v : "");

async function bodyApi(slug, method = "GET", html) {
  const res = await fetch(`/api/blog-body/${encodeURIComponent(normalizeSlug(slug))}`, {
    method,
    cache: "no-store",
    headers: html === undefined ? undefined : { "Content-Type": "application/json" },
    body: html === undefined ? undefined : JSON.stringify({ html }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

function Field({ label, hint, right, children }) {
  return (
    <div>
      <div className="mb-1 flex items-end justify-between gap-2">
        <div>
          <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">{label}</span>
          {hint && <span className="block text-[11px] text-slate-400">{hint}</span>}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      {title && <h3 className="mb-3 text-xs font-black uppercase tracking-wider text-slate-500">{title}</h3>}
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xl">
      <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {msg}
    </div>
  );
}

const toDateInput = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return new Date().toISOString().slice(0, 10);
  // date as seen in India
  return new Date(d.getTime() + 330 * 60000).toISOString().slice(0, 10);
};

function formFrom(post) {
  return {
    title: str(post?.title),
    slug: str(post?.slug),
    category: str(post?.category),
    authorName: str(post?.author?.name) || "The Bharat School",
    authorRole: str(post?.author?.role) || "Editorial Team",
    date: toDateInput(post?.publishedAt || new Date().toISOString()),
    featured: !!post?.featured,
    draft: post ? !!post.draft : true,
    coverImage: str(post?.coverImage),
    coverAlt: str(post?.coverAlt),
    excerpt: str(post?.excerpt),
    tags: (post?.tags || []).join(", "),
    seoTitle: str(post?.seo?.title),
    seoDescription: str(post?.seo?.description),
    noindex: !!post?.seo?.noindex,
  };
}

/* ---------------- Editor for one post ---------------- */

function PostEditor({ original, onBack, onSaved, onDirtyChange }) {
  const blogs = getContent("blogs");
  const categories = (blogs.categories || []).filter((c) => c !== "All");
  const [form, setForm] = useState(() => formFrom(original));
  const [initialForm] = useState(() => JSON.stringify(formFrom(original)));
  const [slugTouched, setSlugTouched] = useState(!!original);
  const [body, setBody] = useState(original ? null : ""); // null while loading
  const [initialBody, setInitialBody] = useState(original ? null : "");
  const [loadError, setLoadError] = useState("");
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    if (!original) return;
    bodyApi(original.slug)
      .then(({ html }) => {
        setBody(html || "");
        setInitialBody(html || "");
      })
      .catch((err) => setLoadError(err.message));
  }, [original]);

  const dirty = JSON.stringify(form) !== initialForm || (body !== null && body !== initialBody);
  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setTitle = (v) => setForm((f) => ({ ...f, title: v, ...(slugTouched ? {} : { slug: slugify(v) }) }));

  const validate = (f) => {
    const out = [];
    const slug = f.slug.trim();
    if (!f.title.trim()) out.push("Enter a title.");
    if (!slug) out.push("Enter a slug (URL).");
    else if (slug !== original?.slug && !SLUG_PATTERN.test(slug)) out.push("The slug can only contain lowercase letters, numbers and hyphens (-).");
    const taken = (getContent("blogs").posts || []).some(
      (p) => (!original || normalizeSlug(p.slug) !== normalizeSlug(original.slug)) && normalizeSlug(p.slug) === normalizeSlug(slug)
    );
    if (taken) out.push("A post with this slug already exists. Choose a different slug.");
    if (!f.category.trim()) out.push("Choose a category.");
    if (!f.draft) {
      if (!str(body).replace(/<[^>]+>/g, "").trim()) out.push("Write the article content before publishing.");
      if (!f.excerpt.trim()) out.push("Write a short description (excerpt) before publishing.");
    }
    return out;
  };

  const save = async (asDraft = form.draft) => {
    const f = { ...form, draft: asDraft };
    const problems = validate(f);
    setErrors(problems);
    if (problems.length || body === null) return;
    setForm(f);

    setSaving(true);
    try {
      const slug = f.slug.trim();
      const html = sanitizeHtml(body);
      const now = new Date().toISOString();
      const sameDay = original && toDateInput(original.publishedAt) === f.date;
      const publishedAt = sameDay ? original.publishedAt : new Date(`${f.date}T10:00:00+05:30`).toISOString();

      // 1. the article itself (stored separately, see /api/blog-body)
      await bodyApi(slug, "PUT", html);
      if (original && normalizeSlug(original.slug) !== normalizeSlug(slug)) {
        await bodyApi(original.slug, "DELETE").catch(() => {});
      }

      // 2. the post's details in the "blogs" section
      const post = {
        ...(original || {}),
        id: original?.id || slug,
        slug,
        title: f.title.trim(),
        category: f.category.trim(),
        author: { ...(original?.author || {}), name: f.authorName.trim() || "The Bharat School", role: f.authorRole.trim(), avatar: original?.author?.avatar || "/logo.png" },
        date: displayDate(publishedAt),
        publishedAt,
        updatedAt: now,
        readTime: readTimeOf(html),
        featured: f.featured,
        draft: f.draft,
        coverImage: f.coverImage.trim(),
        coverAlt: f.coverAlt.trim() || f.title.trim(),
        excerpt: f.excerpt.trim(),
        tags: f.tags.split(",").map((t) => t.trim()).filter(Boolean),
        seo: {
          ...(original?.seo || {}),
          title: f.seoTitle.trim(),
          description: f.seoDescription.trim(),
          ogImage: original?.seo?.ogImage && original.seo.ogImage !== original.coverImage ? original.seo.ogImage : f.coverImage.trim(),
          noindex: f.noindex,
        },
      };
      delete post.content; // older paragraph content is now part of the saved article

      const current = getContent("blogs");
      const posts = [...(current.posts || [])];
      const idx = original ? posts.indexOf(posts.find((p) => p.slug === original.slug)) : -1;
      if (idx >= 0) posts[idx] = post;
      else posts.unshift(post);
      const cats = current.categories || ["All"];
      const nextCategories = cats.includes(post.category) ? cats : [...cats, post.category];
      await saveContent("blogs", { ...current, categories: nextCategories, posts });

      setErrors([]);
      onSaved(post, f.draft ? "Draft saved" : "Published! The post is live on the website.");
    } catch (err) {
      setErrors([`Save failed: ${err.message}`]);
    } finally {
      setSaving(false);
    }
  };

  const addCategory = () => {
    const c = newCategory.trim();
    if (!c) return;
    set("category", c);
    setNewCategory("");
  };

  const liveUrl = original && !original.draft ? `/blogs/${original.slug}` : null;
  const allCategories = [...new Set([...categories, form.category].filter(Boolean))];

  return (
    <div>
      <div className="sticky top-0 z-20 -mx-4 mb-6 border-b border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              if (dirty && !confirm("You have unsaved changes. Go back without saving?")) return;
              onBack();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-slate-600 hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" /> All posts
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-black text-slate-900">{original ? "Edit post" : "New post"}</h1>
            <p className="text-xs text-slate-500">
              {dirty ? <span className="font-semibold text-amber-600">Unsaved changes</span> : form.draft ? "Draft (not visible on the website)" : "Published"}
            </p>
          </div>
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-white">
              <ExternalLink className="h-3.5 w-3.5" /> View
            </a>
          )}
          <button
            onClick={() => save(true)}
            disabled={saving || body === null}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <EyeOff className="h-3.5 w-3.5" /> {original && !original.draft ? "Unpublish (draft)" : "Save draft"}
          </button>
          <button
            onClick={() => save(false)}
            disabled={saving || body === null}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#e1251b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#c81e15] disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            {original && !original.draft ? "Update" : "Publish"}
          </button>
        </div>
        {errors.length > 0 && (
          <ul className="mt-2 space-y-0.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {errors.map((e) => <li key={e}>• {e}</li>)}
          </ul>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-5">
          <Card>
            <Field label="Title" right={<span className="text-[11px] text-slate-400">{form.title.length}</span>}>
              <input className={`${inputCls} text-base font-semibold`} value={form.title} placeholder="Blog ka title" onChange={(e) => setTitle(e.target.value)} />
            </Field>
            <Field label="URL (slug)" hint="Created automatically from the title. Changing it after publishing breaks the old link.">
              <div className="flex items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 focus-within:border-[#1e3a8a] focus-within:ring-2 focus-within:ring-[#1e3a8a]/15">
                <span className="shrink-0 pl-3 text-sm text-slate-400">/blogs/</span>
                <input
                  className="w-full bg-transparent px-1 py-2 text-sm text-slate-800 outline-none"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"));
                  }}
                />
              </div>
            </Field>
            <Field
              label="Short description (excerpt)"
              hint="Shown on the blog card and in Google. 120–160 characters works best."
              right={<span className={`text-[11px] font-semibold ${form.excerpt.length > 160 ? "text-amber-600" : "text-slate-400"}`}>{form.excerpt.length} / 160</span>}
            >
              <textarea rows={3} className={`${inputCls} resize-y`} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
            </Field>
          </Card>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Article</span>
              {body !== null && <span className="text-[11px] text-slate-400">{readTimeOf(body)}</span>}
            </div>
            {loadError ? (
              <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">Could not load the article: {loadError}</p>
            ) : body === null ? (
              <div className="flex h-60 items-center justify-center rounded-xl border border-slate-200 bg-white">
                <Loader2 className="h-5 w-5 animate-spin text-slate-400" />
              </div>
            ) : (
              <RichTextEditor initialHtml={body} onChange={setBody} />
            )}
          </div>
        </div>

        <div className="space-y-5">
          <Card title="Publish">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
              {[
                { v: false, label: "Published", icon: Eye },
                { v: true, label: "Draft", icon: EyeOff },
              ].map(({ v, label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => set("draft", v)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold ${form.draft === v ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
                >
                  <Icon className="h-3.5 w-3.5" /> {label}
                </button>
              ))}
            </div>
            <Field label="Publish date">
              <input type="date" className={inputCls} value={form.date} onChange={(e) => set("date", e.target.value)} />
            </Field>
            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
              <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="h-4 w-4 accent-[#1e3a8a]" />
              <Star className="h-4 w-4 text-amber-500" /> Featured post
            </label>
          </Card>

          <Card title="Category & tags">
            <Field label="Category">
              <select className={inputCls} value={form.category} onChange={(e) => set("category", e.target.value)}>
                <option value="">— choose —</option>
                {allCategories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <div className="mt-2 flex gap-2">
                <input className={inputCls} value={newCategory} placeholder="New category" onChange={(e) => setNewCategory(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCategory())} />
                <button type="button" onClick={addCategory} className="shrink-0 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50">Add</button>
              </div>
            </Field>
            <Field label="Tags" hint="Separate with commas">
              <textarea rows={2} className={`${inputCls} resize-y`} value={form.tags} onChange={(e) => set("tags", e.target.value)} />
            </Field>
          </Card>

          <Card title="Cover image">
            <ImageField value={form.coverImage} onChange={(v) => set("coverImage", v)} />
            <Field label="Image alt text" hint="Describe what is in the image (for Google)">
              <input className={inputCls} value={form.coverAlt} placeholder={form.title} onChange={(e) => set("coverAlt", e.target.value)} />
            </Field>
          </Card>

          <Card title="Author">
            <Field label="Name">
              <input className={inputCls} value={form.authorName} onChange={(e) => set("authorName", e.target.value)} />
            </Field>
            <Field label="Role">
              <input className={inputCls} value={form.authorRole} onChange={(e) => set("authorRole", e.target.value)} />
            </Field>
          </Card>

          <Card title="SEO">
            <Field label="Meta title" hint="Leave empty to use the post title" right={<span className={`text-[11px] font-semibold ${form.seoTitle.length > 60 ? "text-amber-600" : "text-slate-400"}`}>{form.seoTitle.length} / 60</span>}>
              <input className={inputCls} value={form.seoTitle} placeholder={form.title} onChange={(e) => set("seoTitle", e.target.value)} />
            </Field>
            <Field label="Meta description" hint="Leave empty to use the excerpt" right={<span className={`text-[11px] font-semibold ${form.seoDescription.length > 160 ? "text-amber-600" : "text-slate-400"}`}>{form.seoDescription.length} / 160</span>}>
              <textarea rows={3} className={`${inputCls} resize-y`} value={form.seoDescription} placeholder={form.excerpt} onChange={(e) => set("seoDescription", e.target.value)} />
            </Field>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" checked={form.noindex} onChange={(e) => set("noindex", e.target.checked)} className="h-4 w-4 accent-[#1e3a8a]" />
              Noindex (hide from Google)
            </label>
            <p className="text-[11px] leading-relaxed text-slate-400">For the canonical URL, keywords, share image and other SEO settings, use the SEO (All Pages &amp; Blogs) section.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------------- List of posts ---------------- */

const FILTERS = [
  { key: "all", label: "All" },
  { key: "published", label: "Published" },
  { key: "draft", label: "Drafts" },
  { key: "featured", label: "Featured" },
];

function PostList({ onEdit, onNew, onAdvanced, flash }) {
  const blogs = useContent("blogs");
  const posts = useMemo(() => blogs.posts || [], [blogs]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [busy, setBusy] = useState("");

  const categories = (blogs.categories || []).filter((c) => c !== "All");
  const q = query.trim().toLowerCase();
  const shown = posts.filter((p) => {
    if (filter === "published" && p.draft) return false;
    if (filter === "draft" && !p.draft) return false;
    if (filter === "featured" && !p.featured) return false;
    if (category && p.category !== category) return false;
    return !q || str(p.title).toLowerCase().includes(q) || str(p.slug).includes(q) || (p.tags || []).some((t) => t.toLowerCase().includes(q));
  });
  const count = (k) => posts.filter((p) => (k === "all" ? true : k === "published" ? !p.draft : k === "draft" ? p.draft : p.featured)).length;

  const savePosts = async (next, msg) => {
    await saveContent("blogs", { ...getContent("blogs"), posts: next });
    flash(msg);
  };

  const remove = async (post) => {
    if (!confirm(`Delete "${post.title}" permanently?`)) return;
    setBusy(post.slug);
    try {
      await savePosts(posts.filter((p) => p !== post), "Post deleted");
      await bodyApi(post.slug, "DELETE").catch(() => {});
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    } finally {
      setBusy("");
    }
  };

  const toggleFeatured = async (post) => {
    setBusy(post.slug);
    try {
      await savePosts(posts.map((p) => (p === post ? { ...p, featured: !p.featured } : p)), post.featured ? "Removed from featured" : "Marked as featured");
    } catch (err) {
      alert(`Save failed: ${err.message}`);
    } finally {
      setBusy("");
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-black text-slate-900">Blogs</h1>
          <p className="text-xs text-slate-500">{count("published")} published · {count("draft")} drafts</p>
        </div>
        <button onClick={onAdvanced} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700" title="Old editor / JSON">
          <Braces className="h-3.5 w-3.5" /> Advanced
        </button>
        <a href="/blogs" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-white">
          <ExternalLink className="h-3.5 w-3.5" /> View blogs page
        </a>
        <button onClick={onNew} className="inline-flex items-center gap-1.5 rounded-lg bg-[#e1251b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#c81e15]">
          <Plus className="h-4 w-4" /> New post
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className={`${inputCls} pl-9`} value={query} placeholder="Search by title, slug or tag…" onChange={(e) => { setQuery(e.target.value); setLimit(PAGE_SIZE); }} />
          </div>
          <select className={`${inputCls} lg:w-48`} value={category} onChange={(e) => { setCategory(e.target.value); setLimit(PAGE_SIZE); }}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => { setFilter(f.key); setLimit(PAGE_SIZE); }}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${filter === f.key ? "bg-[#1e3a8a] text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
              >
                {f.label} <span className="opacity-70">{count(f.key)}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-4 divide-y divide-slate-100">
          {shown.length === 0 && <li className="py-8 text-center text-sm text-slate-400">No posts found.</li>}
          {shown.slice(0, limit).map((p) => (
            <li key={p.slug} className="flex items-center gap-3 py-3">
              <button onClick={() => onEdit(p)} className="shrink-0">
                {p.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.coverImage} alt="" loading="lazy" className="h-14 w-20 rounded-lg bg-slate-100 object-cover" />
                ) : (
                  <span className="flex h-14 w-20 items-center justify-center rounded-lg bg-slate-100 text-[10px] text-slate-400">No image</span>
                )}
              </button>
              <button onClick={() => onEdit(p)} className="min-w-0 flex-1 text-left">
                <span className="block truncate text-sm font-semibold text-slate-800 hover:text-[#1e3a8a]">{p.title || "(untitled)"}</span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
                  {p.draft ? (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-700">DRAFT</span>
                  ) : (
                    <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-bold text-emerald-700">LIVE</span>
                  )}
                  <span className="inline-flex items-center gap-1"><Tag className="h-3 w-3" />{p.category}</span>
                  <span>{p.date}</span>
                </span>
              </button>
              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  title={p.featured ? "Remove from featured" : "Mark as featured"}
                  disabled={busy === p.slug}
                  onClick={() => toggleFeatured(p)}
                  className={`rounded p-1.5 hover:bg-slate-100 ${p.featured ? "text-amber-500" : "text-slate-300 hover:text-amber-500"}`}
                >
                  <Star className="h-4 w-4" fill={p.featured ? "currentColor" : "none"} />
                </button>
                {!p.draft && (
                  <a href={`/blogs/${p.slug}`} target="_blank" rel="noreferrer" title="View on website" className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button title="Edit" onClick={() => onEdit(p)} className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#1e3a8a]">
                  <Pencil className="h-4 w-4" />
                </button>
                <button title="Delete" disabled={busy === p.slug} onClick={() => remove(p)} className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600">
                  {busy === p.slug ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                </button>
              </div>
            </li>
          ))}
        </ul>
        {shown.length > limit && (
          <button onClick={() => setLimit((l) => l + PAGE_SIZE)} className="mt-3 w-full rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            Show more ({shown.length - limit})
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------------- Main ---------------- */

/**
 * Admin "Blogs" screen: list of posts with search / filters, and a full editor
 * for creating and editing posts. `renderAdvanced` shows the generic section editor.
 */
export default function BlogManager({ onDirtyChange, renderAdvanced }) {
  // null = list, { post } = editing (post null for a new one)
  const [editing, setEditing] = useState(null);
  const [advanced, setAdvanced] = useState(false);
  const [toast, setToast] = useState("");

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2400); };
  const back = () => { onDirtyChange(false); setEditing(null); window.scrollTo(0, 0); };

  if (advanced) {
    return (
      <div>
        <button onClick={() => setAdvanced(false)} className="mb-3 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-white">
          <X className="h-4 w-4" /> Close advanced editor
        </button>
        {renderAdvanced()}
      </div>
    );
  }

  return (
    <>
      {editing ? (
        <PostEditor
          key={editing.key}
          original={editing.post}
          onDirtyChange={onDirtyChange}
          onBack={back}
          onSaved={(post, msg) => {
            onDirtyChange(false);
            // reopen with the saved version, so further edits compare against it
            setEditing({ post, key: `${post.slug}-${Date.now()}` });
            flash(msg);
          }}
        />
      ) : (
        <PostList
          flash={flash}
          onAdvanced={() => setAdvanced(true)}
          onNew={() => { setEditing({ post: null, key: `new-${Date.now()}` }); window.scrollTo(0, 0); }}
          onEdit={(post) => { setEditing({ post, key: `${post.slug}-${Date.now()}` }); window.scrollTo(0, 0); }}
        />
      )}
      <Toast msg={toast} />
    </>
  );
}
