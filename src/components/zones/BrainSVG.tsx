"use client";

import { useRef, useEffect, useState } from "react";
import { eegSignal } from "@/components/scenes/neuro/eegSignal";

const REGIONS = [
  { id: "brFrontalL", d: "M60,40 Q30,35 25,65 Q20,85 35,100 Q45,108 60,105" },
  { id: "brParietalL", d: "M60,40 Q65,20 85,18 Q95,18 100,30 L100,50 Q80,45 60,50" },
  { id: "brTemporalL", d: "M35,100 Q25,115 30,135 Q38,152 60,155 Q70,152 75,140 L60,105" },
  { id: "brOccipitalL", d: "M60,105 Q75,140 80,130 Q90,118 100,115 L100,80 Q80,90 60,105" },
  { id: "brFrontalR", d: "M140,40 Q170,35 175,65 Q180,85 165,100 Q155,108 140,105" },
  { id: "brParietalR", d: "M140,40 Q135,20 115,18 Q105,18 100,30 L100,50 Q120,45 140,50" },
  { id: "brTemporalR", d: "M165,100 Q175,115 170,135 Q162,152 140,155 Q130,152 125,140 L140,105" },
  { id: "brOccipitalR", d: "M140,105 Q125,140 120,130 Q110,118 100,115 L100,80 Q120,90 140,105" },
];

export function BrainSVG() {
  const [activeRegions, setActiveRegions] = useState<Set<number>>(new Set());
  const timeRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    function update() {
      timeRef.current += 0.04;
      const active = new Set<number>();
      const signals = [0, 1, 2].map((ch) => eegSignal(timeRef.current, ch));

      REGIONS.forEach((_, i) => {
        const sigIdx = i % 3;
        if (Math.abs(signals[sigIdx]) > 0.2 + (i % 3) * 0.05) {
          active.add(i);
        }
      });

      setActiveRegions(active);
      rafRef.current = requestAnimationFrame(update);
    }

    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="text-center mx-auto opacity-25">
      <svg viewBox="0 0 200 180" className="w-[180px] h-[160px] mx-auto">
        {REGIONS.map((region, i) => (
          <path
            key={region.id}
            d={region.d}
            className={`brain-region ${activeRegions.has(i) ? "active" : ""}`}
          />
        ))}
        <line
          x1="100" y1="18" x2="100" y2="115"
          stroke="var(--nc)"
          strokeWidth="0.8"
          opacity="0.3"
        />
      </svg>
    </div>
  );
}
