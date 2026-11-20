"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, ChevronUp, Copy, Crop, ImagePlus, Loader2, Plus, Trash2 } from "lucide-react";
import ImageCropper from "./ImageCropper";
import { ICONS, ICON_NAMES } from "@/lib/icons";
import { uploadImage } from "@/lib/content/store";
import { BOOKLIST_GROUPS } from "@/lib/content/booklist";
import { SECTION_BACKGROUNDS, SECTION_LAYOUTS } from "@/lib/content/achievementSections";

/* ---------- helpers ---------- */

const IMAGE_KEY = /(image|img|src|avatar|cover|bgurl|photo|logo|gallery|images|collage)/i;
const IMAGE_VALUE = /(\.(png|jpe?g|webp|avif|gif|svg)(\?.*)?$)|^data:image\//i;
const LONG_KEY = /(desc|description|text|message|quote|content|summary|excerpt|paragraph|detail|about|subtitle|tbsSupport|idealFor|answer)/i;
const TITLE_KEYS = ["question", "title", "name", "heading", "label", "level", "subject", "year", "grade", "parent", "parentName", "className", "role", "code", "value", "text", "quote", "id"];

export function humanize(key) {
  // page URLs (e.g. the SEO section's "/about") are shown as-is
  if (String(key).startsWith("/")) return String(key);
  return String(key)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/^./, (c) => c.toUpperCase());
}

function itemTitle(item, index) {
  if (item && typeof item === "object") {
    for (const k of TITLE_KEYS) {
      const v = item[k];
      if (typeof v === "string" && v.trim()) return v.length > 70 ? v.slice(0, 70) + "…" : v;
    }
    const nested = item.top?.title || item.bottom?.title || item.price?.label;
    if (nested) return nested;
  }
  return `Item ${index + 1}`;
}

