"use client";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { confetti, on, emit } from "@/lib/fx";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-a1 via-a2 to-a3"
    />
  );
}

export function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 200, damping: 30 });
  const sy = useSpring(y, { stiffness: 200, damping: 30 });
  useEffect(() => {
    const m = (e: MouseEvent) => {
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[500px] w-[500px] rounded-full opacity-25 blur-3xl md:block"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,var(--a1),transparent_65%)]" />
    </motion.div>
  );
}

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export function EasterEggs() {
  const [toast, setToast] = useState<string | null>(null);
  const seq = useRef<string[]>([]);

  useEffect(() => {
    const say = (m: string) => {
      setToast(m);
      setTimeout(() => setToast(null), 3200);
    };
    const key = (e: KeyboardEvent) => {
      seq.current = [...seq.current, e.key].slice(-KONAMI.length);
      if (seq.current.join() === KONAMI.join()) {
        seq.current = [];
        say("🎮 Konami code unlocked! Party mode ON");
        confetti();
        document.documentElement.classList.toggle("party-mode");
      }
    };
    window.addEventListener("keydown", key);
    const offs = [
      on("party", () => {
        const on_ = document.documentElement.classList.toggle("party-mode");
        say(on_ ? "🪩 Party mode ON" : "Party mode OFF");
        if (on_) confetti();
      }),
      on("confetti", () => {
        say("🎉 Surprise!");
        confetti();
      }),
    ];
    console.log("%cPsst… try ↑ ↑ ↓ ↓ ← → ← → B A", "color:#d9b779;font-size:14px;font-weight:bold");
    return () => {
      window.removeEventListener("keydown", key);
      offs.forEach((f) => f());
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full glass px-5 py-2.5 text-sm shadow-xl transition-all duration-300 ${
        toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {toast}
    </div>
  );
}

export function MatrixRain() {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => on("matrix", () => setActive((a) => !a)), []);

  useEffect(() => {
    if (!active) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const resize = () => {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
    };
    resize();
    addEventListener("resize", resize);
    const chars = "アイウエオカキクケコ01{}<>/=;const let async await".split("");
    const size = 16;
    const drops: number[] = Array.from({ length: Math.ceil(innerWidth / size) }, () => Math.random() * -50);
    const id = setInterval(() => {
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#d9b779";
      ctx.font = `${size}px monospace`;
      drops.forEach((d, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, d * size);
        drops[i] = d * size > canvas.height && Math.random() > 0.975 ? 0 : d + 1;
      });
    }, 45);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setActive(false);
    addEventListener("keydown", esc);
    return () => {
      clearInterval(id);
      removeEventListener("resize", resize);
      removeEventListener("keydown", esc);
    };
  }, [active]);

  if (!active) return null;
  return (
    <div className="fixed inset-0 z-[80] bg-black" onClick={() => setActive(false)}>
      <canvas ref={ref} className="h-full w-full" />
      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-sm text-a2">
        wake up, recruiter… (click or press Esc to exit)
      </p>
    </div>
  );
}

export { emit };
