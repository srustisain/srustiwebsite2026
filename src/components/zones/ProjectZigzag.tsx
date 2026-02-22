"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ZoneId } from "@/types";
import { projects } from "@/data/portfolio";

export function ProjectZigzag({ zoneId }: { zoneId: ZoneId }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const zoneProjects = projects.filter((p) => p.zone === zoneId);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll(".zigzag-card");
    cards.forEach((card, i) => {
      gsap.to(card, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        delay: 0.3 + i * 0.2,
        ease: "power2.out",
      });
    });
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col gap-5">
      {zoneProjects.map((p) => (
        <div
          key={p.title}
          className={`zigzag-card max-w-[520px] p-6 rounded-2xl bg-[var(--glass)] border border-[var(--glass-border)] ${
            p.side === "left"
              ? "left mr-auto border-l-[3px] border-l-[var(--accent)]"
              : "right ml-auto border-r-[3px] border-r-[var(--accent)] text-right"
          }`}
        >
          <div
            className={`inline-block font-mono text-[9px] font-semibold tracking-[1.5px] px-2.5 py-0.5 rounded-md bg-[var(--accent-dim)] text-[color:var(--accent)] mb-2.5 ${
              p.badgeColor === "nr" ? "!bg-[var(--nr-dim)] !text-[var(--nr)]" : ""
            }`}
          >
            {p.badge}
          </div>
          <h3 className="font-heading text-base font-semibold text-[color:var(--text)] mb-1.5">
            {p.title}
          </h3>
          <p className="text-sm text-[color:var(--text-sec)] leading-relaxed">
            {p.description}
          </p>
        </div>
      ))}
    </div>
  );
}
