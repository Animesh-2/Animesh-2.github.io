"use client";
import { Environment, Html, Lightformer, RoundedBox, Sparkles, useTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { pointer } from "@/lib/pointer";

type AgentDef = { name: string; img: string; color: string; lines: string[]; rx: number; ry: number; phase: number };

const AGENTS: AgentDef[] = [
  { name: "Claude Code", img: "/images/claude-code.png", color: "#ff8a5c", lines: ["Refactoring auth.ts…", "Writing tests ✓", "Opening PR #42"], rx: 2.9, ry: 2.0, phase: 0 },
  { name: "Antigravity", img: "/images/antigravity.png", color: "#8b9cff", lines: ["Planning architecture…", "Spawning sub-agent…"], rx: 3.2, ry: 2.2, phase: 0.785 },
  { name: "Next.js", img: "/images/nextjs.png", color: "#e8e8ff", lines: ["Static export ✓", "Prerendering /"], rx: 2.8, ry: 1.9, phase: 1.571 },
  { name: "React", img: "/images/physics.png", color: "#22d3ee", lines: ["Rendering @ 60fps", "Hydration ✓"], rx: 3.1, ry: 2.1, phase: 2.356 },
  { name: "Node.js", img: "/images/nodejs.png", color: "#7ddb5a", lines: ["API up on :4000", "Socket connected"], rx: 2.9, ry: 2.0, phase: 3.142 },
  { name: "PostgreSQL", img: "/images/postgresql.png", color: "#6fa8dc", lines: ["Migrating schema…", "Query 3ms ✓"], rx: 3.2, ry: 2.2, phase: 3.927 },
  { name: "Docker", img: "/images/docker.png", color: "#3aa0ff", lines: ["Building image…", "Container healthy ✓"], rx: 2.8, ry: 1.9, phase: 4.712 },
  { name: "TypeScript", img: "/images/typescript.png", color: "#4f8fe8", lines: ["0 type errors ✓", "Inferring types…"], rx: 3.1, ry: 2.1, phase: 5.498 },
];
const SPEED = 0.2;
const brighten = (c: string, k = 2) => new THREE.Color(c).multiplyScalar(k);

function Agent({ def, index, onRef }: { def: AgentDef; index: number; onRef: (o: THREE.Group | null) => void }) {
  const g = useRef<THREE.Group | null>(null);
  const tex = useTexture(def.img);
  const [hover, setHover] = useState(false);
  const [tick, setTick] = useState(0);
  const target = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const rim = useMemo(() => brighten(def.color, 1.6), [def.color]);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2200);
    return () => clearInterval(id);
  }, []);

  useFrame((s) => {
    const o = g.current;
    if (!o) return;
    const t = s.clock.elapsedTime * SPEED + def.phase;
    o.position.set(Math.cos(t) * def.rx, Math.sin(t * 1.7) * 0.35 + Math.sin(t) * def.ry * 0.55, Math.sin(t) * 1.9);
    o.rotation.y += (-Math.cos(t) * 0.55 - o.rotation.y) * 0.08;
    o.rotation.x = Math.sin(s.clock.elapsedTime * 0.7 + index) * 0.08;
    o.rotation.z = Math.sin(s.clock.elapsedTime * 0.8 + index * 2) * 0.07;
    const k = hover ? 1.22 : 1;
    target.set(k, k, k);
    o.scale.lerp(target, 0.12);
  });

  const show = hover || (tick + index) % 4 === 0;
  const text = hover ? def.name : def.lines[Math.floor((tick + index) / 4) % def.lines.length];

  return (
    <group
      ref={(el) => { g.current = el; onRef(el); }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
    >
      <RoundedBox args={[1.31, 1.31, 0.26]} radius={0.29} smoothness={4} position={[0, 0, -0.02]}>
        <meshBasicMaterial color={rim} toneMapped={false} />
      </RoundedBox>
      <RoundedBox args={[1.25, 1.25, 0.32]} radius={0.26} smoothness={5}>
        <meshPhysicalMaterial color="#10102a" metalness={0.55} roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.5} />
      </RoundedBox>
      <mesh position={[0, 0, 0.17]}>
        <planeGeometry args={[0.8, 0.8]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
      <Html position={[0, 1.05, 0]} center zIndexRange={[0, 0]} style={{ pointerEvents: "none" }}>
        <div
          style={{ opacity: show ? 1 : 0, borderColor: def.color }}
          className="whitespace-nowrap rounded-full border bg-black/70 px-3 py-1 font-mono text-[11px] text-white shadow-lg backdrop-blur transition-opacity duration-500"
        >
          {hover ? "" : <span style={{ color: def.color }}>● </span>}
          {text}
        </div>
      </Html>
    </group>
  );
}

function Beam({ get, color, offset }: { get: () => THREE.Object3D | null; color: string; offset: number }) {
  const bar = useRef<THREE.Mesh>(null);
  const packet = useRef<THREE.Mesh>(null);
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const col = useMemo(() => brighten(color, 2.2), [color]);

  useFrame((s) => {
    const o = get();
    if (!o || !bar.current || !packet.current) return;
    const dist = o.position.length();
    dir.copy(o.position).normalize();
    const start = 1.55, end = dist - 0.85;
    const len = Math.max(0.01, end - start);
    bar.current.position.copy(dir).multiplyScalar(start + len / 2);
    bar.current.quaternion.setFromUnitVectors(up, dir);
    bar.current.scale.set(1, len, 1);
    const t = (s.clock.elapsedTime * 0.32 + offset) % 1;
    packet.current.position.copy(dir).multiplyScalar(start + len * t);
    packet.current.scale.setScalar(0.5 + Math.sin(t * Math.PI) * 0.9);
  });

  return (
    <>
      <mesh ref={bar}>
        <cylinderGeometry args={[0.008, 0.008, 1, 6]} />
        <meshBasicMaterial color={col} transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <mesh ref={packet}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color={col} toneMapped={false} />
      </mesh>
    </>
  );
}

