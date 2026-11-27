"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Mail, Plus, Save, Send, Trash2 } from "lucide-react";
import { SUBMISSION_TYPES } from "@/lib/content/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function call(method, body) {
  const res = await fetch("/api/settings/notifications", {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export default function EmailSettings({ onDirtyChange }) {
  const [loaded, setLoaded] = useState(null); // server state
  const [enabled, setEnabled] = useState(true);
  const [emails, setEmails] = useState([]);
  const [forms, setForms] = useState([]);
  const [newEmail, setNewEmail] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState("");

  useEffect(() => {
    call("GET")
      .then((d) => {
        setLoaded(d);
        setEnabled(d.enabled);
        setEmails(d.recipients);
        setForms(d.forms);
      })
      .catch((err) => setError(`Could not load settings: ${err.message}`));
  }, []);

  const dirty =
    !!loaded &&
    JSON.stringify({ enabled, emails, forms: [...forms].sort() }) !==
      JSON.stringify({ enabled: loaded.enabled, emails: loaded.recipients, forms: [...loaded.forms].sort() });
  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange]);

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const addEmail = (e) => {
    e.preventDefault();
    const email = newEmail.trim().toLowerCase();
    if (!EMAIL_RE.test(email)) return setError("Enter a valid email address.");
    if (emails.includes(email)) return setError("This email is already in the list.");
    if (emails.length >= (loaded?.maxRecipients || 10)) return setError(`You can add up to ${loaded?.maxRecipients || 10} emails.`);
    setEmails([...emails, email]);
    setNewEmail("");
    setError("");
  };

  const toggleForm = (t) => setForms(forms.includes(t) ? forms.filter((f) => f !== t) : [...forms, t]);

  const save = async () => {
    setBusy("save");
    try {
      const d = await call("PUT", { enabled, recipients: emails, forms });
      setLoaded({ ...loaded, ...d });
      setEmails(d.recipients);
      setForms(d.forms);
      flash("Saved. New inquiries will go to these emails.");
    } catch (err) {
      setError(`Save failed: ${err.message}`);
    } finally {
      setBusy("");
    }
  };

  const test = async () => {
    setBusy("test");
    setError("");
    try {
      const { sentTo } = await call("POST", { recipients: emails });
      flash(`Test email sent to ${sentTo.length} address${sentTo.length > 1 ? "es" : ""}. Check the inbox (and spam).`);
    } catch (err) {
      setError(`Test email failed: ${err.message}`);
    } finally {
      setBusy("");
    }
  };

  if (!loaded) {
    return error ? <p className="text-sm text-red-600">{error}</p> : <Loader2 className="h-6 w-6 animate-spin text-slate-400" />;
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-black text-slate-900">Email Notifications</h1>
          <p className="text-xs text-slate-500">
            {dirty ? <span className="font-semibold text-amber-600">Unsaved changes</span> : "Every new form inquiry is emailed to the addresses below."}
          </p>
        </div>
        <button
          onClick={test}
          disabled={!!busy || emails.length === 0 || !loaded.smtpReady}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40"
        >
          {busy === "test" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />} Send test email
        </button>
        <button
          onClick={save}
          disabled={!dirty || !!busy}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#e1251b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#c81e15] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy === "save" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} Save
        </button>
      </div>

      {!loaded.smtpReady && (
        <div className="mb-6 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
          <p>
            Email sending is not set up on the server yet. Add SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS to the server&apos;s
            .env file and restart the site. Until then, inquiries are saved here but no emails are sent.
          </p>
        </div>
      )}

      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="h-4 w-4 accent-[#e1251b]" />
          <span className="text-sm font-bold text-slate-800">Send email for new inquiries</span>
        </label>

        <div>
          <div className="text-sm font-bold text-slate-800">Send inquiries to</div>
          <p className="text-xs text-slate-500">Each email address in this list gets a copy of every inquiry.</p>
          <ul className="mt-3 space-y-2">
            {emails.map((email) => (
              <li key={email} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="min-w-0 flex-1 break-all text-sm text-slate-800">{email}</span>
                <button onClick={() => setEmails(emails.filter((e) => e !== email))} className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600" title="Remove">
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
            {emails.length === 0 && <li className="text-sm italic text-slate-400">No email added yet.</li>}
          </ul>
          <form onSubmit={addEmail} className="mt-3 flex flex-wrap gap-2">
            <input
              type="email"
              value={newEmail}
              onChange={(e) => { setNewEmail(e.target.value); setError(""); }}
              placeholder="name@example.com"
              className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1e3a8a] focus:ring-2 focus:ring-[#1e3a8a]/15"
            />
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-[#1e3a8a] px-4 py-2 text-xs font-bold text-white">
              <Plus className="h-3.5 w-3.5" /> Add email
            </button>
          </form>
          {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}
        </div>

        <div>
          <div className="text-sm font-bold text-slate-800">Forms that send an email</div>
          <p className="text-xs text-slate-500">The form name appears in the email subject, e.g. &quot;[Contact Enquiries] New inquiry from Rahul&quot;.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {Object.entries(SUBMISSION_TYPES).map(([t, label]) => (
              <label key={t} className="flex items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700">
                <input type="checkbox" checked={forms.includes(t)} onChange={() => toggleForm(t)} className="h-4 w-4 accent-[#e1251b]" />
                {label}
              </label>
            ))}
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {toast}
        </div>
      )}
    </div>
  );
}
