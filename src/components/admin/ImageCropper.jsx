"use client";

import { useEffect, useRef, useState } from "react";
import { Crop, Droplets, Loader2, Maximize2, RotateCcw, X, ZoomOut } from "lucide-react";

const ASPECTS = [
  { label: "Free", value: null },
  { label: "1:1 Square", value: 1 },
  { label: "4:5 Portrait", value: 4 / 5 },
  { label: "3:4 Portrait", value: 3 / 4 },
  { label: "16:9 Wide", value: 16 / 9 },
];
const BACKGROUNDS = [
  { value: "blur", label: "Blurred photo" },
  { value: "white", label: "White", color: "#ffffff" },
  { value: "black", label: "Black", color: "#000000" },
  { value: "blue", label: "School blue", color: "#1e3a8a" },
];
const MIN_PX = 24; // smallest crop box on screen
const MAX_OUT = 2000; // longest side of the cropped image
const MIN_ZOOM = 0.3;

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

// Blur radii in image pixels, relative to the photo's size so they look the same on any photo
const bgBlurRadius = (nW, nH) => Math.max(nW, nH) / 40;
const photoBlurRadius = (level, nW, nH) => (level * Math.max(nW, nH)) / 700;

// Crop box (in on-screen pixels) centred in a W×H stage, `size` = share of the stage it fills
function fitBox(W, H, aspect, size = 0.9) {
  if (!aspect) return { x: (W * (1 - size)) / 2, y: (H * (1 - size)) / 2, w: W * size, h: H * size };
  let w = W * size;
  let h = w / aspect;
  if (h > H * size) {
    h = H * size;
    w = h * aspect;
  }
  return { x: (W - w) / 2, y: (H - h) / 2, w, h };
}

let filterSupport;
function canvasFilterWorks() {
  if (filterSupport === undefined) {
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.filter = "blur(2px)";
    filterSupport = ctx.filter === "blur(2px)";
  }
  return filterSupport;
}

/** Draws `img` blurred by `radius` canvas pixels (falls back to a down-and-up scale on old Safari). */
function drawBlurred(ctx, img, x, y, w, h, radius) {
  if (radius <= 0.3) {
    ctx.drawImage(img, x, y, w, h);
    return;
  }
  if (canvasFilterWorks()) {
    ctx.save();
    ctx.filter = `blur(${radius}px)`;
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
    return;
  }
  const tmp = document.createElement("canvas");
  const f = 1 / (1 + radius / 2);
  tmp.width = Math.max(4, Math.round(img.naturalWidth * f));
  tmp.height = Math.max(4, Math.round(img.naturalHeight * f));
  const t = tmp.getContext("2d");
  t.imageSmoothingQuality = "high";
  t.drawImage(img, 0, 0, tmp.width, tmp.height);
  ctx.save();
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(tmp, x, y, w, h);
  ctx.restore();
}

function Slider({ icon: Icon, label, value, min, max, step, onChange, display, disabled }) {
  return (
    <label className={`flex min-w-0 flex-1 items-center gap-2 ${disabled ? "opacity-50" : ""}`}>
      <Icon className="h-4 w-4 shrink-0 text-slate-500" />
      <span className="w-14 shrink-0 text-xs font-semibold text-slate-600">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className="min-w-0 flex-1 accent-[#1e3a8a]"
      />
      <span className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-slate-700">{display}</span>
    </label>
  );
}

/**
 * Modal that lets the admin crop `src`, zoom the photo out (filling the space around it
 * with a blurred copy or a plain colour) and blur the photo.
 * The crop box is stored as fractions of the stage, so it survives layout changes.
 * `onCrop(file)` gets the edited image; `onSkip` (optional) uploads the original.
 */
