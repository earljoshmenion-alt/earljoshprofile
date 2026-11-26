"use client";

import { projects, skillGroups, softSkills, spokenLanguages } from "@/content/profile";
import { useUI } from "./ui-provider";

const pillBase = "inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-medium";

export function Skills() {
  const { skill: activeSkill, filterBySkill } = useUI();

  // How many projects use each skill. Skills with a count are clickable filters.
  const projectCount = new Map<string, number>();
  for (const p of projects) for (const s of p.skills) projectCount.set(s, (projectCount.get(s) ?? 0) + 1);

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
          <p className="text-sm text-ink-muted">
            Skills with a number filter the projects that use them.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: the two skill groups stacked */}
          <div className="flex flex-col gap-6">
            {skillGroups.map((group, index) => (
              <div
                key={group.title}
                className={`bento-card space-y-4 p-6 ${index === skillGroups.length - 1 ? "flex-1" : ""}`}
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{group.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{group.blurb}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((name) => {
                    const count = projectCount.get(name);
                    if (!count) {
                      return (
                        <span key={name} className={`${pillBase} border-dashed border-line text-ink-muted`}>
                          {name}
                        </span>
                      );
                    }
                    const active = activeSkill === name;
                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() => filterBySkill(name)}
                        aria-pressed={active}
                        aria-label={`${name}: show ${count} project${count === 1 ? "" : "s"}`}
                        className={`${pillBase} text-ink transition-colors hover:border-accent ${
                          active ? "border-accent bg-surface" : "border-line bg-surface-alt"
                        }`}
                      >
                        <span>{name}</span>
                        <span
                          aria-hidden="true"
                          className="rounded-md bg-canvas px-1.5 py-0.5 font-mono text-[11px] leading-none text-ink-muted"
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right: soft skills + spoken languages */}
          <div className="bento-card flex flex-col gap-4 p-6">
            <div>
              <h3 className="font-display text-lg font-bold text-ink">Soft Skills in Practice</h3>
              <p className="mt-1 text-sm text-ink-muted">Proven through team delivery and stakeholder work.</p>
            </div>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              {softSkills.map((s) => (
                <li key={s.name} className="rounded-xl border border-line bg-surface-alt p-3">
                  <strong className="font-semibold text-ink">{s.name}:</strong> {s.proof}
                </li>
              ))}
            </ul>

            <div className="mt-auto space-y-2.5 border-t border-line pt-4">
              <div className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">Languages</div>
              <div className="grid grid-cols-2 gap-2.5">
                {spokenLanguages.map((lang) => (
                  <div
                    key={lang.code}
                    className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-alt px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-surface font-display text-[11px] font-extrabold text-ink">
                        {lang.code}
                      </span>
                      <span className="truncate text-sm font-semibold text-ink">{lang.name}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
