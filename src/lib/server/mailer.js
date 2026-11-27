import "server-only";
import nodemailer from "nodemailer";
import { settingsCollection } from "./db";
import { SUBMISSION_TYPES } from "@/lib/content/types";

// Form submissions are emailed through an SMTP account (Gmail, Zoho, Hostinger
// mail, etc.) set in the server env. Which addresses receive them is chosen
// in the admin panel and stored in the "settings" collection.

const SETTINGS_ID = "notifications";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_RECIPIENTS = 10;

export function cleanRecipients(list) {
  const seen = new Set();
  const out = [];
  for (const raw of Array.isArray(list) ? list : []) {
    const email = String(raw || "").trim().toLowerCase();
    if (!EMAIL_RE.test(email) || seen.has(email)) continue;
    seen.add(email);
    out.push(email);
  }
  return out.slice(0, MAX_RECIPIENTS);
}

export async function getNotificationSettings() {
  const doc = await (await settingsCollection()).findOne({ _id: SETTINGS_ID });
  return {
    enabled: doc?.enabled ?? true,
    recipients: doc?.recipients ?? [],
    // form types that send an email; every form by default
    forms: doc?.forms ?? Object.keys(SUBMISSION_TYPES),
  };
}

export async function saveNotificationSettings({ enabled, recipients, forms }) {
  const value = {
    enabled: enabled !== false,
    recipients: cleanRecipients(recipients),
    forms: (Array.isArray(forms) ? forms : Object.keys(SUBMISSION_TYPES)).filter((t) => SUBMISSION_TYPES[t]),
  };
  await (await settingsCollection()).replaceOne(
    { _id: SETTINGS_ID },
    { _id: SETTINGS_ID, ...value, updatedAt: new Date() },
    { upsert: true }
  );
  return value;
}

export function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter;
function getTransporter() {
  if (!smtpConfigured()) throw new Error("Email is not set up on the server (SMTP_HOST, SMTP_USER, SMTP_PASS missing).");
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465, // 465 = SSL, 587 = STARTTLS
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const fieldLabel = (k) =>
  k.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

async function send({ to, subject, text, html, replyTo }) {
  const from = process.env.MAIL_FROM || `"The Bharat School Website" <${process.env.SMTP_USER}>`;
  await getTransporter().sendMail({ from, to, subject, text, html, replyTo });
}

/** Emails a new form submission to every recipient chosen in the admin panel. Never throws. */
export async function notifySubmission(doc) {
  try {
    if (!smtpConfigured()) return;
    const { enabled, recipients, forms } = await getNotificationSettings();
    if (!enabled || recipients.length === 0 || !forms.includes(doc.type)) return;

    const formName = SUBMISSION_TYPES[doc.type] || doc.type;
    const fields = Object.entries(doc).filter(([k]) => !["_id", "type", "createdAt", "status"].includes(k));
    const name = doc.name || doc.fullName || doc.parentName || doc.studentName || "";
    const subject = `[${formName}] New inquiry${name ? ` from ${name}` : ""} - The Bharat School`;
    const when = new Date(doc.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
    const replyTo = EMAIL_RE.test(doc.email || "") ? doc.email : undefined;

    const text = [`New entry from the "${formName}" form`, `Received: ${when}`, "", ...fields.map(([k, v]) => `${fieldLabel(k)}: ${v}`)].join("\n");
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;color:#1e293b">
        <h2 style="margin:0 0 4px;color:#1e3a8a">New ${esc(formName)}</h2>
        <p style="margin:0 0 16px;color:#64748b;font-size:13px">Received ${esc(when)}</p>
        <table style="border-collapse:collapse;width:100%;font-size:14px">
          ${fields
            .map(
              ([k, v]) => `<tr>
                <td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:bold;white-space:nowrap;vertical-align:top">${esc(fieldLabel(k))}</td>
                <td style="padding:8px 12px;border:1px solid #e2e8f0;white-space:pre-wrap">${esc(v)}</td>
              </tr>`
            )
            .join("")}
        </table>
      </div>`;

    await send({ to: recipients.join(", "), subject, text, html, replyTo });
  } catch (err) {
    console.error("[mail] could not send submission email:", err.message);
  }
}

/** Admin "Send test email" button. Throws so the admin sees the real error. */
export async function sendTestEmail(recipients) {
  const to = cleanRecipients(recipients);
  if (to.length === 0) throw new Error("Add at least one valid email address first.");
  await send({
    to: to.join(", "),
    subject: "Test email - The Bharat School Website",
    text: "Email notifications are working. Form inquiries from the website will arrive at this address.",
    html: "<p>Email notifications are working. Form inquiries from the website will arrive at this address.</p>",
  });
  return to;
}
