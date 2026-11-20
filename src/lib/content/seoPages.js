// Default meta title / description / share image for every page, keyed by URL path,
// plus `_global` for site-wide settings. In the admin ("SEO") each page can also get
// keywords, a canonical URL, social title/description and noindex/nofollow, and blog
// posts get "/blogs/<slug>" entries that override the post's own SEO fields.
// The admin panel ("SEO (Meta Tags)") stores edits on top of these; pages read the
// merged result through seoMetadata() in src/lib/server/seo.js.
// An empty image means the site-wide default share image.

import { SPORTS_CLUB } from "@/data/schoolInfoData";
import { pressImages } from "@/data/pressCoverageData";

export const SEO_PAGES = {
  // site-wide settings (not a page)
  _global: {
    siteName: "The Bharat School",
    defaultImage: "/school-building.webp",
    googleVerification: "",
    bingVerification: "",
    gaId: "", // Google Analytics 4, e.g. G-XXXXXXXXXX
    gtmId: "", // Google Tag Manager, e.g. GTM-XXXXXXX
  },
  "/": {
    title: "Best CBSE Schools in Panchkula - The Bharat School",
    description:
      "Find the best CBSE schools in Panchkula for your child with modern facilities and a supportive environment. Enroll now for a transformative learning experience.",
    image: "/logo.png",
  },
  "/about": {
    title: "The Bharat School - Empowering Minds, Shaping Futures",
    description:
      "Explore lively community at The Bharat School, fostering academic and personal growth. We focus on building skills and values for success in all areas of life.",
    image: "",
  },
  "/admissions": {
    title: "Admissions at The Bharat School | CBSE Schools in Panchkula",
    description:
      "Learn about the admissions procedure at The Bharat School, one of the best CBSE schools in Panchkula. Explore fee structure, school transportation, and more.",
    image: "",
  },
  "/fee-module": {
    title: "CBSE Fee Structure - The Bharat School",
    description:
      "Explore the CBSE fee structure at The Bharat School, including tuition, admission fees, and payment details. Register now to secure your child's future.",
    image: "",
  },
  "/core-curriculum": {
    title: "Best Schools in Panchkula - Core Curriculum at The Bharat School",
    description:
      "Best Schools The Bharat School in Panchkula offers a holistic curriculum focused on academic excellence and personal growth. Explore now!",
    image: "",
  },
  "/beyond-academics": {
    title: "Best Sr. Sec. School in Panchkula | Beyond Academics at TBS",
    description:
      "The Bharat School is the best Sr. Sec. school in Panchkula. Explore our academics programs that foster holistic development and excellence.",
    image: "",
  },
  "/beyond-the-classroom": {
    title: "Beyond the Classroom | Olympiads, Clubs & Sports at The Bharat School",
    description:
      "Olympiads, competitions, clubs and sports at The Bharat School, Panchkula: how we prepare students to excel beyond the classroom.",
    image: "",
  },
  "/achievements": {
    title: "The Best CBSE School in Tricity: Discover Our Achievements",
    description:
      "The remarkable achievements of The Bharat School, recognized as the best CBSE school in Tricity. Discover our commitment to excellence in education.",
    image: "/wp-content/uploads/2024/12/p2.png",
  },
  "/careers": {
    title: "Careers at The Bharat School, Panchkula | Teaching Jobs",
    description:
      "Join The Bharat School, Panchkula. Explore current teaching and administrative openings and apply online to work with us.",
    image: "",
  },
  "/alumni": {
    title: "Join Our Alumni | The Bharat School, Panchkula",
    description:
      "Former students of The Bharat School (formerly The British School), Panchkula: register with the TBS Alumni network and stay connected with your school.",
    image: "",
  },
  "/blogs": {
    title: "The Bharat School Blogs - Insights on Holistic Education",
    description:
      "Explore The Bharat School's blogs covering topics like AI, physical education, and more. Discover insights into holistic education and student development.",
    image: "",
  },
  "/contact-us": {
    title: "Best CBSE Schools in Panchkula - Contact Us",
    description:
      "Reach out to The Bharat School, one of the top CBSE schools in Panchkula. Contact us for admissions, inquiries, or any educational services.",
    image: "",
  },
  "/helpline-numbers": {
    title: "Admission Helpline Numbers | The Bharat School, Panchkula",
    description:
      "Admission helpline numbers, email and maps for The Bharat School, Sector 12 and Tinkerbelle (junior branch), Sector 8, Panchkula.",
    image: "",
  },
  "/faq": {
    title: "FAQs | The Bharat School, Panchkula",
    description:
      "Answers to common questions about The Bharat School, Panchkula: CBSE curriculum, safety, sports, teachers, fees, school timings, transport and board results.",
    image: "",
  },
  "/press-coverage": {
    title: "Press Coverage | The Bharat School, Panchkula in the News",
    description:
      "Newspaper coverage of The Bharat School, Panchkula: student achievements, events, sports championships and school news in Tribune, Bhaskar, Jagran and more.",
    image: pressImages[0] || "",
  },
  "/bharat-sports-club": {
    title: "Bharat Sports Club | After-School Sports in Panchkula",
    description:
      "Bharat Sports Club at The Bharat School, Sector 12, Panchkula: badminton, basketball, skating, chess and pickleball. Open to students and outsiders. Book your slot online.",
    image: SPORTS_CLUB.banner || "",
  },
  "/mpd": {
    title: "Mandatory Public Disclosure (MPD) | The Bharat School, Panchkula",
    description:
      "Mandatory Public Disclosure of The Bharat School, Sector 12, Panchkula as required by CBSE: school information, documents, staff, results and infrastructure.",
    image: "",
  },
  "/staff-details": {
    title: "Staff Details | The Bharat School, Sector 12, Panchkula",
    description: "Teaching and non-teaching staff of The Bharat School, Sector 12, Panchkula with designation and qualifications.",
    image: "",
  },
  "/transfer-certificate": {
    title: "Transfer Certificate | The Bharat School, Panchkula",
    description: "Lists of Transfer Certificates (TC) issued by The Bharat School, Panchkula for the sessions 2024-25 and 2025-26.",
    image: "",
  },
  "/2024-25": {
    title: "Transfer Certificates 2024-25 | The Bharat School, Panchkula",
    description: "List of Transfer Certificates (TC) issued by The Bharat School, Panchkula for the session 2024-25.",
    image: "",
  },
  "/2025-26": {
    title: "Transfer Certificates 2025-26 | The Bharat School, Panchkula",
    description: "List of Transfer Certificates (TC) issued by The Bharat School, Panchkula for the session 2025-26.",
    image: "",
  },
  "/annual-report": {
    title: "Annual Report 2025-26 | The Bharat School, Panchkula",
    description:
      "Read the Annual Report 2025-26 of The Bharat School, Panchkula: highlights of academics, events, achievements and activities of the year.",
    image: "",
  },
};
