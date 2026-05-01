"use client";

import { education } from "@/data/profile";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/Reveal";

export function Education() {
  return (
    <section id="education" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Education
          </h2>
        </Reveal>

        <StaggerContainer className="mt-12 space-y-10" stagger={0.15}>
          {education.map((edu, i) => (
            <StaggerItem key={i}>
              <div>
                <h3 className="text-lg font-semibold">{edu.school}</h3>
                <p className="mt-1 text-muted">{edu.degree}</p>
                {edu.period && (
                  <p className="mt-1 text-sm text-muted">{edu.period}</p>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
