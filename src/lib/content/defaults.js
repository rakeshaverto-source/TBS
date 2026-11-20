// Default content for every admin-editable section of the site.
// The admin panel stores edits on top of these defaults (see store.js).

import { aboutData } from "@/components/about/aboutData";
import { admissionsData } from "@/components/admissions/admissionsData";
import { beyondAcademicsData } from "@/components/beyond-academics/beyondAcademicsData";
import { olympiadsData, pillarsData } from "@/components/beyond-the-classroom/beyondData";
import { coreCurriculumData } from "@/components/core-curriculum/coreCurriculumData";
import booksData from "@/components/core-curriculum/curriculumBooksData.json";
import { normalizeBooklist } from "./booklist";
import { SEO_PAGES } from "./seoPages";
import { TIMELINE, TABS, statsData, results, testimonials, previewItems } from "@/data/homeData";
import { PLANS, NOT_CHARGED, CONCESSIONS, CAMPUSES, GRADES, SLOTS, TOUR_HIGHLIGHTS } from "@/data/admissionsExtraData";
import { blogsData, categories } from "@/data/blogsData";
import { openings, careersPage } from "@/data/careersData";
import { siteData } from "@/data/siteData";
import { FAQ, DOCUMENTS, CBSE_RESULTS, DISTINCTION, SPORTS_STAR, SPORTS_ACHIEVERS } from "@/data/schoolInfoData";

export const DEFAULT_CONTENT = {
  site: siteData,
  seo: SEO_PAGES,
  home: {
    timeline: TIMELINE,
    difference: TABS,
    numbers: statsData,
    results,
    testimonials,
    beyondPreview: previewItems,
  },
  about: aboutData,
  admissions: {
    ...admissionsData,
    fees: { plans: PLANS, notCharged: NOT_CHARGED, concessions: CONCESSIONS },
    tour: { campuses: CAMPUSES, grades: GRADES, slots: SLOTS, highlights: TOUR_HIGHLIGHTS },
  },
  coreCurriculum: coreCurriculumData,
  booklist: normalizeBooklist(booksData),
  beyondAcademics: beyondAcademicsData,
  beyondClassroom: { pillars: pillarsData, olympiads: olympiadsData },
  blogs: { categories, posts: blogsData },
  careers: {
    hero: careersPage.hero,
    pillars: careersPage.pillars,
    openingsSection: careersPage.openingsSection,
    openings,
    facultyBanner: careersPage.facultyBanner,
    resume: careersPage.resume,
  },
  faq: {
    hero: { eyebrow: "", title: "Frequently Asked", highlight: "Questions", text: FAQ.title },
    items: FAQ.items.map((f) => ({ category: f.c || "", question: f.q, answer: f.a })),
    cta: {
      text: "Still have a question? Our front desk will get back to you within 24 working hours.",
      buttonLabel: "Contact Us",
      buttonLink: "/contact-us",
      secondaryLabel: "External Exams (PDF)",
      secondaryLink: DOCUMENTS.externalExams.file,
    },
  },
  achievements: {
    hero: {
      eyebrow: "CBSE Results & Sports",
      title: "Our",
      highlight: "Achievements",
      text: "Year after year our students shine in CBSE board examinations and on the sports field.",
    },
    cbse: {
      heading: "CBSE Results",
      // every topper carries a stream field so newly added toppers show it in the admin
      groups: CBSE_RESULTS.map((g) => ({
        title: g.title,
        toppers: g.toppers.map((t) => ({ name: t.name, score: t.score, stream: t.stream || "", photo: t.photo })),
      })),
    },
    distinction: {
      heading: "100% Distinction",
      text: "Students who scored a perfect 100 in their CBSE board examination.",
      subjects: DISTINCTION,
    },
    sports: {
      heading: "Sports Achievement",
      star: SPORTS_STAR,
      achievers: SPORTS_ACHIEVERS,
    },
    // sections added by the admin ("Add new section"), shown after the ones above
    extraSections: [],
  },
};

// Sidebar metadata for the admin panel.
export const SECTIONS = [
  { key: "site", label: "Site & Contact", page: "/" },
  { key: "seo", label: "SEO (All Pages & Blogs)", page: "/" },
  { key: "home", label: "Home Page", page: "/" },
  { key: "about", label: "About Us", page: "/about" },
  { key: "admissions", label: "Admissions", page: "/admissions" },
  { key: "coreCurriculum", label: "Core Curriculum", page: "/core-curriculum" },
  { key: "booklist", label: "Booklist", page: "/core-curriculum" },
  { key: "beyondAcademics", label: "Beyond Academics", page: "/beyond-academics" },
  { key: "beyondClassroom", label: "Beyond the Classroom", page: "/beyond-the-classroom" },
  { key: "blogs", label: "Blogs", page: "/blogs" },
  { key: "careers", label: "Careers", page: "/careers" },
  { key: "achievements", label: "Achievements", page: "/achievements" },
  { key: "faq", label: "FAQ", page: "/faq" },
];
