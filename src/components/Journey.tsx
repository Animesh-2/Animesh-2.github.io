"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { certificate, journey } from "@/data/portfolio";
import { Reveal, SectionTitle } from "./Reveal";

/** Timeline of work + education. The center line draws itself as you scroll. */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end 0.7"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="journey" className="relative py-28 lg:py-40">
      <div className="wrap">
        <SectionTitle num="03" eyebrow="journey" title="Work & education" />

        <div ref={ref} className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-line lg:left-1/2" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-4 top-0 w-[3px] origin-top -translate-x-px rounded-full bg-gradient-to-b from-a1 via-a2 to-a3 lg:left-1/2" />

          <ol className="space-y-12 lg:space-y-20">
            {journey.map((j, i) => {
              const left = i % 2 === 0;
              const Icon = j.kind === "work" ? Briefcase : GraduationCap;
              return (
                <li key={j.title} className="relative grid pl-12 lg:grid-cols-2 lg:gap-24 lg:pl-0">
                  <span className="absolute left-4 top-6 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border-2 border-a2 bg-bg text-a2 shadow-[0_0_24px] shadow-a2/40 lg:left-1/2">
                    <Icon size={18} />
                  </span>
                  <motion.div
                    initial={{ opacity: 0, x: left ? -70 : 70, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`glass rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-a1 sm:p-8 ${left ? "lg:col-start-1" : "lg:col-start-2"}`}
                  >
                    <span className={`rounded-full px-3 py-1 font-mono text-xs ${j.kind === "work" ? "bg-a1/20 text-a1" : "bg-a2/20 text-a2"}`}>
                      {j.kind === "work" ? "Work experience" : "Education"}
                    </span>
                    <p className="mt-4 font-mono text-sm text-muted">{j.period}</p>
                    <h3 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{j.title}</h3>
                    <p className="mt-1 text-a2">{j.org}</p>
                    {j.points && (
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted sm:text-base">
                        {j.points.map((t) => (
                          <li key={t} className="flex gap-2"><span className="text-a1">▸</span>{t}</li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-16 flex justify-center">
          <div className="flex items-center gap-4 rounded-full glass px-6 py-4 transition hover:-translate-y-1 hover:border-a3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-a1 to-a3 text-white">
              <Award size={22} />
            </span>
            <span>
              <span className="block font-mono text-xs text-muted">Certificate</span>
              <span className="font-semibold">{certificate.title}</span>
              <span className="text-muted"> · {certificate.issuer}</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
