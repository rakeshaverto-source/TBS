// Content carried over from the old WordPress site (thebharatschool.com) for the
// information pages: contact, helpline, FAQ, achievements, staff, fees, MPD,
// transfer certificates, annual report and Bharat Sports Club.
// Files under /wp-content/uploads keep their old paths so existing links still work.

export const CAMPUSES = [
  {
    key: "tbs",
    name: "The Bharat School",
    tagline: "Senior Secondary • Affiliated to CBSE, New Delhi",
    address: ["Sector 12, Panchkula", "Haryana 134112"],
    phones: [
      { label: "+91 98761 55746", tel: "+919876155746" },
      { label: "0172-256-5400", tel: "01722565400" },
    ],
    email: "contact@thebharatschool.com",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109786.34383936216!2d76.78879293906249!3d30.69524889535885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f950b6da56253%3A0xf5564ed1a0ed981b!2sThe%20Bharat%20School%2C%20Sector%2012%2C%20Panchkula!5e0!3m2!1sen!2sin!4v1732534513361!5m2!1sen!2sin",
    directions: "https://www.google.com/maps/search/?api=1&query=The+Bharat+School+Sector+12+Panchkula",
  },
  {
    key: "tinkerbelle",
    name: "Tinkerbelle",
    tagline: "Junior branch of The Bharat School",
    address: ["Sector 8, Panchkula", "Haryana 134109"],
    phones: [
      { label: "0172-464-6246", tel: "01724646246" },
      { label: "0172-464-6247", tel: "01724646247" },
      { label: "+91 70096 96847", tel: "+917009696847" },
    ],
    email: "tinkerbelle.pkl@gmail.com",
    website: "https://tinkerbelle.in/",
    map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13722.912626384314!2d76.8435613!3d30.6979238!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f934115555555%3A0x62184ade214fe30f!2sTinkerbelle%20Panchkula!5e0!3m2!1sen!2sin!4v1732534271434!5m2!1sen!2sin",
    directions: "https://www.google.com/maps/search/?api=1&query=Tinkerbelle+Sector+8+Panchkula",
  },
];

export const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/thebharatschoolpkl" },
  { label: "Instagram", href: "https://www.instagram.com/thebharatschool/" },
  { label: "YouTube", href: "https://www.youtube.com/thebritishschoolpkl" },
  { label: "WhatsApp", href: "https://api.whatsapp.com/send?phone=919876155746" },
];

export const CONTACT_CLASSES = ["Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"];

