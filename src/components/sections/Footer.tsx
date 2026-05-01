"use client";

import { profile } from "@/data/profile";
import { Reveal } from "@/components/animation/Reveal";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Get in Touch
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-4 text-muted">
            Open to connecting about engineering, opportunities, or
            collaboration.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background transition-opacity hover:opacity-80"
            >
              Connect on LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-16 text-xs text-muted">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
