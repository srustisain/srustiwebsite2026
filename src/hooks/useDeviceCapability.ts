"use client";

import { useState, useEffect } from "react";

export type GpuTier = "high" | "mid" | "low";

export function useDeviceCapability(): GpuTier {
  const [tier, setTier] = useState<GpuTier>("high");

  useEffect(() => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const width = window.innerWidth;

    if (isMobile || width < 768) {
      setTier("low");
      return;
    }

    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl");
    if (!gl) {
      setTier("low");
      return;
    }

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    if (debugInfo) {
      const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      const low = /SwiftShader|llvmpipe|Mesa/i.test(renderer);
      if (low) {
        setTier("low");
        return;
      }
    }

    const dpr = window.devicePixelRatio || 1;
    if (dpr > 2 || navigator.hardwareConcurrency >= 8) {
      setTier("high");
    } else {
      setTier("mid");
    }
  }, []);

  return tier;
}
