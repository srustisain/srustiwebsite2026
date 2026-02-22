import { create } from "zustand";
import { ZoneId } from "@/types";

interface ZoneState {
  activeZone: ZoneId | null;
  isTransitioning: boolean;
  theme: "dark" | "light";
  setActiveZone: (zone: ZoneId | null) => void;
  setTransitioning: (v: boolean) => void;
  toggleTheme: () => void;
  setTheme: (t: "dark" | "light") => void;
}

export const useZoneStore = create<ZoneState>((set) => ({
  activeZone: null,
  isTransitioning: false,
  theme: "dark",
  setActiveZone: (zone) => set({ activeZone: zone }),
  setTransitioning: (v) => set({ isTransitioning: v }),
  toggleTheme: () =>
    set((s) => {
      const next = s.theme === "dark" ? "light" : "dark";
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", next === "dark");
        document.cookie = `theme=${next};path=/;max-age=31536000`;
      }
      return { theme: next };
    }),
  setTheme: (t) => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", t === "dark");
    }
    set({ theme: t });
  },
}));
