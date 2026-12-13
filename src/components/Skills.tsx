"use client";
import Image from "next/image";
import { skills } from "@/data/portfolio";
import { SectionTitle } from "./Reveal";

function Row({ reverse }: { reverse?: boolean }) {
  const items = [...skills, ...skills];
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="marquee-track flex w-max gap-5 py-3" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {items.map((s, i) => (
          <div
            key={i}
            className="group flex items-center gap-3 rounded-2xl glass px-6 py-4 transition hover:-translate-y-1 hover:border-a2"
          >
            <Image src={s.img} alt="" width={36} height={36} className="h-9 w-9 transition group-hover:scale-125 group-hover:rotate-6" />
            <span className="font-medium">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="02. skills" title="My toolbox" />
      </div>
      <div className="space-y-2">
        <Row />
        <Row reverse />
      </div>
      <p className="mx-auto mt-8 max-w-2xl px-5 text-center text-muted">
        Front-end with HTML, CSS, JavaScript and React; back-end with Node.js, Express and MongoDB; plus Java for the
        fundamentals. Hover a card, they&apos;re friendly.
      </p>
    </section>
  );
}
