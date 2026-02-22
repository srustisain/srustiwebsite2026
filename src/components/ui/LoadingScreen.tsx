"use client";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-[var(--bg)]">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-[var(--text-muted)] border-t-[var(--text)] rounded-full animate-spin mb-4 mx-auto" />
        <p className="font-mono text-xs text-[color:var(--text-muted)] tracking-wider uppercase">
          Loading
        </p>
      </div>
    </div>
  );
}
