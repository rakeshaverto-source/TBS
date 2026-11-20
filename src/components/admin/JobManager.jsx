"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowLeft, ArrowUp, Briefcase, CheckCircle2, Copy, ExternalLink, Eye, EyeOff, FileText, Inbox, Loader2,
  MapPin, Pencil, Plus, Save, Trash2, X,
} from "lucide-react";
import { getContent, saveContent, useContent, useSubmissions } from "@/lib/content/store";
import { slugify } from "@/lib/blogUtils";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#1e3a8a] focus:ring-2 focus:ring-[#1e3a8a]/15";

const JOB_TYPES = ["Full-Time", "Part-Time", "Contract", "Internship", "Visiting / Guest Faculty"];

// department badge colours on the careers page
const BADGES = [
  { label: "Blue", value: "bg-blue-50 text-[#1e3a8a] border-blue-200" },
  { label: "Green", value: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  { label: "Purple", value: "bg-purple-50 text-purple-800 border-purple-200" },
  { label: "Amber", value: "bg-amber-50 text-amber-800 border-amber-200" },
  { label: "Red", value: "bg-red-50 text-red-700 border-red-200" },
  { label: "Grey", value: "bg-slate-100 text-slate-700 border-slate-200" },
];

const str = (v) => (typeof v === "string" ? v : "");

function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xl">
      <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {msg}
    </div>
  );
}

const LOCATIONS = ["Sector 12 campus, Panchkula", "Tinkerbelle, Sector 8, Panchkula", "Both campuses"];
const TITLE_SUGGESTIONS = [
  "PGT Physics", "PGT Chemistry", "PGT Mathematics", "PGT English", "TGT Science", "TGT Mathematics", "TGT English",
  "TGT Social Science", "TGT Hindi", "PRT (Primary Teacher)", "Pre-Primary Teacher", "Computer Teacher", "Art Teacher",
  "Music Teacher", "Sports Coach", "Counsellor", "Librarian", "Admission Counsellor", "Front Office Executive", "Accountant",
];

function formFrom(job) {
  return {
    title: str(job?.title),
    department: str(job?.department),
    type: str(job?.type) || "Full-Time",
    location: str(job?.location),
    experience: str(job?.experience),
    qualification: str(job?.qualification),
    salary: str(job?.salary),
    lastDate: str(job?.lastDate),
    summary: str(job?.summary),
    // edited as one box, one point per line
    responsibilities: (job?.responsibilities || []).join("\n"),
    idealFor: str(job?.idealFor),
    badgeColor: str(job?.badgeColor) || BADGES[0].value,
    closed: !!job?.closed,
  };
}

const points = (text) => text.split("\n").map((r) => r.replace(/^\s*[-•*\d.)]+\s*/, "").trim()).filter(Boolean);

