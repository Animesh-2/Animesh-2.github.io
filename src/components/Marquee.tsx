"use client";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Giant text strip that speeds up, reverses and skews with your scroll velocity. */
export function VelocityMarquee({ text, base = -3, outline = false }: { text: string; base?: number; outline?: boolean }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const sm = useSpring(vel, { damping: 50, stiffness: 400 });
  const vf = useTransform(sm, [0, 1000], [0, 5], { clamp: false });
  const skewX = useTransform(sm, [-3000, 3000], [-16, 16]);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * base * (delta / 1000);
    if (vf.get() < 0) dir.current = -1;
    else if (vf.get() > 0) dir.current = 1;
    move += dir.current * move * vf.get();
    baseX.set(baseX.get() + move);
  });
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  const chunk = `${text} ✦ ${text} ✦ `;
  return (
    <div className="overflow-hidden py-3" aria-hidden>
      <motion.div style={{ x, skewX }} className="flex w-max whitespace-nowrap">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`pr-8 text-[clamp(3rem,9vw,9rem)] font-black uppercase leading-none tracking-tighter ${
              outline ? "text-outline" : "gradient-text"
            }`}
          >
            {chunk}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
