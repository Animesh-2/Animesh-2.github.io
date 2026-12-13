export type FxEvent = "confetti" | "matrix" | "party" | "palette" | "bug";

/** Seconds the boot screen takes before the hero animations start. */
export const INTRO = 2.0;

export function emit(name: FxEvent) {
  window.dispatchEvent(new CustomEvent(`fx:${name}`));
}

export function on(name: FxEvent, fn: () => void) {
  const h = () => fn();
  window.addEventListener(`fx:${name}`, h);
  return () => window.removeEventListener(`fx:${name}`, h);
}

export async function confetti() {
  const { default: c } = await import("canvas-confetti");
  const colors = ["#d9b779", "#ffffff", "#a9a9a9", "#f1e3c4"];
  c({ particleCount: 120, spread: 80, origin: { y: 0.65 }, colors });
  setTimeout(() => c({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0 }, colors }), 200);
  setTimeout(() => c({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1 }, colors }), 350);
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function toggleTheme(origin?: { x: number; y: number }) {
  const el = document.documentElement;
  const next = el.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    el.dataset.theme = next;
    localStorage.setItem("theme", next);
    window.dispatchEvent(new Event("themechange"));
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
    return next;
  }
  const x = origin?.x ?? innerWidth - 60;
  const y = origin?.y ?? 30;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  doc.startViewTransition(apply).ready.then(() =>
    el.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 750, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" },
    ),
  );
  return next;
}
