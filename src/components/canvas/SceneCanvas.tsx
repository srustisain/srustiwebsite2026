"use client";

import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { PortfolioScene } from "./PortfolioScene";
import { Suspense, useState } from "react";
import { HUB_CAMERA } from "@/data/portfolio";

export function SceneCanvas() {
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      className="r3f-canvas"
      camera={{
        position: HUB_CAMERA.position,
        fov: 50,
        near: 0.1,
        far: 100,
      }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true }}
    >
      <PerformanceMonitor
        onIncline={() => setDpr(2)}
        onDecline={() => setDpr(1)}
      >
        <Suspense fallback={null}>
          <PortfolioScene />
          <EffectComposer>
            <Bloom
              intensity={0.3}
              luminanceThreshold={0.6}
              luminanceSmoothing={0.9}
            />
            <Vignette offset={0.3} darkness={0.6} />
          </EffectComposer>
        </Suspense>
        <AdaptiveDpr pixelated />
      </PerformanceMonitor>
    </Canvas>
  );
}
