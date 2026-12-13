"use client";
import { useEffect, useRef } from "react";
import { useMedia } from "@/lib/pointer";

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; g: number; ch?: string };
const GLYPHS = ["{", "}", "<", ">", "/", ";", "=", "(", ")", "[", "]", "&&", "=>", "0", "1", "#"];

/** Sparkle trail behind the cursor + burst of code symbols on click. */
export function CursorFx() {
  const fine = useMedia("(pointer: fine)");
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!fine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, raf = 0, last = 0;
    let colors = ["#d9b779", "#ffffff", "#a9a9a9"];
    const ps: P[] = [];
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      colors = ["--a1", "--a2", "--a3"].map((v) => cs.getPropertyValue(v).trim() || "#d9b779");
    };
    readColors();
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        if (--p.life <= 0) { ps.splice(i, 1); continue; }
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.985;
        const a = p.life / p.max;
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        if (p.ch) {
          ctx.font = `700 ${p.size}px ui-monospace, monospace`;
          ctx.fillText(p.ch, p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.1, p.size * a), 0, 6.283);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = ps.length ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const move = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 16) return;
      last = now;
      ps.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 1.4, vy: (Math.random() - 0.5) * 1.4 + 0.4, life: 36, max: 36, size: Math.random() * 3 + 1.5, color: pick(colors), g: 0.025 });
      kick();
    };
    const click = (e: MouseEvent) => {
      for (let i = 0; i < 18; i++) {
        const ang = (i / 18) * 6.283 + Math.random() * 0.3, sp = 3 + Math.random() * 6;
        ps.push({ x: e.clientX, y: e.clientY, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 2, life: 55, max: 55, size: 14 + Math.random() * 10, color: pick(colors), g: 0.14, ch: pick(GLYPHS) });
      }
      kick();
    };
    addEventListener("mousemove", move);
    addEventListener("click", click);
    addEventListener("resize", resize);
    addEventListener("themechange", readColors);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("mousemove", move);
      removeEventListener("click", click);
      removeEventListener("resize", resize);
      removeEventListener("themechange", readColors);
    };
  }, [fine]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[95] h-full w-full" />;
}