// FAQ page content (from the school's FAQs document, Nov 2026). Each item has a category,
// and the FAQ page groups the questions under these category headings in this order.
export const FAQ = {
  title: "Answers to the questions parents ask us most: academics, safety, activities, teachers, fees and the senior secondary wing.",
  items: [
    {
      c: "Academics & Pedagogy",
      q: "What board/curriculum do you follow, and how is it implemented?",
      a: "We follow the CBSE curriculum and it goes beyond rote memorization. We highlight experiential learning, have smart classrooms and work with conceptual clarity aligned with the National Education Policy (NEP).",
    },
    {
      c: "Academics & Pedagogy",
      q: "What is the student-to-teacher ratio?",
      a: "It is 30:1 and this ensures every child receives individualized attention.",
    },
    {
      c: "Academics & Pedagogy",
      q: "How do you support both high-achieving students and those who need extra help?",
      a: "We have a differential learning approach: remedial classes for students needing a boost, and Olympiad prep, leadership roles and advanced clubs for fast learners.",
    },
    {
      c: "Academics & Pedagogy",
      q: "What is your homework and assessment policy?",
      a: "Early years focus on skill-building without heavy homework, while senior grades use continuous, low-stress formative assessments alongside periodic exams to track real progress.",
    },
    {
      c: "Academics & Pedagogy",
      q: "What other languages are taught apart from English and Hindi?",
      a: "As per the latest CBSE guidelines, we are teaching Sanskrit as the second Indian language in our school.",
    },
    {
      c: "Safety, Health & Pastoral Care",
      q: "What security measures are in place on campus and during transit?",
      a: "24/7 CCTV surveillance, background-verified staff, strict visitor access logs, and GPS-enabled buses with speed governors and female attendants on all transport routes.",
    },
    {
      c: "Safety, Health & Pastoral Care",
      q: "What is your policy on bullying and emotional well-being?",
      a: "We have a zero-tolerance policy toward bullying, backed by regular workshops on empathy and digital safety as well as access to a school counsellor.",
    },
    {
      c: "Co-Curricular & Holistic Development",
      q: "What sports and art facilities are available?",
      a: "We have skating, badminton, basketball, chess, pickleball, martial arts, gymnastics, indoor sports, music and dance. Specialized coaches train students for inter-school and state-level competitions.",
    },
    {
      c: "Co-Curricular & Holistic Development",
      q: "How does the school balance academics with extracurricular activities?",
      a: "Co-curricular activities are integrated into the regular weekly timetable rather than treated as an afterthought, ensuring students develop life skills, teamwork and confidence without sacrificing study time.",
    },
    {
      c: "Faculty & Parent-School Partnership",
      q: "What are the qualifications and experience of your teachers?",
      a: "All faculty members hold accredited teaching degrees and undergo regular professional development workshops to stay updated with modern teaching methodologies.",
    },
    {
      c: "Faculty & Parent-School Partnership",
      q: "How and how often does the school communicate with parents?",
      a: "Our communication channels are very transparent. We have dedicated school portals and an app for daily updates, regular Parent-Teacher Meetings (PTMs) and open-door access to coordinators and leadership for urgent concerns.",
    },
    {
      c: "Admissions, Fees & Logistics",
      q: "What is the fee structure and are there any hidden costs?",
      a: "There are no hidden costs and we are very transparent in our dealings.",
    },
    {
      c: "Admissions, Fees & Logistics",
      q: "What are the school timings and transport routes?",
      a: "The school time is from 8:15 am to 2:15 pm. Our school transport provides bus facility to all sectors of Panchkula and other areas covering Zirakpur, Pinjore, Ramgarh and Manimajra.",
    },
    {
      c: "Senior Secondary Classes",
      q: "How does the school prepare students for Board Exams?",
      a: "We have dedicated extra classes and doubt-clearing sessions after regular hours specifically tailored for Board students. These are broken into small groups so teachers can focus on individual learning gaps.",
    },
    {
      c: "Senior Secondary Classes",
      q: "What has been your result of the last five years?",
      a: "We have 100% result in our Board Classes. Our students have been scoring well in their Board Exams.",
    },
    {
      c: "Senior Secondary Classes",
      q: "Which streams are available in the Senior Secondary Wing?",
      a: "We have Commerce and Humanities streams available in our school.",
    },
  ],
};

const up = (p) => `/wp-content/uploads/${p}`;
const ach = (p) => `/achievements/${p}.webp`;

