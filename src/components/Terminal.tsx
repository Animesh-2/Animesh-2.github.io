"use client";
import { useEffect, useRef, useState } from "react";
import { certificate, journey, profile, projects, skills } from "@/data/portfolio";
import { emit, scrollToId, toggleTheme } from "@/lib/fx";
import { Reveal, SectionTitle } from "./Reveal";

type Line = { kind: "in" | "out"; text: string };

const HELP = [
  "Available commands:",
  "  about       who am I?",
  "  skills      what I work with",
  "  projects    things I've built",
  "  experience  where I've worked",
  "  education   where I've studied",
  "  contact     how to reach me",
  "  resume      download my resume",
  "  theme       toggle dark / light",
  "  confetti    🎉",
  "  matrix      enter the matrix",
  "  party       disco mode",
  "  coffee      ☕",
  "  bug         summon a bug to squash 🐛",
  "  clear       clear the screen",
  "(there may be hidden ones… try `sudo`)",
];

function run(cmd: string): string[] | "clear" {
  const [c, ...rest] = cmd.trim().toLowerCase().split(/\s+/);
  switch (c) {
    case "": return [];
    case "help": case "ls": return HELP;
    case "whoami": case "about": return [`${profile.name}, full-stack developer based in ${profile.location}, originally from ${profile.hometown}.`, profile.intro];
    case "skills": return [skills.map((s) => s.name).join("  ·  ")];
    case "projects": return projects.map((p) => `▸ ${p.title} [${p.stack.join(", ")}]`);
    case "experience": case "work": return journey.filter((j) => j.kind === "work").flatMap((j) => [`▸ ${j.title} @ ${j.org} (${j.period})`, ...(j.points ?? []).map((p) => `   - ${p}`)]);
    case "education": case "edu": return [...journey.filter((j) => j.kind === "edu").map((j) => `▸ ${j.title}, ${j.org} (${j.period})`), `★ Certificate: ${certificate.title}, ${certificate.issuer}`];
    case "contact": return [`email   ${profile.email}`, `phone   ${profile.phone}`, `github  ${profile.github}`];
    case "resume": window.open("/resume.pdf", "_blank"); return ["Opening resume…"];
    case "theme": return [`Switched to ${toggleTheme()} mode.`];
    case "confetti": emit("confetti"); return ["Boom! 🎉"];
    case "matrix": emit("matrix"); return ["Follow the white rabbit… (Esc to exit)"];
    case "party": emit("party"); return ["🪩 Let's go!"];
    case "coffee": return ["    ( (", "     ) )", "  ........", "  |      |]", "  \\      /", "   `----'", "Brewed. Productivity +100."];
    case "bug": emit("bug"); return ["A wild bug appears! 🐛 Click it before it escapes."];
    case "clear": return "clear";
    case "sudo":
      if (rest.join(" ").includes("hire")) { emit("confetti"); scrollToId("contact"); return ["[sudo] permission granted. Excellent choice. 🚀", "Taking you to the contact section…"]; }
      return ["animesh is not in the sudoers file. This incident will be reported. 👮"];
    case "rm": return ["Nice try. 😏"];
    case "exit": return ["There is no escape. Try `help`."];
    default: return [`command not found: ${c}. Type \`help\`.`];
  }
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "Welcome to animesh-os v1.0 🚀" },
    { kind: "out", text: "Type `help` to see what I can do." },
  ]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [idx, setIdx] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const out = run(value);
    setHist((h) => (value.trim() ? [value, ...h] : h));
    setIdx(-1);
    setLines((l) =>
      out === "clear" ? [] : [...l, { kind: "in", text: value }, ...out.map((t) => ({ kind: "out" as const, text: t }))],
    );
    setValue("");
  };

  const keys = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp" && hist.length) {
      e.preventDefault();
      const n = Math.min(idx + 1, hist.length - 1);
      setIdx(n);
      setValue(hist[n]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const n = idx - 1;
      setIdx(n);
      setValue(n < 0 ? "" : hist[n]);
    }
  };

  return (
    <section id="terminal" className="py-28 lg:py-40">
      <div className="wrap">
        <SectionTitle num="05" eyebrow="playground" title="Talk to my terminal" />
        <Reveal>
          <div className="overflow-hidden rounded-2xl glass shadow-2xl" onClick={() => input.current?.focus()}>
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-3 font-mono text-xs text-muted">guest@animesh-os: ~</span>
            </div>
            <div ref={box} className="h-96 overflow-y-auto p-5 font-mono text-sm leading-relaxed">
              {lines.map((l, i) => (
                <div key={i} className={`whitespace-pre-wrap break-words ${l.kind === "in" ? "text-fg" : "text-muted"}`}>
                  {l.kind === "in" && <span className="text-a2">guest@animesh-os:~$ </span>}
                  {l.text}
                </div>
              ))}
              <form onSubmit={submit} className="flex">
                <label htmlFor="term" className="text-a2">guest@animesh-os:~$&nbsp;</label>
                <input
                  id="term"
                  ref={input}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={keys}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="min-w-0 flex-1 bg-transparent text-fg outline-none"
                />
              </form>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["help", "projects", "coffee", "matrix", "sudo hire animesh"].map((c) => (
              <button
                key={c}
                onClick={() => {
                  const out = run(c);
                  setLines((l) => (out === "clear" ? [] : [...l, { kind: "in", text: c }, ...out.map((t) => ({ kind: "out" as const, text: t }))]));
                }}
                className="rounded-full glass px-3 py-1 font-mono text-xs text-muted transition hover:text-a2"
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
