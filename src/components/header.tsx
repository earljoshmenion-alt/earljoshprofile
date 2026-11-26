"use client";

import { useEffect, useRef, useState } from "react";
import { profile, sections } from "@/content/profile";
import { useUI } from "./ui-provider";

const iconButton =
  "touch-target inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink";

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
      <header className="sticky top-0 z-40 w-full border-b border-line bg-canvas">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="touch-target inline-flex shrink-0 items-center gap-3" aria-label={`${profile.name}, back to top`}>
            <span className="font-display text-2xl leading-none text-ink">{profile.shortName}</span>
            <span className="hidden items-center gap-1.5 font-mono text-xs text-ink-muted sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Open to work
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "true" : undefined}
                className="inline-flex min-h-[40px] items-center px-3 text-sm text-ink-muted transition-colors hover:text-ink aria-[current=true]:text-ink aria-[current=true]:underline aria-[current=true]:decoration-accent aria-[current=true]:decoration-2 aria-[current=true]:underline-offset-[10px]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => ui.openOverlay({ kind: "palette" })}
              aria-label={`Open command palette (${ui.shortcutLabel})`}
              className="touch-target hidden items-center gap-2 rounded-full border border-line px-3.5 text-sm text-ink-muted transition-colors hover:border-ink hover:text-ink sm:inline-flex"
            >
              <span>Search</span>
              <kbd className="font-mono text-[11px]">{ui.shortcutLabel}</kbd>
            </button>

            <button type="button" onClick={ui.toggleTheme} aria-label="Toggle color theme" className={iconButton}>
              {ui.darkMode ? (
                <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <a
              href="#contact"
              className="touch-target hidden items-center justify-center rounded-full bg-ink px-4 text-sm font-medium whitespace-nowrap text-canvas transition-opacity hover:opacity-85 sm:inline-flex"
            >
              Hire me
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
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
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
        className="fixed inset-x-0 top-[66px] z-30 border-b border-line bg-canvas shadow-2xl lg:hidden"
      >
        <div className="mx-auto max-w-7xl px-4 pt-2 pb-6 sm:px-6">
          <nav aria-label="Mobile section navigation" className="divide-y divide-line">
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={ui.closeMenu}
                className="touch-target flex items-center justify-between py-3 font-display text-3xl text-ink"
              >
                <span>{label}</span>
                <span aria-hidden="true" className="font-sans text-base text-ink-muted">
                  →
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: `Search (${ui.shortcutLabel})`, onClick: () => ui.openOverlay({ kind: "palette" }) },
              { label: `Motion: ${ui.reducedMotion ? "Reduced" : "Standard"}`, onClick: ui.toggleReducedMotion },
              { label: "HCI Spec", onClick: () => ui.openOverlay({ kind: "hci" }) },
            ].map((action) => (
              <button
                key={action.label}
                type="button"
                onClick={action.onClick}
                className="touch-target inline-flex flex-1 items-center justify-center rounded-full border border-line px-3 font-mono text-xs whitespace-nowrap text-ink"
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