export const CBSE_RESULTS = [
  {
    title: "Class X (2017-2018)",
    toppers: [
      { name: "Agam Bhullar", score: "98%", photo: up("2024/12/p2.png") },
      { name: "Thwishaa Mehta", score: "93.2%", photo: up("2024/12/p3.png") },
      { name: "Priyanshu Rauniyar", score: "93%", photo: up("2024/12/p1.png") },
    ],
  },
  {
    title: "Class X (2018-2019)",
    toppers: [
      { name: "Advit Bhullar", score: "97.6%", photo: up("2024/12/p6.png") },
      { name: "Aniketa Chauhan", score: "96.2%", photo: up("2024/12/p4.png") },
      { name: "Angelee Ahuja", score: "96.2%", photo: up("2024/12/p5.png") },
    ],
  },
  {
    title: "Class X (2019-2020)",
    toppers: [
      { name: "Sukrit Jindal", score: "98.2%", photo: up("2024/12/p7.png") },
      { name: "Kashish Mahendra", score: "95.8%", photo: up("2024/12/p8.png") },
      { name: "Parijaat Gaur", score: "92.6%", photo: up("2024/12/p10.png") },
    ],
  },
  {
    title: "Class X (2020-2021)",
    toppers: [
      { name: "Garima Goyal", score: "97.6%", photo: up("2024/12/p131.png") },
      { name: "Deeksha Sood", score: "96%", photo: up("2024/12/p11.png") },
      { name: "Meher Uppal", score: "94.8%", photo: up("2024/12/p12.png") },
    ],
  },
  {
    title: "Class X (2021-2022)",
    toppers: [
      { name: "Jyotika Goyal", score: "96.6%", photo: up("2024/12/p14.png") },
      { name: "Jaya Hanumatha Kavyasri Ganapa", score: "96%", photo: up("2024/12/p15.png") },
      { name: "Sanath Garg", score: "94.4%", photo: up("2024/12/p16.png") },
    ],
  },
  {
    title: "Class X (2022-2023)",
    toppers: [
      { name: "Dhananjay Malhotra", score: "94.2%", photo: up("2024/12/p17.png") },
      { name: "Manavjit Singh Saini", score: "94.2%", photo: up("2024/12/p18.png") },
      { name: "Trisha Mahajan", score: "91.6%", photo: up("2024/12/p19.png") },
    ],
  },
  {
    title: "Class X (2023-2024)",
    toppers: [
      { name: "Sukhdeep Singh", score: "93.4%", photo: ach("cbse/x-2023-24-sukhdeep-singh") },
      { name: "Bhavil Goyal", score: "91.6%", photo: ach("cbse/x-2023-24-bhavil-goyal") },
      { name: "Deepinder Singh", score: "91.2%", photo: ach("cbse/x-2023-24-deepinder-singh") },
    ],
  },
  {
    title: "Class X (2024-2025)",
    toppers: [
      { name: "Suryavir Singh", score: "99%", photo: ach("cbse/x-2024-25-suryavir-singh") },
      { name: "Nanki Walia", score: "96.8%", photo: ach("cbse/x-2024-25-nanki-walia") },
      { name: "Hridyansh Malhotra", score: "95.2%", photo: ach("cbse/x-2024-25-hridyansh-malhotra") },
    ],
  },
  {
    title: "Class X (2025-2026)",
    toppers: [
      { name: "Naamya Wadhawan", score: "98.2%", photo: ach("cbse/x-2025-26-naamya-wadhawan") },
      { name: "Avni Garg", score: "97.4%", photo: ach("cbse/x-2025-26-avni-garg") },
      { name: "Amritpreet Kaur", score: "96.4%", photo: ach("cbse/x-2025-26-amritpreet-kaur") },
    ],
  },
  {
    title: "Class XII (2019-2020)",
    toppers: [
      { name: "Vanshika Bhasin", score: "92.6%", stream: "Humanities", photo: up("2024/12/p22.png") },
      { name: "Jasnoor Paul", score: "89.8%", stream: "Commerce", photo: up("2024/12/p21.png") },
      { name: "Aalamjeet Kaur", score: "85.4%", stream: "Commerce", photo: up("2024/12/p20.png") },
    ],
  },
  {
    title: "Class XII (2020-2021)",
    toppers: [
      { name: "Parneet Kaur Kalsi", score: "94.2%", stream: "Humanities", photo: up("2024/12/p23.png") },
      { name: "Namrata", score: "90.4%", stream: "Humanities", photo: up("2024/12/p24.png") },
      { name: "Ananya Bhatia", score: "87%", stream: "Humanities", photo: up("2024/12/p25.png") },
    ],
  },
  {
    title: "Class XII (2021-2022)",
    toppers: [{ name: "Palak", score: "89.4%", stream: "Commerce", photo: up("2024/12/Pala.png") }],
  },
  {
    title: "Class XII (2022-2023)",
    toppers: [
      { name: "Khushmita Harjani", score: "95%", stream: "Humanities", photo: up("2024/12/Khushmita.png") },
      { name: "Kanak Thakur", score: "91.6%", stream: "Humanities", photo: up("2024/12/Kanak.png") },
    ],
  },
  {
    title: "Class XII (2023-2024)",
    toppers: [
      { name: "Rudra Singla", score: "90.4%", photo: ach("cbse/xii-2023-24-rudra-singla") },
      { name: "Mannan Lakhanpal", score: "87.4%", photo: ach("cbse/xii-2023-24-mannan-lakhanpal") },
      { name: "Saaransh Sharma", score: "87%", photo: ach("cbse/xii-2023-24-saaransh-sharma") },
    ],
  },
  {
    title: "Class XII (2024-2025)",
    toppers: [{ name: "Kaustubh", score: "81.6%", photo: ach("cbse/xii-2024-25-kaustubh") }],
  },
  {
    title: "Class XII (2025-2026)",
    toppers: [
      { name: "Sukhdeep Singh", score: "95.2%", photo: ach("cbse/xii-2025-26-sukhdeep-singh") },
      { name: "Vishesh Verma", score: "88.2%", photo: ach("cbse/xii-2025-26-vishesh-verma") },
      { name: "Shivam Mahajan", score: "88%", photo: ach("cbse/xii-2025-26-shivam-mahajan") },
    ],
  },
];

