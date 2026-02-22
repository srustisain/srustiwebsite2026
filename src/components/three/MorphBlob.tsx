"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { ZoneId } from "@/types";
import { useZoneStore } from "@/stores/zoneStore";

interface MorphBlobProps {
  position: [number, number, number];
  color: string;
  zoneId: ZoneId;
  onClick: () => void;
}

export function MorphBlob({ position, color, zoneId, onClick }: MorphBlobProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const activeZone = useZoneStore((s) => s.activeZone);
  const isTransitioning = useZoneStore((s) => s.isTransitioning);
  const isActive = activeZone === zoneId;
  const isVisible = !activeZone || isActive;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;
    meshRef.current.rotation.y = Math.sin(t * 0.2) * 0.15;

    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    const targetOpacity = isVisible ? 0.25 : 0;
    mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.1);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      renderOrder={-1}
      onClick={(e) => {
        e.stopPropagation();
        if (!isTransitioning && !activeZone) onClick();
      }}
      onPointerOver={() => {
        if (!activeZone) document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
      }}
    >
      <icosahedronGeometry args={[1.2, 4]} />
      <MeshDistortMaterial
        color={color}
        speed={2}
        distort={0.4}
        radius={1}
        transparent
        opacity={0.25}
        roughness={0.3}
        metalness={0.1}
        depthWrite={false}
      />
    </mesh>
  );
}
