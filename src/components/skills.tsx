"use client";

import { projects, skillGroups, softSkills, spokenLanguages } from "@/content/profile";
import { Reveal } from "./reveal";
import { useUI } from "./ui-provider";

const pillBase = "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm";

export function Skills() {
  const { skill: activeSkill, filterBySkill } = useUI();

  // How many projects use each skill. Skills with a count are clickable filters.
  const projectCount = new Map<string, number>();
  for (const p of projects) for (const s of p.skills) projectCount.set(s, (projectCount.get(s) ?? 0) + 1);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="skills-heading" className="font-display text-5xl leading-[0.98] tracking-[-0.01em] text-ink sm:text-6xl">
            Skills
          </h2>
          <p className="mt-5 max-w-xs text-base leading-relaxed text-ink-muted">
            Skills with a number filter the work above to the projects that use them.
          </p>
        </Reveal>

        <Reveal className="space-y-12 lg:col-span-8" delay={100}>
          {skillGroups.map((group) => (
            <div key={group.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-3">
                <h3 className="text-base font-semibold text-ink">{group.title}</h3>
                <p className="text-sm text-ink-muted">{group.blurb}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((name) => {
                  const count = projectCount.get(name);
                  if (!count) {
                    return (
                      <span key={name} className={`${pillBase} border-dashed border-line-strong text-ink-muted`}>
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
                      className={`${pillBase} transition-colors ${
                        active
                          ? "border-ink bg-ink text-canvas"
                          : "border-line-strong text-ink hover:border-ink"
                      }`}
                    >
                      <span>{name}</span>
                      <span
                        aria-hidden="true"
                        className={`font-mono text-[11px] ${active ? "text-canvas/70" : "text-ink-muted"}`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-5">
            <div className="sm:col-span-3">
              <h3 className="border-b border-line pb-3 text-base font-semibold text-ink">Soft skills in practice</h3>
              <ul className="divide-y divide-line">
                {softSkills.map((s) => (
                  <li key={s.name} className="py-4">
                    <p className="text-base font-medium text-ink">{s.name}</p>
                    <p className="mt-1 text-base leading-relaxed text-ink-muted">{s.proof}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-2">
              <h3 className="border-b border-line pb-3 text-base font-semibold text-ink">Languages</h3>
              <ul className="divide-y divide-line">
                {spokenLanguages.map((lang) => (
                  <li key={lang.code} className="flex items-baseline justify-between py-4">
                    <span className="font-display text-2xl text-ink">{lang.name}</span>
                    <span className="font-mono text-xs text-ink-muted">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
