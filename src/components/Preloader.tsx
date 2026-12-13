"use client";
import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useState } from "react";

const LINES: [number, string][] = [
  [0, "> booting animesh-os v1.0"],
  [22, "> loading skills ............ ok"],
  [50, "> compiling creativity ...... ok"],
  [78, "> brewing chai .............. ok"],
  [96, "> welcome ✨"],
];

/** Boot screen: counter + terminal lines, then the curtain lifts. */
export function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const c = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () =>
        setTimeout(() => {
          setDone(true);
          document.documentElement.style.overflow = "";
        }, 220),
    });
    return () => {
      c.stop();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ y: "-100%", transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-[#07070d] p-6 text-white sm:p-10 [animation:pre-failsafe_.4s_7s_forwards]"
        >
          <div className="absolute -left-1/4 top-0 h-[60vw] w-[60vw] rounded-full bg-[#8b5cf6] opacity-25 blur-[120px]" />
          <div className="absolute -right-1/4 bottom-0 h-[50vw] w-[50vw] rounded-full bg-[#22d3ee] opacity-20 blur-[120px]" />
          <div className="relative font-mono text-sm text-white/70 sm:text-base">
            {LINES.filter(([at]) => n >= at).map(([, t]) => (
              <div key={t}>{t}</div>
            ))}
            <span className="inline-block h-4 w-2 animate-pulse bg-[#22d3ee] align-middle" />
          </div>
          <div className="relative flex items-end justify-between gap-6">
            <div
              className="bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#f472b6] bg-clip-text text-[clamp(6rem,24vw,22rem)] font-black leading-[0.8] tracking-tighter text-transparent tabular-nums"
              aria-label={`Loading ${n} percent`}
            >
              {String(n).padStart(2, "0")}
            </div>
            <div className="hidden pb-3 text-right font-mono text-xs text-white/50 sm:block">
              Animesh Singh
              <br />
              Portfolio · 2026
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
            <div style={{ width: `${n}%` }} className="h-full bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#f472b6]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