// Students who scored 100 in a subject (from "100% Distinction.xls", 16.11.2026)
const dis = (name) => ({ name, photo: ach(`distinction/${name.toLowerCase().replace(/\s+/g, "-")}`) });
export const DISTINCTION = [
  { subject: "English", students: [dis("Medha Sanan")] },
  { subject: "Mathematics", students: [dis("Aniketa Chauhan"), dis("Sukrit Jindal")] },
  { subject: "Hindi", students: [dis("Thwishaa Mehta")] },
  { subject: "Social Science", students: [dis("Agam Bhullar"), dis("Advit Bhullar"), dis("Naina Singh")] },
  {
    subject: "Information Technology",
    students: ["Dhananjay Malhotra", "Manavjit Singh Saini", "Trisha Mahajan", "Juanita Puri", "Suryavir Singh", "Nanki Walia", "Navraj Singh", "Avni Garg", "Kuber Anand", "Kunsh Wadhawan"].map(dis),
  },
  { subject: "Introduction to Financial Markets", students: [dis("Naamya Wadhawan"), dis("Amritpreet Kaur"), dis("Parakshi")] },
];

export const SPORTS_STAR = {
  name: "Hridyansh Malhotra",
  title: "SQAY, Chess and Basketball Champion",
  photo: up("2024/12/Photo-3-Center.jpg"),
  levels: [
    { level: "International", items: ["1 Gold at 16th High Altitude International SQAY Coaching Camp at Pahalgam, Kashmir"] },
    {
      level: "National",
      items: [
        "1 Bronze in 37th National Games in SQAY Championship (Special appreciation for this by Sh. Gian Chand Gupta)",
        "2 Gold at Cadet, Sub Junior, Junior & Senior Haryana SQAY Cup 2023-24",
      ],
    },
    {
      level: "State",
      items: ["2 Gold at Cadet, Sub Junior, Junior & Senior Haryana SQAY Cup 2023-24", "Selected for Basketball State Level Tournament"],
    },
    {
      level: "District",
      items: [
        "2 Gold at 15th Cadet, Sub Junior, Junior & Senior Panchkula District SQAY Boys Championship 2023-24",
        "1 Gold & 1 Bronze – 13th Panchkula District Chess Championship 2023-24 (Team)",
        "1 Silver for Badminton at District Haryana School Games 2023 (Team)",
        "1 Gold for Basketball at District Haryana School Games 2023",
      ],
    },
  ],
};

