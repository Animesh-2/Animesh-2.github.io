"use client";
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { experience, profile, projects, skills } from "@/data/portfolio";
import { Reveal, SectionTitle } from "./Reveal";
import { ScrollWords } from "./ScrollText";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}</span>;
}

function TiltPhoto() {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [12, -12]), { stiffness: 160, damping: 16 });
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 160, damping: 16 });
  return (
    <div
      className="group relative mx-auto w-full max-w-md [perspective:1000px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-gradient-to-br from-a1 via-a2 to-a3 opacity-80 blur-sm transition-all duration-500 group-hover:translate-x-7 group-hover:translate-y-7" style={{ transform: "translateZ(-40px)" }} />
        <Image
          src="/images/profile.jpg"
          alt="Animesh Singh"
          width={640}
          height={800}
          className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover object-top grayscale transition duration-700 group-hover:grayscale-0"
        />
        <span style={{ transform: "translateZ(70px)" }} className="absolute -right-4 bottom-10 rounded-2xl glass px-4 py-2 font-mono text-xs shadow-xl">
          📍 {profile.location.split(",")[0]}
        </span>
      </motion.div>
    </div>
  );
}

export function About() {
  const stats = [
    { label: "Projects built", value: <Counter to={projects.length} /> },
    { label: "Technologies", value: <Counter to={skills.length} /> },
    { label: "Cups of chai", value: "∞" },
    { label: "Bugs fixed at 2 AM", value: <Counter to={404} /> },
  ];
  return (
    <section id="about" className="relative py-28 lg:py-40">
      <div className="wrap">
        <SectionTitle num="01" eyebrow="about" title="A little about me" />
        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-24">
          <Reveal><TiltPhoto /></Reveal>
          <div>
            <ScrollWords text={profile.intro} className="text-[clamp(1.5rem,3vw,3rem)] font-semibold leading-[1.2] tracking-tight" />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">{profile.summary}</p>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                <MapPin size={15} className="text-a3" /> Based in {profile.location} · originally from {profile.hometown}
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4 xl:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="glass rounded-3xl p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-a1">
                    <div className="gradient-text text-5xl font-black">{s.value}</div>
                    <div className="mt-2 text-xs text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="glass mt-6 flex gap-4 rounded-3xl p-6 transition duration-300 hover:border-a1">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-a1 to-a2 text-white"><Briefcase size={20} /></span>
                <div>
                  <p className="font-mono text-xs text-muted">{experience.period}</p>
                  <p className="text-lg font-bold">{experience.title} <span className="text-a2">@ {experience.org}</span></p>
                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    {experience.points.map((t) => <li key={t} className="flex gap-2"><span className="text-a1">▸</span>{t}</li>)}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
