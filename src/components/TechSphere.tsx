"use client";
import { useEffect, useRef } from "react";
import { skills } from "@/data/portfolio";

/** Draggable-feeling 3D globe of tech logos, rendered on canvas. Mouse steers the spin. */
export function TechSphere() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const imgs = skills.map((s) => { const i = new Image(); i.src = s.img; return i; });
    const total = 64;
    type Pt = { x: number; y: number; z: number; k?: number };
    const pts: Pt[] = [];
    for (let i = 0; i < total; i++) {
      const k = i + 0.5, phi = Math.acos(1 - (2 * k) / total), th = Math.PI * (1 + Math.sqrt(5)) * k;
      pts.push({ x: Math.cos(th) * Math.sin(phi), y: Math.sin(th) * Math.sin(phi), z: Math.cos(phi) });
    }
    skills.forEach((_, j) => { pts[Math.floor(((j + 0.5) * total) / skills.length)].k = j; });
    const pairs: [number, number][] = [];
    for (let i = 0; i < total; i++)
      for (let j = i + 1; j < total; j++)
        if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y, pts[i].z - pts[j].z) < 0.55) pairs.push([i, j]);

    let w = 0, h = 0, ax = 0.35, ay = 0, vx = 0, vy = 0.006, tvx = 0, tvy = 0.006;
    let mx = -1, my = -1, raf = 0, running = false, frame = 0;
    let c1 = "#d9b779", c2 = "#ffffff", card = "rgba(255,255,255,.06)", line = "rgba(255,255,255,.1)", fg = "#fff";

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      tvy = ((mx / r.width) - 0.5) * 0.05;
      tvx = -((my / r.height) - 0.5) * 0.03;
    };
    const onLeave = () => { mx = my = -1; tvx = 0; tvy = 0.006; };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const draw = () => {
      if (frame++ % 60 === 0) {
        const cs = getComputedStyle(document.documentElement);
        c1 = cs.getPropertyValue("--a1").trim(); c2 = cs.getPropertyValue("--a2").trim();
        card = cs.getPropertyValue("--card").trim(); line = cs.getPropertyValue("--border").trim();
        fg = cs.getPropertyValue("--fg").trim();
      }
      vx += (tvx - vx) * 0.05; vy += (tvy - vy) * 0.05;
      ax += vx; ay += vy;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.38, cx = w / 2, cy = h / 2;
      const sy = Math.sin(ay), cyy = Math.cos(ay), sx = Math.sin(ax), cxx = Math.cos(ax);
      const proj = pts.map((p) => {
        const x1 = p.x * cyy + p.z * sy, z1 = -p.x * sy + p.z * cyy;
        const y2 = p.y * cxx - z1 * sx, z2 = p.y * sx + z1 * cxx;
        const s = (z2 + 1.7) / 2.7;
        return { x: cx + x1 * R * (0.8 + 0.2 * s), y: cy + y2 * R * (0.8 + 0.2 * s), z: z2, s, k: p.k };
      });
      // faint wireframe
      ctx.lineWidth = 1; ctx.strokeStyle = c1;
      for (const [i, j] of pairs) {
        const a = proj[i], b = proj[j];
        ctx.globalAlpha = Math.max(0, (a.s + b.s) / 2 - 0.35) * 0.5;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      const order = proj.map((_, i) => i).sort((a, b) => proj[a].z - proj[b].z);
      let hoverName: { n: string; x: number; y: number } | null = null;
      for (const i of order) {
        const p = proj[i];
        if (p.k === undefined) {
          ctx.globalAlpha = 0.25 + 0.6 * p.s; ctx.fillStyle = c2;
          ctx.beginPath(); ctx.arc(p.x, p.y, 1.5 + 2 * p.s, 0, 6.283); ctx.fill();
          continue;
        }
        const size = (w / 520) * (30 + 34 * p.s);
        const hov = mx >= 0 && Math.hypot(p.x - mx, p.y - my) < size * 0.8 && p.z > -0.2;
        const sc = hov ? 1.35 : 1, sz = size * sc;
        ctx.globalAlpha = 0.35 + 0.65 * p.s;
        ctx.fillStyle = card; ctx.strokeStyle = hov ? c2 : line; ctx.lineWidth = hov ? 2 : 1;
        ctx.beginPath(); ctx.arc(p.x, p.y, sz * 0.58, 0, 6.283); ctx.fill(); ctx.stroke();
        const im = imgs[p.k];
        if (im.complete && im.naturalWidth) ctx.drawImage(im, p.x - sz * 0.39, p.y - sz * 0.39, sz * 0.78, sz * 0.78);
        if (hov) hoverName = { n: skills[p.k].name, x: p.x, y: p.y - sz * 0.95 };
      }
      if (hoverName) {
        ctx.globalAlpha = 1; ctx.font = "600 13px var(--font-geist-mono), monospace"; ctx.textAlign = "center";
        const tw = ctx.measureText(hoverName.n).width + 20;
        ctx.fillStyle = c1; ctx.beginPath(); ctx.roundRect(hoverName.x - tw / 2, hoverName.y - 14, tw, 24, 12); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.fillText(hoverName.n, hoverName.x, hoverName.y + 3);
      }
      ctx.globalAlpha = 1; void fg;
    };
    const loop = () => { if (!running) return; draw(); raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      if (!running) cancelAnimationFrame(raf);
      else if (reduce) draw();
      else loop();
    });
    io.observe(canvas);
    return () => {
      running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointermove", onMove); canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} role="img" aria-label="Rotating 3D globe of technologies I use" className="aspect-square w-full touch-pan-y" />;
}
