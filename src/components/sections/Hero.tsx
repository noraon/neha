"use client";

import { profile } from "@/data/profile";
import { Reveal } from "@/components/animation/Reveal";

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center px-6 py-24 md:py-32">
      <div className="mx-auto w-full max-w-2xl text-center">
        <Reveal>
          <p className="mb-4 text-sm tracking-widest uppercase text-muted">
            {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="font-heading text-5xl font-semibold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted md:text-xl">
            {profile.headline}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background transition-opacity hover:opacity-80"
            >
              LinkedIn
            </a>
            <a
              href="#experience"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border px-8 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
            >
              View Experience
            </a>
          </div>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
