"use client";
import { motion, useAnimationFrame, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile, skills } from "@/data/portfolio";
import { INTRO, emit } from "@/lib/fx";
import { pointer } from "@/lib/pointer";
import { Github, Linkedin } from "./Brand";
import { CodeCard } from "./CodeCard";
import { ParticleField } from "./ParticleField";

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

/** One letter that gets pushed away (and tilted) by the cursor. */
function Letter({ ch, i, total, solid }: { ch: string; i: number; total: number; solid?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0), r = useMotionValue(0), sc = useMotionValue(1);

  useAnimationFrame(() => {
    const el = ref.current;
    if (!el || scrollY > innerHeight * 1.2) return;
    const b = el.getBoundingClientRect();
    const cx = b.left + b.width / 2 - x.get(), cy = b.top + b.height / 2 - y.get();
    const dx = cx - pointer.x, dy = cy - pointer.y, d = Math.hypot(dx, dy) || 1, R = 280;
    let tx = 0, ty = 0, tr = 0, ts = 1;
    if (d < R) {
      const f = (1 - d / R) ** 1.5;
      tx = (dx / d) * f * 70; ty = (dy / d) * f * 70; tr = (dx / R) * f * 24; ts = 1 + f * 0.25;
    }
    x.set(x.get() + (tx - x.get()) * 0.14); y.set(y.get() + (ty - y.get()) * 0.14);
    r.set(r.get() + (tr - r.get()) * 0.14); sc.set(sc.get() + (ts - sc.get()) * 0.14);
  });

  const mix = Math.round((i / Math.max(1, total - 1)) * 100);
  return (
    <motion.span
      initial={{ y: "110%", rotate: 12, opacity: 0 }}
      animate={{ y: 0, rotate: 0, opacity: 1 }}
      transition={{ delay: INTRO + 0.1 + i * 0.06, type: "spring", stiffness: 120, damping: 14 }}
      className="inline-block"
    >
      <motion.span
        ref={ref}
        style={{
          x, y, rotate: r, scale: sc,
          color: solid ? undefined : `color-mix(in oklch, var(--a1), var(--a2) ${mix}%)`,
        }}
        className="inline-block"
      >
        {ch}
      </motion.span>
    </motion.span>
  );
}

