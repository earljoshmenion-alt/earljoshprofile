"use client";

import Image from "next/image";
import portrait from "@/assets/portrait.jpeg";
import { profile } from "@/content/profile";
import { useUI } from "./ui-provider";

export function Hero() {
  const ui = useUI();

  return (
    <section id="top" aria-labelledby="hero-heading" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Name, headline, bio, CTAs */}
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-ink">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Available for Web Developer &amp; UI/UX Roles</span>
            </div>

            <div className="space-y-3">
              <h1
                id="hero-heading"
                className="font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-ink sm:text-6xl lg:text-[62px]"
              >
                {profile.name}
              </h1>
              <p className="font-display text-xl font-semibold tracking-[-0.01em] text-secondary sm:text-2xl">
                Web developer who builds fast, accessible sites and practical web systems.
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              I’m an Information Systems graduate from Caraga State University and former Center for Human
              Computer Interaction intern based in Agusan Del Norte. I specialize in building responsive web
              applications with <strong className="font-semibold text-ink">React, Vue, Python, and Supabase</strong>.
              My focus is turning complex operational workflows into clean, user-friendly interfaces.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="touch-target inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-ink shadow-sm transition-opacity hover:opacity-90"
              >
                <span>View my work</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#contact"
                className="touch-target inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
              >
                <span>Contact me</span>
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                onClick={() => ui.openOverlay({ kind: "resume" })}
                className="touch-target inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface-alt px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-secondary"
              >
                <span>Resume / CV</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          {/* Portrait + quick profile */}
          <div className="lg:col-span-5">
            <div className="bento-card space-y-4 p-5 sm:p-6">
              <div className="relative h-72 w-full overflow-hidden rounded-xl border border-line-strong bg-surface-alt sm:h-80">
                <Image
                  src={portrait}
                  alt={`${profile.name}, web developer working on a laptop`}
                  fill
                  preload
                  placeholder="blur"
                  sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
                  className="object-cover object-[center_18%]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-10">
                  <div className="font-display text-lg leading-tight font-bold text-white">{profile.name}</div>
                  <div className="mt-0.5 text-xs font-medium text-[#00E5FF]">{profile.degree}</div>
                </div>
              </div>

              <dl className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-alt p-3">
                  <dt className="font-medium text-ink-muted">Core Stack</dt>
                  <dd className="text-right font-semibold text-ink">React • Vue • Python • SQL</dd>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-alt p-3">
                  <dt className="font-medium text-ink-muted">Internship</dt>
                  <dd className="text-right font-semibold text-ink">Center for HCI (Butuan)</dd>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-alt p-3">
                  <dt className="font-medium text-ink-muted">GitHub</dt>
                  <dd>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink underline decoration-accent underline-offset-4 hover:text-secondary"
                    >
                      @{profile.githubHandle} ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
