"use client";

import Image from "next/image";
import portrait from "@/assets/portrait.jpeg";
import { profile } from "@/content/profile";
import { useUI } from "./ui-provider";

const textLink =
  "inline-block py-2.5 text-base text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent";

export function Hero() {
  const ui = useUI();

  return (
    <section id="top" aria-labelledby="hero-heading" className="overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:pt-0">
        <div className="flex flex-col justify-center lg:col-span-7 lg:py-24">
          <p className="rise flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5 text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Open to work
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              /
            </span>
            <span className="basis-full sm:basis-auto">Web Developer · Information Systems · {profile.region}</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-[clamp(3.75rem,10.5vw,9.5rem)] leading-[0.88] tracking-[-0.02em] text-ink"
          >
            <span className="rise block" style={{ animationDelay: "80ms" }}>
              Earl Josh
            </span>
            <span className="rise block" style={{ animationDelay: "160ms" }}>
              <em className="text-ink-muted">G.</em> Menion
            </span>
          </h1>

          <p
            className="rise mt-8 max-w-xl text-xl leading-snug font-medium tracking-[-0.01em] text-ink sm:text-2xl"
            style={{ animationDelay: "260ms" }}
          >
            Web developer who builds fast, accessible sites and practical web systems.
          </p>

          <p className="rise mt-5 max-w-[58ch] text-base leading-relaxed text-ink-muted" style={{ animationDelay: "320ms" }}>
            I’m an Information Systems graduate from Caraga State University and former Center for Human Computer
            Interaction intern based in Agusan Del Norte. I specialize in building responsive web applications with{" "}
            <span className="text-ink">React, Vue, Python, and Supabase</span>. My focus is turning complex operational
            workflows into clean, user-friendly interfaces.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-3" style={{ animationDelay: "400ms" }}>
            <a
              href="#projects"
              className="touch-target inline-flex items-center gap-2 rounded-full bg-accent px-6 text-base font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              View work <span aria-hidden="true">↓</span>
            </a>
            <a href="#contact" className={textLink}>
              Contact <span aria-hidden="true">→</span>
            </a>
            <button type="button" onClick={() => ui.openOverlay({ kind: "resume" })} className={textLink}>
              Resume <span aria-hidden="true">↗</span>
            </button>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={textLink}>
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Portrait: full-bleed on phones, runs off the right edge on desktop */}
        <figure className="settle relative -mx-4 sm:-mx-6 lg:col-span-5 lg:mx-0 bleed-right">
          <div className="relative aspect-[4/5] w-full bg-surface-alt sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[640px]">
            <Image
              src={portrait}
              alt={`${profile.name}, web developer working on a laptop`}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[center_18%]"
            />
          </div>
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pt-16 pb-5 font-mono text-xs text-white/85">
            BS Information Systems, Caraga State University · 2022–2026
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
