"use client";

import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import { useZoneStore } from "@/stores/zoneStore";
import { HUB_CAMERA } from "@/data/portfolio";
import { zonePositions } from "@/stores/zonePositions";

export function CameraController() {
  const { camera } = useThree();
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const activeZone = useZoneStore((s) => s.activeZone);
  const setTransitioning = useZoneStore((s) => s.setTransitioning);
  const lookTarget = useRef(new THREE.Vector3());
  const pointerSmooth = useRef({ x: 0, y: 0 });

  // Subtle mouse parallax in hub view
  useFrame(({ pointer }) => {
    const store = useZoneStore.getState();
    if (!store.activeZone && !store.isTransitioning) {
      // Smooth the pointer for silky parallax
      pointerSmooth.current.x = THREE.MathUtils.lerp(
        pointerSmooth.current.x,
        pointer.x,
        0.04
      );
      pointerSmooth.current.y = THREE.MathUtils.lerp(
        pointerSmooth.current.y,
        pointer.y,
        0.04
      );

      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        HUB_CAMERA.position[0] + pointerSmooth.current.x * 0.5,
        0.05
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        HUB_CAMERA.position[1] + pointerSmooth.current.y * 0.35,
        0.05
      );
      camera.lookAt(0, 0, 0);
    }
  });

  // Zone transitions via GSAP
  useEffect(() => {
    if (tweenRef.current) tweenRef.current.kill();

    let targetPos: [number, number, number];
    let targetLookAt: [number, number, number];

    if (activeZone) {
      // Fly to wherever the zone currently is
      const pos = zonePositions[activeZone];
      targetPos = [pos.x, pos.y, pos.z + 4];
      targetLookAt = [pos.x, pos.y, pos.z];
    } else {
      targetPos = HUB_CAMERA.position;
      targetLookAt = HUB_CAMERA.target;
    }

    lookTarget.current.set(...targetLookAt);
    setTransitioning(true);

    tweenRef.current = gsap.to(camera.position, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration: 1,
      ease: "power2.inOut",
      onUpdate: () => {
        camera.lookAt(lookTarget.current);
      },
      onComplete: () => {
        camera.lookAt(lookTarget.current);
        setTransitioning(false);
      },
    });

    return () => {
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, [activeZone, camera, setTransitioning]);

  return null;
}
