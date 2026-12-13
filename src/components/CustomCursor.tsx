"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { pointer, useMedia } from "@/lib/pointer";

const HOVER = "a, button, input, textarea, [data-cursor]";

export function CustomCursor() {
  const fine = useMedia("(pointer: fine)");
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (!fine) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!(e.target as Element | null)?.closest?.(HOVER));
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    addEventListener("mousemove", move);
    addEventListener("mousedown", d);
    addEventListener("mouseup", u);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      removeEventListener("mousemove", move);
      removeEventListener("mousedown", d);
      removeEventListener("mouseup", u);
    };
  }, [fine, x, y]);

  if (!fine) return null;
  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: rx, y: ry }}
        className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      >
        <motion.div
          animate={{ scale: down ? 0.7 : hover ? 2.4 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="-ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-white"
        />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      >
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white" />
      </motion.div>
    </>
  );
}
