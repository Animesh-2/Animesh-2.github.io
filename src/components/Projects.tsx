"use client";
import { motion, useMotionValue, useScroll, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { useMedia } from "@/lib/pointer";
import { Github } from "./Brand";
import { SectionTitle } from "./Reveal";
import { Scramble } from "./ScrollText";

function Card({ p, n, big }: { p: Project; n: number; big?: boolean }) {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const bg = useMotionTemplate`radial-gradient(420px circle at ${useTransform(mx, (v) => v * 100)}% ${useTransform(my, (v) => v * 100)}%, color-mix(in srgb, var(--a1) 30%, transparent), transparent 70%)`;
  return (
    <article className={`shrink-0 [perspective:1200px] ${big ? "w-[min(58vw,100vh,60rem)]" : "w-full"}`}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}
        className="group relative h-full overflow-hidden rounded-[2rem] glass p-5"
      >
        <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100" />
        <span aria-hidden className="text-outline-soft pointer-events-none absolute right-6 top-2 z-10 text-8xl font-black leading-none">
          {String(n).padStart(2, "0")}
        </span>
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-line">
          <Image src={p.img} alt={p.title} width={p.w} height={p.h} className="aspect-[16/9] w-full object-cover object-top transition duration-700 group-hover:scale-110" />
          {big && p.points && (
            <div className="absolute inset-0 overflow-y-auto bg-[color-mix(in_srgb,var(--bg)_93%,transparent)] p-5 opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
              <p className="mb-2 font-mono text-xs text-a2">{"// what I built"}</p>
              <ul className="space-y-1.5 text-[13px] leading-snug text-muted">
                {p.points.map((t) => (
                  <li key={t} className="flex gap-2"><span className="text-a1">▸</span>{t}</li>
                ))}
              </ul>
            </div>
          )}
          {big && p.points && (
            <span className="pointer-events-none absolute bottom-2 left-2 rounded-full glass px-3 py-1 font-mono text-[11px] transition group-hover:opacity-0">hover for details ↗</span>
          )}
        </div>
        <div className="relative px-1 pb-1 pt-5" style={{ transform: "translateZ(30px)" }}>
          <h3 className="text-2xl font-black tracking-tight sm:text-3xl">{p.title}</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{p.desc}</p>
          {!big && p.points && (
            <ul className="mt-3 space-y-1 text-xs leading-snug text-muted">
              {p.points.slice(0, 3).map((t) => (
                <li key={t} className="flex gap-2"><span className="text-a1">▸</span>{t}</li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-a2">{s}</span>
            ))}
          </div>
          <div className="mt-5 flex gap-5 text-sm">
            <a href={p.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-muted transition hover:text-a1"><Github size={16} /> Code</a>
            <a href={p.live} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-muted transition hover:text-a2"><ExternalLink size={16} /> Live demo</a>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

/** Pinned section: vertical scroll drives a horizontal gallery. */
function Horizontal() {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  const maxX = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, maxX], ([p, m]: number[]) => -p * m);
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const t = track.current!;
    const measure = () => {
      const m = Math.max(0, t.scrollWidth - window.innerWidth);
      maxX.set(m);
      setH(m + window.innerHeight);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    addEventListener("resize", measure);
    return () => { ro.disconnect(); removeEventListener("resize", measure); };
  }, [maxX]);

  return (
    <div ref={ref} style={{ height: h || "400vh" }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max items-center gap-10 px-[clamp(1.25rem,4.5vw,5rem)] pt-10">
          <div className="w-[min(36vw,32rem)] shrink-0">
            <p className="font-mono text-sm text-a2">{"// 04. projects"}</p>
            <h2 className="mt-3 text-[clamp(2.5rem,6vw,6rem)] font-black leading-[0.95] tracking-tighter">
              <Scramble text="Things I've built" />
            </h2>
            <p className="mt-6 font-mono text-sm text-muted">keep scrolling → the gallery moves sideways</p>
          </div>
          {projects.map((p, i) => <Card key={p.title} p={p} n={i + 1} big />)}
          <div className="grid w-[30vw] shrink-0 place-items-center text-center">
            <p className="gradient-text text-5xl font-black">More on GitHub →</p>
          </div>
        </motion.div>
        <div className="absolute inset-x-0 bottom-8 px-[clamp(1.25rem,4.5vw,5rem)]">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-line">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gradient-to-r from-a1 via-a2 to-a3" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Stacked() {
  return (
    <div className="wrap py-24">
      <SectionTitle num="04" eyebrow="projects" title="Things I've built" />
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => <Card key={p.title} p={p} n={i + 1} />)}
      </div>
    </div>
  );
}

export function Projects() {
  const desktop = useMedia("(min-width: 1024px) and (min-height: 640px)");
  return <section id="projects" className="relative">{desktop ? <Horizontal /> : <Stacked />}</section>;
}
