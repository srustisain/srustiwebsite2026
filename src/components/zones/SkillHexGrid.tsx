"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ZoneId } from "@/types";
import { skills } from "@/data/portfolio";

const CIRCUMFERENCE = 188.5;

function HexBadge({
  name,
  percentage,
  delay,
}: {
  name: string;
  percentage: number;
  delay: number;
}) {
  const ringRef = useRef<SVGCircleElement>(null);
  const valRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const targetOffset = CIRCUMFERENCE * (1 - percentage / 100);

    gsap.to(ringRef.current, {
      strokeDashoffset: targetOffset,
      duration: 1.2,
      delay,
      ease: "power2.out",
    });

    gsap.to(
      { val: 0 },
      {
        val: percentage,
        duration: 1.2,
        delay,
        ease: "power2.out",
        onUpdate: function () {
          if (valRef.current)
            valRef.current.textContent = Math.round(this.targets()[0].val) + "%";
        },
      }
    );
  }, [percentage, delay]);

  return (
    <div className="hex-clip w-[108px] h-[118px] bg-[var(--glass-strong)] flex flex-col items-center justify-center gap-0.5 hover:scale-[1.08] hover:bg-[rgba(255,255,255,0.08)] transition-transform">
      <svg
        className="w-[50px] h-[50px] -rotate-90"
        viewBox="0 0 80 80"
      >
        <circle cx="40" cy="40" r="30" className="ring-track" />
        <circle
          ref={ringRef}
          cx="40"
          cy="40"
          r="30"
          className="ring-fill"
          style={{ strokeDashoffset: CIRCUMFERENCE }}
        />
      </svg>
      <span
        ref={valRef}
        className="font-mono text-[13px] font-semibold text-[color:var(--accent)]"
      >
        0%
      </span>
      <span className="text-[9px] font-medium text-[color:var(--text-sec)] text-center leading-tight max-w-[80px]">
        {name}
      </span>
    </div>
  );
}

export function SkillHexGrid({ zoneId }: { zoneId: ZoneId }) {
  const zoneSkills = skills.filter((s) => s.zone === zoneId);
  const topRow = zoneSkills.slice(0, 3);
  const bottomRow = zoneSkills.slice(3, 5);

  return (
    <div>
      <div className="flex justify-center gap-2.5">
        {topRow.map((s, i) => (
          <HexBadge key={s.name} name={s.name} percentage={s.percentage} delay={i * 0.1} />
        ))}
      </div>
      <div className="flex justify-center gap-2.5 -mt-3.5">
        {bottomRow.map((s, i) => (
          <HexBadge
            key={s.name}
            name={s.name}
            percentage={s.percentage}
            delay={(i + 3) * 0.1}
          />
        ))}
      </div>
    </div>
  );
}
