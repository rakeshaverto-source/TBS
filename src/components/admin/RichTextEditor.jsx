"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bold, Code2, Heading2, Heading3, ImagePlus, Italic, Link2, Link2Off, List, ListOrdered, Loader2,
  Pilcrow, Quote, Redo2, RemoveFormatting, Underline, Undo2,
} from "lucide-react";
import { uploadImage } from "@/lib/content/store";
import { sanitizeHtml } from "@/lib/blogUtils";

const KEEP_ATTRS = new Set(["href", "src", "alt", "title", "colspan", "rowspan", "target", "rel", "width", "height", "allowfullscreen", "frameborder"]);

// Text pasted from Word / Google Docs / websites comes with fonts, colours and classes;
// keep only the structure (headings, lists, bold, links, images, tables).
function cleanPasted(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("style, script, meta, link, title, xml").forEach((n) => n.remove());
  // Google Docs wraps everything in <b id="docs-internal-guid-…">
  doc.querySelectorAll('b[id^="docs-internal"]').forEach((el) => el.replaceWith(...el.childNodes));
  doc.body.querySelectorAll("*").forEach((el) => {
    [...el.attributes].forEach((a) => {
      if (!KEEP_ATTRS.has(a.name.toLowerCase())) el.removeAttribute(a.name);
    });
  });
  doc.body.querySelectorAll("span, font, o\\:p").forEach((el) => el.replaceWith(...el.childNodes));
  doc.body.querySelectorAll("div").forEach((el) => {
    const p = doc.createElement("p");
    p.append(...el.childNodes);
    el.replaceWith(p);
  });
  doc.body.querySelectorAll("p").forEach((p) => {
    if (!p.textContent.trim() && !p.querySelector("img, iframe")) p.remove();
  });
  return sanitizeHtml(doc.body.innerHTML);
}

function Btn({ title, onClick, active, children, disabled }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={disabled}
      // keep the text selection in the editor when a toolbar button is clicked
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`flex h-8 w-8 items-center justify-center rounded-md transition disabled:opacity-40 ${active ? "bg-[#1e3a8a] text-white" : "text-slate-600 hover:bg-slate-100"}`}
    >
      {children}
    </button>
  );
}

/**
 * Simple WYSIWYG editor for blog articles (headings, lists, bold, links, images, quotes),
 * with an HTML view for anything the toolbar can't do (tables, embeds).
 * Uncontrolled: `initialHtml` is read when it mounts; changes go out through `onChange`.
 */
