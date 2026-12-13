"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Download, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { sections } from "@/data/portfolio";
import { confetti, emit, toggleTheme } from "@/lib/fx";

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const sync = () => setTheme(document.documentElement.dataset.theme ?? "dark");
    sync();
    window.addEventListener("themechange", sync);
    const onScroll = () => setScrolled(scrollY > 20);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("themechange", sync);
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const logoClick = (e: React.MouseEvent) => {
    const n = clicks + 1;
    setClicks(n);
    if (n >= 5) {
      e.preventDefault();
      setClicks(0);
      confetti();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "glass border-x-0 border-t-0" : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#home" onClick={logoClick} className="font-mono text-lg font-bold" title="Click me 5 times 👀">
          <span className="gradient-text">&lt;animesh /&gt;</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s}>
              <a
                href={`#${s}`}
                className={`relative rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${
                  active === s ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {active === s && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-card ring-1 ring-line"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {s}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => emit("palette")}
            className="hidden items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-muted transition hover:text-fg sm:flex"
            aria-label="Open command palette"
          >
            <Command size={14} /> <span>Ctrl K</span>
          </button>
          <button
            onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
            className="grid h-9 w-9 place-items-center rounded-full glass transition hover:scale-110"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="/resume.pdf"
            download
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-a1 to-a2 px-4 py-2 text-sm font-medium text-white transition hover:scale-105 sm:flex"
          >
            <Download size={14} /> Resume
          </a>
          <button className="grid h-9 w-9 place-items-center rounded-full glass md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass overflow-hidden border-x-0 md:hidden"
          >
            {[...sections, "resume"].map((s) => (
              <li key={s}>
                <a
                  href={s === "resume" ? "/resume.pdf" : `#${s}`}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-3 capitalize text-muted hover:text-fg"
                >
                  {s}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
