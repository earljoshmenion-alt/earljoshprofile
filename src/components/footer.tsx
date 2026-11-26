"use client";

import { profile } from "@/content/profile";
import { useUI } from "./ui-provider";

const footerLink =
  "touch-target inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink";

export function Footer() {
  const ui = useUI();

  return (
    <footer className="w-full border-t border-line bg-footer">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-display text-2xl text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-ink-muted">
            © 2026 · {profile.region} · Built with Next.js and Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <button type="button" onClick={() => ui.openOverlay({ kind: "resume" })} className={footerLink}>
            Resume
          </button>
          <button type="button" onClick={() => ui.openOverlay({ kind: "palette" })} className={footerLink}>
            Search <kbd className="font-mono text-[11px]">{ui.shortcutLabel}</kbd>
          </button>
          <button type="button" onClick={() => ui.openOverlay({ kind: "hci" })} className={footerLink}>
            HCI spec
          </button>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={footerLink}>
            GitHub ↗
          </a>
          <button type="button" onClick={ui.scrollToTop} className={footerLink}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
