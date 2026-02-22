"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useZoneStore } from "@/stores/zoneStore";
import { ZoneId } from "@/types";
import { zones } from "@/data/portfolio";
import { ZoneHeader } from "./ZoneHeader";
import { SkillHexGrid } from "./SkillHexGrid";
import { ProjectZigzag } from "./ProjectZigzag";
import { AchievementStrip } from "./AchievementStrip";
import { CodeTyping } from "./CodeTyping";
import { BrainSVG } from "./BrainSVG";
import { BackButton } from "@/components/ui/BackButton";

export function ZoneOverlay() {
  const activeZone = useZoneStore((s) => s.activeZone);
  const setActiveZone = useZoneStore((s) => s.setActiveZone);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current) return;

    if (activeZone) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.4, ease: "power2.out" }
      );
    }
  }, [activeZone]);

  if (!activeZone) return null;

  const zone = zones.find((z) => z.id === activeZone)!;
  const zoneClass =
    activeZone === "lab"
      ? "zone-lab"
      : activeZone === "ai"
      ? "zone-ai"
      : "zone-neuro";

  return (
    <div
      ref={overlayRef}
      className={`zone-overlay ${zoneClass}`}
      style={{ opacity: 0 }}
    >
      <div className="relative z-10 min-h-screen px-5 py-10 pb-20 overflow-y-auto">
        <BackButton onClick={() => setActiveZone(null)} />

        <ZoneHeader zone={zone} />

        <div className="w-full max-w-[700px] h-[50px] mx-auto my-8 clip-diagonal bg-gradient-to-r from-[var(--accent-dim)] to-transparent opacity-20" />

        <section className="max-w-[700px] mx-auto mb-8">
          <h2 className="font-mono text-[11px] font-semibold tracking-[2.5px] uppercase text-center mb-7 text-[color:var(--accent)]">
            Core Skills
          </h2>
          <SkillHexGrid zoneId={activeZone} />
        </section>

        <div className="w-full max-w-[700px] h-[50px] mx-auto my-8 opacity-20" />

        <section className="max-w-[700px] mx-auto mb-8">
          <h2 className="font-mono text-[11px] font-semibold tracking-[2.5px] uppercase text-center mb-7 text-[color:var(--accent)]">
            Key Projects
          </h2>
          <ProjectZigzag zoneId={activeZone} />
        </section>

        <div className="w-full max-w-[700px] h-[50px] mx-auto my-8 opacity-20" />

        {activeZone === "ai" && (
          <section className="max-w-[700px] mx-auto mb-8">
            <h2 className="font-mono text-[11px] font-semibold tracking-[2.5px] uppercase text-center mb-7 text-[color:var(--accent)]">
              Sample Code
            </h2>
            <CodeTyping />
            <div className="w-full max-w-[700px] h-[50px] mx-auto my-8 opacity-20" />
          </section>
        )}

        {activeZone === "neuro" && (
          <div className="mb-8">
            <BrainSVG />
          </div>
        )}

        <section className="max-w-[700px] mx-auto">
          <h2 className="font-mono text-[11px] font-semibold tracking-[2.5px] uppercase text-center mb-7 text-[color:var(--accent)]">
            Achievements
          </h2>
          <AchievementStrip zoneId={activeZone} />
        </section>
      </div>
    </div>
  );
}
