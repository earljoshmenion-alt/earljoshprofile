"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectDemo } from "@/content/profile";
import { useUI } from "./ui-provider";

// Small, self-contained UI demos shown inside project cards.
// They illustrate each product's interface; they are not wired to real data.

const branches = {
  surigao: {
    label: "Surigao HQ",
    ticket: "#JS-SRG-412 • Logic Board Repair",
    status: "Status: INTAKE → CONSOLE → CONFIRMED",
  },
  siargao: {
    label: "Siargao Branch",
    ticket: "#JS-IAO-207 • Screen Replacement",
    status: "Status: INTAKE → CONSOLE",
  },
} as const;

type BranchKey = keyof typeof branches;

function ComegDemo() {
  const [branch, setBranch] = useState<BranchKey>("surigao");
  const current = branches[branch];

  return (
    <div className="space-y-3 rounded-xl border border-line bg-surface-alt p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-line bg-surface p-1" role="group" aria-label="Branch">
          {(Object.keys(branches) as BranchKey[]).map((key) => {
            const active = key === branch;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setBranch(key)}
                className={`touch-target rounded-md px-3 py-1.5 font-mono text-xs ${
                  active ? "bg-accent font-bold text-accent-ink" : "font-medium text-ink-muted hover:text-ink"
                }`}
              >
                {branches[key].label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[11px] font-semibold text-secondary">Live Console</span>
      </div>
      <div aria-live="polite" className="rounded-lg border border-line bg-surface p-3 font-mono text-xs">
        <div className="font-bold text-ink">{current.ticket}</div>
        <div className="mt-1 text-[11px] text-ink-muted">{current.status}</div>
      </div>
    </div>
  );
}

function TtsDemo() {
  const ui = useUI();
  const [speaking, setSpeaking] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const play = () => {
    if (speaking) return;
    setSpeaking(true);
    ui.toast("Voice cue queued: MENION, EARL JOSH G.");
    timer.current = window.setTimeout(() => setSpeaking(false), 2400);
  };

  const bars = [
    { height: "h-3", color: "bg-secondary", delay: "0ms" },
    { height: "h-5", color: "bg-accent", delay: "150ms" },
    { height: "h-2.5", color: "bg-secondary", delay: "300ms" },
  ];

  return (
    <div className="space-y-2.5 rounded-xl border border-line bg-surface-alt p-4">
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="font-semibold text-ink">ELEVENLABS VOICE QUEUE</span>
        <span
          aria-live="polite"
          className={`rounded px-2 py-0.5 text-[11px] font-bold ${
            speaking ? "bg-secondary-soft text-ink" : "bg-accent-soft text-ink"
          }`}
        >
          {speaking ? "SPEAKING" : "READY"}
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3 font-mono text-xs">
        <div className="min-w-0">
          <div className="truncate font-bold text-ink">MENION, EARL JOSH G.</div>
          <div className="mt-0.5 text-[11px] text-ink-muted">BS Information Systems • Queue #01</div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex h-5 items-end gap-1" aria-hidden="true">
            {bars.map((bar, i) => (
              <span
                key={i}
                style={{ animationDelay: bar.delay }}
                className={`w-1 rounded-full ${bar.height} ${bar.color} ${speaking ? "voice-bar-live" : ""}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={play}
            disabled={speaking}
            className="touch-target rounded-lg bg-secondary px-3 py-2 text-xs font-bold text-secondary-ink hover:opacity-90 disabled:opacity-60"
          >
            Test ▶
          </button>
        </div>
      </div>
    </div>
  );
}

const ehydroSteps = [
  { status: "Ready for Refill", action: "2 Jugs" },
  { status: "Order placed • 2 Jugs", action: "Dispatch" },
  { status: "Out for delivery", action: "Confirm" },
  { status: "Delivered • Paid on drop-off", action: "Reset" },
];

function EhydroDemo() {
  const [step, setStep] = useState(0);
  const current = ehydroSteps[step];

  return (
    <div className="rounded-xl border border-line bg-surface-alt p-4">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface p-3 font-mono text-xs">
        <div>
          <div className="font-bold text-ink">AquaPure Station • Kitcharao</div>
          <div aria-live="polite" className="mt-0.5 text-[11px] text-ink-muted">
            Status: {current.status}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % ehydroSteps.length)}
          className="touch-target rounded-lg bg-accent px-3.5 py-2 text-xs font-bold text-accent-ink hover:opacity-90"
        >
          {current.action}
        </button>
      </div>
    </div>
  );
}

export function ProjectDemoView({ demo }: { demo: ProjectDemo }) {
  switch (demo) {
    case "comeg":
      return <ComegDemo />;
    case "tts":
      return <TtsDemo />;
    case "ehydro":
      return <EhydroDemo />;
  }
}
