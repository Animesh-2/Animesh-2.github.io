"use client";
import { useEffect, useState } from "react";
import { INTRO } from "@/lib/fx";

type Seg = [string, string];
const LINES: Seg[][] = [
  [["const ", "text-a3"], ["animesh ", "text-a2"], ["= {", ""]],
  [["  role", "text-a2"], [": ", ""], ['"Full Stack Dev"', "text-green-500"], [",", ""]],
  [["  stack", "text-a2"], [": ", ""], ['["React", "Node", "Mongo"]', "text-green-500"], [",", ""]],
  [["  ai", "text-a2"], [": ", ""], ['["Claude Code", "Antigravity"]', "text-green-500"], [",", ""]],
  [["  chai", "text-a2"], [": ", ""], ["Infinity", "text-a3"], [",", ""]],
  [["  status", "text-a2"], [": ", ""], ['"building cool stuff"', "text-green-500"], [",", ""]],
  [["};", ""]],
];
const LEN = LINES.map((l) => l.reduce((n, [t]) => n + t.length, 0) + 1);
const START = LEN.map((_, i) => LEN.slice(0, i).reduce((a, b) => a + b, 0));
const TOTAL = LEN.reduce((a, b) => a + b, 0);

function typed(line: Seg[], count: number) {
  const out: React.ReactNode[] = [];
  let rest = count;
  line.forEach(([txt, cls], i) => {
    const take = Math.max(0, Math.min(txt.length, rest));
    rest -= take;
    if (take) out.push(<span key={i} className={cls}>{txt.slice(0, take)}</span>);
  });
  return out;
}

/** Floating mini code editor that types itself out. */
export function CodeCard() {
  const [t, setT] = useState(0);

  useEffect(() => {
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => setT((v) => (v >= TOTAL ? v : v + 1)), 42);
    }, (INTRO + 1.3) * 1000);
    return () => { clearTimeout(start); clearInterval(id); };
  }, []);

  return (
    <div className="absolute -bottom-20 -left-4 z-20 hidden w-[19rem] animate-[float_7s_ease-in-out_infinite_reverse] md:block lg:-left-44" aria-hidden>
      <div className="overflow-hidden rounded-2xl border border-line bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] shadow-2xl shadow-a1/30 backdrop-blur-xl">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
          <span className="ml-2 font-mono text-[11px] text-muted">animesh.ts</span>
        </div>
        <pre className="min-h-[12rem] px-4 py-3 font-mono text-[12px] leading-6">
          {LINES.map((line, li) => {
            const out = typed(line, t - START[li]);
            return <div key={li}>{out.length ? out : "\u00A0"}</div>;
          })}
          {t < TOTAL && <span className="caret" />}
        </pre>
      </div>
    </div>
  );
}