export const SPORTS_ACHIEVERS = [
  {
    name: "Mayra Tholia",
    items: [
      "2 Silver – Panchkula District Roller Skating Championship",
      "1 Gold, 1 Bronze – Skating Carnival",
      "2 Gold – CBSE North Zone-II Skating Championship",
      "1 Bronze – 37th Haryana State Roller Skating Championship",
      "2 Silver – Haryana State Zonal Championship",
      "1 Gold – CBSE National Skating Competition",
    ],
  },
  {
    name: "Suvan Gupta",
    items: [
      "2 Gold – 15th Cadet, Sub Junior, Junior & Senior Panchkula District SQAY Boys Championship 2023-24",
      "1 Silver, 1 Bronze – 13th Panchkula District Chess Championship 2023-24 (Team)",
      "1 Gold – 16th High Altitude International SQAY Coaching Camp at Pahalgam, Kashmir",
      "3 Gold – Cadet, Sub Junior, Junior & Senior Haryana SQAY Cup 2023-24",
      "1 Gold – District Haryana School Games 2023 (Team)",
      "Selected for State Chess Championship",
    ],
  },
  {
    name: "Yash Gambhir",
    items: [
      "2 Gold – District Haryana School Games 2023, Selected for State Level Skating Competition",
      "1 Bronze – 1st Inter District Inline Roller Skating Championship",
      "1 Gold – Panchkula District Roller Skating Championship",
      "1 Gold – 37th Haryana State Roller Skating Championship",
    ],
  },
  {
    name: "David Wadhwa",
    items: [
      "2 Gold – 15th Cadet, Sub Junior, Junior & Senior Panchkula District SQAY Boys Championship 2023-24",
      "2 Gold – Cadet, Sub Junior, Junior & Senior Haryana SQAY Cup 2023-24",
      "1 Gold – District Haryana School Games 2023 – Basketball",
    ],
  },
  {
    name: "Ompreet Gill",
    items: [
      "2 Gold – 15th Cadet, Sub Junior, Junior & Senior Panchkula District SQAY Boys Championship 2023-24",
      "1 Silver, 1 Bronze – 13th Panchkula District Chess Championship 2023-24 (Team)",
      "1 Gold, 1 Silver – Cadet, Sub Junior, Junior & Senior Haryana SQAY Cup 2023-24",
      "1 Silver – District Haryana School Games 2023 (Team)",
      "Selected for State Level Tournament – Badminton",
    ],
  },
  {
    name: "Aarnav Kalia",
    items: [
      "2 Gold – 15th Cadet, Sub Junior, Junior & Senior Panchkula District SQAY Boys Championship 2023-24",
      "1 Gold, 1 Bronze – 13th Panchkula District Chess Championship 2023-24 (Team)",
      "1 Gold, 1 Bronze – Cadet, Sub Junior, Junior & Senior Haryana SQAY Cup 2023-24",
      "1 Gold – District Haryana School Games 2023 (Team) – Chess",
    ],
  },
  {
    name: "Nanki Walia",
    items: [
      "2 Gold – Cadet, Sub Junior, Junior & Senior Haryana SQAY Cup 2023-24",
      "2 Gold – 15th Cadet, Sub Junior, Junior & Senior Panchkula District SQAY Championship 2023-24",
    ],
  },
  {
    name: "Suryavir Singh",
    items: [
      "2 Gold – 15th Cadet, Sub Junior, Junior & Senior Panchkula District SQAY Boys Championship 2023-24",
      "1 Gold, 1 Bronze – Cadet, Sub Junior, Junior & Senior Haryana SQAY Cup 2023-24",
      "1 Gold – District Haryana School Games 2023 – Basketball",
    ],
  },
];

