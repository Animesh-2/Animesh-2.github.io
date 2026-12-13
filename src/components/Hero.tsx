"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Github, Linkedin } from "./Brand";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { emit } from "@/lib/fx";

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, i = 0, del = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let delay = del ? 35 : 80;
      if (!del && i === word.length) { del = true; delay = 1400; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 300; }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

function TiltPhoto() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 15 });
  return (
    <div
      className="relative mx-auto w-64 sm:w-80 [perspective:900px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      <div className="absolute -inset-6 -z-10 animate-[blob_9s_ease-in-out_infinite] bg-gradient-to-br from-a1 via-a2 to-a3 opacity-50 blur-2xl" />
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
        <div className="animate-[float_6s_ease-in-out_infinite]">
          <Image
            src="/images/myPic.jpg"
            alt="Animesh Singh"
            width={640}
            height={760}
            priority
            className="aspect-[4/5] w-full rounded-[2rem] object-cover ring-1 ring-line"
          />
          {["React", "Node", "MongoDB"].map((t, i) => (
            <span
              key={t}
              style={{ transform: "translateZ(60px)", top: `${12 + i * 28}%`, [i % 2 ? "left" : "right"]: "-2.2rem" }}
              className="absolute rounded-full glass px-3 py-1 font-mono text-xs shadow-lg"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const text = useTyping(profile.roles);
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-a2">
            Hi, my name is
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl"
          >
            <span className="gradient-text">Animesh</span>
            <br />
            Singh<span className="text-a3">.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 h-9 font-mono text-xl text-muted sm:text-2xl"
          >
            I&apos;m a <span className="caret text-fg">{text}</span>
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-4 max-w-xl leading-relaxed text-muted"
          >
            I build fast, polished web apps, from pixel-perfect interfaces to real-time backends.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a href="#projects" className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-a1 to-a2 px-6 py-3 font-medium text-white shadow-lg shadow-a1/30">
                See my work <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <button onClick={() => emit("confetti")} className="rounded-full glass px-6 py-3 font-medium transition hover:text-a2">
                🎉 Surprise me
              </button>
            </Magnetic>
            <div className="flex gap-2">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full glass transition hover:-translate-y-1 hover:text-a1"><Github size={18} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full glass transition hover:-translate-y-1 hover:text-a2"><Linkedin size={18} /></a>
            </div>
          </motion.div>
          <p className="mt-8 font-mono text-xs text-muted">
            psst… press <kbd className="rounded border border-line px-1.5 py-0.5">Ctrl</kbd> + <kbd className="rounded border border-line px-1.5 py-0.5">K</kbd> for a secret menu
          </p>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
          <TiltPhoto />
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted md:block">
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
