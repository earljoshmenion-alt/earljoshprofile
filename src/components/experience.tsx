import type { ReactNode } from "react";

type Entry = {
  period: string;
  periodTone: "accent" | "secondary";
  place: string;
  title: string;
  org: string;
  points: ReactNode[];
};

const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-ink">{children}</strong>;

const entries: Entry[] = [
  {
    period: "Jan 2026 – Jun 2026",
    periodTone: "accent",
    place: "Butuan City",
    title: "OJT Intern",
    org: "Center for Human Computer Interaction",
    points: [
      <>
        Built and deployed a <B>Text-to-Speech Graduation App</B> using React, Python, and ElevenLabs to automate
        ceremony voice prompts.
      </>,
      <>
        Partnered with <B>MIS stakeholders</B> to refine operator UI/UX and resolve bugs through structured manual QA
        testing.
      </>,
      <>
        Supported live ceremony operations on-site as <B>Graduation Technical Staff</B>.
      </>,
    ],
  },
  {
    period: "2025 – 2026",
    periodTone: "accent",
    place: "Caraga, PH",
    title: "Full-Stack & Web Developer",
    org: "Client & Personal Projects",
    points: [
      <>
        Architected <B>Comeg Work Station</B>, unifying repair intake and job sheets across 2 branches (Surigao HQ
        &amp; Siargao).
      </>,
      <>
        Shipped <B>E-HYDRO</B> (Vue.js/Vuetify) and responsive food storefronts (<B>Eving Foodies</B> &amp;{" "}
        <B>Puteri Sari</B>) with streamlined order flows.
      </>,
    ],
  },
  {
    period: "2022 – 2026",
    periodTone: "secondary",
    place: "Ampayon, Butuan",
    title: "BS in Information Systems",
    org: "Caraga State University",
    points: [
      <>
        Conducted <B>DeLone &amp; McLean IS evaluations</B> and built Power BI / Tableau dashboards auditing PR/PO
        procurement workflows.
      </>,
      <>
        Produced <B>3D architectural campus maps</B> in Blender and motion graphics in Premiere Pro.
      </>,
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-b border-line py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-secondary uppercase">03 • Track Record</p>
          <h2 id="experience-heading" className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            Experience &amp; Education
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {entries.map((entry) => {
            const accent = entry.periodTone === "accent";
            return (
              <article key={entry.title} className="bento-card p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold text-ink ${
                      accent ? "border-accent/30 bg-accent-soft" : "border-secondary/30 bg-secondary-soft"
                    }`}
                  >
                    {entry.period}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{entry.place}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-ink">{entry.title}</h3>
                <p className="mt-1 font-mono text-xs text-secondary">{entry.org}</p>
                <ul
                  className={`mt-4 list-disc space-y-2.5 pl-5 text-sm text-ink-muted ${
                    accent ? "marker:text-accent" : "marker:text-secondary"
                  }`}
                >
                  {entry.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
