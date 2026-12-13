"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Mail, Moon, PartyPopper, Search, Sparkles, Terminal as T } from "lucide-react";
import { Github, Linkedin } from "./Brand";
import { useEffect, useMemo, useRef, useState } from "react";
import { profile, sections } from "@/data/portfolio";
import { emit, on, scrollToId, toggleTheme } from "@/lib/fx";

type Item = { label: string; hint: string; icon: React.ReactNode; run: () => void };

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(
    () => [
      ...sections.map((s) => ({ label: `Go to ${s}`, hint: "Navigate", icon: <Search size={16} />, run: () => scrollToId(s) })),
      { label: "Toggle dark / light theme", hint: "Action", icon: <Moon size={16} />, run: () => toggleTheme() },
      { label: "Download resume", hint: "Action", icon: <Download size={16} />, run: () => window.open("/resume.pdf", "_blank") },
      { label: "Send me an email", hint: "Contact", icon: <Mail size={16} />, run: () => (location.href = `mailto:${profile.email}`) },
      { label: "Open GitHub", hint: "Link", icon: <Github size={16} />, run: () => window.open(profile.github, "_blank") },
      { label: "Open LinkedIn", hint: "Link", icon: <Linkedin size={16} />, run: () => window.open(profile.linkedin, "_blank") },
      { label: "Summon a bug 🐛 (squash it!)", hint: "Fun", icon: <Sparkles size={16} />, run: () => emit("bug") },
      { label: "Throw confetti", hint: "Fun", icon: <Sparkles size={16} />, run: () => emit("confetti") },
      { label: "Party mode", hint: "Fun", icon: <PartyPopper size={16} />, run: () => emit("party") },
      { label: "Enter the Matrix", hint: "Fun", icon: <T size={16} />, run: () => emit("matrix") },
    ],
    [],
  );
  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  const close = () => {
    setOpen(false);
    setTimeout(() => { setQ(""); setSel(0); }, 250);
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") close();
    };
    addEventListener("keydown", k);
    const off = on("palette", () => setOpen(true));
    return () => {
      removeEventListener("keydown", k);
      off();
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 30);
  }, [open]);

  const exec = (i?: Item) => {
    if (!i) return;
    close();
    setTimeout(i.run, 150);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-label="Command palette"
            initial={{ y: -20, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -20, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="text-muted" />
              <input
                ref={input}
                value={q}
                onChange={(e) => { setQ(e.target.value); setSel(0); }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, filtered.length - 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
                  if (e.key === "Enter") exec(filtered[sel]);
                }}
                placeholder="Type a command or search…"
                className="h-14 flex-1 bg-transparent outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 text-xs text-muted">Esc</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="p-4 text-center text-sm text-muted">Nothing found 🕵️</li>}
              {filtered.map((it, i) => (
                <li key={it.label}>
                  <button
                    onMouseEnter={() => setSel(i)}
                    onClick={() => exec(it)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${i === sel ? "bg-card ring-1 ring-line" : ""}`}
                  >
                    <span className="text-a2">{it.icon}</span>
                    <span className="flex-1">{it.label}</span>
                    <span className="text-xs text-muted">{it.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
