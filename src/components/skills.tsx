"use client";

import { projects, skillGroups, softSkills, spokenLanguages } from "@/content/profile";
import { useUI } from "./ui-provider";

const pillBase = "rounded-xl border bg-surface-alt px-3 py-2 font-medium text-ink";

export function Skills() {
  const { skill: activeSkill, filterBySkill } = useUI();
  // A skill is clickable only when at least one project uses it.
  const usedSkills = new Set(projects.flatMap((p) => p.skills));

  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-line py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 text-xs font-semibold tracking-wider text-secondary uppercase">02 • Capabilities</p>
            <h2 id="skills-heading" className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
              Skills
            </h2>
          </div>
          <span className="text-xs text-ink-muted">Core languages, frameworks &amp; working strengths</span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="bento-card space-y-4 p-6">
              <div>
                <h3 className="font-display text-base font-bold text-ink">{group.title}</h3>
                <p className="mt-1 text-xs text-ink-muted">{group.blurb}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {group.skills.map((name) =>
                  usedSkills.has(name) ? (
                    <button
                      key={name}
                      type="button"
                      onClick={() => filterBySkill(name)}
                      aria-pressed={activeSkill === name}
                      title={`Show projects using ${name}`}
                      className={`touch-target ${pillBase} transition-colors hover:border-accent ${
                        activeSkill === name ? "border-accent bg-surface" : "border-line"
                      }`}
                    >
                      {name}
                    </button>
                  ) : (
                    <span key={name} className={`${pillBase} border-line`}>
                      {name}
                    </span>
                  ),
                )}
              </div>
            </div>
          ))}

          <div className="bento-card space-y-4 p-6">
            <div>
              <h3 className="font-display text-base font-bold text-ink">Soft Skills in Practice</h3>
              <p className="mt-1 text-xs text-ink-muted">Proven through team delivery and stakeholder work.</p>
            </div>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              {softSkills.map((s) => (
                <li key={s.name} className="rounded-xl border border-line bg-surface-alt p-2.5">
                  <strong className="font-semibold text-ink">{s.name}:</strong> {s.proof}
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 border-t border-line pt-3">
              <div className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">Languages</div>
              <div className="grid grid-cols-2 gap-2.5">
                {spokenLanguages.map((lang) => {
                  const accent = lang.tone === "accent";
                  return (
                    <div
                      key={lang.code}
                      className={`flex items-center justify-between gap-2 rounded-xl border border-line-strong bg-surface-alt px-3 py-2.5 transition-colors ${
                        accent ? "hover:border-accent" : "hover:border-secondary"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-display text-[11px] font-extrabold ${
                            accent ? "bg-accent text-accent-ink" : "bg-secondary text-secondary-ink"
                          }`}
                        >
                          {lang.code}
                        </span>
                        <span className="truncate text-xs font-semibold text-ink">{lang.name}</span>
                      </div>
                      <span
                        className={`shrink-0 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                          accent ? "text-accent" : "text-secondary"
                        }`}
                      >
                        {lang.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
