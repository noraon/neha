"use client";

import { skills } from "@/data/profile";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/Reveal";

export function Skills() {
  return (
    <section id="skills" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Skills
          </h2>
        </Reveal>

        <StaggerContainer
          className="mt-10 flex flex-wrap gap-3"
          stagger={0.06}
        >
          {skills.map((skill) => (
            <StaggerItem key={skill}>
              <span className="inline-block rounded-full border border-border px-5 py-2 text-sm font-medium transition-colors hover:bg-foreground hover:text-background">
                {skill}
              </span>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
