"use client";

import React, { useState, useMemo } from "react";
import { Search, BookOpen, FileText, Building2 } from "lucide-react";
import { BOOKLIST_GROUPS, normalizeBooklist } from "@/lib/content/booklist";

const NO_CLASS = { idx: -1, name: "", label: "", tables: [] };

// Heading, classes and book tables all come from the admin ("Booklist" section).
export default function BooklistSection({ booksData }) {
  const { badge, heading, session, classes } = normalizeBooklist(booksData);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState("all");

  // Keep each class's position so tabs work even if two classes share a name
  const tabs = useMemo(() => classes.map((c, idx) => ({ ...c, idx })), [classes]);

  // Only show filter chips for groups that have at least one class
  const groupChips = useMemo(
    () => [
      { id: "all", label: "All Classes" },
      ...BOOKLIST_GROUPS.filter((g) => tabs.some((t) => t.group === g.id)),
    ],
    [tabs]
  );

  const filteredTabs = useMemo(() => {
    if (activeGroup === "all") return tabs;
    return tabs.filter((t) => t.group === activeGroup);
  }, [activeGroup, tabs]);

  // Current class (falls back to the first one if the admin removed classes)
  const currentClass = tabs[selectedIdx] || tabs[0] || NO_CLASS;
  const className = currentClass.name || currentClass.label;

  // Filter tables and rows by search query
  const filteredTables = useMemo(() => {
    const tables = currentClass.tables || [];
    if (!searchQuery.trim()) return tables;

    const q = searchQuery.toLowerCase();
    return tables
      .map((tbl) => ({
        ...tbl,
        rows: (tbl.rows || []).filter(
          (r) =>
            String(r.title || "").toLowerCase().includes(q) ||
            String(r.publisher || "").toLowerCase().includes(q)
        ),
      }))
      .filter((tbl) => tbl.rows.length > 0);
  }, [currentClass, searchQuery]);

  return (
    <section id="booklist-session" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-[#1e3a8a] mb-4">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              {badge}
            </div>
          )}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4">
            {heading}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e3a8a] to-blue-600">
              {session}
            </span>
          </h2>
        </div>

        {/* Group Filter Chips */}
        {groupChips.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {groupChips.map((grp) => (
              <button
                key={grp.id}
                onClick={() => {
                  setActiveGroup(grp.id);
                  // If the current class is not in the chosen group, pick the group's first class
                  const matching = tabs.filter((t) => grp.id === "all" || t.group === grp.id);
                  if (matching.length > 0 && !matching.some((m) => m.idx === currentClass.idx)) {
                    setSelectedIdx(matching[0].idx);
                  }
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeGroup === grp.id
                    ? "bg-[#1e3a8a] text-white shadow-md shadow-blue-900/15"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/80"
                }`}
              >
                {grp.label}
              </button>
            ))}
          </div>
        )}

        {/* Class Selection Buttons Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {filteredTabs.map((tab) => {
            const isSelected = currentClass.idx === tab.idx;
            return (
              <button
                key={tab.idx}
                onClick={() => setSelectedIdx(tab.idx)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 border ${
                  isSelected
                    ? "bg-blue-50 border-[#1e3a8a] text-[#1e3a8a] shadow-xs"
                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <FileText className={`w-3.5 h-3.5 ${isSelected ? "text-[#1e3a8a]" : "text-slate-400"}`} />
                {tab.label || tab.name}
              </button>
            );
          })}
        </div>

        {/* Control Bar: Search */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search books or publishers in ${className}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent text-slate-800"
            />
          </div>
        </div>

        {/* Tables Display */}
        <div className="space-y-10">
          {filteredTables.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-slate-500 font-medium text-sm">
                {searchQuery.trim()
                  ? <>No books found matching &quot;{searchQuery}&quot; for {className}.</>
                  : <>No books listed for {className} yet.</>}
              </p>
            </div>
          ) : (
            filteredTables.map((tbl, tIdx) => {
              const rows = tbl.rows || [];
              return (
                <div key={tIdx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  {/* Table Title Bar */}
                  <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a]" />
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                        {className} — {tbl.title}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                      {rows.length} {rows.length === 1 ? "Item" : "Items"}
                    </span>
                  </div>

                  {/* Responsive Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-100/60 text-slate-700 text-xs uppercase tracking-wider font-bold">
                          <th className="py-3.5 px-4 sm:px-6 w-16 text-center">Sr No</th>
                          <th className="py-3.5 px-4 sm:px-6">Book / Notebook Title</th>
                          <th className="py-3.5 px-4 sm:px-6">Publisher / Vendor</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                        {rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-blue-50/40 transition-colors">
                            <td className="py-3.5 px-4 sm:px-6 text-center font-bold text-slate-400">
                              {row.sr || rIdx + 1}
                            </td>
                            <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-800">
                              {row.title}
                            </td>
                            <td className="py-3.5 px-4 sm:px-6 text-slate-600 font-medium">
                              {row.publisher && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                                  <Building2 className="w-3 h-3 text-slate-400" />
                                  {row.publisher}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
