"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, PhoneCall, ArrowRight, Award, BookOpen, ShieldCheck, ExternalLink } from "lucide-react";

const DELAY_MS = 1500; // desktop: opens 1.5 seconds after every visit to the home page
const MOBILE_DELAY_MS = 10000; // phones: 10 seconds (see the note in the component)

// The school's online admission form (Schoolpad)
const APPLY_URL = "https://tbspanchkula.schoolpad.in/enquiryManager/onlineOpenAdmissionForm/cg9Ac";

const HIGHLIGHTS = [
  { icon: Award, text: "21+ years of legacy" },
  { icon: BookOpen, text: "CBSE affiliated curriculum" },
  { icon: ShieldCheck, text: "Safe, caring campus" },
];

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Auto-open every time the home page is opened.
  // On phones it waits longer and is a bottom sheet that leaves the page usable: Google
  // ranks pages lower on mobile when a popup covers the content right after landing.
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const timer = setTimeout(() => {
      setIsMobile(mobile);
      setOpen(true);
    }, mobile ? MOBILE_DELAY_MS : DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  // Esc closes; on desktop the page behind can't scroll while the popup is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    if (!isMobile) document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, isMobile]);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          // Mobile: no backdrop and clicks pass through, so the page stays usable behind the sheet
          className="pointer-events-none fixed inset-0 z-[200] flex items-end justify-center md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="pointer-events-auto absolute inset-0 hidden bg-slate-950/70 backdrop-blur-sm md:block" onClick={close} />

          <motion.div
            role="dialog"
            aria-modal={!isMobile}
            aria-labelledby="lead-popup-title"
            initial={isMobile ? { y: "100%" } : { opacity: 0, y: 40, scale: 0.95 }}
            animate={isMobile ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
            exit={isMobile ? { y: "100%" } : { opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 240, damping: isMobile ? 30 : 24 }}
            className="pointer-events-auto relative grid w-full max-w-[880px] max-h-[75dvh] md:max-h-[calc(100dvh-1.5rem)] overflow-y-auto md:grid-cols-[1fr_1.1fr] rounded-t-[1.5rem] md:rounded-[1.75rem] bg-white shadow-[0_-12px_40px_rgba(0,0,0,0.25)] md:shadow-2xl md:shadow-black/40"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 rounded-full bg-black/25 p-2 text-white backdrop-blur hover:bg-black/40 md:bg-slate-100 md:text-slate-500 md:hover:bg-slate-200 md:hover:text-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: photo + message */}
            <div className="relative md:min-h-[420px] overflow-hidden text-white">
              <motion.img
                src="/school-building.webp"
                alt="The Bharat School campus"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 6, ease: "easeOut" }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1530] via-[#0f1f44]/85 to-[#1e3a8a]/40" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#e1251b]/30 blur-3xl pointer-events-none" />

              <div className="relative flex h-full flex-col justify-end p-5 pr-14 md:p-8">
                <span className="mb-3 hidden md:inline-flex w-fit items-center gap-2 rounded-full bg-[#e1251b] px-3 py-1 text-[11px] font-black uppercase tracking-wider shadow-lg shadow-red-900/40">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>
                  Limited seats
                </span>
                <h2 id="lead-popup-title" className="text-2xl md:text-4xl font-black leading-tight tracking-tight">
                  Admissions Open <span className="text-yellow-400">2027-28</span>
                </h2>
                <p className="mt-1.5 md:mt-3 text-[13px] md:text-[15px] leading-relaxed text-slate-200">
                  Nurturing excellence with holistic education. Limited seats available—Apply Today!
                </p>

                <ul className="mt-6 hidden md:block space-y-2.5">
                  {HIGHLIGHTS.map(({ icon: Icon, text }, i) => (
                    <motion.li
                      key={text}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-center gap-3 text-sm font-semibold"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur">
                        <Icon className="h-4 w-4 text-yellow-300" />
                      </span>
                      {text}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: apply button (opens the school's online admission form) */}
            <div className="flex flex-col justify-center gap-4 p-5 md:p-8">
              <div className="hidden md:block pr-8">
                <h3 className="text-xl font-black text-slate-900">Apply online</h3>
                <p className="mt-1 text-sm text-slate-500">Fill in the admission form in a few minutes.</p>
              </div>

              <motion.a
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#e1251b] py-4 text-sm font-black tracking-wide text-white shadow-lg shadow-red-600/30 hover:bg-red-500 transition-colors"
              >
                <motion.span
                  animate={{ x: ["-120%", "220%"] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                  className="absolute inset-y-0 w-1/3 skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <span className="relative">Apply Now</span>
                <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <div className="hidden md:flex items-center gap-3 pt-1">
                <span className="h-px flex-1 bg-slate-200" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">or call us</span>
                <span className="h-px flex-1 bg-slate-200" />
              </div>
              <a
                href="tel:+919876155746"
                className="flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 py-3 text-sm font-extrabold text-[#1e3a8a] hover:border-[#1e3a8a] transition-colors"
              >
                <PhoneCall className="h-4 w-4" /> +91 98761 55746
              </a>
              <p className="hidden md:flex items-center justify-center gap-1 text-[11px] text-slate-400">
                <ExternalLink className="h-3 w-3" /> The admission form opens in a new tab.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