export const STAFF = [
  ["Ms. Geetika Sethi", "Principal", "M.A, B.Ed, MBA, PGDCA"],
  ["Ms. Vandana Sharma", "Vice Principal", "M.A., B.A, B.Ed."],
  ["Ms. Inderjeet Kaur", "Coordinator", "M.A., B.A, B.Ed."],
  ["Mr. Harish Kumar", "PET", "M.A., B.A, B.Ped"],
  ["Mr. Munir Kumar Bhudhiraja", "Music Teacher", "B.A. Instrumental"],
  ["Ms. Puja Dhawan", "PGT", "M.A, B.A, B.Ed, PGDGC"],
  ["Ms. Sarita Devi", "PGT", "M.Com, B.Com, B.Ed"],
  ["Ms. Sapna", "PGT", "MFA, BFA"],
  ["Ms. Shivani", "PGT", "M.Com, B.Com, B.Ed"],
  ["Ms. Nisha Batra", "PGT", "MCA, BCA, B.Ed"],
  ["Ms. Anu Sharma", "TGT", "M.Sc, B.Sc, M.A, B.Ed, DDPHN, PGDCA, PDPET, CCCMH"],
  ["Ms. Renu Narang", "TGT", "M.A., B.A, B.Ed."],
  ["Ms. Rajni Angrish", "TGT", "M.A, B.A, B.Ed"],
  ["Ms. Ritu Verma", "TGT", "M.A, B.Sc, B.Ed, NTT"],
  ["Ms. Shweta Dubey", "TGT", "M.Sc, B.Sc, B.Ed"],
  ["Ms. Shweta Thakur", "TGT", "M.Com, B.Com, B.Ed"],
  ["Ms. Maninderjeet Kaur", "TGT", "M.A, B.A, M.Ed, B.Ed"],
  ["Ms. Sakshi Narang", "TGT", "M.A, B.B.A, B.Ed"],
  ["Ms. Deepshi Jain", "PET", "B.A, B.Ped"],
  ["Ms. Seema Sharma", "PRT", "B.Sc, B.Ed"],
  ["Ms. Chanderlekha Sharma", "PRT", "M.Sc, B.Sc, B.Ed, PDPET"],
  ["Ms. Neha Aggarwal", "PRT", "M.A, B.A, B.Ed"],
  ["Ms. Annu Punni", "PRT", "M.Sc, B.Sc, B.Ed"],
  ["Ms. Nidhi Gautam", "PRT", "B.Sc, B.Ed, PDPET"],
  ["Ms. Kanchan Bhatnagar", "PRT", "M.Sc, B.Sc, D.El.Ed, PTT"],
  ["Ms. Mamta Joshi", "PRT", "B.A, D.Ed, D.El.Ed"],
  ["Ms. Divya Mehta", "PRT", "M.Phil, M.Sc, B.Sc, B.Ed"],
  ["Ms. Geeta Parihar", "PRT", "M.Com, B.Com, B.Ed"],
  ["Mr. Sandeep Kumar Sagar", "Accounts Officer", "B.A."],
  ["Ms. Suman Joshi", "Non Teaching", "B.A."],
  ["Ms. Nishu Gaind", "Non Teaching", "M.A, B.A, PTT, PGDCA"],
  ["Ms. Aditi Wadhwa", "Non Teaching", "MFC, BCA, B.Ed"],
].map(([name, designation, qualification]) => ({ name, designation, qualification }));

export const DOCUMENTS = {
  mpd: { title: "Mandatory Public Disclosure", file: up("2025/08/MPD-Form.docx-1.pdf") },
  tc2024: { title: "Transfer Certificates 2024-25", file: up("2025/11/TC-List-2024-25.xlsx-Sheet1-1.pdf") },
  tc2025: { title: "Transfer Certificates 2025-26", file: up("2025/11/WEB-Sheet-Sheet27.pdf") },
  annualReport: { title: "Annual Report 2025-26", file: up("2025/12/Annual-Report-2025-26-1.pdf") },
  externalExams: { title: "External Exams", file: up("2026/08/External-Exams.pdf") },
  booklist: { title: "Booklist 2026-27", file: up("2026/06/List-of-Books-for-Website-Revised.pdf") },
};

export const SPORTS_CLUB = {
  intro: [
    "Bharat Sports Club is the perfect place for students and sports enthusiasts to stay active and sharpen their skills. Our well-maintained sports ground offers a variety of games, including Badminton, Skating, Chess, Basketball, and Pickleball.",
    "Students of the school enjoy exclusive discounts, while outsiders can access our facilities at fixed charges. Whether you're looking to practice, compete, or just have fun, Bharat Sports Club provides a safe and engaging environment for all.",
  ],
  banner: up("2025/02/TBS-Sports-7-scaled.jpeg"),
  bookingUrl: "https://link.district.in/DSTRKT/t9ho5e4x",
  sports: [
    { name: "Badminton", price: "₹400 Onwards", photo: up("2025/02/TBS-Sports-2--scaled.jpeg") },
    { name: "Basketball", price: "₹325 Onwards", photo: up("2025/02/TBS-Sports-8--scaled.jpeg") },
    { name: "Skating", price: "₹100 Onwards", photo: up("2025/02/20250207_213402-scaled.jpg") },
    { name: "Pickleball", price: "₹800 Onwards", photo: up("2025/02/TBS-Sports-3--scaled.jpeg") },
  ],
};
