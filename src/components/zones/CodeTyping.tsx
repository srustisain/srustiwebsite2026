"use client";

import { useRef, useEffect, useState } from "react";
import { codeLines } from "@/data/portfolio";

export function CodeTyping() {
  const [html, setHtml] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let li = 0,
      ti = 0,
      ci = 0;
    let result = "";
    let cancelled = false;

    function next() {
      if (cancelled) return;
      if (li >= codeLines.length) {
        setShowCursor(false);
        return;
      }

      const line = codeLines[li];
      const token = line.tokens[ti];
      const ch = token.t[ci];

      if (ci === 0 && token.c) {
        result += `<span class="code-${token.c}">`;
      }

      result += ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch;
      ci++;

      if (ci >= token.t.length) {
        if (token.c) result += "</span>";
        ci = 0;
        ti++;
        if (ti >= line.tokens.length) {
          ti = 0;
          li++;
          if (li < codeLines.length) result += "<br/>";
        }
      }

      setHtml(result);
      const delay = ch === "(" || ch === ")" || ch === "," ? 55 : 28;
      setTimeout(next, delay);
    }

    const startTimer = setTimeout(next, 500);
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
  }, []);

  return (
    <div className="bg-black/30 border border-[var(--glass-border)] rounded-xl px-6 py-5 font-mono text-[13px] leading-[1.8] text-[color:var(--text-sec)] mx-auto max-w-[520px] min-h-[80px] overflow-x-auto">
      <span dangerouslySetInnerHTML={{ __html: html }} />
      {showCursor && <span className="code-cursor" />}
    </div>
  );
}
