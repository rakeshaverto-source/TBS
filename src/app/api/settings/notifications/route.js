import { NextResponse } from "next/server";
import { handle, requireAdmin } from "@/lib/server/auth";
import {
  MAX_RECIPIENTS, getNotificationSettings, saveNotificationSettings, sendTestEmail, smtpConfigured,
} from "@/lib/server/mailer";

export const dynamic = "force-dynamic";

// GET (admin): { enabled, recipients, smtpReady, maxRecipients }
export const GET = handle(async () => {
  const denied = await requireAdmin();
  if (denied) return denied;
  return NextResponse.json({ ...(await getNotificationSettings()), smtpReady: smtpConfigured(), maxRecipients: MAX_RECIPIENTS });
});

// PUT (admin) { enabled, recipients }: save who receives form inquiries
export const PUT = handle(async (request) => {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(await saveNotificationSettings(body));
});

// POST (admin) { recipients }: send a test email
export const POST = handle(async (request) => {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { recipients } = await request.json().catch(() => ({}));
  try {
    const sentTo = await sendTestEmail(recipients);
    return NextResponse.json({ sentTo });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
});
