"use client";

import type { FormEvent } from "react";
import { profile } from "@/content/profile";
import { Reveal } from "./reveal";
import { useUI } from "./ui-provider";

const field =
  "w-full rounded-lg border border-line-strong bg-surface px-3.5 py-3 text-base text-ink placeholder:text-ink-muted";
const textLink =
  "inline-block py-2.5 text-base text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent";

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
    <section id="contact" aria-labelledby="contact-heading">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-4 py-20 sm:px-6 sm:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2
            id="contact-heading"
            className="font-display text-[clamp(3.25rem,7vw,6rem)] leading-[0.92] tracking-[-0.02em] text-ink"
          >
            Let’s work <em>together</em>.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
            I’m actively looking for Frontend, Full-Stack, or UI/UX opportunities. Reach out directly or send a quick
            note.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-flex items-baseline gap-3 font-display text-3xl break-all text-ink underline decoration-line-strong decoration-1 underline-offset-[10px] transition-colors hover:decoration-accent sm:text-4xl"
          >
            {profile.email}
            <span aria-hidden="true" className="font-sans text-xl">
              ↗
            </span>
          </a>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
            <button type="button" onClick={() => ui.copy(profile.email, "Email address")} className={textLink}>
              Copy email
            </button>
            <button type="button" onClick={() => ui.copy(profile.phone, "Phone number")} className={textLink}>
              {profile.phone} <span className="text-sm text-ink-muted">(copy)</span>
            </button>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={textLink}>
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <button type="button" onClick={() => ui.openOverlay({ kind: "resume" })} className={textLink}>
              Resume / CV <span aria-hidden="true">↗</span>
            </button>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5 lg:col-start-8" delay={100}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <h3 className="border-b border-line pb-3 text-base font-semibold text-ink">Or send a quick note</h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm text-ink-muted">
                  Your name
                </label>
                <input id="contact-name" name="name" type="text" required autoComplete="name" placeholder="Jane Doe" className={field} />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm text-ink-muted">
                  Your email
                </label>
                <input id="contact-email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={field} />
              </div>
            </div>

            <div>
              <label htmlFor="contact-msg" className="mb-1.5 block text-sm text-ink-muted">
                Message
              </label>
              <textarea
                id="contact-msg"
                name="message"
                rows={4}
                required
                placeholder="Hi Earl, we'd love to chat about a Web Developer role..."
                className={field}
              />
            </div>

            <button
              type="submit"
              className="touch-target inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              Compose email <span aria-hidden="true">→</span>
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
