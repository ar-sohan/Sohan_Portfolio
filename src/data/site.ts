/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR DETAILS LIVE HERE (projects live in src/content/projects/).
 * ─────────────────────────────────────────────────────────────
 */
import type { ImageMetadata } from "astro";
import aspire from "../assets/certs/aspire-leaders.png";
import freecodecamp from "../assets/certs/freecodecamp-rwd.png";
import cisco from "../assets/certs/cisco-it-essentials.png";
import uylab from "../assets/certs/uylab-digital-marketing.png";
import outskill from "../assets/certs/outskill-genai.jpg";
import poster from "../assets/certs/aiub-physics-poster.png";
import python from "../assets/certs/sololearn-python.jpg";
import sql from "../assets/certs/sololearn-sql.jpg";

export const person = {
  name: "Md Arif Shahriar",
  nickname: "Sohan",
  role: "Full-stack developer and CSE student",
  tagline: "I build full-stack web apps and research AI agents that have to work in the real world.",
  intro:
    "I study Computer Science & Engineering at American International University-Bangladesh. I build with Next.js, NestJS and PostgreSQL, and my thesis explores AI coaching for people with prediabetes.",
  email: "arsohan101@gmail.com",
  phone: "", // optional, e.g. "+880 1XXX-XXXXXX"
  city: "Dhaka, Bangladesh",
  timeZone: "Asia/Dhaka",
  openToWork: true, // shows "Available for work" across the site
  availability: "Open to internships, junior developer roles and freelance web projects.",
  resumeUrl: "", // add public/resume.pdf and set this to "/resume.pdf" to show "Download CV" buttons
  photo: "/me.jpg",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/ar-sohan", handle: "@ar-sohan" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/md-arif-shahriar-sohan-4080321b2/", handle: "in/md-arif-shahriar-sohan" },
  { label: "Facebook", href: "https://www.facebook.com/arif.sohan.77/", handle: "arif.sohan.77" },
];

/**
 * Contact form email delivery (free, no server needed).
 * 1. Go to https://web3forms.com and enter arsohan101@gmail.com.
 * 2. Paste the access key they email you below. It's safe to be public.
 * Until then the form opens the visitor's email app instead.
 */
export const contactForm = {
  web3formsKey: "",
  responseTime: "I usually reply within a day or two.",
  topics: ["An internship or job", "A freelance project", "Research or collaboration", "Just saying hi"],
};

export const about = {
  paragraphs: [
    "I'm Arif, though most people call me Sohan. I'm a Computer Science & Engineering student at AIUB in Dhaka, and I like building software for problems I can actually see around me: EV drivers with nowhere to charge, fish farmers losing ponds to low oxygen at night, people who don't know they're on the way to diabetes.",
    "My path into code was a bit accidental. After my SSC exams a senior at our local playground showed me some programming, and I started writing Python on my phone. SQL came next, mostly because it looked cool in my notebook. Programming Hero's web development course turned that curiosity into a direction, and I've been building for the web ever since.",
    "These days I split my time between full-stack work (Next.js, NestJS, PostgreSQL, Redis) and research. My thesis looks at LLM agents with long-term memory and just-in-time adaptive interventions for prediabetes, and I take part in literature reviews on medical machine learning and AI security. Outside of that I practise competitive programming in C++.",
  ],
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++", "C#", "PHP", "SQL", "R"] },
    { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "Astro"] },
    { group: "Backend", items: ["Node.js", "NestJS", "Express", "Laravel", "ASP.NET"] },
    { group: "Data & AI", items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "LLM agents & RAG"] },
    { group: "Tools", items: ["Git", "Docker", "Figma", "Postman", "VS Code"] },
  ],
  now: [
    { label: "Building", text: "ChargeHub, a marketplace for EV parking and charging in Dhaka." },
    { label: "Researching", text: "AI coaching agents with long-term memory for prediabetes (thesis)." },
    { label: "Learning", text: "CS fundamentals at Phitron, and competitive programming in C++." },
  ],
};

