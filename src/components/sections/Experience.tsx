"use client";

import { experience } from "@/data/profile";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/Reveal";

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Experience
          </h2>
        </Reveal>

        <StaggerContainer className="mt-12 space-y-0" stagger={0.12}>
          {experience.map((exp, i) => (
            <StaggerItem key={i}>
              <div className="group relative border-l border-border pl-8 pb-12 last:pb-0">
                <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border-2 border-foreground bg-background transition-colors group-hover:bg-foreground" />

                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <p className="text-muted">
                      {exp.company}
                      <span className="mx-1.5 text-border">·</span>
                      {exp.type}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm text-muted">{exp.period}</p>
                </div>

                <p className="mt-1 text-sm text-muted">{exp.location}</p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {exp.description}
                </p>

                <ul className="mt-3 space-y-2">
                  {exp.responsibilities.map((item, j) => (
                    <li
                      key={j}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-border" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
