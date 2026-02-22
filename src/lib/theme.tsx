"use client";

import { useEffect } from "react";
import { useZoneStore } from "@/stores/zoneStore";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const setTheme = useZoneStore((s) => s.setTheme);

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((c) => c.startsWith("theme="));
    const saved = cookie?.split("=")[1] as "dark" | "light" | undefined;
    const preferred = saved || "dark";
    setTheme(preferred);
  }, [setTheme]);

  return <>{children}</>;
}
