// Single source of truth for the portfolio's content.
// Edit text, projects and skills here; the components read from this file.

import type { StaticImageData } from "next/image";

export const profile = {
  name: "Earl Josh G. Menion",
  shortName: "Earl Menion",
  monogram: "EJ",
  email: "earljoshmenion@gmail.com",
  phone: "09853550935",
  github: "https://github.com/earljoshmenion-alt",
  githubHandle: "earljoshmenion-alt",
  region: "Agusan Del Norte, PH",
  hometown: "Kitcharao, Agusan Del Norte",
  degree: "BS Information Systems (2022–2026)",
};

export type ProjectCategory = "FULL-STACK" | "HCI & AI" | "BI & ANALYTICS";

export const categoryLabels: Record<ProjectCategory, string> = {
  "FULL-STACK": "Full-Stack",
  "HCI & AI": "HCI & AI",
  "BI & ANALYTICS": "BI & Research",
};

export type ProjectDemo = "comeg" | "tts" | "ehydro";

export type CaseStudy = {
  /** Short paragraphs shown in the slide-over drawer. */
  sections: { heading: string; body: string }[];
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  badge: string;
  badgeTone: "accent" | "secondary";
  year: string;
  skills: string[];
  demo?: ProjectDemo;
  problem: string;
  role: string;
  result: string;
  repo: string;
  /**
   * Optional real screenshot. When set it replaces the interactive demo in the
   * project's browser frame. Import the image at the top of this file, e.g.
   *   import comegShot from "@/assets/projects/comeg.png";
   *   screenshot: { src: comegShot, alt: "Comeg job sheet console" },
   */
  screenshot?: { src: StaticImageData; alt: string };
  /** Optional: adds an "Architecture & Details" button that opens the drawer. */
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    id: "comeg",
    title: "Comeg Work Station",
    category: "FULL-STACK",
    badge: "Flagship Full-Stack App",
    badgeTone: "accent",
    year: "2026",
    skills: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Supabase", "SQL", "Git & GitHub"],
    demo: "comeg",
    problem:
      "Manual repair logs across Surigao HQ and Siargao Branch caused delayed status updates and disconnected technician workflows.",
    role: "Lead Developer — JavaScript, Tailwind CSS, Supabase, SQL & Discord Webhooks",
    result:
      "Unified multi-branch job sheets, customer CRM messages, and video SOPs into one real-time console.",
    repo: profile.github,
  },
  {
    id: "tts-grad",
    title: "Text-to-Speech Graduation App",
    category: "HCI & AI",
    badge: "Real-World Automation • CHCI",
    badgeTone: "secondary",
    year: "2026",
    skills: ["React.js", "Python", "Git & GitHub"],
    demo: "tts",
    problem:
      "Live university graduation ceremonies needed reliable, low-latency voice announcements for hundreds of graduates.",
    role: "OJT Developer & QA — React.js, Python & ElevenLabs Voice Model",
    result:
      "Approved by MIS stakeholders after manual QA testing and deployed live during graduation ceremonies.",
    repo: profile.github,
  },
  {
    id: "ehydro",
    title: "E-HYDRO Water Refilling Platform",
    category: "FULL-STACK",
    badge: "Web Platform • Vue.js",
    badgeTone: "accent",
    year: "2026",
    skills: ["Vue.js", "Vuetify", "SQL", "Git & GitHub"],
    demo: "ehydro",
    problem:
      "Local households lacked a centralized web app to locate water refilling stations and schedule jug deliveries.",
    // The source design was cut off here; role and result are taken from the
    // Experience, Skills and Resume copy elsewhere in the design. Adjust freely.
    role: "Co-Developer — Vue.js, Vuetify, SQL & Git/GitHub pull requests",
    result:
      "Shipped a web-based refilling platform with streamlined order flows and relational database integration.",
    repo: profile.github,
  },
];

export type SkillGroup = { title: string; blurb: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Tools",
    blurb: "Core programming, database, and analytics tools.",
    skills: [
      "JavaScript",
      "Python",
      "C",
      "SQL",
      "HTML5",
      "CSS3",
      "Git & GitHub",
      "Power BI",
      "Tableau",
      "Blender 3D",
    ],
  },
  {
    title: "Frameworks & Platforms",
    blurb: "Production UI libraries and backend platforms.",
    skills: ["React.js", "Vue.js", "Vuetify", "Tailwind CSS", "Supabase", "Responsive Web Design"],
  },
];

export const softSkills = [
  {
    name: "Stakeholder Communication",
    proof: "Iterated on the Graduation TTS UI directly with MIS staff at CHCI.",
  },
  {
    name: "Team Collaboration",
    proof: "Co-developed E-HYDRO using Git/GitHub pull requests, debugging, and docs.",
  },
  {
    name: "Problem-Solving",
    proof: "Designed normalized multi-tenant schemas for Comeg Work Station.",
  },
];

export const spokenLanguages = [
  { code: "EN", name: "English", level: "Fluent" },
  { code: "TL", name: "Tagalog", level: "Fluent" },
];

export const sections = [
  { id: "projects", label: "Work", long: "Selected Work" },
  { id: "skills", label: "Skills", long: "Skills" },
  { id: "experience", label: "Experience", long: "Experience & Education" },
  { id: "about", label: "About", long: "About Me" },
  { id: "contact", label: "Contact", long: "Contact" },
] as const;

// Pins on the "Shipped across Caraga" map. Coordinates are approximate town
// centers; the map is a diagram, not to scale. Only places the portfolio's own
// copy confirms are pinned. Add E-HYDRO (or Eving Foodies, Puteri Sari) here
// once you want their locations shown.
export type Place = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  note: string;
  href: string;
  cta: string;
  kind: "project" | "home";
  labelPlacement: "right" | "below";
};

export const places: Place[] = [
  {
    id: "surigao",
    name: "Surigao City",
    lat: 9.79,
    lon: 125.49,
    note: "Comeg Work Station · HQ",
    href: "#project-comeg",
    cta: "Project",
    kind: "project",
    labelPlacement: "right",
  },
  {
    id: "siargao",
    name: "Siargao Island",
    lat: 9.79,
    lon: 126.15,
    note: "Comeg Work Station · branch",
    href: "#project-comeg",
    cta: "Project",
    kind: "project",
    labelPlacement: "below",
  },
  {
    id: "kitcharao",
    name: "Kitcharao",
    lat: 9.46,
    lon: 125.57,
    note: "Hometown",
    href: "#about",
    cta: "About",
    kind: "home",
    labelPlacement: "right",
  },
  {
    id: "butuan",
    name: "Butuan City",
    lat: 8.95,
    lon: 125.54,
    note: "TTS Graduation App · CHCI internship",
    href: "#project-tts-grad",
    cta: "Project",
    kind: "project",
    labelPlacement: "right",
  },
];