function Word({ text, solid, dot }: { text: string; solid?: boolean; dot?: boolean }) {
  return (
    <span className="block" aria-hidden>
      {text.split("").map((c, i) => <Letter key={i} ch={c} i={i} total={text.length} solid={solid} />)}
      {dot && <span className="text-a3">.</span>}
    </span>
  );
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
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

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
        x.set((e.clientX - r.left - r.width / 2) * 0.35);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

const ORBIT = ["React", "Next.js", "Node.js", "PostgreSQL", "Claude Code"].map((n) => skills.find((s) => s.name === n)!);

function PhotoOrbit() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });
  return (
    <div
      className="relative mx-auto aspect-square w-[min(80vw,30rem)] [perspective:1000px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      {/* orbit rings */}
      <div className="absolute -inset-[8%] animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-line" />
      <div className="absolute -inset-[20%] animate-[spin_70s_linear_infinite_reverse] rounded-full border border-line opacity-60" />
      {/* glowing spinning ring */}
      <div className="absolute inset-[3%] animate-[spin_8s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,var(--a1),var(--a2),var(--a3),var(--a1))] opacity-70 blur-2xl" />

      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="absolute inset-[6%]">
        <div className="relative h-full w-full animate-[blob_10s_ease-in-out_infinite] overflow-hidden bg-card p-[3px] ring-1 ring-line">
          <div className="absolute inset-0 animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,var(--a1),var(--a2),var(--a3),var(--a1))]" />
          <div className="relative h-full w-full animate-[blob_10s_ease-in-out_infinite] overflow-hidden bg-bg">
            <Image
              src="/images/profile.jpg"
              alt="Animesh Singh"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 480px"
              className="object-cover object-top transition duration-700 hover:scale-110"
            />
          </div>
        </div>
      </motion.div>

      <CodeCard />

      {/* orbiting logos */}
      {ORBIT.map((s, i) => (
        <div key={s.name} className="absolute inset-0" style={{ rotate: `${i * 72}deg` }}>
          <div className="absolute inset-[-6%] animate-[spin_26s_linear_infinite]">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
              <div className="animate-[spin_26s_linear_infinite_reverse]">
                <div style={{ rotate: `${-i * 72}deg` }} className="grid h-14 w-14 place-items-center rounded-2xl glass shadow-xl transition hover:scale-125">
                  <Image src={s.img} alt={s.name} width={30} height={30} />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const text = useTyping(profile.roles);
  const hello = useSyncExternalStore(noop, greeting, () => "Hi");
  const has3D = useSyncExternalStore(noop, canWebGL, () => true);
  const ref = useRef<HTMLElement>(null);
  const bgY = useMotionValue(0);

  useEffect(() => {
    const el = ref.current!;
    const m = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const s = () => bgY.set(scrollY * 0.35);
    el.addEventListener("mousemove", m);
    addEventListener("scroll", s, { passive: true });
    return () => { el.removeEventListener("mousemove", m); removeEventListener("scroll", s); };
  }, [bgY]);

  return (
    <section ref={ref} id="home" className="noise relative flex min-h-screen flex-col justify-center overflow-hidden pb-10 pt-28 lg:flex-row lg:items-center lg:pb-20">
      {/* living background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <div className="aurora-1 absolute -left-[10%] -top-[10%] h-[60vw] w-[60vw] rounded-full bg-a1 opacity-25 blur-[120px]" />
        <div className="aurora-2 absolute -right-[10%] top-[10%] h-[50vw] w-[50vw] rounded-full bg-a2 opacity-20 blur-[120px]" />
        <div className="aurora-3 absolute bottom-[-20%] left-[30%] h-[45vw] w-[45vw] rounded-full bg-a3 opacity-20 blur-[120px]" />
        <div className="grid-bg absolute inset-0" />
        <div className="spot-grid absolute inset-0" />
      </motion.div>
      {!has3D && <div className="absolute inset-0 -z-10"><ParticleField /></div>}

      <div className={`wrap relative z-10 ${has3D ? "" : "grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]"}`}>
        <div className={has3D ? "lg:max-w-[54%]" : ""}>
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: INTRO }} className="font-mono text-a2">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400" />
            {hello}, my name is
          </motion.p>
          <h1 aria-label="Animesh Singh" className="mt-4 text-[clamp(3.6rem,11.5vw,12rem)] font-black leading-[0.88] tracking-tighter">
            <Word text="Animesh" />
            <Word text="Singh" solid dot />
          </h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: INTRO + 0.8 }}
            className="mt-8 h-10 font-mono text-xl text-muted sm:text-3xl"
          >
            I&apos;m a <span className="caret text-fg">{text}</span>
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: INTRO + 0.95 }}
            className="mt-4 max-w-2xl text-lg leading-relaxed text-muted"
          >
            I build fast, polished web apps, from pixel-perfect interfaces to real-time backends.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: INTRO + 1.1 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a href="#projects" className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-a1 to-a2 px-7 py-4 font-medium text-white shadow-lg shadow-a1/30">
                See my work <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <button onClick={() => emit("confetti")} className="rounded-full glass px-7 py-4 font-medium transition hover:text-a2">
                🎉 Surprise me
              </button>
            </Magnetic>
            <div className="flex gap-2">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-full glass transition hover:-translate-y-1 hover:text-a1"><Github size={18} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-12 w-12 place-items-center rounded-full glass transition hover:-translate-y-1 hover:text-a2"><Linkedin size={18} /></a>
            </div>
          </motion.div>
          <p className="mt-8 hidden font-mono text-xs text-muted sm:block">
            psst… move your mouse over my name · press <kbd className="rounded border border-line px-1.5 py-0.5">Ctrl</kbd> + <kbd className="rounded border border-line px-1.5 py-0.5">K</kbd> for a secret menu
          </p>
        </div>

        {!has3D && (
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: INTRO + 0.3, duration: 1, type: "spring" }}>
            <PhotoOrbit />
          </motion.div>
        )}
      </div>
      {has3D && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: INTRO + 0.2, duration: 1.2 }}
          className="relative z-0 h-[30rem] w-full lg:absolute lg:inset-0 lg:h-auto"
        >
          <Hero3D />
        </motion.div>
      )}
      <a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted md:block">
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