/** Builds an empty item with the same shape as an existing one. */
function blankLike(sample) {
  // lists of objects keep one blank entry, so the admin can see what to fill in
  // (e.g. a new booklist class comes with one empty table and row)
  if (Array.isArray(sample)) {
    const first = sample[0];
    return first !== null && typeof first === "object" ? [blankLike(first)] : [];
  }
  if (sample === null || sample === undefined) return "";
  if (typeof sample === "object") {
    // an Achievements section keeps its layout / background, so the new one draws the same way
    return Object.fromEntries(Object.entries(sample).map(([k, v]) => [k, k === "layout" || k === "background" ? v : blankLike(v)]));
  }
  if (typeof sample === "number") return 0;
  if (typeof sample === "boolean") return false;
  return "";
}

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition focus:border-[#1e3a8a] focus:ring-2 focus:ring-[#1e3a8a]/15";

/* ---------- leaf fields ---------- */

// Cloudinary's free plan rejects images over 10 MB
const MAX_UPLOAD_MB = 10;

export function ImageField({ value, onChange }) {
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  // image waiting in the crop dialog: { src, file?, name }
  const [cropping, setCropping] = useState(null);

  const closeCropper = () => {
    if (cropping?.file) URL.revokeObjectURL(cropping.src);
    setCropping(null);
  };

  const upload = async (file) => {
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setError(`The image must be smaller than ${MAX_UPLOAD_MB} MB.`);
      return;
    }
    setError("");
    setUploading(true);
    try {
      onChange(await uploadImage(file));
      closeCropper();
    } catch (err) {
      setError(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const onFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    // SVG/GIF can't be cropped on a canvas without losing vectors/animation
    if (/image\/(svg|gif)/i.test(file.type)) return upload(file);
    setCropping({ src: URL.createObjectURL(file), file, name: file.name });
  };

  const cropExisting = () => {
    setError("");
    setCropping({ src: value, name: value.split("/").pop()?.split("?")[0] || "image" });
  };

  const isData = typeof value === "string" && value.startsWith("data:");
  const canCrop = typeof value === "string" && value && !/\.(svg|gif)(\?.*)?$/i.test(value);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-[11px] text-slate-400">No image</div>
        )}
      </div>
      <div className="flex-1 space-y-2">
        <input
          className={inputCls}
          value={isData ? "(uploaded image)" : value ?? ""}
          readOnly={isData}
          placeholder="/image.webp or https://…"
          onChange={(e) => onChange(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          <label className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 ${uploading ? "pointer-events-none opacity-60" : "cursor-pointer"}`}>
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImagePlus className="h-3.5 w-3.5" />}
            {uploading ? "Uploading…" : "Upload"}
            <input type="file" accept="image/*" className="hidden" onChange={onFile} disabled={uploading} />
          </label>
          {canCrop && (
            <button
              type="button"
              onClick={cropExisting}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              <Crop className="h-3.5 w-3.5" /> Crop
            </button>
          )}
          {isData && (
            <button type="button" onClick={() => onChange("")} className="rounded-lg px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50">
              Remove upload
            </button>
          )}
        </div>
        {error && !cropping && <p className="text-xs text-red-600">{error}</p>}
      </div>
      {cropping && (
        <ImageCropper
          src={cropping.src}
          fileName={cropping.name}
          busy={uploading}
          error={error}
          onCancel={closeCropper}
          onCrop={upload}
          onSkip={cropping.file ? () => upload(cropping.file) : undefined}
        />
      )}
    </div>
  );
}

function IconField({ value, onChange }) {
  const Icon = ICONS[value];
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#1e3a8a]">
        {Icon ? <Icon className="h-4 w-4" /> : null}
      </span>
      <select className={inputCls} value={value || ""} onChange={(e) => onChange(e.target.value)}>
        <option value="">— none —</option>
        {ICON_NAMES.map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>
    </div>
  );
}

function LeafField({ name, parentKey, value, onChange }) {
  const key = String(name ?? parentKey ?? "");

  if (typeof value === "boolean") {
    return (
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative h-6 w-11 rounded-full transition ${value ? "bg-emerald-500" : "bg-slate-300"}`}
        aria-pressed={value}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${value ? "left-5" : "left-0.5"}`} />
      </button>
    );
  }

  if (typeof value === "number") {
    return <input type="number" className={inputCls} value={value} onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} />;
  }

  const str = value ?? "";

  // booklist class group: decides which filter chip shows the class
  if (key === "group" && (str === "" || BOOKLIST_GROUPS.some((g) => g.id === str))) {
    return (
      <select className={inputCls} value={str} onChange={(e) => onChange(e.target.value)}>
        <option value="">— none —</option>
        {BOOKLIST_GROUPS.map((g) => (
          <option key={g.id} value={g.id}>{g.label}</option>
        ))}
      </select>
    );
  }

  // layout / background of an Achievements section added by the admin
  const choices =
    key === "layout" && SECTION_LAYOUTS.some((l) => l.value === str) ? SECTION_LAYOUTS
    : key === "background" && SECTION_BACKGROUNDS.some((b) => b.value === str) ? SECTION_BACKGROUNDS
    : null;
  if (choices) {
    return (
      <select className={inputCls} value={str} onChange={(e) => onChange(e.target.value)}>
        {choices.map((c) => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </select>
    );
  }

  if (key === "icon" && (str === "" || ICON_NAMES.includes(str))) {
    return <IconField value={str} onChange={onChange} />;
  }

  if (IMAGE_KEY.test(key) || IMAGE_VALUE.test(str)) {
    return <ImageField value={str} onChange={onChange} />;
  }

  if (LONG_KEY.test(key) || str.length > 80) {
    return (
      <textarea
        className={`${inputCls} min-h-[90px] resize-y leading-relaxed`}
        rows={Math.min(10, Math.max(3, Math.ceil(str.length / 90)))}
        value={str}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  return <input className={inputCls} value={str} onChange={(e) => onChange(e.target.value)} />;
}

/* ---------- containers ---------- */

function ArrayField({ name, value, onChange, depth }) {
  const primitive = value.every((v) => v === null || typeof v !== "object");
  const [open, setOpen] = useState(() => new Set());

  const update = (i, v) => onChange(value.map((x, idx) => (idx === i ? v : x)));
  const remove = (i) => {
    if (!confirm("Delete this item?")) return;
    onChange(value.filter((_, idx) => idx !== i));
  };
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const duplicate = (i) => {
    const next = [...value];
    next.splice(i + 1, 0, structuredClone(value[i]));
    onChange(next);
  };
  const add = () => {
    const item = value.length ? blankLike(value[value.length - 1]) : "";
    onChange([...value, item]);
    setOpen((s) => new Set(s).add(value.length));
  };
  const toggle = (i) =>
    setOpen((s) => {
      const n = new Set(s);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });

  const ItemTools = ({ i }) => (
    <div className="flex shrink-0 items-center gap-0.5">
      <button type="button" title="Move up" onClick={() => move(i, -1)} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30" disabled={i === 0}>
        <ChevronUp className="h-4 w-4" />
      </button>
      <button type="button" title="Move down" onClick={() => move(i, 1)} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30" disabled={i === value.length - 1}>
        <ChevronDown className="h-4 w-4" />
      </button>
      <button type="button" title="Duplicate" onClick={() => duplicate(i)} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
        <Copy className="h-4 w-4" />
      </button>
      <button type="button" title="Delete" onClick={() => remove(i)} className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600">
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <div className="space-y-2">
      {value.map((item, i) =>
        primitive ? (
          <div key={i} className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <LeafField parentKey={name} value={item} onChange={(v) => update(i, v)} />
            </div>
            <ItemTools i={i} />
          </div>
        ) : (
          <div key={i} className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-2 px-3 py-2">
              <button type="button" onClick={() => toggle(i)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
                {open.has(i) ? <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" /> : <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />}
                <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">{i + 1}</span>
                <span className="truncate text-sm font-semibold text-slate-700">{itemTitle(item, i)}</span>
              </button>
              <ItemTools i={i} />
            </div>
            {open.has(i) && (
              <div className="border-t border-slate-100 p-3 sm:p-4">
                <FieldEditor value={item} onChange={(v) => update(i, v)} depth={depth + 1} />
              </div>
            )}
          </div>
        )
      )}
      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
      >
        <Plus className="h-3.5 w-3.5" /> Add {humanize(name || "item").replace(/s$/, "")}
      </button>
    </div>
  );
}

function ObjectField({ value, onChange, depth }) {
  return (
    <div className="space-y-4">
      {Object.entries(value).map(([k, v]) => {
        const set = (nv) => onChange({ ...value, [k]: nv });
        const isContainer = v !== null && typeof v === "object";
        // an empty list of added Achievements sections is filled with the "Add new section" bar
        if (k === "extraSections" && Array.isArray(v) && v.length === 0) return null;
        if (isContainer) {
          return (
            <Group
              // remounts when the first Achievements section is added, so the group opens
              key={k === "extraSections" ? `${k}-${v.length > 0}` : k}
              title={humanize(k)}
              count={Array.isArray(v) ? v.length : null}
              // the SEO section has one group per page URL; those start collapsed
              defaultOpen={(depth < 1 && !Array.isArray(v) && !k.startsWith("/")) || (k === "extraSections" && v.length > 0)}
            >
              <FieldEditor name={k} value={v} onChange={set} depth={depth + 1} />
            </Group>
          );
        }
        return (
          <div key={k}>
            <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">{humanize(k)}</span>
            <LeafField name={k} value={v} onChange={set} />
          </div>
        );
      })}
    </div>
  );
}

export function Group({ title, count, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60">
      <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center gap-2 px-3 py-2.5 text-left">
        {open ? <ChevronDown className="h-4 w-4 text-slate-400" /> : <ChevronRight className="h-4 w-4 text-slate-400" />}
        <span className="text-sm font-bold text-slate-800">{title}</span>
        {count !== null && count !== undefined && (
          <span className="rounded-full bg-[#1e3a8a]/10 px-2 py-0.5 text-[11px] font-bold text-[#1e3a8a]">{count}</span>
        )}
      </button>
      {open && <div className="border-t border-slate-200 p-3 sm:p-4">{children}</div>}
    </div>
  );
}

/** Renders a form for any JSON-shaped value. */
export default function FieldEditor({ name, value, onChange, depth = 0 }) {
  if (Array.isArray(value)) return <ArrayField name={name} value={value} onChange={onChange} depth={depth} />;
  if (value !== null && typeof value === "object") return <ObjectField value={value} onChange={onChange} depth={depth} />;
  return <LeafField name={name} value={value} onChange={onChange} />;
}
