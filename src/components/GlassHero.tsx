"use client";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { INTRO } from "@/lib/fx";
import { pointer } from "@/lib/pointer";

type Pal = { bg: string; fg: string; muted: string; gold: string };

function readPalette(): Pal {
  const cs = getComputedStyle(document.documentElement);
  const v = (n: string, fb: string) => cs.getPropertyValue(n).trim() || fb;
  return { bg: v("--bg", "#000000"), fg: v("--fg", "#f5f5f5"), muted: v("--muted", "#8b8b8b"), gold: v("--a1", "#d9b779") };
}

/** Paints the headline (and a faint dot matrix) into a canvas the glass ring can refract. */
function paintName(w: number, h: number, family: string, p: Pal) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d")!;
  const u = Math.min(w, h * 1.6) / 1000; // unit scale

  // dot matrix
  const gap = 34 * u * (w / Math.min(w, h * 1.6));
  ctx.fillStyle = p.fg;
  ctx.globalAlpha = 0.13;
  for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) ctx.fillRect(x, y, 2 * u + 0.5, 2 * u + 0.5);
  ctx.globalAlpha = 1;

  const portrait = w / h < 1.05;
  const lines = portrait ? ["I build", "web apps", "that feel", "alive."] : ["I build web apps", "that feel alive."];
  const spacing = (px: number) => { if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-px * 0.055}px`; };
  ctx.font = `600 200px ${family}`; spacing(200);
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const px = Math.min((200 * w * (portrait ? 0.84 : 0.86)) / widest, h * (portrait ? 0.14 : 0.24));
  ctx.font = `600 ${px}px ${family}`; spacing(px);
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";

  const lh = px * 0.98;
  const cy = h * (portrait ? 0.4 : 0.44);
  const top = cy - ((lines.length - 1) * lh) / 2;
  const g = ctx.createLinearGradient(0, top - px * 0.7, 0, top + (lines.length - 1) * lh);
  g.addColorStop(0, p.fg);
  g.addColorStop(1, p.fg);
  ctx.fillStyle = g;
  lines.forEach((l, i) => ctx.fillText(l, w / 2, top + i * lh + px * 0.34));

  // small editorial captions
  ctx.font = `500 ${Math.max(11, 13 * u * 1.6)}px ui-monospace, monospace`; spacing(0);
  if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${3 * u}px`;
  ctx.fillStyle = p.gold; ctx.textAlign = "left";
  const m = Math.max(24, w * 0.04);
  ctx.fillText("ANIMESH SINGH", m, h * 0.17);
  ctx.textAlign = "right";
  ctx.fillText(portrait ? "PORTFOLIO 2026" : "FULL STACK · AI-NATIVE · 2026", w - m, h * 0.17);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Scene({ pal, family }: { pal: Pal; family: string }) {
  const { viewport, size, camera, gl } = useThree();
  const g = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const plane = useRef<THREE.Mesh>(null);
  const vp = viewport.getCurrentViewport(camera, [0, 0, -2]);

  const dpr = Math.min(gl.getPixelRatio(), 1.75);
  const tw = Math.min(2800, Math.round(size.width * dpr)), th = Math.round((tw * size.height) / size.width);
  const tex = useMemo(() => paintName(tw, th, family, pal), [tw, th, family, pal]);
  useEffect(() => () => tex.dispose(), [tex]);

  const cur = useRef({ x: 0, y: 0 });
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const k = Math.min(1, Math.max(0, (t - INTRO) / 1.6));
    const ease = 1 - Math.pow(1 - k, 4);
    const grp = g.current, mesh = ring.current;
    if (!grp || !mesh) return;
    if (plane.current) (plane.current.material as THREE.MeshBasicMaterial).opacity = Math.min(1, Math.max(0, (t - INTRO + 0.2) / 1.1));

    const has = pointer.x > -9000;
    const nx = has ? (pointer.x / innerWidth) * 2 - 1 : 0.6 + Math.sin(t * 0.45) * 0.3;
    const ny = has ? (pointer.y / innerHeight) * 2 - 1 : 0.35 + Math.cos(t * 0.35) * 0.2;
    const f = 1 - Math.exp(-dt * 3.2);
    cur.current.x += (nx - cur.current.x) * f;
    cur.current.y += (ny - cur.current.y) * f;
    const { x, y } = cur.current;

    const p = Math.min(1, scrollY / innerHeight);
    const R = Math.min(viewport.width * 0.15, viewport.height * 0.22);
    grp.position.set(x * viewport.width * 0.3, -y * viewport.height * 0.2 + viewport.height * 0.045 + p * viewport.height * 0.5, 0);
    grp.scale.setScalar(R * (0.2 + 0.8 * ease) * (1 - p * 0.35));
    mesh.rotation.set(0.95 + y * 0.35 + Math.sin(t * 0.4) * 0.12, t * 0.28 + x * 0.9, t * 0.12);
  });

  return (
    <>
      <color attach="background" args={[pal.bg]} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={10} position={[0, 5, 2]} scale={[14, 2.5, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={7} position={[-6, 0, 3]} scale={[2.5, 9, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={6} position={[6, -1, 3]} scale={[2.5, 8, 1]} color={pal.gold} />
        <Lightformer form="circle" intensity={2.5} position={[0, -4, 4]} scale={6} color="#ffffff" />
      </Environment>

      <mesh ref={plane} position={[0, 0, -2]}>
        <planeGeometry args={[vp.width, vp.height]} />
        <meshBasicMaterial map={tex} transparent opacity={0} toneMapped={false} />
      </mesh>

      <group ref={g}>
        <mesh ref={ring}>
          <torusGeometry args={[1, 0.42, 128, 256]} />
          <MeshTransmissionMaterial
            backside
            samples={6}
            resolution={640}
            backsideResolution={320}
            transmission={1}
            thickness={0.35}
            roughness={0.03}
            ior={1.45}
            chromaticAberration={0.14}
            anisotropicBlur={0.12}
            distortion={0.3}
            distortionScale={0.35}
            temporalDistortion={0.1}
            clearcoat={1}
            attenuationDistance={3.5}
            attenuationColor={pal.gold}
            color="#ffffff"
          />
        </mesh>
      </group>
    </>
  );
}

export default function GlassHero() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [pal, setPal] = useState<Pal | null>(null);
  const [family, setFamily] = useState<string | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current!);
    const upd = () => setPal(readPalette());
    upd();
    addEventListener("themechange", upd);
    const fam = getComputedStyle(document.body).fontFamily;
    const ready = () => setFamily(fam);
    document.fonts.load(`600 100px ${fam}`).then(ready, ready); // never block the hero on a font fetch
    return () => { io.disconnect(); removeEventListener("themechange", upd); };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      {pal && family && (
        <Canvas
          flat
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 10], fov: 35 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <Scene pal={pal} family={family} />
        </Canvas>
      )}
    </div>
  );
}
