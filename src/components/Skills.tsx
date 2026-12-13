"use client";
import { skills } from "@/data/portfolio";
import { Reveal, SectionTitle } from "./Reveal";
import { TechSphere } from "./TechSphere";

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28 lg:py-40">
      <div className="wrap">
        <SectionTitle num="02" eyebrow="skills" title="My toolbox" />
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <TechSphere />
            <p className="mt-2 text-center font-mono text-xs text-muted">↑ move your mouse (or finger) over the globe to steer it</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[clamp(1.25rem,2.2vw,2rem)] font-semibold leading-snug tracking-tight">
              Front-end with <span className="text-a2">HTML, CSS, JavaScript &amp; React</span>. Back-end with{" "}
              <span className="text-a1">Node.js, Express &amp; MongoDB</span>. Plus Java for the fundamentals.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {skills.map((s) => (
                <span
                  key={s.name}
                  className="rounded-full glass px-5 py-2.5 font-mono text-sm transition duration-300 hover:-translate-y-1 hover:border-a2 hover:text-a2"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
