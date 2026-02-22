"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface InstancedParticlesProps {
  count: number;
  spread: number;
  color: string;
  size?: number;
  speed?: number;
  opacity?: number;
}

export function InstancedParticles({
  count,
  spread,
  color,
  size = 0.03,
  speed = 0.3,
  opacity = 0.4,
}: InstancedParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.5;
      velocities[i * 3] = (Math.random() - 0.5) * speed * 0.01;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * speed * 0.01;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * speed * 0.005;
    }
    return { positions, velocities };
  }, [count, spread, speed]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position;
    const arr = pos.array as Float32Array;
    const half = spread / 2;

    for (let i = 0; i < count; i++) {
      arr[i * 3] += velocities[i * 3];
      arr[i * 3 + 1] += velocities[i * 3 + 1];
      arr[i * 3 + 2] += velocities[i * 3 + 2];

      // Wrap around
      if (arr[i * 3] > half) arr[i * 3] = -half;
      if (arr[i * 3] < -half) arr[i * 3] = half;
      if (arr[i * 3 + 1] > half) arr[i * 3 + 1] = -half;
      if (arr[i * 3 + 1] < -half) arr[i * 3 + 1] = half;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
