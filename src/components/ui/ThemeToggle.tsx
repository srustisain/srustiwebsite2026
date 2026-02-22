"use client";

import { useZoneStore } from "@/stores/zoneStore";

export function ThemeToggle() {
  const toggleTheme = useZoneStore((s) => s.toggleTheme);

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-5 right-5 z-[200] glass rounded-xl px-3.5 py-2 font-mono text-xs text-[color:var(--text-sec)] hover:text-[color:var(--text)] hover:border-[var(--text-sec)] transition-all cursor-pointer"
    >
      light / dark
    </button>
  );
}
