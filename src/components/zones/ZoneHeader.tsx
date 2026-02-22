"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { Zone } from "@/types";

export function ZoneHeader({ zone }: { zone: Zone }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    if (titleRef.current) {
      tl.fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 });
    }
    if (subRef.current) {
      tl.fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3");
    }
  }, []);

  return (
    <header className="text-center max-w-[600px] mx-auto mb-6 pt-12">
      <h1
        ref={titleRef}
        className="font-heading text-[clamp(2rem,5vw,3rem)] font-bold my-2 text-[color:var(--text)] opacity-0"
      >
        {zone.title}
      </h1>
      <p
        ref={subRef}
        className="text-base text-[color:var(--text-sec)] leading-relaxed opacity-0"
      >
        {zone.subtitle}
      </p>
    </header>
  );
}