export default function RichTextEditor({ initialHtml = "", onChange }) {
  const ref = useRef(null);
  const savedRange = useRef(null);
  const [htmlMode, setHtmlMode] = useState(false);
  const [source, setSource] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ref.current) ref.current.innerHTML = initialHtml;
    // only on mount: afterwards the editor owns its content
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const emit = () => onChange(ref.current?.innerHTML ?? "");

  const run = (cmd, arg) => {
    ref.current?.focus();
    document.execCommand(cmd, false, arg);
    emit();
  };

  const block = (tag) => run("formatBlock", `<${tag}>`);

  const addLink = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) {
      setError("Select some text first, then add the link.");
      return;
    }
    setError("");
    const url = window.prompt("Link URL (https://… or /page):", "https://");
    if (!url || url === "https://") return;
    run("createLink", url.trim());
  };

  const rememberSelection = () => {
    const sel = window.getSelection();
    if (sel?.rangeCount && ref.current?.contains(sel.anchorNode)) savedRange.current = sel.getRangeAt(0).cloneRange();
  };

  const onImage = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const url = await uploadImage(file);
      const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      ref.current.focus();
      const sel = window.getSelection();
      if (savedRange.current) {
        sel.removeAllRanges();
        sel.addRange(savedRange.current);
      }
      document.execCommand("insertHTML", false, `<p><img src="${url}" alt="${alt.replace(/"/g, "&quot;")}"></p>`);
      emit();
    } catch (err) {
      setError(`Image upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const onPaste = (e) => {
    const html = e.clipboardData.getData("text/html");
    if (!html) return; // plain text pastes fine on its own
    e.preventDefault();
    document.execCommand("insertHTML", false, cleanPasted(html));
    emit();
  };

  const toggleHtml = () => {
    if (!htmlMode) {
      setSource(ref.current?.innerHTML ?? "");
      setHtmlMode(true);
    } else {
      const clean = sanitizeHtml(source);
      setHtmlMode(false);
      // the editable div is mounted again on the next render
      requestAnimationFrame(() => {
        if (ref.current) ref.current.innerHTML = clean;
        onChange(clean);
      });
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white focus-within:border-[#1e3a8a] focus-within:ring-2 focus-within:ring-[#1e3a8a]/15">
      {/* the article scrolls inside its own box, so the toolbar always stays in view above it */}
      <div className="flex flex-wrap items-center gap-0.5 rounded-t-xl border-b border-slate-200 bg-slate-50 px-2 py-1.5">
        <Btn title="Paragraph" onClick={() => block("p")} disabled={htmlMode}><Pilcrow className="h-4 w-4" /></Btn>
        <Btn title="Heading (H2)" onClick={() => block("h2")} disabled={htmlMode}><Heading2 className="h-4 w-4" /></Btn>
        <Btn title="Sub-heading (H3)" onClick={() => block("h3")} disabled={htmlMode}><Heading3 className="h-4 w-4" /></Btn>
        <span className="mx-1 h-5 w-px bg-slate-200" />
        <Btn title="Bold" onClick={() => run("bold")} disabled={htmlMode}><Bold className="h-4 w-4" /></Btn>
        <Btn title="Italic" onClick={() => run("italic")} disabled={htmlMode}><Italic className="h-4 w-4" /></Btn>
        <Btn title="Underline" onClick={() => run("underline")} disabled={htmlMode}><Underline className="h-4 w-4" /></Btn>
        <span className="mx-1 h-5 w-px bg-slate-200" />
        <Btn title="Bullet list" onClick={() => run("insertUnorderedList")} disabled={htmlMode}><List className="h-4 w-4" /></Btn>
        <Btn title="Numbered list" onClick={() => run("insertOrderedList")} disabled={htmlMode}><ListOrdered className="h-4 w-4" /></Btn>
        <Btn title="Quote" onClick={() => block("blockquote")} disabled={htmlMode}><Quote className="h-4 w-4" /></Btn>
        <span className="mx-1 h-5 w-px bg-slate-200" />
        <Btn title="Link" onClick={addLink} disabled={htmlMode}><Link2 className="h-4 w-4" /></Btn>
        <Btn title="Remove link" onClick={() => run("unlink")} disabled={htmlMode}><Link2Off className="h-4 w-4" /></Btn>
        <label
          title="Image upload"
          onMouseDown={rememberSelection}
          className={`flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 ${htmlMode || uploading ? "pointer-events-none opacity-40" : "cursor-pointer"}`}
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          <input type="file" accept="image/*" className="hidden" onChange={onImage} />
        </label>
        <Btn title="Clear formatting" onClick={() => run("removeFormat")} disabled={htmlMode}><RemoveFormatting className="h-4 w-4" /></Btn>
        <span className="mx-1 h-5 w-px bg-slate-200" />
        <Btn title="Undo" onClick={() => run("undo")} disabled={htmlMode}><Undo2 className="h-4 w-4" /></Btn>
        <Btn title="Redo" onClick={() => run("redo")} disabled={htmlMode}><Redo2 className="h-4 w-4" /></Btn>
        <span className="ml-auto" />
        <Btn title={htmlMode ? "Back to editor" : "Edit HTML"} onClick={toggleHtml} active={htmlMode}><Code2 className="h-4 w-4" /></Btn>
      </div>

      {htmlMode ? (
        <textarea
          value={source}
          onChange={(e) => setSource(e.target.value)}
          spellCheck={false}
          className="block h-[65vh] min-h-[360px] w-full resize-y rounded-b-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100 outline-none"
        />
      ) : (
        <div
          ref={ref}
          contentEditable
          suppressContentEditableWarning
          onInput={emit}
          onBlur={emit}
          onPaste={onPaste}
          onFocus={() => document.execCommand("defaultParagraphSeparator", false, "p")}
          data-placeholder="Start writing the article…"
          className="blog-content rte-content h-[65vh] min-h-[360px] resize-y overflow-y-auto rounded-b-xl px-5 py-4 outline-none empty:before:text-slate-400 empty:before:content-[attr(data-placeholder)]"
        />
      )}
      {error && <p className="border-t border-slate-100 px-4 py-2 text-xs text-red-600">{error}</p>}
    </div>
  );
}
