"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile } from "@/data/portfolio";
import { INTRO } from "@/lib/fx";
import { Github, Linkedin } from "./Brand";

const noop = () => () => {};
const ROLES = ["Full Stack Developer", "Product Builder", "AI-Native Developer", "Problem Solver"];

/** Rolling role: each word slides up out of a clipped line. */
function RollingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % ROLES.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative block h-[1.25em] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ROLES[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="block whitespace-nowrap"
        >
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const FADE = "radial-gradient(ellipse 62% 72% at 50% 46%, #000 38%, transparent 78%)";
const SPOT = "radial-gradient(circle var(--r, 0px) at var(--x, 50%) var(--y, 40%), #000 0%, #000 55%, transparent 100%)";

/**
 * Portrait that sits in the dark. A spotlight follows the cursor and reveals the
 * real photo underneath. On touch screens the light drifts around by itself.
 */
function RevealPortrait() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    const coarse = matchMedia("(hover: none)").matches;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = 0.5, y = 0.4, r = coarse ? 0.24 : 0;
    let tx = x, ty = y, tr = r;
    let inside = false, raf = 0, running = false, last = performance.now();

    const draw = () => {
      el.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
      el.style.setProperty("--r", `${(r * el.offsetWidth).toFixed(1)}px`);
    };
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (coarse && !inside) {
        const t = now / 1000;
        tx = 0.5 + Math.sin(t * 0.7) * 0.2;
        ty = 0.4 + Math.sin(t * 1.1) * 0.12;
      }
      x += (tx - x) * (1 - Math.exp(-dt * 9));
      y += (ty - y) * (1 - Math.exp(-dt * 9));
      r += (tr - r) * (1 - Math.exp(-dt * 6));
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width;
      ty = (e.clientY - b.top) / b.height;
      inside = true;
      tr = 0.24;
    };
    const leave = () => { inside = false; if (!coarse) tr = 0; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerup", leave);

    let io: IntersectionObserver | undefined;
    if (reduce) { r = 0.24; draw(); }
    else {
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
      io.observe(el);
    }
    draw();
    return () => {
      stop(); io?.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerup", leave);
    };
  }, []);

  return (
    <div
      ref={box}
      className="relative mx-auto aspect-[4/5] w-[min(94vw,calc(70vh*0.8))] select-none"
      style={{ WebkitMaskImage: FADE, maskImage: FADE }}
    >
      {/* in the dark: moody, almost lost */}
      <Image
        src="/images/profile.jpg"
        alt="Animesh Singh"
        fill
        priority
        sizes="(max-width: 768px) 94vw, 560px"
        className="object-cover object-top grayscale brightness-[0.5] contrast-[1.3]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,color-mix(in_srgb,var(--a1)_38%,transparent),transparent_38%,transparent_62%,color-mix(in_srgb,var(--a1)_26%,transparent))] mix-blend-soft-light" />

      {/* under the light: the real photo */}
      <div className="absolute inset-0" style={{ WebkitMaskImage: SPOT, maskImage: SPOT }}>
        <Image
          src="/images/profile.jpg"
          alt=""
          aria-hidden
          fill
          sizes="(max-width: 768px) 94vw, 560px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

const rise = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: INTRO + 0.1 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
});

export function Hero() {
  const touch = useSyncExternalStore(noop, () => matchMedia("(hover: none)").matches, () => false);

  return (
    <section id="home" className="noise relative flex min-h-screen flex-col items-center overflow-hidden pt-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[45%] h-[42rem] w-[42rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-a1 opacity-[0.07] blur-[140px]" />
      </div>

      {/* heading */}
      <div className="wrap relative z-20 -mb-10 text-center sm:-mb-14">
        <motion.h1 {...rise(0)} className="text-[clamp(2.3rem,6.4vw,5.6rem)] leading-[1.05] tracking-[-0.045em]">
          <span className="font-light">Hi, I&apos;m </span>
          <span className="font-semibold">Animesh Singh</span>
        </motion.h1>
        <motion.div {...rise(1)} className="mt-2 text-[clamp(1.3rem,3.4vw,2.9rem)] font-bold tracking-[-0.03em] text-a1">
          <RollingRole />
        </motion.div>
      </div>

      {/* portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: INTRO, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-auto w-full"
      >
        <RevealPortrait />
      </motion.div>

      {/* bottom bar */}
      <div className="absolute inset-x-0 bottom-6 z-20">
        <div className="wrap flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <motion.div {...rise(3)} className="flex flex-wrap items-center gap-2.5">
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-full bg-a2 py-3 pl-6 pr-5 font-semibold text-on transition hover:shadow-[0_0_44px_-8px_var(--a1)]"
            >
              Contact me <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <a href="/resume.pdf" download className="flex items-center gap-2 rounded-full glass px-5 py-3 font-medium transition hover:border-a1 hover:text-a1">
              <Download size={15} /> Resume
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-full glass transition hover:-translate-y-1 hover:border-a1 hover:text-a1"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-12 w-12 place-items-center rounded-full glass transition hover:-translate-y-1 hover:border-a1 hover:text-a1"><Linkedin size={18} /></a>
          </motion.div>

          <motion.div {...rise(4)} className="hidden self-end sm:block">
            <span className="relative block px-5 py-2.5 font-mono text-sm">
              <i className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-fg" />
              <i className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-fg" />
              <i className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-fg" />
              <i className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-fg" />
              {touch ? "Touch to reveal" : "Hover to reveal"}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
