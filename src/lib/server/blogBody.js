import "server-only";
import blogContent from "@/data/blogContent.json";
import { getDb } from "./db";
import { normalizeSlug, paragraphsToHtml } from "@/lib/blogUtils";

// Article bodies are kept apart from the "blogs" section, because that section is sent
// to every visitor's browser by /api/content and the bodies are large.
// blogBodies: { _id: "<slug>", html, updatedAt }
async function bodies() {
  return (await getDb()).collection("blogBodies");
}

/** The article HTML saved in the admin, or null (DB down or never edited). */
export async function getSavedBody(slug) {
  try {
    const doc = await (await bodies()).findOne({ _id: normalizeSlug(slug) });
    return typeof doc?.html === "string" ? doc.html : null;
  } catch (err) {
    console.error(`[blog body] ${slug}: ${err.message}`);
    return null;
  }
}

/** Article HTML for a post: admin's version, else older paragraph content, else the imported article. */
export async function getBlogBody(post) {
  const saved = await getSavedBody(post.slug);
  if (saved !== null) return saved;
  const paragraphs = Array.isArray(post.content) ? post.content.filter(Boolean) : [];
  if (paragraphs.length) return paragraphsToHtml(paragraphs);
  return blogContent[post.slug] ?? blogContent[normalizeSlug(post.slug)] ?? "";
}

export async function saveBlogBody(slug, html) {
  await (await bodies()).replaceOne(
    { _id: normalizeSlug(slug) },
    { _id: normalizeSlug(slug), html, updatedAt: new Date() },
    { upsert: true }
  );
}

export async function deleteBlogBody(slug) {
  await (await bodies()).deleteOne({ _id: normalizeSlug(slug) });
}
