"use client";

import { profile, sections } from "@/content/profile";
import { useUI } from "./ui-provider";

const chip =
  "touch-target inline-flex items-center justify-center rounded-xl border border-line bg-surface-alt px-3.5 py-2 text-sm font-semibold text-ink transition-colors";
const row =
  "touch-target flex w-full items-center justify-between rounded-xl border border-line bg-surface-alt px-3.5 py-2.5 font-medium text-ink transition-colors hover:border-accent";

export function Footer() {
  const ui = useUI();
  const footerSections = sections.filter((s) => s.id !== "contact");

  return (
    <footer className="w-full border-t border-line bg-footer">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-3 lg:gap-12">
          {/* Brand + status */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent font-display text-xs font-extrabold tracking-tight text-accent-ink">
                {profile.monogram}
              </span>
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-ink">{profile.name}</div>
                <p className="text-sm text-ink-muted">BSIS Graduate • Web Developer</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-alt px-3 py-1 text-xs font-medium text-ink">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Open to work</span>
              </span>
              <span className="text-sm text-ink-muted">{profile.region}</span>
            </div>
          </div>

          {/* Navigation + extras */}
          <div className="space-y-3.5">
            <h2 className="text-xs font-semibold tracking-wider text-ink uppercase">Navigation &amp; Extras</h2>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-1.5">
              {footerSections.map(({ id, label, long }, index) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="touch-target inline-flex items-center rounded-xl px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-alt hover:text-ink"
                >
                  {String(index + 1).padStart(2, "0")}. {id === "about" ? long : label}
                </a>
              ))}
            </nav>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => ui.openOverlay({ kind: "resume" })} className={`${chip} hover:border-accent`}>
                Resume / CV
              </button>
              <button type="button" onClick={() => ui.openOverlay({ kind: "palette" })} className={`${chip} gap-2 hover:border-accent`}>
                <span>Command</span>
                <kbd className="rounded border border-line bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">⌘K</kbd>
              </button>
              <button type="button" onClick={() => ui.openOverlay({ kind: "hci" })} className={`${chip} hover:border-secondary`}>
                HCI Spec
              </button>
            </div>
          </div>

          {/* Direct connect */}
          <div className="space-y-3.5">
            <h2 className="text-xs font-semibold tracking-wider text-ink uppercase">Direct Connect</h2>
            <div className="space-y-2 text-sm">
              <button type="button" onClick={() => ui.copy(profile.email, "Email address")} className={row}>
                <span className="truncate">{profile.email}</span>
                <span className="ml-2 shrink-0 text-ink-muted">Copy</span>
              </button>
              <button type="button" onClick={() => ui.copy(profile.phone, "Phone number")} className={row}>
                <span>{profile.phone}</span>
                <span className="ml-2 shrink-0 text-ink-muted">Copy</span>
              </button>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={row}>
                <span>github.com/{profile.githubHandle}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center text-sm text-ink-muted sm:flex-row sm:text-left">
          <div>
            © 2026 {profile.name} • Built with Next.js, Tailwind CSS &amp; WCAG 2.2 AA+ accessibility.
          </div>
          <button
            type="button"
            onClick={ui.scrollToTop}
            className="touch-target inline-flex items-center gap-2 rounded-xl border border-line bg-surface-alt px-4 py-2 font-semibold text-ink transition-colors hover:border-accent"
          >
            <span>Back to Top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
