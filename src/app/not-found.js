import Link from "next/link";
import { Home, Phone, BookOpen, GraduationCap } from "lucide-react";

// Shown for any URL that doesn't exist. Next.js answers with a 404 status and
// adds noindex, so search engines don't list this page.
export const metadata = {
  title: { absolute: "Page Not Found | The Bharat School, Panchkula" },
  description: "The page you are looking for doesn't exist or has moved. Find admissions, curriculum, blogs and contact details for The Bharat School, Panchkula.",
};

const LINKS = [
  { href: "/admissions", label: "Admissions", icon: GraduationCap },
  { href: "/core-curriculum", label: "Core Curriculum", icon: BookOpen },
  { href: "/blogs", label: "Blogs", icon: BookOpen },
  { href: "/contact-us", label: "Contact Us", icon: Phone },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-[#0a1226] text-white overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(245,158,11,0.18),transparent_70%)] pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-[#e1251b]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-7xl sm:text-9xl font-black tracking-tight text-yellow-400">404</p>
          <h1 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight">Page not found</h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300">
            The page you are looking for doesn&apos;t exist or may have moved. Try one of these instead.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e1251b] text-sm font-bold hover:bg-red-600 transition-colors"
          >
            <Home className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-3 rounded-2xl bg-white ring-1 ring-slate-200 p-6 text-center font-bold text-slate-800 shadow-sm hover:ring-[#1e3a8a]/40 hover:shadow-md transition"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-[#1e3a8a]">
                <Icon className="w-5 h-5" />
              </span>
              {label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
