"use client";

import dynamic from "next/dynamic";
import { useZoneStore } from "@/stores/zoneStore";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ZoneOverlay } from "@/components/zones/ZoneOverlay";
import { MagneticCursor } from "@/components/ui/MagneticCursor";
import { zones } from "@/data/portfolio";

const SceneCanvas = dynamic(
  () =>
    import("@/components/canvas/SceneCanvas").then((mod) => mod.SceneCanvas),
  { ssr: false, loading: () => <LoadingScreen /> }
);

function HubOverlay() {
  const activeZone = useZoneStore((s) => s.activeZone);

  if (activeZone) return null;

  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <span className="block font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-tight text-[color:var(--text)]">
          Srusti Sain
        </span>
        <span className="block font-mono text-[clamp(0.6rem,1.2vw,0.8rem)] text-[color:var(--text-muted)] mt-2 tracking-[2px] uppercase">
          Lab Automation &middot; AI/ML &middot; Neuroscience
        </span>
      </div>
    </div>
  );
}

function MobileFallback() {
  const activeZone = useZoneStore((s) => s.activeZone);
  const setActiveZone = useZoneStore((s) => s.setActiveZone);

  if (activeZone) return null;

  return (
    <div className="min-h-screen flex flex-col items-center pt-12 pb-10 px-5">
      {/* Name */}
      <div className="text-center mb-10">
        <span className="block font-heading text-3xl font-bold text-[color:var(--text)]">
          Srusti Sain
        </span>
        <span className="block font-mono text-[10px] text-[color:var(--text-muted)] mt-2 tracking-[2px] uppercase">
          Lab Automation &middot; AI/ML &middot; Neuroscience
        </span>
      </div>

      {/* Zone cards */}
      {zones.map((zone) => (
        <button
          key={zone.id}
          onClick={() => setActiveZone(zone.id)}
          className="w-full max-w-sm glass rounded-2xl p-6 mb-4 text-center cursor-pointer hover:border-[var(--text-sec)] transition-all"
        >
          <span className="block font-heading text-lg font-semibold text-[color:var(--text)]">
            {zone.title}
          </span>
          <span className="block text-sm text-[color:var(--text-sec)] mt-1">
            {zone.subtitle}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function Home() {
  const tier = useDeviceCapability();

  return (
    <main>
      <MagneticCursor />
      <ThemeToggle />

      {tier !== "low" ? (
        <>
          <SceneCanvas />
          <HubOverlay />
        </>
      ) : (
        <MobileFallback />
      )}

      <ZoneOverlay />
    </main>
  );
}
