import { useSyncExternalStore } from "react";

/** Shared mouse position (viewport coords), updated by <CustomCursor/>. */
export const pointer = { x: -9999, y: -9999 };

export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}
