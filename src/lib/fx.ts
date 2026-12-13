export type FxEvent = "confetti" | "matrix" | "party" | "palette";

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
  const colors = ["#8b5cf6", "#22d3ee", "#f472b6", "#facc15"];
  c({ particleCount: 120, spread: 80, origin: { y: 0.65 }, colors });
  setTimeout(() => c({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0 }, colors }), 200);
  setTimeout(() => c({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1 }, colors }), 350);
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function toggleTheme() {
  const el = document.documentElement;
  const next = el.dataset.theme === "light" ? "dark" : "light";
  el.dataset.theme = next;
  localStorage.setItem("theme", next);
  window.dispatchEvent(new Event("themechange"));
  return next;
}
