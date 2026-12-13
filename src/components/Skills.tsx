"use client";
import { moreSkills, skills, softSkills } from "@/data/portfolio";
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
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="mb-3 font-mono text-xs text-a2">{"// also comfortable with"}</p>
                <div className="flex flex-wrap gap-2">
                  {moreSkills.map((s) => (
                    <span key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted transition hover:border-a1 hover:text-fg">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 font-mono text-xs text-a3">{"// soft skills"}</p>
                <div className="flex flex-wrap gap-2">
                  {softSkills.map((s) => (
                    <span key={s} className="rounded-full bg-gradient-to-r from-a1/20 to-a3/20 px-3 py-1 text-sm">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
