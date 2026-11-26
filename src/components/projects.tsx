"use client";

import Image from "next/image";
import { profile, projects, type Project } from "@/content/profile";
import { ProjectDemoView } from "./project-demos";
import { Reveal } from "./reveal";
import { useUI } from "./ui-provider";

const textLink =
  "inline-block py-2.5 text-base text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent";

function ProjectFrame({ project }: { project: Project }) {
  return (
    <figure>
      <div className="frame-shadow overflow-hidden rounded-xl border border-line-strong bg-surface">
        <div className="flex items-center gap-1.5 border-b border-line bg-surface-alt px-4 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="ml-3 truncate font-mono text-xs text-ink-muted">{project.id}</span>
        </div>
        {project.screenshot ? (
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="h-auto w-full"
          />
        ) : (
          <div className="dot-grid flex min-h-[300px] items-center justify-center px-5 py-10 sm:min-h-[380px] sm:px-12">
            <div className="w-full max-w-md">
              <ProjectDemoView demo={project.demo ?? "comeg"} />
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-3 font-mono text-xs text-ink-muted">
        {project.screenshot ? project.screenshot.alt : "Interactive preview of the interface. Try the controls."}
      </figcaption>
    </figure>
  );
}

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const ui = useUI();

  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-${project.id}-title`}
      className="grid grid-cols-1 gap-10 border-t border-line py-16 sm:py-20 lg:grid-cols-12 lg:gap-14"
    >
      <Reveal className={`flex flex-col lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
        <p className="font-mono text-xs text-ink-muted">
          {project.year} · {project.badge}
        </p>
        <h3
          id={`project-${project.id}-title`}
          className="mt-3 font-display text-4xl leading-[1] tracking-[-0.01em] text-ink sm:text-5xl"
        >
          {project.title}
        </h3>

        <dl className="mt-7 space-y-5">
          <div>
            <dt className="text-sm font-semibold text-ink">Problem</dt>
            <dd className="mt-1 text-base leading-relaxed text-ink-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-ink">Role &amp; tools</dt>
            <dd className="mt-1 text-base leading-relaxed text-ink-muted">{project.role}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-ink">Result</dt>
            <dd className="mt-1 text-base leading-relaxed text-ink-muted">{project.result}</dd>
          </div>
        </dl>

        <p className="mt-7 font-mono text-xs leading-relaxed text-ink-muted">{project.skills.join("  ·  ")}</p>

        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
          {project.caseStudy && (
            <button type="button" onClick={() => ui.openOverlay({ kind: "case", id: project.id })} className={textLink}>
              Architecture &amp; details <span aria-hidden="true">→</span>
            </button>
          )}
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className={textLink}>
            Source code <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Reveal>

      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`} delay={100}>
        <ProjectFrame project={project} />
      </Reveal>
    </article>
  );
}

export function Projects() {
  const { skill, resetFilters } = useUI();
  const visible = projects.filter((p) => !skill || p.skills.includes(skill));

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 pt-20 pb-12 sm:flex-row sm:items-end sm:pt-28">
          <h2 id="projects-heading" className="font-display text-5xl leading-[0.98] tracking-[-0.01em] text-ink sm:text-6xl">
            Selected <em>work</em>
          </h2>
          <p role="status" aria-live="polite" className="text-sm text-ink-muted">
            {skill ? (
              <>
                Showing {visible.length} of {projects.length} using <span className="text-ink">{skill}</span>
                {" · "}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="touch-target text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                >
                  Show all
                </button>
              </>
            ) : (
              "Previews are interactive."
            )}
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="border-t border-line py-20">
            <p className="font-display text-3xl text-ink">New builds are on the way.</p>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-4`}>
              Browse repositories on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        ) : (
          visible.map((project, index) => <ProjectRow key={project.id} project={project} flip={index % 2 === 1} />)
        )}
      </div>
    </section>
  );
}
