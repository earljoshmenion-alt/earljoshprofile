"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { profile, projects } from "@/content/profile";
import { useUI } from "./ui-provider";

const escButton =
  "touch-target rounded-xl border border-line bg-surface-alt px-3 py-2 font-mono text-xs font-bold text-ink hover:border-accent";

function Backdrop({ onClose }: { onClose: () => void }) {
  return <div aria-hidden="true" onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm" />;
}

function Dialog({
  id,
  labelledBy,
  onClose,
  children,
}: {
  id?: string;
  labelledBy: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div id={id} role="dialog" aria-modal="true" aria-labelledby={labelledBy} className="fixed inset-0 z-50">
      <Backdrop onClose={onClose} />
      {children}
    </div>
  );
}

/* ----------------------------- Command palette ---------------------------- */

type Command = { label: string; meta: string; run: () => void };

function CommandPalette() {
  const ui = useUI();
  const [query, setQuery] = useState("");

  // Navigation/actions close the palette first; commands that open another
  // overlay replace it directly so focus still returns to the original trigger.
  const go = (id: string) => () => {
    ui.closeOverlay();
    ui.navigate(id);
  };
  const thenClose = (fn: () => void) => () => {
    ui.closeOverlay();
    fn();
  };

  const commands: Command[] = [
    { label: "Go to: Shipped across Caraga (map)", meta: "Section", run: go("map") },
    { label: "Go to: Selected Work", meta: "Section", run: go("projects") },
    { label: "Go to: Skills", meta: "Section", run: go("skills") },
    { label: "Go to: Experience & Education", meta: "Section", run: go("experience") },
    { label: "Go to: About Me", meta: "Section", run: go("about") },
    { label: "Go to: Contact", meta: "Section", run: go("contact") },
    { label: "Extra: View / Print ATS Resume (CV)", meta: "PDF Ready", run: () => ui.openOverlay({ kind: "resume" }) },
    { label: "Action: Toggle Light / Dark Theme", meta: "Accessibility", run: thenClose(ui.toggleTheme) },
    { label: "Action: Toggle Reduced Motion", meta: "Accessibility", run: thenClose(ui.toggleReducedMotion) },
    { label: "Action: Open HCI & WCAG 2.2 AA Design Spec", meta: "Audit", run: () => ui.openOverlay({ kind: "hci" }) },
    {
      label: `Action: Copy Email (${profile.email})`,
      meta: "Clipboard",
      run: thenClose(() => ui.copy(profile.email, "Email address")),
    },
    {
      label: `External: Open GitHub (github.com/${profile.githubHandle})`,
      meta: "New Tab",
      run: thenClose(() => window.open(profile.github, "_blank", "noopener,noreferrer")),
    },
  ];

  const q = query.trim().toLowerCase();
  const results = commands.filter((c) => c.label.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q));

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && results[0]) {
      event.preventDefault();
      results[0].run();
    }
  };

  return (
    <Dialog labelledBy="command-palette-label" onClose={ui.closeOverlay}>
      <div className="fixed inset-x-4 top-16 mx-auto max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl sm:top-24">
        <div className="flex items-center gap-3 border-b border-line p-3.5">
          <span className="rounded bg-accent-soft px-2 py-1 font-mono text-xs font-bold text-accent">&gt;_</span>
          <label id="command-palette-label" htmlFor="command-search" className="sr-only">
            Search navigation, projects, and actions
          </label>
          <input
            id="command-search"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Type a section, project, or action..."
            className="flex-1 border-0 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button type="button" onClick={ui.closeOverlay} className="touch-target rounded-lg border border-line bg-surface-alt px-2.5 py-1.5 font-mono text-xs font-bold text-ink">
            ESC
          </button>
        </div>
        <ul className="max-h-80 space-y-1 overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="px-4 py-6 text-center text-xs text-ink-muted">No matching commands found.</li>
          ) : (
            results.map((command) => (
              <li key={command.label}>
                <button
                  type="button"
                  onClick={command.run}
                  className="touch-target flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-surface-alt focus-visible:bg-surface-alt"
                >
                  <span className="text-xs font-medium text-ink sm:text-sm">{command.label}</span>
                  <span className="shrink-0 font-mono text-[11px] text-ink-muted">{command.meta}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </Dialog>
  );
}

/* ------------------------------- HCI spec ------------------------------- */

function HciModal() {
  const ui = useUI();
  return (
    <Dialog labelledBy="hci-modal-title" onClose={ui.closeOverlay}>
      <div className="fixed inset-x-4 top-12 mx-auto max-w-xl space-y-5 rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl sm:top-20 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-secondary">HUMAN-COMPUTER INTERACTION AUDIT</p>
            <h2 id="hci-modal-title" className="mt-1 font-display text-3xl font-normal text-ink">
              Usability &amp; WCAG 2.2 AA+ Spec
            </h2>
          </div>
          <button type="button" autoFocus onClick={ui.closeOverlay} aria-label="Close HCI specification" className={escButton}>
            ESC
          </button>
        </div>
        <ul className="space-y-3 text-sm text-ink-muted">
          <li className="rounded-xl border border-line bg-surface-alt p-3">
            <strong className="text-ink">1. Fitts’s Law Touch Targets:</strong> Every interactive button, link, and
            control enforces a minimum <code className="font-mono text-xs text-secondary">44×44px</code> hit area.
          </li>
          <li className="rounded-xl border border-line bg-surface-alt p-3">
            <strong className="text-ink">2. User Control &amp; Freedom:</strong> Includes Dark / High-Contrast Light
            theme switching, Reduced Motion toggle, and a <kbd className="font-mono text-xs">Ctrl+K</kbd> Command
            Palette.
          </li>
          <li className="rounded-xl border border-line bg-surface-alt p-3">
            <strong className="text-ink">3. Visibility of System Status:</strong> Real-time scroll-spy navigation,
            reading progress bar, live project counter, and ARIA-live toast feedback.
          </li>
        </ul>
      </div>
    </Dialog>
  );
}

/* ------------------------------ Resume / CV ------------------------------ */

function ResumeModal() {
  const ui = useUI();
  return (
    <Dialog id="resume-modal" labelledBy="resume-modal-title" onClose={ui.closeOverlay}>
      <div className="fixed inset-x-4 top-8 mx-auto max-h-[88vh] max-w-2xl space-y-5 overflow-y-auto rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl sm:top-14 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-secondary">ATS-FRIENDLY CURRICULUM VITAE</p>
            <h2 id="resume-modal-title" className="mt-1 font-display text-3xl font-normal text-ink">
              {profile.name}
            </h2>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              {profile.email} • {profile.phone} • {profile.hometown}
            </p>
          </div>
          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="touch-target rounded-xl bg-accent px-3.5 py-2 font-mono text-xs font-bold whitespace-nowrap text-accent-ink hover:opacity-90"
            >
              Print / Save PDF
            </button>
            <button type="button" autoFocus onClick={ui.closeOverlay} aria-label="Close resume" className={escButton}>
              ESC
            </button>
          </div>
        </div>

        <div className="space-y-4 text-sm text-ink-muted">
          <div>
            <h3 className="mb-1 font-mono text-xs font-bold tracking-wider text-ink uppercase">Profile</h3>
            <p>
              Fresh Information Systems graduate seeking a Web Developer position. Proficient in building responsive,
              user-friendly web applications using React.js, Vue.js, JavaScript, HTML5, CSS3, and Tailwind CSS.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-mono text-xs font-bold tracking-wider text-ink uppercase">Education</h3>
            <p>
              <strong className="text-ink">Bachelor of Science in Information Systems</strong> — Caraga State University
              (2022–2026)
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-mono text-xs font-bold tracking-wider text-ink uppercase">Experience</h3>
            <p>
              <strong className="text-ink">OJT Intern</strong> — Center for Human Computer Interaction, Ampayon, Butuan
              City (Jan 2026 – Jun 2026)
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Developed Text-to-Speech Graduation App using ElevenLabs Voice Model, React, and Python.</li>
              <li>
                Collaborated with MIS stakeholders on UX/UI, conducted manual QA testing, and served as Graduation
                Technical Staff.
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-1 font-mono text-xs font-bold tracking-wider text-ink uppercase">Projects</h3>
            <p>
              <strong className="text-ink">E-HYDRO:</strong> Web-based water refilling station platform built with
              Vue.js, Vuetify, and relational database integration.
            </p>
            <p className="mt-1">
              <strong className="text-ink">Comeg Work Station:</strong> Multi-tenant CRM and job-sheet tracking system
              built with Supabase, SQL, and Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

/* --------------------------- Case study drawer --------------------------- */

function CaseStudyDrawer({ projectId }: { projectId: string }) {
  const ui = useUI();
  const withStudies = projects.filter((p) => p.caseStudy);
  const index = withStudies.findIndex((p) => p.id === projectId);
  const project = withStudies[index];
  if (!project?.caseStudy) return null;

  const step = (delta: number) => {
    const next = withStudies[(index + delta + withStudies.length) % withStudies.length];
    ui.openOverlay({ kind: "case", id: next.id });
  };
  const counter = `${String(index + 1).padStart(2, "0")} / ${String(withStudies.length).padStart(2, "0")}`;

  return (
    <Dialog labelledBy="drawer-title" onClose={ui.closeOverlay}>
      <aside className="fixed inset-y-0 right-0 flex w-full max-w-2xl flex-col border-l border-line-strong bg-surface shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md border border-accent/30 bg-accent-soft px-2.5 py-1 font-mono text-xs font-bold text-ink">
              {project.category}
            </span>
            <span className="font-mono text-xs text-ink-muted">{counter}</span>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => step(-1)} aria-label="Previous project" className={escButton}>
              ← Prev
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next project" className={escButton}>
              Next →
            </button>
            <button type="button" autoFocus onClick={ui.closeOverlay} aria-label="Close case study" className={escButton}>
              ESC
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6 sm:p-8">
          <h2 id="drawer-title" className="font-display text-3xl font-normal text-ink sm:text-3xl">
            {project.title}
          </h2>
          <div className="space-y-5 text-sm leading-relaxed text-ink-muted">
            {project.caseStudy.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="mb-1 font-mono text-[11px] font-bold tracking-wider text-secondary uppercase">
                  {section.heading}
                </h3>
                <p>{section.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface-alt px-6 py-4">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-mono text-xs font-bold text-accent-ink hover:opacity-90"
          >
            <span>View on GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={ui.closeOverlay}
            className="touch-target rounded-xl border border-line bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-ink hover:border-accent"
          >
            Close Drawer
          </button>
        </div>
      </aside>
    </Dialog>
  );
}

/* -------------------------------- Mount -------------------------------- */

export function Overlays() {
  const { overlay } = useUI();
  if (!overlay) return null;

  switch (overlay.kind) {
    case "palette":
      return <CommandPalette />;
    case "hci":
      return <HciModal />;
    case "resume":
      return <ResumeModal />;
    case "case":
      return <CaseStudyDrawer key={overlay.id} projectId={overlay.id} />;
  }
}
