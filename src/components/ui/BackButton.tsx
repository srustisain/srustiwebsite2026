"use client";

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="sticky top-0 z-10 glass rounded-xl px-5 py-2.5 font-mono text-xs text-[color:var(--text-sec)] hover:text-[color:var(--text)] hover:border-[var(--text-sec)] transition-all cursor-pointer mb-8"
    >
      &larr; Back to Hub
    </button>
  );
}
