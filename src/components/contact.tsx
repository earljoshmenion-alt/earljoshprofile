"use client";

import type { FormEvent } from "react";
import { profile } from "@/content/profile";
import { useUI } from "./ui-provider";

const field =
  "w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted";

export function Contact() {
  const ui = useUI();

  // No backend: composes an email in the visitor's mail client.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    ui.toast("Opening email client...");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="bento-card p-6 sm:p-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Direct links + printable CV */}
            <div className="space-y-5 lg:col-span-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wider text-secondary uppercase">05 • Contact</p>
                <h2 id="contact-heading" className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
                  Let’s work together.
                </h2>
                <p className="text-sm text-ink-muted sm:text-base">
                  I’m actively looking for Frontend, Full-Stack, or UI/UX opportunities. Reach out directly or send a
                  quick note.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                  <a
                    href={`mailto:${profile.email}`}
                    className="touch-target inline-flex items-center justify-between rounded-xl bg-accent px-4 py-3 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90 sm:col-span-8 sm:text-sm"
                  >
                    <span className="truncate">{profile.email}</span>
                    <span aria-hidden="true" className="ml-2 shrink-0">
                      ↗
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => ui.copy(profile.email, "Email address")}
                    className="touch-target inline-flex items-center justify-center rounded-xl border border-line bg-surface-alt px-3 py-3 text-xs font-semibold text-ink transition-colors hover:border-accent sm:col-span-4"
                  >
                    Copy Email
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => ui.copy(profile.phone, "Phone number")}
                  className="touch-target inline-flex w-full items-center justify-between rounded-xl border border-line bg-surface-alt px-4 py-3 text-xs font-medium text-ink transition-colors hover:border-accent sm:text-sm"
                >
                  <span>{profile.phone}</span>
                  <span className="text-xs text-ink-muted">Copy Phone</span>
                </button>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target inline-flex items-center justify-between rounded-xl border border-line bg-surface-alt px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-accent"
                  >
                    <span>GitHub</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => ui.openOverlay({ kind: "resume" })}
                    className="touch-target inline-flex items-center justify-between rounded-xl border border-line bg-surface-alt px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-secondary"
                  >
                    <span>Download / Print CV</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick message form */}
            <div className="rounded-2xl border border-line bg-surface-alt p-5 sm:p-6 lg:col-span-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="font-display text-sm font-bold text-ink">Send a Quick Note</div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-ink-muted">
                      Your Name
                    </label>
                    <input id="contact-name" name="name" type="text" required autoComplete="name" placeholder="Jane Doe" className={`${field} min-h-[44px]`} />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-ink-muted">
                      Your Email
                    </label>
                    <input id="contact-email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={`${field} min-h-[44px]`} />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="mb-1.5 block text-xs font-medium text-ink-muted">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    name="message"
                    rows={3}
                    required
                    placeholder="Hi Earl, we'd love to chat about a Web Developer role..."
                    className={field}
                  />
                </div>

                <button
                  type="submit"
                  className="touch-target inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90 sm:text-sm"
                >
                  <span>Compose Email</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