export default function ImageCropper({ src, fileName = "image", busy, error: uploadError, onCancel, onCrop, onSkip }) {
  const imgRef = useRef(null);
  const areaRef = useRef(null);
  const drag = useRef(null);
  const [natural, setNatural] = useState(null); // { nW, nH }
  const [stage, setStage] = useState(null); // on-screen size { W, H }
  const [aspect, setAspect] = useState(null);
  const [frac, setFrac] = useState(null); // crop box { x, y, w, h } as 0–1 of the stage
  const [zoom, setZoom] = useState(1);
  const [background, setBackground] = useState("blur");
  const [blur, setBlur] = useState(0);
  const [error, setError] = useState("");

  const measure = (nW, nH) => {
    const area = areaRef.current;
    const cw = Math.max(200, (area?.clientWidth || 640) - 32);
    const ch = Math.max(200, window.innerHeight * 0.5);
    const s = Math.min(cw / nW, ch / nH);
    return { W: Math.round(nW * s), H: Math.round(nH * s) };
  };

  const onLoad = () => {
    const img = imgRef.current;
    const n = { nW: img.naturalWidth, nH: img.naturalHeight };
    const st = measure(n.nW, n.nH);
    setNatural(n);
    setStage(st);
    const b = fitBox(st.W, st.H, aspect);
    setFrac({ x: b.x / st.W, y: b.y / st.H, w: b.w / st.W, h: b.h / st.H });
  };

  // a cached image can finish loading before React attaches onLoad
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth && !natural) onLoad();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep the stage fitting the window when it is resized (the crop box is in fractions)
  useEffect(() => {
    if (!natural) return;
    const onResize = () => setStage(measure(natural.nW, natural.nH));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [natural]);

  const setBoxPx = (b, st = stage) => setFrac({ x: b.x / st.W, y: b.y / st.H, w: b.w / st.W, h: b.h / st.H });

  const chooseAspect = (a) => {
    setAspect(a);
    if (stage) setBoxPx(fitBox(stage.W, stage.H, a));
  };

  // zoom the photo out until all of it fits inside the crop frame
  const fitWholePhoto = () => {
    if (!stage) return;
    const b = fitBox(stage.W, stage.H, aspect, 1);
    setBoxPx(b);
    setZoom(clamp(Math.min(b.w / stage.W, b.h / stage.H), MIN_ZOOM, 1));
  };

  const resetAll = () => {
    setZoom(1);
    setBlur(0);
    setBackground("blur");
    if (stage) setBoxPx(fitBox(stage.W, stage.H, aspect));
  };

  const startDrag = (mode, e) => {
    if (!frac || !stage || busy) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const { W, H } = stage;
    drag.current = { mode, sx: e.clientX, sy: e.clientY, box: { x: frac.x * W, y: frac.y * H, w: frac.w * W, h: frac.h * H }, W, H };
  };

  const onMove = (e) => {
    const s = drag.current;
    if (!s) return;
    const { W, H } = s;
    const b = s.box;
    const dx = e.clientX - s.sx;
    const dy = e.clientY - s.sy;
    const st = { W, H };

    if (s.mode === "move") {
      setBoxPx({ ...b, x: clamp(b.x + dx, 0, W - b.w), y: clamp(b.y + dy, 0, H - b.h) }, st);
      return;
    }

    // resizing from a corner: the opposite corner stays fixed
    const east = s.mode.includes("e");
    const south = s.mode.includes("s");
    const ax = east ? b.x : b.x + b.w;
    const ay = south ? b.y : b.y + b.h;
    const nx = clamp((east ? b.x + b.w : b.x) + dx, 0, W);
    const ny = clamp((south ? b.y + b.h : b.y) + dy, 0, H);
    const maxW = east ? W - ax : ax;
    const maxH = south ? H - ay : ay;
    let w = Math.max(MIN_PX, east ? nx - ax : ax - nx);
    let h = Math.max(MIN_PX, south ? ny - ay : ay - ny);
    if (aspect) {
      h = w / aspect;
      if (h > maxH) {
        h = maxH;
        w = h * aspect;
      }
    }
    w = Math.min(w, maxW);
    h = Math.min(h, maxH);
    setBoxPx({ x: east ? ax : ax - w, y: south ? ay : ay - h, w, h }, st);
  };

  const endDrag = () => {
    drag.current = null;
  };

  const applyCrop = () => {
    const img = imgRef.current;
    if (!img || !frac || !natural) return;
    const { nW, nH } = natural;
    // the stage at full size is exactly the original photo's size
    const sx = frac.x * nW;
    const sy = frac.y * nH;
    const sw = Math.max(1, frac.w * nW);
    const sh = Math.max(1, frac.h * nH);
    const scale = Math.min(1, MAX_OUT / Math.max(sw, sh));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(sw * scale);
    canvas.height = Math.round(sh * scale);
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.setTransform(scale, 0, 0, scale, -sx * scale, -sy * scale);

    const fw = nW * zoom;
    const fh = nH * zoom;
    const fx = (nW - fw) / 2;
    const fy = (nH - fh) / 2;
    const covered = sx >= fx - 0.5 && sy >= fy - 0.5 && sx + sw <= fx + fw + 0.5 && sy + sh <= fy + fh + 0.5;

    try {
      // background, only needed where the crop reaches past the (zoomed-out) photo
      if (!covered) {
        const bg = BACKGROUNDS.find((b) => b.value === background);
        if (bg?.color) {
          ctx.fillStyle = bg.color;
          ctx.fillRect(sx - 1, sy - 1, sw + 2, sh + 2);
        } else {
          // blurred copy, a little larger than the stage so its soft edges stay out of view
          drawBlurred(ctx, img, -nW * 0.08, -nH * 0.08, nW * 1.16, nH * 1.16, bgBlurRadius(nW, nH) * scale);
        }
      }
      // blurred photo: drawn larger by a margin and clipped to its frame, so the edges don't fade
      const r = photoBlurRadius(blur, nW, nH) * zoom; // in image pixels
      ctx.save();
      ctx.beginPath();
      ctx.rect(fx, fy, fw, fh);
      ctx.clip();
      drawBlurred(ctx, img, fx - r * 2, fy - r * 2, fw + r * 4, fh + r * 4, r * scale);
      ctx.restore();
    } catch {
      setError("This image cannot be edited here. Download it and upload it again.");
      return;
    }

    // keep transparency for PNGs (unless a background was painted), otherwise a compact JPEG
    const png = (/\.png$/i.test(fileName) || /^data:image\/png/i.test(src)) && covered;
    const type = png ? "image/png" : "image/jpeg";
    try {
      canvas.toBlob(
        (blob) => {
          if (!blob) return setError("Could not crop the image. Please try again.");
          const base = String(fileName).replace(/\.[^.]+$/, "") || "image";
          onCrop(new File([blob], `${base}-cropped.${png ? "png" : "jpg"}`, { type }));
        },
        type,
        0.92
      );
    } catch {
      // the image came from another site that doesn't allow reading its pixels
      setError("This image cannot be cropped here. Download it and upload it again.");
    }
  };

  const pct = (v) => `${v * 100}%`;
  const corners = ["nw", "ne", "sw", "se"];
  const cornerPos = { nw: "-left-1.5 -top-1.5 cursor-nwse-resize", ne: "-right-1.5 -top-1.5 cursor-nesw-resize", sw: "-left-1.5 -bottom-1.5 cursor-nesw-resize", se: "-right-1.5 -bottom-1.5 cursor-nwse-resize" };

  // on-screen blur sizes (CSS px) matching what the saved image will get
  const k = stage && natural ? stage.W / natural.nW : 1;
  const bgCss = natural ? bgBlurRadius(natural.nW, natural.nH) * k : 0;
  const photoCss = natural ? photoBlurRadius(blur, natural.nW, natural.nH) * zoom * k : 0;
  const bgColor = BACKGROUNDS.find((b) => b.value === background)?.color;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/70 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label="Crop image">
      <div className="flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Crop className="h-4 w-4 text-[#1e3a8a]" /> Edit image
          </h3>
          <button type="button" onClick={onCancel} disabled={busy} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 px-4 py-2.5">
          {ASPECTS.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={() => chooseAspect(a.value)}
              disabled={busy}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${aspect === a.value ? "bg-[#1e3a8a] text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div ref={areaRef} className="flex min-h-0 flex-auto items-center justify-center overflow-auto bg-[repeating-conic-gradient(#e2e8f0_0%_25%,#f8fafc_0%_50%)] bg-[length:20px_20px] p-4">
          <div
            className="relative select-none overflow-hidden"
            style={{ touchAction: "none", width: stage?.W, height: stage?.H }}
            onPointerMove={onMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {/* background shown around the photo when it is zoomed out */}
            {stage && zoom < 1 && (
              bgColor ? (
                <div className="absolute inset-0" style={{ background: bgColor }} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={src}
                  alt=""
                  aria-hidden
                  draggable={false}
                  className="absolute max-w-none"
                  style={{ left: "-8%", top: "-8%", width: "116%", height: "116%", filter: `blur(${bgCss}px)` }}
                />
              )
            )}
            {/* the photo; when blurred it is drawn a little larger and clipped, so its edges stay sharp-cornered instead of fading */}
            <div
              className="absolute overflow-hidden"
              style={
                stage
                  ? { width: stage.W * zoom, height: stage.H * zoom, left: (stage.W * (1 - zoom)) / 2, top: (stage.H * (1 - zoom)) / 2 }
                  : { visibility: "hidden" }
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={src}
                alt=""
                crossOrigin={src.startsWith("blob:") || src.startsWith("data:") ? undefined : "anonymous"}
                draggable={false}
                onLoad={onLoad}
                onError={() => setError("The image could not be loaded.")}
                className="absolute max-w-none"
                style={
                  stage
                    ? {
                        left: -photoCss * 2,
                        top: -photoCss * 2,
                        width: stage.W * zoom + photoCss * 4,
                        height: stage.H * zoom + photoCss * 4,
                        filter: photoCss > 0.2 ? `blur(${photoCss}px)` : undefined,
                      }
                    : undefined
                }
              />
            </div>
            {frac && stage && (
              <div
                className="absolute cursor-move border-2 border-white"
                style={{ left: pct(frac.x), top: pct(frac.y), width: pct(frac.w), height: pct(frac.h), boxShadow: "0 0 0 9999px rgba(15,23,42,0.55)" }}
                onPointerDown={(e) => startDrag("move", e)}
              >
                {/* rule-of-thirds guides */}
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-1/3 top-0 h-full w-px bg-white/50" />
                  <div className="absolute left-2/3 top-0 h-full w-px bg-white/50" />
                  <div className="absolute left-0 top-1/3 h-px w-full bg-white/50" />
                  <div className="absolute left-0 top-2/3 h-px w-full bg-white/50" />
                </div>
                {corners.map((c) => (
                  <span key={c} onPointerDown={(e) => startDrag(c, e)} className={`absolute h-4 w-4 rounded-sm border-2 border-[#1e3a8a] bg-white ${cornerPos[c]}`} />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-100 px-4 py-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            <Slider
              icon={ZoomOut}
              label="Zoom"
              value={Math.round(zoom * 100)}
              min={MIN_ZOOM * 100}
              max={100}
              step={1}
              onChange={(v) => setZoom(v / 100)}
              display={`${Math.round(zoom * 100)}%`}
              disabled={busy || !stage}
            />
            <Slider icon={Droplets} label="Blur" value={blur} min={0} max={10} step={1} onChange={setBlur} display={blur ? blur : "Off"} disabled={busy || !stage} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={fitWholePhoto}
              disabled={busy || !stage}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              title="Zoom out so the whole photo fits in the frame"
            >
              <Maximize2 className="h-3.5 w-3.5" /> Fit whole photo
            </button>
            <button
              type="button"
              onClick={resetAll}
              disabled={busy || !stage}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            {zoom < 1 && (
              <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
                <span className="text-xs font-semibold text-slate-500">Space around photo:</span>
                {BACKGROUNDS.map((b) => (
                  <button
                    key={b.value}
                    type="button"
                    onClick={() => setBackground(b.value)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${background === b.value ? "border-[#1e3a8a] bg-blue-50 text-[#1e3a8a]" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                  >
                    {b.color ? (
                      <span className="h-3 w-3 rounded-full border border-slate-300" style={{ background: b.color }} />
                    ) : (
                      <span className="h-3 w-3 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 blur-[1px]" />
                    )}
                    {b.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {(error || uploadError) && <p className="px-4 pt-1 text-xs text-red-600">{error || uploadError}</p>}

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 px-4 py-3">
          <p className="mr-auto text-[11px] text-slate-500">Drag the box to move it; drag a corner to resize.</p>
          <button type="button" onClick={onCancel} disabled={busy} className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100">
            Cancel
          </button>
          {onSkip && (
            <button type="button" onClick={onSkip} disabled={busy} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
              Upload without crop
            </button>
          )}
          <button
            type="button"
            onClick={applyCrop}
            disabled={busy || !frac}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1e3a8a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1e3a8a]/90 disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Crop className="h-3.5 w-3.5" />}
            {busy ? "Uploading…" : "Save & Upload"}
          </button>
        </div>
      </div>
    </div>
  );
}
