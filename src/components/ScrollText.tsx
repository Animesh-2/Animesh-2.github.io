"use client";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(p, range, [0.14, 1]);
  return (
    <span className="mr-[0.28em] inline-block">
      <motion.span style={{ opacity: o }} className="inline-block">{w}</motion.span>
    </span>
  );
}

/** Words light up one by one as you scroll through the paragraph. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

/** Text that decodes itself when scrolled into view. */
export function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!inView || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let f = 0;
    const id = setInterval(() => {
      f++;
      if (f > text.length + 6) { setOut(text); clearInterval(id); return; }
      setOut(
        text.split("").map((c, i) => (c === " " || i < f - 4 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""),
      );
    }, 32);
    return () => clearInterval(id);
  }, [inView, text]);

  return <span ref={ref} className={className} aria-label={text}>{out}</span>;
}
