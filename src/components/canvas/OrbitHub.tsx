"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useZoneStore } from "@/stores/zoneStore";
import { zones } from "@/data/portfolio";
import { ZoneId } from "@/types";
import { LabZone } from "@/components/scenes/lab/LabZone";
import { AIZone } from "@/components/scenes/ai/AIZone";
import { NeuroZone } from "@/components/scenes/neuro/NeuroZone";
import { zonePositions } from "@/stores/zonePositions";

const RADIUS = 2.8;
const TARGET_SPEED = 0.1; // ~63s per full revolution
const TILT = 0.08; // subtle depth tilt

const ZONE_IDS: ZoneId[] = ["lab", "ai", "neuro"];
const ANGLE_OFFSETS = [
  Math.PI / 2, // lab starts at top
  Math.PI / 2 + (2 * Math.PI) / 3, // ai at bottom-left
  Math.PI / 2 + (4 * Math.PI) / 3, // neuro at bottom-right
];

const ZoneComponents: Record<ZoneId, React.ComponentType> = {
  lab: LabZone,
  ai: AIZone,
  neuro: NeuroZone,
};

export function OrbitHub() {
  const labRef = useRef<THREE.Group>(null);
  const aiRef = useRef<THREE.Group>(null);
  const neuroRef = useRef<THREE.Group>(null);
  const refs: Record<ZoneId, React.RefObject<THREE.Group | null>> = {
    lab: labRef,
    ai: aiRef,
    neuro: neuroRef,
  };

  const angleRef = useRef(0);
  const speedRef = useRef(0);
  const activeZone = useZoneStore((s) => s.activeZone);
  const setActiveZone = useZoneStore((s) => s.setActiveZone);
  const isTransitioning = useZoneStore((s) => s.isTransitioning);

  useFrame((state, delta) => {
    // Smooth speed ramp: accelerate on load, decelerate when zone active
    const target = activeZone ? 0 : TARGET_SPEED;
    speedRef.current = THREE.MathUtils.lerp(
      speedRef.current,
      target,
      activeZone ? 0.04 : 0.008
    );
    angleRef.current += delta * speedRef.current;

    const t = state.clock.elapsedTime;

    ZONE_IDS.forEach((id, i) => {
      const ref = refs[id];
      if (!ref.current) return;

      const angle = angleRef.current + ANGLE_OFFSETS[i];
      const x = Math.cos(angle) * RADIUS;
      const y = Math.sin(angle) * RADIUS * Math.cos(TILT);
      const z = Math.sin(angle) * RADIUS * Math.sin(TILT);

      // Gentle secondary bob for organic feel
      const bob = Math.sin(t * 0.4 + i * 2.1) * 0.06;

      ref.current.position.set(x, y + bob, z);
      zonePositions[id].set(x, y + bob, z);
    });
  });

  const handleClick = (zoneId: ZoneId) => {
    if (!isTransitioning && !activeZone) {
      setActiveZone(zoneId);
    }
  };

  return (
    <>
      {ZONE_IDS.map((id) => {
        const zone = zones.find((z) => z.id === id)!;
        const ZoneScene = ZoneComponents[id];

        return (
          <group key={id} ref={refs[id]}>
            <ZoneScene />

            {/* Invisible click volume */}
            {!activeZone && (
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  handleClick(id);
                }}
                onPointerOver={() => {
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  document.body.style.cursor = "default";
                }}
              >
                <sphereGeometry args={[1.5, 8, 8]} />
                <meshBasicMaterial
                  transparent
                  opacity={0}
                  depthWrite={false}
                />
              </mesh>
            )}

            {/* Floating label tracks the zone in 3D space */}
            {!activeZone && (
              <Html center position={[0, -1.0, 0]} zIndexRange={[10, 0]}>
                <div
                  onClick={() => handleClick(id)}
                  style={{
                    color: zone.color,
                    fontWeight: 600,
                    fontSize: "14px",
                    textAlign: "center",
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                    pointerEvents: "auto",
                    userSelect: "none",
                    letterSpacing: "0.5px",
                    textShadow: `0 0 20px ${zone.color}50`,
                    transition: "text-shadow 0.3s, transform 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.textShadow = `0 0 32px ${zone.color}a0`;
                    e.currentTarget.style.transform = "scale(1.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.textShadow = `0 0 20px ${zone.color}50`;
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  {zone.title}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </>
  );
}
