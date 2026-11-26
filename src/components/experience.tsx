import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type Entry = {
  period: string;
  place: string;
  title: string;
  org: string;
  points: ReactNode[];
};

const B = ({ children }: { children: ReactNode }) => <span className="text-ink">{children}</span>;

const entries: Entry[] = [
  {
    period: "Jan – Jun 2026",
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
    <section id="experience" aria-labelledby="experience-heading" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <h2 id="experience-heading" className="font-display text-5xl leading-[0.98] tracking-[-0.01em] text-ink sm:text-6xl">
            Experience &amp; <em>education</em>
          </h2>
        </Reveal>

        <ol className="mt-14 border-t border-line">
          {entries.map((entry) => (
            <li key={entry.title} className="border-b border-line">
              <Reveal className="grid grid-cols-1 gap-4 py-10 sm:grid-cols-12 sm:gap-8">
                <div className="sm:col-span-3">
                  <p className="font-mono text-sm text-ink">{entry.period}</p>
                  <p className="mt-1 font-mono text-xs text-ink-muted">{entry.place}</p>
                </div>
                <div className="sm:col-span-9 lg:col-span-7">
                  <h3 className="font-display text-3xl leading-tight text-ink sm:text-4xl">{entry.title}</h3>
                  <p className="mt-1 text-base text-ink-muted">{entry.org}</p>
                  <ul className="mt-5 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-ink-muted marker:text-line-strong">
                    {entry.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
