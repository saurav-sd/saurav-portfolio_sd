// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Saurav Daware",
  firstName: "Saurav",
  role: "Senior Frontend Engineer",
  tagline: "React · Next.js · TypeScript · AI",
  intro:
    "I'm a frontend-focused software engineer with 5+ years of experience building fast, scalable web apps — from visual workflow builders and metadata-driven UI systems to multi-agent AI platforms. Lately I've been working across the full stack with Python and FastAPI.",
  email: "saurav.daware200@gmail.com",
  location: "India",
  availability: "Open to new opportunities",
  resume: "/Saurav_Daware_Resume.pdf",
  // Put your photo in /public (e.g. /public/saurav.jpg) and set this to "/saurav.jpg".
  photo: "/saurav.jpg" as string,
  siteUrl: "https://saurav-daware.vercel.app",
  links: {
    github: "https://github.com/saurav-sd",
    linkedin: "https://www.linkedin.com/in/saurav-daware-linkdin/",
    leetcode: "https://leetcode.com/u/sauravdaware/",
  },
};

export const stats = [
  { value: "5+", label: "Years of experience" },
  { value: "100K+", label: "Rows rendered in virtualized tables" },
  { value: "60%", label: "Less effort for each new integration" },
  { value: "10+", label: "Countries served by my UIs" },
];

export type Project = {
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  visual: "ai" | "commerce" | "workflow";
  live?: string;
  // Add the repo URL for each project to show a "Source code" button.
  repo?: string;
};

export const projects: Project[] = [
  {
    name: "AI Decision Intelligence Platform",
    category: "Full-stack · Multi-agent AI",
    summary:
      "An AI-powered analytics platform that tracks events in real time and answers business questions in plain English.",
    highlights: [
      "Multi-agent system (data, growth and risk agents) on the Gemini API, built on a custom LLM orchestration loop with no agent framework",
      "Funnel analysis and retention cohorts, surfaced through a conversational query interface",
      "Real-time event tracking with a Next.js frontend and a FastAPI + PostgreSQL backend",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Gemini API", "Multi-agent"],
    visual: "ai",
    live: "https://ai-insight-platform.vercel.app/",
  },
  {
    name: "E-Commerce Dashboard",
    category: "Full-stack · Commerce",
    summary:
      "A complete e-commerce app with secure authentication and every core flow from catalogue to checkout.",
    highlights: [
      "Products, cart, orders and checkout modules with JWT authentication",
      "FastAPI backend on NeonDB PostgreSQL, with media handled by Cloudinary",
      "Responsive React frontend, deployed on Vercel",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "JWT", "Cloudinary"],
    visual: "commerce",
    live: "https://ecommerce-frontend-sigma-blond.vercel.app/",
  },
];

export const featuredWork = {
  name: "Visual Workflow Automation Platform",
  company: "AREX",
  summary:
    "I led frontend development of a drag-and-drop workflow builder where users design, configure, run and save automations across many third-party services.",
  metrics: [
    { value: "30+", label: "Node types" },
    { value: "100+", label: "Connected nodes per workflow" },
    { value: "10+", label: "Third-party integrations" },
  ],
  stack: ["React Flow", "Next.js", "TypeScript", "Redux Toolkit", "RTK Query"],
  note: "Professional work · Code is confidential",
};

export const experience = [
  {
    company: "Astra Solutions Inc (AREX)",
    role: "Senior Frontend Engineer",
    period: "Jun 2024 — Present",
    points: [
      "Led development of a visual workflow automation platform (React Flow + Next.js) with 30+ node types and 10+ third-party integrations.",
      "Architected a metadata-driven frontend framework that generates node configs, credentials and parameters from backend schemas, cutting the effort for each new integration by 60%+.",
      "Engineered virtualized data tables handling 100K+ rows with dynamic schemas, filtering, sorting and pagination.",
      "Made the UI up to 40% more responsive through memoization, RTK Query caching and code splitting, and set up Jest + Playwright testing.",
    ],
  },
  {
    company: "Ingram Micro",
    role: "Software Engineer (Frontend)",
    period: "Oct 2021 — Jun 2024",
    points: [
      "Built real-time React analytics dashboards that gave global operations teams business insights.",
      "Developed reusable UI systems, including a chatbot interface and data export features.",
      "Delivered quoting and ordering workflows used in 10+ countries, and made the app 20% more responsive.",
    ],
  },
  {
    company: "TCS iON",
    role: "Software Developer Intern",
    period: "Aug 2021 — Sep 2021",
    points: [
      "Packaged Java applications as Docker containers and gained hands-on experience with container orchestration.",
    ],
  },
];

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js (SSR/SSG)", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS"] },
  {
    title: "AI & LLM",
    items: ["LLM API integration", "Multi-agent systems", "Agent orchestration", "Tool calling", "Prompt engineering"],
  },
  {
    title: "Architecture & performance",
    items: ["Redux Toolkit", "RTK Query", "Virtualization", "Code splitting", "Design systems"],
  },
  { title: "Backend & tools", items: ["Python", "FastAPI", "PostgreSQL", "Docker", "Jest", "Playwright", "Datadog"] },
];

export const education = {
  degree: "B.Tech, Computer Science Engineering",
  school: "Datta Meghe College of Engineering, University of Mumbai",
  period: "2017 — 2021",
  grade: "CGPA 8.0",
};