export type Role = {
  company: string;
  role: string;
  start?: string;
  end?: string;
  location?: string;
  summary: string;
  points: string[];
};

// Newest first. Add dates where you have them.
export const experience: Role[] = [
  {
    company: "American International University-Bangladesh",
    role: "Undergraduate thesis researcher",
    start: "2026",
    end: "Present",
    location: "Dhaka",
    summary:
      "Thesis research on LLM coaching agents for people with prediabetes, combining a risk model, long-term memory and adaptive interventions.",
    points: [
      "Built a research prototype that pairs a calibrated six-model risk ensemble with an LLM chat agent, SQLite memory and safety guardrails.",
      "Designed five experiments covering feature extraction from chat, memory ablation, missing data, intervention policies and safety.",
      "Reviewed literature across eight areas, from prediabetes prediction and CGM to JITAI and self-improving agents.",
    ],
  },
  {
    company: "AIUB research groups",
    role: "Literature review contributor",
    start: "2025",
    end: "Present",
    location: "Dhaka",
    summary: "Collaborative literature reviews with classmates on applied machine learning and AI security.",
    points: [
      "Reviewed papers on thyroid cancer recurrence prediction with boosting models.",
      "Contributed to reviews on intrusion detection systems and prompt-injection attacks on LLMs.",
    ],
  },
  {
    company: "Freelance",
    role: "Computer science tutor",
    location: "Dhaka",
    summary: "One-to-one tutoring in programming and core computer science subjects.",
    points: [
      "Planned lessons around each student's level and learning style.",
      "Explained programming fundamentals through small, hands-on exercises.",
    ],
  },
  {
    company: "Freelance",
    role: "Digital marketing",
    location: "Remote",
    summary: "SEO, social media and content work, after completing UY Lab's professional digital marketing programme.",
    points: [
      "Planned SEO and social media content, and ran ads with Google Ads and Meta Business Suite.",
      "Used generative AI tools to draft blog posts, ad copy and visuals.",
    ],
  },
];

export const education = [
  {
    school: "American International University-Bangladesh (AIUB)",
    degree: "B.Sc. in Computer Science & Engineering",
    start: "2023",
    end: "Present",
    note: "CGPA 3.82 out of 4.00 so far.",
  },
  {
    school: "Cantonment Public School & College, Rangpur",
    degree: "Higher Secondary Certificate (Science)",
    start: "2019",
    end: "2021",
    note: "GPA 5.00 out of 5.00.",
  },
  {
    school: "Ranisankail Pilot Boys High School",
    degree: "Secondary School Certificate (Science)",
    start: "2017",
    end: "2019",
    note: "GPA 5.00 out of 5.00.",
  },
];

export type Certification = {
  label: string;
  issuer: string;
  year?: string;
  image?: ImageMetadata;
  href?: string;
};

// Newest first.
export const certifications: Certification[] = [
  { label: "Generative AI Mastermind", issuer: "Outskill", image: outskill },
  { label: "Responsive Web Design", issuer: "freeCodeCamp", year: "2024", image: freecodecamp },
  { label: "Professional Online Digital Marketing", issuer: "UY Lab", year: "2023", image: uylab },
  { label: "2023 Aspire Leaders Program", issuer: "Aspire Institute", year: "2023", image: aspire },
  { label: "IT Essentials: PC Hardware and Software", issuer: "Cisco Networking Academy", year: "2023", image: cisco },
  { label: "Science Poster Contest, Certificate of Appreciation", issuer: "Department of Physics, AIUB", year: "2023", image: poster },
  { label: "Python Core", issuer: "Sololearn", year: "2022", image: python },
  { label: "SQL", issuer: "Sololearn", year: "2020", image: sql },
];

// Courses in progress (shown under Education).
export const learning = [
  { label: "CSE Fundamentals with Phitron", note: "Spring 2025, batch 07" },
  { label: "Web development course", note: "Programming Hero" },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
