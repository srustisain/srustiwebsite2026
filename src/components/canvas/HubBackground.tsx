"use client";

import { InstancedParticles } from "@/components/three/InstancedParticles";
import { useZoneStore } from "@/stores/zoneStore";

export function HubBackground() {
  const theme = useZoneStore((s) => s.theme);
  const particleColor = theme === "dark" ? "#ffffff" : "#000000";

  return (
    <InstancedParticles
      count={80}
      spread={20}
      color={particleColor}
      size={0.04}
      speed={0.2}
      opacity={0.15}
    />
  );
}
