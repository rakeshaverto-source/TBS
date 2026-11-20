import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { handle, requireAdmin } from "@/lib/server/auth";
import { getSectionContent } from "@/lib/server/content";
import { deleteBlogBody, getBlogBody, saveBlogBody } from "@/lib/server/blogBody";
import { normalizeSlug, sanitizeHtml } from "@/lib/blogUtils";

export const dynamic = "force-dynamic";

// GET (admin): a post's article HTML, for the admin editor.
// When nothing is saved yet it returns the imported (or older paragraph) content.
export const GET = handle(async (request, { params }) => {
  const denied = await requireAdmin();
  if (denied) return denied;
  const slug = normalizeSlug((await params).slug);
  const { posts } = await getSectionContent("blogs");
  const post = posts.find((p) => normalizeSlug(p.slug) === slug) || { slug };
  return NextResponse.json({ html: await getBlogBody(post) });
});

// PUT (admin) { html }: save a post's article
export const PUT = handle(async (request, { params }) => {
  const denied = await requireAdmin();
  if (denied) return denied;
  const slug = normalizeSlug((await params).slug);
  const { html } = await request.json();
  if (typeof html !== "string") return NextResponse.json({ error: "html missing" }, { status: 400 });
  await saveBlogBody(slug, sanitizeHtml(html));
  revalidatePath("/blogs", "layout");
  return NextResponse.json({ ok: true });
});

// DELETE (admin): remove a post's saved article (when the post is deleted or renamed)
export const DELETE = handle(async (request, { params }) => {
  const denied = await requireAdmin();
  if (denied) return denied;
  await deleteBlogBody(normalizeSlug((await params).slug));
  revalidatePath("/blogs", "layout");
  return NextResponse.json({ ok: true });
});
