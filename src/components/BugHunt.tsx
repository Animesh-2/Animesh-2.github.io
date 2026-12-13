"use client";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { emit, on } from "@/lib/fx";

type Bug = { id: number; y: number; dur: number; x0: number; x1: number; flip: boolean };
type Splat = { id: number; x: number; y: number };

/** A bug sometimes crawls across the screen. Squash it. Five squashes = confetti. */
export function BugHunt() {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [splats, setSplats] = useState<Splat[]>([]);
  const [score, setScore] = useState(0);
  const id = useRef(0);

  const spawn = useCallback(() => {
    const ltr = Math.random() < 0.5;
    const bug: Bug = {
      id: ++id.current,
      y: 90 + Math.random() * Math.max(100, innerHeight - 220),
      dur: 7 + Math.random() * 4,
      x0: ltr ? -70 : innerWidth + 70,
      x1: ltr ? innerWidth + 70 : -70,
      flip: !ltr,
    };
    setBugs((b) => [...b, bug]);
  }, []);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const sched = (ms: number) => {
      t = setTimeout(() => { spawn(); sched(20000 + Math.random() * 15000); }, ms);
    };
    sched(14000);
    const off = on("bug", spawn);
    return () => { clearTimeout(t); off(); };
  }, [spawn]);

  const squash = (b: Bug, e: React.MouseEvent) => {
    e.stopPropagation();
    const sp = { id: b.id, x: e.clientX, y: e.clientY };
    setBugs((l) => l.filter((x) => x.id !== b.id));
    setSplats((l) => [...l, sp]);
    setTimeout(() => setSplats((l) => l.filter((x) => x.id !== sp.id)), 900);
    const next = score + 1;
    setScore(next);
    if (next % 5 === 0) emit("confetti");
  };

  return (
    <>
      {bugs.map((b) => (
        <motion.div
          key={b.id}
          initial={{ x: b.x0 }}
          animate={{ x: b.x1 }}
          transition={{ duration: b.dur, ease: "linear" }}
          onAnimationComplete={() => setBugs((l) => l.filter((x) => x.id !== b.id))}
          className="fixed left-0 z-[96]"
          style={{ top: b.y }}
        >
          <motion.button
            data-cursor
            aria-label="Squash the bug"
            onClick={(e) => squash(b, e)}
            animate={{ y: [0, 26, -18, 22, 0], rotate: [0, 8, -8, 6, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="text-4xl drop-shadow-lg"
            style={{ scaleX: b.flip ? -1 : 1 }}
          >
            🐛
          </motion.button>
        </motion.div>
      ))}
      {splats.map((s) => (
        <motion.span
          key={s.id}
          initial={{ scale: 0.3, opacity: 1 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none fixed z-[96] -ml-5 -mt-5 text-4xl"
          style={{ left: s.x, top: s.y }}
        >
          💥
        </motion.span>
      ))}
      <div
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-[70] rounded-full glass px-4 py-2 text-sm shadow-lg transition-all duration-300 ${
          score ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        🐛 {score} squashed
      </div>
    </>
  );
}
