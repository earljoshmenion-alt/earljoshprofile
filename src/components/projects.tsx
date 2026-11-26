"use client";

import { categoryLabels, profile, projects, type Project, type ProjectCategory } from "@/content/profile";
import { ProjectDemoView } from "./project-demos";
import { useUI, type CategoryFilter } from "./ui-provider";

const categoryOrder: ProjectCategory[] = ["FULL-STACK", "HCI & AI", "BI & ANALYTICS"];

function ProjectCard({ project }: { project: Project }) {
  const ui = useUI();
  const badgeClass =
    project.badgeTone === "secondary"
      ? "border-secondary/30 bg-secondary-soft"
      : "border-accent/30 bg-accent-soft";

  return (
    <article className="bento-card flex flex-col justify-between p-6 sm:p-7">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-md border px-2.5 py-1 text-xs font-semibold text-ink ${badgeClass}`}>
            {project.badge}
          </span>
          <span className="font-mono text-xs text-ink-muted">{project.year}</span>
        </div>

        <h3 className="font-display text-2xl font-bold tracking-tight text-ink">{project.title}</h3>

        {project.demo && <ProjectDemoView demo={project.demo} />}

        <dl className="space-y-2.5 text-sm">
          <div>
            <dt className="font-mono text-[11px] font-bold tracking-wider text-secondary uppercase">Problem</dt>
            <dd className="mt-0.5 text-ink-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-bold tracking-wider text-secondary uppercase">Role &amp; Tools</dt>
            <dd className="mt-0.5 font-medium text-ink">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-bold tracking-wider text-secondary uppercase">Result</dt>
            <dd className="mt-0.5 text-ink-muted">{project.result}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-line pt-4">
        {project.caseStudy && (
          <button
            type="button"
            onClick={() => ui.openOverlay({ kind: "case", id: project.id })}
            className="touch-target inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            <span>Architecture &amp; Details</span>
            <span aria-hidden="true">→</span>
          </button>
        )}
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="touch-target inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-alt px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent"
        >
          <span>Source Code</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function EmptyState() {
  return (
    <div className="bento-card border-dashed border-line-strong p-8 text-center sm:p-12">
      <div className="mx-auto max-w-md space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-display text-xl font-bold text-ink">Projects Coming Soon</h3>
          <p className="text-sm leading-relaxed text-ink-muted">
            New builds are on the way. In the meantime, browse the repositories on GitHub.
          </p>
        </div>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="touch-target inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90"
        >
          <span>View Repositories on GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  const { category, skill, selectCategory, resetFilters } = useUI();

  const categories = categoryOrder.filter((c) => projects.some((p) => p.category === c));
  const visible = projects.filter(
    (p) => (category === "ALL" || p.category === category) && (!skill || p.skills.includes(skill)),
  );
  const isFiltered = category !== "ALL" || skill !== null;

  const filterButtons: { value: CategoryFilter; label: string }[] = [
    { value: "ALL", label: `All (${projects.length})` },
    ...categories.map((c) => ({ value: c as CategoryFilter, label: categoryLabels[c] })),
  ];

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-b border-line py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="mb-1.5 text-xs font-semibold tracking-wider text-secondary uppercase">01 • Featured Work</p>
            <h2 id="projects-heading" className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
              Selected Projects
            </h2>
          </div>

          {projects.length > 0 && (
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {filterButtons.map(({ value, label }) => {
                const active = category === value && !skill;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectCategory(value)}
                    className={`touch-target rounded-xl border px-4 py-2.5 text-xs transition-colors ${
                      active
                        ? "border-accent bg-accent font-semibold text-accent-ink"
                        : "border-line bg-surface font-medium text-ink-muted hover:text-ink"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {projects.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5">
              <p role="status" aria-live="polite" className="text-xs text-ink">
                Showing <strong className="font-semibold">{visible.length}</strong> of{" "}
                <strong className="font-semibold">{projects.length}</strong> curated projects
                {skill && (
                  <>
                    {" "}
                    using <strong className="font-semibold">{skill}</strong>
                  </>
                )}
              </p>
              {isFiltered && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="touch-target inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface-alt px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent"
                >
                  <span>Reset filter</span>
                  <span aria-hidden="true">×</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
