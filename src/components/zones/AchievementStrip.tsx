"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ZoneId } from "@/types";
import { achievements } from "@/data/portfolio";

function StatCounter({
  value,
  suffix,
  label,
  decimal,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  decimal?: number;
  delay: number;
}) {
  const valRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!valRef.current || value === 0) {
      if (valRef.current && value === 0 && label === "BCI Processing") {
        valRef.current.textContent = "Real-time";
      }
      return;
    }

    gsap.to(
      { val: 0 },
      {
        val: value,
        duration: 1.2,
        delay,
        ease: "power2.out",
        onUpdate: function () {
          if (!valRef.current) return;
          const v = this.targets()[0].val;
          valRef.current.textContent =
            (decimal ? v.toFixed(decimal) : Math.round(v).toString()) + suffix;
        },
      }
    );
  }, [value, suffix, decimal, delay, label]);

  return (
    <div className="text-center flex-1">
      <div
        ref={valRef}
        className="font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-bold text-[color:var(--accent)]"
      >
        0
      </div>
      <div className="font-mono text-[0.65rem] text-[color:var(--text-muted)] uppercase tracking-wider mt-1">
        {label}
      </div>
    </div>
  );
}

export function AchievementStrip({ zoneId }: { zoneId: ZoneId }) {
  const zoneAchievements = achievements.filter((a) => a.zone === zoneId);

  return (
    <div className="glass-strong flex justify-around items-center p-7 rounded-3xl gap-4 max-w-[700px] mx-auto">
      {zoneAchievements.map((a, i) => (
        <StatCounter
          key={a.label}
          value={a.value}
          suffix={a.suffix}
          label={a.label}
          decimal={a.decimal}
          delay={0.4 + i * 0.15}
        />
      ))}
    </div>
  );
}
