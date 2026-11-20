// Default content. The admin panel (/admin) can override any of this.

// from app/careers/page.js
export const openings = [
  {
    id: "admissions-outreach",
    title: "Admissions & Outreach Officer",
    department: "Admissions & Counseling",
    type: "Full-Time",
    location: "Field-facing role, based across both campuses",
    summary:
      "Act as the primary bridge between prospective parents and The Bharat School. You will guide families through admissions, conduct personalized campus walks, and communicate our educational ethos.",
    responsibilities: [
      "Host guided campus walks for parents and explain our curriculum and co-curricular programs.",
      "Handle parent inquiries with empathy, promptness, and professional clarity.",
      "Coordinate with academic leadership on student assessments and admission documentation.",
      "Represent The Bharat School at education fairs and regional community forums."
    ],
    idealFor: "Warm, articulate communicators with a genuine passion for guiding families.",
    badgeColor: "bg-blue-50 text-[#1e3a8a] border-blue-200"
  },
  {
    id: "business-development",
    title: "Business Development Executive",
    department: "Partnerships & Outreach",
    type: "Full-Time",
    location: "Community and preschool partnership outreach",
    summary:
      "Build enduring institutional bridges across our educational corridor. You will establish partnerships with feeder preschools, early learning centers, and community groups to grow enrollment and awareness.",
    responsibilities: [
      "Build long-term relationships with preschool directors, daycares, and community centers.",
      "Organize collaborative workshops, early-learning activations, and open-house events.",
      "Map key residential and transport corridors for strategic school outreach.",
      "Maintain relationship notes and track outreach metrics with structured follow-ups."
    ],
    idealFor: "Energetic networkers who enjoy meeting educators and initiating institutional alliances.",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200"
  },
  {
    id: "social-media-coordinator",
    title: "Social Media Coordinator",
    department: "Creative & Brand Communications",
    type: "Full-Time",
    location: "Owns daily content across both campuses",
    summary:
      "Capture the real, unscripted heartbeat of our classrooms, play-fields, and science labs. You will produce authentic photo and video stories that celebrate student growth and school life.",
    responsibilities: [
      "Photograph and film daily campus moments, sports victories, and classroom projects.",
      "Script, shoot, and edit short-form Instagram Reels, Shorts, and community updates.",
      "Interview teachers and students to highlight achievements, Olympiad wins, and campus events.",
      "Maintain visual consistency, brand guidelines, and active community engagement."
    ],
    idealFor: "Visual storytellers skilled in mobile video creation with an eye for authentic school moments.",
    badgeColor: "bg-purple-50 text-purple-800 border-purple-200"
  }
];


// Rest of the careers page text. In the hero quote, wrap words in **double stars** to highlight them.
export const careersPage = {
  hero: {
    eyebrow: "Academic & Administrative Recruitment 2027–28",
    title: "Teach the way you",
    highlight: "always wanted to.",
    quote: "We hire for two things that can't always be trained: **real command of your subject**, and **genuine warmth with children**.",
    primaryButton: { label: "View Current Openings", link: "#openings" },
    whatsappButton: {
      label: "WhatsApp Us",
      link: "https://wa.me/919876155746?text=Hi%2C%20I%20am%20interested%20in%20career%20opportunities%20at%20The%20Bharat%20School",
    },
    // secondaryButton: { label: "Book a Classroom Walk", link: "#visit" },
  },
  pillars: [
    {
      icon: "GraduationCap",
      title: "Pedagogical Freedom",
      description: "No rigid bureaucratic boxes. We give educators the autonomy to make ideas come alive and teach for deep conceptual understanding.",
    },
    {
      icon: "Heart",
      title: "Small Class Sizes",
      description: "Our student-teacher ratio ensures you know every single child by name, learning style, and personal curiosity.",
    },
    {
      icon: "CheckCircle2",
      title: "Supportive Culture",
      description: "Air-conditioned smart classrooms, respectful academic leadership, and a warm family-like staff culture.",
    },
  ],
  openingsSection: {
    eyebrow: "Active Opportunities",
    title: "Current Openings",
    subtitle: "If you have both, we have room for you.",
    applyButtonLabel: "Apply for this Role",
  },
  facultyBanner: {
    eyebrow: "Teaching Faculty Pool",
    title: "Educators from Pre-Primary to Class 12",
    text: "Even if your exact subject isn't listed above, if you have real command of your discipline and genuine warmth with children, we want to hear from you.",
    buttonLabel: "Send Resume Directly",
    buttonLink: "mailto:careers@thebharatschool.com?subject=Faculty%20Application%20-%20The%20Bharat%20School",
  },
  resume: {
    title: "Send your resume to:",
    email: "careers@thebharatschool.com",
    note: "Attach your updated CV and include the position you are applying for in the subject line.",
  },
};
