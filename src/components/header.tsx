"use client";

import { useEffect, useRef, useState } from "react";
import { profile, sections } from "@/content/profile";
import { useUI } from "./ui-provider";

const iconButton =
  "touch-target inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-accent";

export function Header() {
  const ui = useUI();
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("");

  // Reading progress + scroll-spy.
  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      if (progressRef.current) progressRef.current.style.width = `${progress}%`;

      let current = "";
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && scrollTop >= el.offsetTop - 160) current = id;
      }
      setActiveSection(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 h-[68px] w-full border-b border-line bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand monogram + availability */}
          <a
            href="#top"
            className="touch-target group inline-flex shrink-0 items-center gap-3"
            aria-label={`${profile.name}, back to top`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent font-display text-xs font-extrabold tracking-tight text-accent-ink">
              {profile.monogram}
            </span>
            <span className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap text-ink sm:text-base">
                {profile.shortName}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Open to work
              </span>
            </span>
          </a>

          {/* Segmented pill navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-line bg-surface/80 p-1 lg:flex"
          >
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "true" : undefined}
                className="inline-flex min-h-[40px] items-center justify-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap text-ink-muted transition-colors hover:text-ink aria-[current=true]:bg-accent aria-[current=true]:font-bold aria-[current=true]:text-accent-ink"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Palette, theme, CTA, mobile trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => ui.openOverlay({ kind: "palette" })}
              aria-label="Open command palette (Ctrl+K)"
              className="touch-target hidden items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-accent sm:inline-flex"
            >
              <span>Search</span>
              <kbd className="rounded border border-line bg-surface-alt px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                ⌘K
              </kbd>
            </button>

            <button type="button" onClick={ui.toggleTheme} aria-label="Toggle color theme" className={iconButton}>
              {ui.lightMode ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </button>

            <a
              href="#contact"
              className="touch-target hidden items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-accent-ink transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Hire Me →
            </a>

            <button
              type="button"
              onClick={ui.toggleMenu}
              aria-expanded={ui.menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle navigation menu"
              className={`${iconButton} lg:hidden`}
            >
              {ui.menuOpen ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* 2px reading progress */}
        <div className="h-[2px] w-full" aria-hidden="true">
          <div ref={progressRef} className="h-full bg-accent transition-[width] duration-75" style={{ width: 0 }} />
        </div>
      </header>

      {/* Mobile drawer (< lg) */}
      <div
        id="mobile-nav-drawer"
        hidden={!ui.menuOpen}
        className="fixed inset-x-0 top-[68px] z-30 border-b border-line-strong bg-surface/95 shadow-2xl backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
          <nav aria-label="Mobile section navigation" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {sections.map(({ id, label }, index) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={ui.closeMenu}
                className={`touch-target flex items-center justify-between rounded-xl border border-line bg-surface-alt px-4 py-3 text-sm font-medium text-ink hover:border-accent ${
                  index === sections.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <span>{id === "about" ? "About Me" : label}</span>
                <span className="font-mono text-xs text-ink-muted">{String(index + 1).padStart(2, "0")}</span>
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
            {[
              { label: "Search (⌘K)", onClick: () => ui.openOverlay({ kind: "palette" }) },
              { label: `Motion: ${ui.reducedMotion ? "Reduced" : "Standard"}`, onClick: ui.toggleReducedMotion },
              { label: "HCI Spec", onClick: () => ui.openOverlay({ kind: "hci" }) },
            ].map((action) => (
              <button
                key={action.label}
                type="button"
                onClick={action.onClick}
                className="touch-target inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface-alt px-3 py-2.5 font-mono text-xs font-semibold text-ink"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
