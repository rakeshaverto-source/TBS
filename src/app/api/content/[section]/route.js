import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { contentCollection } from "@/lib/server/db";
import { handle, requireAdmin } from "@/lib/server/auth";
import { SECTIONS } from "@/lib/content/defaults";

export const dynamic = "force-dynamic";

const SECTION_KEYS = new Set(SECTIONS.map((s) => s.key));

async function sectionFrom(params) {
  const { section } = await params;
  return SECTION_KEYS.has(section) ? section : null;
}

// Meta tags are rendered into the static pages at build time; after the admin
// changes them, rebuild every page so the new titles/descriptions go live.
function refreshPages(section) {
  if (section === "seo") revalidatePath("/", "layout");
  // new / edited / deleted blog posts show up right away instead of after the 5-minute refresh
  if (section === "blogs") {
    revalidatePath("/blogs", "layout");
    revalidatePath("/sitemap.xml");
  }
}

// PUT (admin): save one section's content
export const PUT = handle(async (request, { params }) => {
  const denied = await requireAdmin();
  if (denied) return denied;
  const section = await sectionFrom(params);
  if (!section) return NextResponse.json({ error: "Unknown section" }, { status: 404 });
  const value = await request.json();
  await (await contentCollection()).replaceOne(
    { _id: section },
    { _id: section, value, updatedAt: new Date() },
    { upsert: true }
  );
  refreshPages(section);
  return NextResponse.json({ ok: true });
});

// DELETE (admin): reset a section back to the default content in the code
export const DELETE = handle(async (request, { params }) => {
  const denied = await requireAdmin();
  if (denied) return denied;
  const section = await sectionFrom(params);
  if (!section) return NextResponse.json({ error: "Unknown section" }, { status: 404 });
  await (await contentCollection()).deleteOne({ _id: section });
  refreshPages(section);
  return NextResponse.json({ ok: true });
});
