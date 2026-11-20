"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, ArrowRight, Calendar, Sparkles, Trophy, Award } from "lucide-react";

export default function BeyondHero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50 text-slate-900 border-b border-slate-200/80">
      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(30,58,138,0.08),transparent_70%)] pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1e3a8a 1px, transparent 0)`,
          backgroundSize: "32px 32px"
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 text-xs md:text-sm text-slate-500 mb-6"
        >
          <Link href="/" className="hover:text-[#1e3a8a] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#1e3a8a] font-semibold">Beyond the Classroom</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center w-full"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-50/90 border border-blue-200/80 text-xs sm:text-sm font-semibold text-[#1e3a8a] mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Co-Curricular & Competitive Framework • Session 2026–27
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] mb-5 text-slate-900 max-w-3xl">
            Beyond the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e3a8a] via-blue-700 to-indigo-800">
              Classroom
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl font-bold text-red-600 mb-3 tracking-tight">
            Learning that doesn&apos;t end at the bell.
          </p>

          {/* Core Philosophy Statement */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl font-normal">
            Four ways students grow here beyond the syllabus —{" "}
            <span className="text-[#1e3a8a] font-semibold">
              real programmes, not a list of adjectives.
            </span>
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 w-full sm:w-auto mb-12 sm:mb-14">
            <a
              href="#four-pillars"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-sm bg-red-600 text-white hover:bg-red-500 transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/40 hover:-translate-y-0.5"
            >
              Explore The 4 Programmes
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#olympiad-calendar"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm bg-white hover:bg-slate-50 border border-slate-200 text-[#1e3a8a] shadow-xs hover:border-slate-300 transition-all hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4 text-amber-500" />
              View Olympiad Calendar
            </a>
          </div>

          {/* Micro stats banner as sleek modern cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 w-full max-w-4xl text-left">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all hover:border-blue-200 group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl font-black text-[#1e3a8a] group-hover:scale-105 transition-transform inline-block">
                  4 Pillars
                </span>
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1e3a8a] flex items-center justify-center border border-blue-100">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
              <div className="text-sm font-bold text-slate-800">Distinct Growth Paths</div>
              <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                Play-based movement, competitive sports, academics & leadership.
              </div>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all hover:border-amber-200 group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl font-black text-amber-600 group-hover:scale-105 transition-transform inline-block">
                  1000+
                </span>
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-100">
                  <Trophy className="w-4 h-4" />
                </div>
              </div>
              <div className="text-sm font-bold text-slate-800">Sports Medals</div>
              <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                Where coaching beats facilities — district, state and national victories.
              </div>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all hover:border-red-200 group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl font-black text-red-600 group-hover:scale-105 transition-transform inline-block">
                  100%
                </span>
                <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center border border-red-100">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <div className="text-sm font-bold text-slate-800">Olympiad Early Prep</div>
              <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                Diagnostic problem sprints and zero-stress school logistics.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
