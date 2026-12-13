"use client";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile } from "@/data/portfolio";
import { INTRO, emit } from "@/lib/fx";
import { Github, Linkedin } from "./Brand";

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
    t = setTimeout(tick, INTRO * 1000 + 400);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Burning the midnight oil";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 21) return "Good evening";
  return "Night owl detected 🦉";
}
const noop = () => () => {};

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

const GlassHero = dynamic(() => import("./GlassHero"), { ssr: false });

let webglOk: boolean | undefined;
function canWebGL() {
  if (webglOk !== undefined) return webglOk;
  try {
    const c = document.createElement("canvas");
    webglOk = !!(c.getContext("webgl2") || c.getContext("webgl")) && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    webglOk = false;
  }
  return webglOk;
}

export function Hero() {
  const text = useTyping(profile.roles);
  const hello = useSyncExternalStore(noop, greeting, () => "Hi");
  const has3D = useSyncExternalStore(noop, canWebGL, () => true);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} id="home" className="noise relative min-h-screen overflow-hidden">
      <h1 className="sr-only">Animesh Singh: I build web apps that feel alive</h1>

      {has3D ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: INTRO - 0.3, duration: 1 }} className="absolute inset-0 -z-0">
          <GlassHero />
        </motion.div>
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <p aria-hidden className="text-center text-[clamp(2.6rem,8vw,8rem)] font-semibold leading-[0.98] tracking-[-0.055em]">I build web apps<br />that feel alive.</p>
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg to-transparent" />

      <motion.div style={{ y, opacity: fade }} className="wrap relative z-10 flex min-h-screen flex-col justify-end pb-10 pt-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: INTRO + 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-line">
                <Image src="/images/profile.jpg" alt="Animesh Singh" fill priority sizes="44px" className="object-cover object-[50%_20%] grayscale" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{hello}, I&apos;m <span className="text-fg">Animesh Singh</span></span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: INTRO + 0.75 }}
              className="mt-5 h-9 font-mono text-xl text-fg sm:text-2xl"
            >
              <span className="text-a1">/</span> <span className="caret">{text}</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: INTRO + 0.9 }}
              className="mt-2 text-base leading-relaxed text-muted sm:text-lg"
            >
              Pixel-perfect interfaces, real-time backends, and AI in the loop. Fast to load, polished to the last detail.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: INTRO + 1.05 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#projects"
                className="group flex items-center gap-3 rounded-full bg-a2 py-2 pl-7 pr-2 font-semibold text-on transition hover:shadow-[0_0_50px_-8px_var(--a1)]"
              >
                See my work
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--on)] text-a2 transition group-hover:rotate-[-45deg]">
                  <ArrowRight size={18} />
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <button onClick={() => emit("confetti")} className="rounded-full glass px-7 py-[0.95rem] font-medium transition hover:border-a1 hover:text-a1">
                Surprise me
              </button>
            </Magnetic>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-full glass transition hover:-translate-y-1 hover:border-a1 hover:text-a1"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-12 w-12 place-items-center rounded-full glass transition hover:-translate-y-1 hover:border-a1 hover:text-a1"><Linkedin size={18} /></a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