function Core() {
  const raw = useTexture("/images/profile.jpg");
  const tex = useMemo(() => {
    const t = raw.clone();
    t.repeat.set(1, 0.8);
    t.offset.set(0, 0.2);
    t.needsUpdate = true;
    return t;
  }, [raw]);
  const glow = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const x = c.getContext("2d")!;
    const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,255,255,0.9)");
    gr.addColorStop(0.35, "rgba(255,255,255,0.25)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = gr;
    x.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }, []);
  const r1 = useRef<THREE.Mesh>(null), r2 = useRef<THREE.Mesh>(null), r3 = useRef<THREE.Mesh>(null), body = useRef<THREE.Group>(null);

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    if (r1.current) r1.current.rotation.z += dt * 0.25;
    if (r2.current) { r2.current.rotation.y += dt * 0.35; r2.current.rotation.z += dt * 0.15; }
    if (r3.current) { r3.current.rotation.x += dt * 0.12; r3.current.rotation.y -= dt * 0.28; }
    if (body.current) body.current.position.y = Math.sin(t * 0.9) * 0.08;
  });

  return (
    <group ref={body}>
      <sprite scale={[7.5, 7.5, 1]} position={[0, 0, -0.6]}>
        <spriteMaterial map={glow} color={brighten("#7c5cff", 1.2)} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      <sprite scale={[4.6, 4.6, 1]} position={[0, 0, -0.5]}>
        <spriteMaterial map={glow} color={brighten("#22d3ee", 1.2)} transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      <mesh>
        <circleGeometry args={[1.35, 96]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh ref={r1}>
        <torusGeometry args={[1.45, 0.035, 16, 160]} />
        <meshBasicMaterial color={brighten("#22d3ee", 2.2)} toneMapped={false} />
      </mesh>
      <mesh ref={r2} rotation={[1.25, 0, 0]}>
        <torusGeometry args={[2.0, 0.012, 12, 200]} />
        <meshBasicMaterial color={brighten("#8b5cf6", 2.4)} toneMapped={false} />
      </mesh>
      <mesh ref={r3} rotation={[-1.0, 0.3, 0]}>
        <torusGeometry args={[2.45, 0.01, 12, 200]} />
        <meshBasicMaterial color={brighten("#f472b6", 2.4)} toneMapped={false} />
      </mesh>
      <Html position={[0, -1.95, 0]} center zIndexRange={[0, 0]} style={{ pointerEvents: "none" }}>
        <div className="whitespace-nowrap rounded-full border border-white/20 bg-black/60 px-4 py-1.5 font-mono text-xs text-white backdrop-blur">
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400" />
          orchestrating {AGENTS.length} agents
        </div>
      </Html>
    </group>
  );
}

function Scene() {
  const root = useRef<THREE.Group>(null);
  const items = useRef<(THREE.Group | null)[]>([]);
  const { viewport } = useThree();
  const wide = viewport.width > 11;
  const base = wide ? 0.8 : Math.min(0.95, viewport.width / 8.8);
  const ox = wide ? viewport.width * 0.245 : 0;

  useFrame((_, dt) => {
    const g = root.current;
    if (!g) return;
    const k = Math.min(1, dt * 3);
    const mx = pointer.x > -9000 ? (pointer.x / innerWidth) * 2 - 1 : 0;
    const my = pointer.y > -9000 ? (pointer.y / innerHeight) * 2 - 1 : 0;
    g.rotation.y += (mx * 0.3 - g.rotation.y) * k;
    g.rotation.x += (my * 0.18 - g.rotation.x) * k;
    const p = Math.min(1, scrollY / innerHeight);
    g.position.y = p * 2.4;
    g.scale.setScalar(base * (1 - p * 0.3));
  });

  return (
    <>
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={5} position={[0, 5, -4]} scale={[12, 3, 1]} color="#8b5cf6" />
        <Lightformer form="rect" intensity={4} position={[-6, 0, 3]} scale={[3, 8, 1]} color="#22d3ee" />
        <Lightformer form="rect" intensity={3} position={[6, -2, 2]} scale={[3, 6, 1]} color="#f472b6" />
        <Lightformer form="circle" intensity={2} position={[0, 0, 8]} scale={5} color="#ffffff" />
      </Environment>
      <ambientLight intensity={0.35} />
      <group ref={root} position={[ox, 0, 0]} scale={base}>
        <Core />
        {AGENTS.map((a, i) => (
          <group key={a.name}>
            <Beam get={() => items.current[i]} color={a.color} offset={i / AGENTS.length} />
            <Agent def={a} index={i} onRef={(o) => { items.current[i] = o; }} />
          </group>
        ))}
        <Sparkles count={90} scale={[13, 7, 6]} size={2.4} speed={0.35} opacity={0.7} color="#9fb4ff" />
      </group>
    </>
  );
}

export default function Hero3D() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 11], fov: 40 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: location.search.includes("snap") }}
      >
        <Suspense fallback={null}>
          <Scene />
          <EffectComposer multisampling={0}>
            <Bloom intensity={1.0} luminanceThreshold={0.4} luminanceSmoothing={0.25} mipmapBlur />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
