"use client";

import React from "react";
import {
  Calendar,
  Clock,
  GraduationCap,
  CheckCircle2
} from "lucide-react";

export default function BeyondCalendar({
  filteredOlympiads = [],
  onOpenReminder
}) {
  return (
    <section id="olympiad-calendar" className="py-24 bg-slate-100/80 text-slate-900 relative overflow-hidden border-y border-slate-200">
      {/* Subtle Decorative Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-200">
              <Calendar className="w-3.5 h-3.5 text-amber-700" />
              Session 2026–27 Schedule
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-3">
              This Session&apos;s Olympiad Calendar
            </h2>
            <p className="text-lg font-bold text-red-600">
              Registered early, prepared seriously.
            </p>
            <p className="text-sm text-slate-600 max-w-xl mt-1">
              We register early, prepare seriously, and celebrate every qualifier by name. Review official test windows, eligibility, and preparation dates below.
            </p>
          </div>
        </div>

        {/* Desktop Table View (Light Theme) */}
        <div className="hidden lg:block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                <th className="py-4 px-6">Olympiad</th>
                <th className="py-4 px-6">Proposed Date</th>
                <th className="py-4 px-6">Eligible Classes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredOlympiads.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-12 text-center text-slate-500">
                    No Olympiads found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredOlympiads.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-blue-50/40 transition-colors group"
                  >
                    {/* Olympiad Title & Code */}
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-linear-to-br ${item.accentBg} flex items-center justify-center font-extrabold text-white text-xs shadow-xs shrink-0`}>
                          {item.code.split(" ")[0]}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 group-hover:text-[#1e3a8a] transition-colors">
                            {item.name}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Official Window Dates */}
                    <td className="py-5 px-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-mono font-bold">
                        <Clock className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                        <span>{item.windowDates}</span>
                      </div>
                    </td>

                    {/* Classes */}
                    <td className="py-5 px-6">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200">
                        <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                        {item.classes}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Card View (Light Theme) */}
        <div className="lg:hidden space-y-4">
          {filteredOlympiads.length === 0 ? (
            <div className="p-8 text-center text-slate-500 bg-white rounded-xl border border-slate-200">
              No Olympiads match your criteria.
            </div>
          ) : (
            filteredOlympiads.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 space-y-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-linear-to-br ${item.accentBg} flex items-center justify-center font-extrabold text-white text-xs shrink-0`}>
                      {item.code.split(" ")[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base leading-snug">
                        {item.name}
                      </h4>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    {item.classes}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="text-xs text-slate-500">Proposed Date:</div>
                  <div className="text-xs font-mono font-bold text-amber-800">
                    {item.windowDates}
                  </div>
                </div>

                <div className="pt-2 flex items-center border-t border-slate-100">
                  <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {item.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
