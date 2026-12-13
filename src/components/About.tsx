"use client";
import { animate, useInView } from "framer-motion";
import { MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile, projects, skills } from "@/data/portfolio";
import { Reveal, SectionTitle } from "./Reveal";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}</span>;
}

export function About() {
  const stats = [
    { label: "Projects built", value: <Counter to={projects.length} /> },
    { label: "Technologies", value: <Counter to={skills.length} /> },
    { label: "Cups of chai", value: "∞" },
    { label: "Bugs fixed at 2 AM", value: <Counter to={404} /> },
  ];
  return (
    <section id="about" className="relative px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="01. about" title="A little about me" />
        <div className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
          <Reveal>
            <div className="group relative mx-auto w-56 sm:w-64">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-gradient-to-br from-a1 to-a3 opacity-70 transition group-hover:translate-x-5 group-hover:translate-y-5" />
              <Image
                src="/images/myPic.jpg"
                alt="Animesh Singh"
                width={500}
                height={600}
                className="relative aspect-[4/5] rounded-3xl object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">{profile.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">
              I love turning ideas into products people enjoy using, whether that&apos;s a real-time chat app, an
              e-commerce flow, or a pixel-perfect clone to sharpen my craft.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin size={15} className="text-a3" /> Based in {profile.location}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-2xl p-4 text-center transition hover:-translate-y-1">
                  <div className="gradient-text text-3xl font-extrabold">{s.value}</div>
                  <div className="mt-1 text-xs text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
