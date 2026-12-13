"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Scramble } from "./ScrollText";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ num, eyebrow, title }: { num: string; eyebrow: string; title: string }) {
  return (
    <div className="relative mb-14 lg:mb-20">
      <span aria-hidden className="text-outline-soft pointer-events-none absolute -top-10 right-0 select-none text-[clamp(6rem,18vw,16rem)] font-black leading-none sm:-top-16">
        {num}
      </span>
      <Reveal>
        <p className="font-mono text-sm text-a2">{"// "}{num}. {eyebrow}</p>
        <h2 className="mt-3 text-[clamp(2.5rem,7vw,6.5rem)] font-black leading-[0.95] tracking-tighter">
          <Scramble text={title} />
        </h2>
      </Reveal>
    </div>
  );
}
