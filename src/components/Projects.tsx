"use client";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Github } from "./Brand";
import Image from "next/image";
import { useMemo, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { SectionTitle } from "./Reveal";

function Card({ p }: { p: Project }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const bg = useMotionTemplate`radial-gradient(320px circle at ${useTransform(mx, (v) => v * 100)}% ${useTransform(my, (v) => v * 100)}%, color-mix(in srgb, var(--a1) 28%, transparent), transparent 70%)`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.35 }}
      className="[perspective:1000px]"
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}
        className="group relative h-full overflow-hidden rounded-3xl glass p-4"
      >
        <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100" />
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-line">
          <Image src={p.img} alt={p.title} width={p.w} height={p.h} className="aspect-[16/9] w-full object-cover object-top transition duration-700 group-hover:scale-110" />
        </div>
        <div className="relative px-1 pb-1 pt-4" style={{ transform: "translateZ(30px)" }}>
          <h3 className="text-xl font-bold">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-a2">{s}</span>
            ))}
          </div>
          <div className="mt-5 flex gap-4 text-sm">
            <a href={p.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-muted transition hover:text-a1"><Github size={16} /> Code</a>
            <a href={p.live} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-muted transition hover:text-a2"><ExternalLink size={16} /> Live demo</a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Projects() {
  const tags = useMemo(() => ["All", ...Array.from(new Set(projects.flatMap((p) => p.stack))).filter((t) => ["React", "Node", "Express", "MongoDB", "JavaScript"].includes(t))], []);
  const [tag, setTag] = useState("All");
  const shown = projects.filter((p) => tag === "All" || p.stack.includes(tag));

  return (
    <section id="projects" className="px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="03. projects" title="Things I've built" />
        <div className="mb-10 flex flex-wrap gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                tag === t ? "bg-gradient-to-r from-a1 to-a2 text-white" : "glass text-muted hover:text-fg"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => <Card key={p.title} p={p} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
