"use client";

import { Suspense } from "react";
import { HubBackground } from "./HubBackground";
import { CameraController } from "./CameraController";
import { OrbitHub } from "./OrbitHub";

export function PortfolioScene() {
  return (
    <>
      <CameraController />
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />

      <HubBackground />

      <Suspense fallback={null}>
        <OrbitHub />
      </Suspense>
    </>
  );
}
