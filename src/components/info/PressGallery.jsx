"use client";

import { useEffect, useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, X, ArrowUpDown, Filter } from "lucide-react";
import { getClippingMeta } from "@/data/pressCoverageData";
// [width, height] of each clipping. When adding a clipping, add its size here too
// (any image viewer shows it); without it that one image can still shift the layout.
import PRESS_IMAGE_SIZES from "@/data/pressImageSizes.json";

// Masonry gallery of newspaper clippings sorted by date with year filters and lightbox.
export default function PressGallery({ images = [], clippings }) {
  const [open, setOpen] = useState(null);
  const [selectedYear, setSelectedYear] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest"); // "newest" | "oldest"

  // Normalize data items
  const allClippings = useMemo(() => {
    if (clippings && clippings.length > 0) return clippings;
    return images.map((img) => (typeof img === "string" ? getClippingMeta(img) : img));
  }, [images, clippings]);

  // Year options with counts
  const yearOptions = useMemo(() => {
    const counts = {};
    allClippings.forEach((c) => {
      counts[c.year] = (counts[c.year] || 0) + 1;
    });
    const sortedYears = Object.keys(counts).sort((a, b) => Number(b) - Number(a));
    return [
      { label: "All Years", value: "All", count: allClippings.length },
      ...sortedYears.map((yr) => ({ label: yr, value: yr, count: counts[yr] }))
    ];
  }, [allClippings]);

  // Filter & Sort by date
  const displayedItems = useMemo(() => {
    let list = [...allClippings];
    if (selectedYear !== "All") {
      list = list.filter((c) => c.year === selectedYear);
    }
    list.sort((a, b) => {
      return sortOrder === "newest" ? b.timestamp - a.timestamp : a.timestamp - b.timestamp;
    });
    return list;
  }, [allClippings, selectedYear, sortOrder]);

  const total = displayedItems.length;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, total]);

  return (
    <>
      {/* Filter and Sort Toolbar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 mb-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Year Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-[#1e3a8a]" />
            Year:
          </span>
          {yearOptions.map((yr) => (
            <button
              key={yr.value}
              onClick={() => {
                setSelectedYear(yr.value);
                setOpen(null);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedYear === yr.value
                  ? "bg-[#1e3a8a] text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {yr.label}
              <span
                className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${
                  selectedYear === yr.value
                    ? "bg-white/20 text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {yr.count}
              </span>
            </button>
          ))}
        </div>

        {/* Sort Order Toggle */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <span className="text-xs text-slate-500">
            Showing <strong className="text-slate-800">{total}</strong> clippings
          </span>
          <button
            onClick={() => {
              setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"));
              setOpen(null);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer shadow-2xs hover:border-slate-300"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#1e3a8a]" />
            <span>{sortOrder === "newest" ? "Date: Newest First" : "Date: Oldest First"}</span>
          </button>
        </div>
      </div>

      {/* Clippings Masonry Grid */}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [&>*]:mb-4">
        {displayedItems.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setOpen(i)}
            className="block w-full break-inside-avoid rounded-2xl overflow-hidden bg-white ring-1 ring-slate-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer text-left"
          >
            {/* width/height reserve the clipping's space before it loads, so the
                columns don't reflow (and clippings don't jump around) while images arrive */}
            <img
              src={item.src}
              alt="The Bharat School in the news"
              loading="lazy"
              width={PRESS_IMAGE_SIZES[item.src]?.[0]}
              height={PRESS_IMAGE_SIZES[item.src]?.[1]}
              className="w-full h-auto block bg-slate-100"
            />
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {open !== null && displayedItems[open] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Press clipping"
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={() => setOpen(null)}
        >
          {/* Top Bar inside modal */}
          <div
            className="w-full max-w-4xl flex items-center justify-between text-white/90 mb-3 px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/70">
                {displayedItems[open].title}
              </span>
            </div>

            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image */}
          <div
            className="relative max-w-full max-h-[80vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={displayedItems[open].src}
              alt={`The Bharat School in the news – ${displayedItems[open].title}`}
              className="max-w-full max-h-[80vh] rounded-xl shadow-2xl object-contain"
            />
          </div>

          {/* Nav Controls */}
          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + total) % total);
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % total);
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#e1251b] hover:bg-red-600 text-white flex items-center justify-center cursor-pointer transition-colors shadow-lg shadow-red-600/30"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Counter */}
          <span className="mt-3 text-xs sm:text-sm text-white/70 font-semibold">
            {open + 1} / {total}
          </span>
        </div>
      )}
    </>
  );
}