function Step({ n, title, hint, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1e3a8a] text-xs font-black text-white">{n}</span>
        <div>
          <h3 className="text-base font-black text-slate-900">{title}</h3>
          {hint && <p className="text-xs text-slate-500">{hint}</p>}
        </div>
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

function Label({ children, required, hint, right }) {
  return (
    <div className="mb-1.5 flex items-end justify-between gap-2">
      <div>
        <span className="text-sm font-semibold text-slate-800">
          {children} {required && <span className="text-[#e1251b]">*</span>}
        </span>
        {hint && <span className="block text-xs text-slate-400">{hint}</span>}
      </div>
      {right}
    </div>
  );
}

function Chips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            value === o ? "border-[#1e3a8a] bg-[#1e3a8a] text-white" : "border-slate-200 bg-white text-slate-600 hover:border-[#1e3a8a]/50"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/** How the job will look on the careers page. */
function JobPreview({ form }) {
  const list = points(form.responsibilities);
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-md sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        {form.department && <span className={`rounded-full border px-3 py-1 text-xs font-bold ${form.badgeColor}`}>{form.department}</span>}
        <span className="text-xs font-semibold text-slate-500">{form.type}</span>
      </div>
      <h3 className="mt-2 text-xl font-black text-slate-900">{form.title || "Job title"}</h3>
      {form.location && (
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-600">
          <MapPin className="h-3.5 w-3.5 text-red-500" /> {form.location}
        </p>
      )}
      {(form.experience || form.qualification || form.salary || form.lastDate) && (
        <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold text-slate-600">
          {form.experience && <span className="rounded-lg bg-slate-100 px-2 py-0.5">Experience: {form.experience}</span>}
          {form.qualification && <span className="rounded-lg bg-slate-100 px-2 py-0.5">Qualification: {form.qualification}</span>}
          {form.salary && <span className="rounded-lg bg-slate-100 px-2 py-0.5">Salary: {form.salary}</span>}
          {form.lastDate && <span className="rounded-lg bg-red-50 px-2 py-0.5 text-red-700">Apply by {form.lastDate}</span>}
        </div>
      )}
      {form.summary && <p className="mt-4 text-sm leading-relaxed text-slate-600">{form.summary}</p>}
      {list.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {list.map((r, i) => (
            <li key={i} className="flex gap-2 text-xs text-slate-600">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" /> {r}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------------- One job ---------------- */

function JobEditor({ original, index, onBack, onSaved, onDirtyChange }) {
  const [form, setForm] = useState(() => formFrom(original));
  const [initial] = useState(() => JSON.stringify(formFrom(original)));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [moreOpen, setMoreOpen] = useState(() => !!(original?.experience || original?.qualification || original?.salary || original?.lastDate || original?.idealFor));

  const departments = [...new Set((getContent("careers").openings || []).map((o) => o.department).filter(Boolean))];

  const dirty = JSON.stringify(form) !== initial;
  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const save = async (closed = form.closed) => {
    const problems = {};
    if (!form.title.trim()) problems.title = "Enter the job title";
    if (!form.department.trim()) problems.department = "Enter the department";
    if (!form.summary.trim()) problems.summary = "Write 2–3 lines about the job";
    setErrors(problems);
    if (Object.keys(problems).length) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSaving(true);
    try {
      const current = getContent("careers");
      const openings = [...(current.openings || [])];
      // a stable id for new jobs, unique among the others
      let id = original?.id;
      if (!id) {
        const base = slugify(form.title) || "job";
        id = base;
        for (let n = 2; openings.some((o) => o.id === id); n++) id = `${base}-${n}`;
      }
      const job = {
        ...(original || {}),
        id,
        title: form.title.trim(),
        department: form.department.trim(),
        type: form.type,
        location: form.location.trim(),
        experience: form.experience.trim(),
        qualification: form.qualification.trim(),
        salary: form.salary.trim(),
        lastDate: form.lastDate,
        summary: form.summary.trim(),
        responsibilities: points(form.responsibilities),
        idealFor: form.idealFor.trim(),
        badgeColor: form.badgeColor,
        closed,
        postedAt: original?.postedAt || new Date().toISOString(),
      };
      if (index >= 0 && openings[index]?.id === original?.id) openings[index] = job;
      else openings.unshift(job); // new jobs go to the top of the page
      await saveContent("careers", { ...current, openings });
      setErrors({});
      onSaved(job, closed ? "Job saved (closed, not shown on the website)" : original ? "Job updated" : "Job posted! It is live on the Careers page.");
    } catch (err) {
      setErrors({ save: `Save failed: ${err.message}` });
    } finally {
      setSaving(false);
    }
  };

  const errCls = (k) => (errors[k] ? "border-red-400 ring-2 ring-red-100" : "");
  const errMsg = (k) => errors[k] && <p className="mt-1 text-xs font-medium text-red-600">{errors[k]}</p>;
  const primaryLabel = !original ? "Post job" : original.closed ? "Re-open & save" : "Update job";
  const pointCount = points(form.responsibilities).length;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="sticky top-0 z-20 -mx-4 mb-6 border-b border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              if (dirty && !confirm("You have unsaved changes. Go back without saving?")) return;
              onBack();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-slate-600 hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" /> All jobs
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-black text-slate-900">{original ? "Edit job" : "Post a job"}</h1>
            <p className="text-xs text-slate-500">
              {dirty ? <span className="font-semibold text-amber-600">Unsaved changes</span> : form.closed ? "Closed (not shown on the website)" : original ? "Open (live on the website)" : "Only fields marked * are required"}
            </p>
          </div>
          <button
            onClick={() => save(false)}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#e1251b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#c81e15] disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} {primaryLabel}
          </button>
        </div>
        {Object.values(errors).some(Boolean) && (
          <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {errors.save || "Fill in the fields marked in red, then save."}
          </p>
        )}
      </div>

      <div className="space-y-5">
        <Step n={1} title="Basic details" hint="Shown at the top of the job on the Careers page">
          <div>
            <Label required>Job title</Label>
            <input
              list="job-title-suggestions"
              className={`${inputCls} text-base font-semibold ${errCls("title")}`}
              value={form.title}
              placeholder="e.g. PGT Physics"
              onChange={(e) => set("title", e.target.value)}
            />
            <datalist id="job-title-suggestions">
              {TITLE_SUGGESTIONS.map((t) => <option key={t} value={t} />)}
            </datalist>
            {errMsg("title")}
          </div>

          <div>
            <Label required hint="Or pick one you have used before">Department</Label>
            <input className={`${inputCls} ${errCls("department")}`} value={form.department} placeholder="e.g. Science Faculty" onChange={(e) => set("department", e.target.value)} />
            {departments.length > 0 && (
              <div className="mt-2">
                <Chips options={departments} value={form.department} onChange={(v) => set("department", v)} />
              </div>
            )}
            {errMsg("department")}
          </div>

          <div>
            <Label>Job type</Label>
            <Chips options={[...new Set([...JOB_TYPES, form.type])]} value={form.type} onChange={(v) => set("type", v)} />
          </div>

          <div>
            <Label>Location</Label>
            <Chips options={LOCATIONS} value={form.location} onChange={(v) => set("location", v)} />
            <input className={`${inputCls} mt-2`} value={form.location} placeholder="Or type a location" onChange={(e) => set("location", e.target.value)} />
          </div>
        </Step>

        <Step n={2} title="About the job" hint="What the candidate will do">
          <div>
            <Label required right={<span className="text-xs text-slate-400">{form.summary.length} characters</span>}>Short summary</Label>
            <textarea
              rows={3}
              className={`${inputCls} resize-y leading-relaxed ${errCls("summary")}`}
              value={form.summary}
              placeholder="e.g. We are looking for an experienced Physics teacher for Classes 11 and 12…"
              onChange={(e) => set("summary", e.target.value)}
            />
            {errMsg("summary")}
          </div>

          <div>
            <Label hint="One point per line (press Enter for a new point)" right={<span className="text-xs font-semibold text-[#1e3a8a]">{pointCount} points</span>}>
              Key responsibilities
            </Label>
            <textarea
              rows={6}
              className={`${inputCls} resize-y leading-relaxed`}
              value={form.responsibilities}
              placeholder={"Teach Physics to Classes 11 and 12\nPrepare students for CBSE board exams\nConduct practicals in the lab"}
              onChange={(e) => set("responsibilities", e.target.value)}
            />
          </div>
        </Step>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <button type="button" onClick={() => setMoreOpen((o) => !o)} className="flex w-full items-center gap-3 p-4 text-left sm:px-6">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-black text-slate-600">3</span>
            <span className="flex-1">
              <span className="block text-base font-black text-slate-900">Extra details <span className="text-xs font-semibold text-slate-400">(optional)</span></span>
              <span className="block text-xs text-slate-500">Experience, qualification, salary, last date, ideal candidate, colour</span>
            </span>
            <span className="text-xs font-semibold text-[#1e3a8a]">{moreOpen ? "Hide" : "Show"}</span>
          </button>
          {moreOpen && (
            <div className="space-y-5 border-t border-slate-100 p-4 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>Experience</Label>
                  <input className={inputCls} value={form.experience} placeholder="e.g. 3+ years" onChange={(e) => set("experience", e.target.value)} />
                </div>
                <div>
                  <Label>Qualification</Label>
                  <input className={inputCls} value={form.qualification} placeholder="e.g. M.Sc + B.Ed" onChange={(e) => set("qualification", e.target.value)} />
                </div>
                <div>
                  <Label>Salary</Label>
                  <input className={inputCls} value={form.salary} placeholder="e.g. As per experience" onChange={(e) => set("salary", e.target.value)} />
                </div>
                <div>
                  <Label>Last date to apply</Label>
                  <div className="flex gap-2">
                    <input type="date" className={inputCls} value={form.lastDate} onChange={(e) => set("lastDate", e.target.value)} />
                    {form.lastDate && (
                      <button type="button" title="Clear" onClick={() => set("lastDate", "")} className="rounded-lg px-2 text-slate-400 hover:bg-slate-100">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              <div>
                <Label hint="The kind of person you are looking for">Ideal candidate</Label>
                <textarea rows={2} className={`${inputCls} resize-y`} value={form.idealFor} onChange={(e) => set("idealFor", e.target.value)} />
              </div>
              <div>
                <Label>Department badge colour</Label>
                <div className="flex flex-wrap gap-2">
                  {BADGES.map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => set("badgeColor", b.value)}
                      className={`rounded-full border px-3 py-1 text-xs font-bold ${b.value} ${form.badgeColor === b.value ? "ring-2 ring-[#1e3a8a] ring-offset-1" : ""}`}
                    >
                      {form.department || b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500">
            <Eye className="h-4 w-4" /> Preview: how it will look on the Careers page
          </div>
          <JobPreview form={form} />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 pt-5">
          {original && !original.closed && (
            <button
              onClick={() => save(true)}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <EyeOff className="h-4 w-4" /> Close job
            </button>
          )}
          <button
            onClick={() => save(false)}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#e1251b] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#c81e15] disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {primaryLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- List ---------------- */

function JobList({ onEdit, onNew, onAdvanced, flash }) {
  const careers = useContent("careers");
  const openings = careers.openings || [];
  const applications = useSubmissions("jobApplications");
  const [busy, setBusy] = useState("");

  const appCount = (title) => applications.filter((a) => a.role === title).length;
  const open = openings.filter((o) => !o.closed).length;

  const saveOpenings = async (next, msg, key) => {
    setBusy(key);
    try {
      await saveContent("careers", { ...getContent("careers"), openings: next });
      flash(msg);
    } catch (err) {
      alert(`Save failed: ${err.message}`);
    } finally {
      setBusy("");
    }
  };

  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= openings.length) return;
    const next = [...openings];
    [next[i], next[j]] = [next[j], next[i]];
    saveOpenings(next, "Order updated", `move-${i}`);
  };
  const toggle = (i) => {
    const job = openings[i];
    saveOpenings(openings.map((o, k) => (k === i ? { ...o, closed: !o.closed } : o)), job.closed ? "Job re-opened" : "Job closed", job.id);
  };
  const duplicate = (i) => {
    const job = openings[i];
    let id = `${job.id}-copy`;
    for (let n = 2; openings.some((o) => o.id === id); n++) id = `${job.id}-copy-${n}`;
    const next = [...openings];
    next.splice(i + 1, 0, { ...structuredClone(job), id, title: `${job.title} (copy)`, closed: true, postedAt: new Date().toISOString() });
    saveOpenings(next, "Copy created (closed). Edit it and open it when ready.", job.id);
  };
  const remove = (i) => {
    const job = openings[i];
    if (!confirm(`Delete the job "${job.title}"?`)) return;
    saveOpenings(openings.filter((_, k) => k !== i), "Job deleted", job.id);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-black text-slate-900">Careers</h1>
          <p className="text-xs text-slate-500">{open} open · {openings.length - open} closed · {applications.length} applications</p>
        </div>
        <button onClick={onAdvanced} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
          <FileText className="h-3.5 w-3.5" /> Page text & banners
        </button>
        <a href="/careers" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-white">
          <ExternalLink className="h-3.5 w-3.5" /> View page
        </a>
        <button onClick={onNew} className="inline-flex items-center gap-1.5 rounded-lg bg-[#e1251b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#c81e15]">
          <Plus className="h-4 w-4" /> Post a job
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-3">
        {openings.length === 0 && (
          <div className="py-12 text-center">
            <Briefcase className="mx-auto mb-2 h-8 w-8 text-slate-300" />
            <p className="text-sm text-slate-500">No jobs yet.</p>
            <button onClick={onNew} className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#1e3a8a] px-4 py-2 text-xs font-bold text-white">
              <Plus className="h-4 w-4" /> Post your first job
            </button>
          </div>
        )}
        <ul className="divide-y divide-slate-100">
          {openings.map((job, i) => {
            const n = appCount(job.title);
            const isBusy = busy === job.id || busy === `move-${i}`;
            return (
              <li key={job.id || i} className="flex items-center gap-3 px-2 py-3">
                <div className="flex shrink-0 flex-col">
                  <button title="Move up" disabled={i === 0 || !!busy} onClick={() => move(i, -1)} className="rounded p-0.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30">
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button title="Move down" disabled={i === openings.length - 1 || !!busy} onClick={() => move(i, 1)} className="rounded p-0.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button onClick={() => onEdit(job, i)} className="min-w-0 flex-1 text-left">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-sm font-semibold text-slate-800 hover:text-[#1e3a8a]">{job.title || "(untitled)"}</span>
                    {job.closed ? (
                      <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">CLOSED</span>
                    ) : (
                      <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">OPEN</span>
                    )}
                  </span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-slate-500">
                    <span>{job.department}</span>
                    <span>· {job.type}</span>
                    {job.location && <span className="inline-flex items-center gap-0.5"><MapPin className="h-3 w-3" />{job.location}</span>}
                    {n > 0 && <span className="inline-flex items-center gap-0.5 font-semibold text-[#1e3a8a]"><Inbox className="h-3 w-3" />{n} applications</span>}
                  </span>
                </button>
                <div className="flex shrink-0 items-center gap-0.5">
                  {isBusy && <Loader2 className="mr-1 h-4 w-4 animate-spin text-slate-400" />}
                  <button title={job.closed ? "Open (show on the website)" : "Close (hide from the website)"} disabled={!!busy} onClick={() => toggle(i)} className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    {job.closed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                  <button title="Duplicate" disabled={!!busy} onClick={() => duplicate(i)} className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <Copy className="h-4 w-4" />
                  </button>
                  <button title="Edit" onClick={() => onEdit(job, i)} className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#1e3a8a]">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button title="Delete" disabled={!!busy} onClick={() => remove(i)} className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-3 text-[11px] text-slate-400">Jobs appear on the Careers page in this order. Closed jobs are not shown on the website.</p>
    </div>
  );
}

/* ---------------- Main ---------------- */

/** Admin "Careers" screen: job openings list with Post a job / edit, plus the generic editor for the page text. */
export default function JobManager({ onDirtyChange, renderAdvanced }) {
  const [editing, setEditing] = useState(null); // { job, index, key }
  const [advanced, setAdvanced] = useState(false);
  const [toast, setToast] = useState("");

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2600); };
  const back = () => { onDirtyChange(false); setEditing(null); window.scrollTo(0, 0); };

  if (advanced) {
    return (
      <div>
        <button onClick={() => setAdvanced(false)} className="mb-3 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-white">
          <ArrowLeft className="h-4 w-4" /> Back to jobs
        </button>
        {renderAdvanced()}
      </div>
    );
  }

  return (
    <>
      {editing ? (
        <JobEditor
          key={editing.key}
          original={editing.job}
          index={editing.index}
          onDirtyChange={onDirtyChange}
          onBack={back}
          onSaved={(job, msg) => {
            onDirtyChange(false);
            setEditing(null);
            window.scrollTo(0, 0);
            flash(msg);
          }}
        />
      ) : (
        <JobList
          flash={flash}
          onAdvanced={() => setAdvanced(true)}
          onNew={() => { setEditing({ job: null, index: -1, key: `new-${Date.now()}` }); window.scrollTo(0, 0); }}
          onEdit={(job, index) => { setEditing({ job, index, key: `${job.id}-${Date.now()}` }); window.scrollTo(0, 0); }}
        />
      )}
      <Toast msg={toast} />
    </>
  );
}
