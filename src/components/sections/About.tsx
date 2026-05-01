"use client";

import { profile } from "@/data/profile";
import { Reveal } from "@/components/animation/Reveal";

export function About() {
  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            About
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {profile.summary}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
