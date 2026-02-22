"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useZoneStore } from "@/stores/zoneStore";

const COLS = 12;
const ROWS = 8;
const WELL_SPACING = 0.18;
const WELL_RADIUS = 0.06;

// Shared pipette state so WellPlate and Pipette stay in sync
interface PipetteState {
  col: number;
  row: number;
}

function WellPlate({ pipeState }: { pipeState: React.MutableRefObject<PipetteState> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const fillRef = useRef<THREE.InstancedMesh>(null);
  const fills = useRef(new Float32Array(COLS * ROWS).fill(0));
  const timer = useRef(0);

  const { dummy, wellCount } = useMemo(() => {
    return { dummy: new THREE.Object3D(), wellCount: COLS * ROWS };
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current || !fillRef.current) return;
    const plateW = COLS * WELL_SPACING;
    const plateH = ROWS * WELL_SPACING;
    const ox = -plateW / 2;
    const oy = -plateH / 2;

    // Update pipette fill state
    timer.current += delta;
    if (timer.current > 0.06) {
      timer.current = 0;
      const idx = pipeState.current.row * COLS + pipeState.current.col;
      fills.current[idx] = Math.min(1, fills.current[idx] + 0.2);

      if (fills.current[idx] >= 1) {
        pipeState.current.col++;
        if (pipeState.current.col >= COLS) {
          pipeState.current.col = 0;
          pipeState.current.row++;
          if (pipeState.current.row >= ROWS) {
            pipeState.current.row = 0;
            fills.current.fill(0);
          }
        }
      }
    }

    // Update well instances
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const x = ox + c * WELL_SPACING + WELL_SPACING / 2;
        const y = oy + r * WELL_SPACING + WELL_SPACING / 2;

        // Well border (always full size)
        dummy.position.set(x, y, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);

        // Fill circle grows from center as the well fills
        const fill = fills.current[i];
        dummy.position.set(x, y, 0.005);
        const fillScale = Math.max(0.01, fill);
        dummy.scale.set(fillScale, fillScale, 1);
        dummy.updateMatrix();
        fillRef.current.setMatrixAt(i, dummy.matrix);
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    fillRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Plate background */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[COLS * WELL_SPACING + 0.1, ROWS * WELL_SPACING + 0.1, 0.02]} />
        <meshStandardMaterial color="#0e1530" transparent opacity={0.6} />
      </mesh>

      {/* Well borders */}
      <instancedMesh ref={meshRef} args={[undefined, undefined, wellCount]}>
        <ringGeometry args={[WELL_RADIUS * 0.85, WELL_RADIUS, 24]} />
        <meshStandardMaterial
          color="#1a2548"
          transparent
          opacity={0.7}
          emissive="#00D966"
          emissiveIntensity={0.05}
        />
      </instancedMesh>

      {/* Fill (colored circles that grow to show filling) */}
      <instancedMesh ref={fillRef} args={[undefined, undefined, wellCount]}>
        <circleGeometry args={[WELL_RADIUS * 0.85, 24]} />
        <meshStandardMaterial
          color="#00D966"
          transparent
          opacity={0.8}
          emissive="#00D966"
          emissiveIntensity={0.4}
        />
      </instancedMesh>
    </group>
  );
}

function Pipette({ pipeState }: { pipeState: React.MutableRefObject<PipetteState> }) {
  const meshRef = useRef<THREE.Group>(null);
  const currentPos = useRef(new THREE.Vector3(0, 0, 0.3));
  const dropRef = useRef<THREE.Mesh>(null);
  const dropPhase = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const plateW = COLS * WELL_SPACING;
    const plateH = ROWS * WELL_SPACING;
    const ox = -plateW / 2;
    const oy = -plateH / 2;

    const x = ox + pipeState.current.col * WELL_SPACING + WELL_SPACING / 2;
    const y = oy + pipeState.current.row * WELL_SPACING + WELL_SPACING / 2;
    const target = new THREE.Vector3(x, y, 0.15);

    currentPos.current.lerp(target, delta * 4);
    meshRef.current.position.copy(currentPos.current);

    // Animate droplet
    if (dropRef.current) {
      dropPhase.current += delta * 6;
      const dropY = -(Math.abs(Math.sin(dropPhase.current)) * 0.08);
      dropRef.current.position.y = dropY;
      dropRef.current.scale.setScalar(0.6 + Math.sin(dropPhase.current * 2) * 0.2);
      (dropRef.current.material as THREE.MeshStandardMaterial).opacity =
        0.5 + Math.sin(dropPhase.current) * 0.3;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Pipette body */}
      <mesh position={[0, 0, 0.2]}>
        <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
        <meshStandardMaterial color="#64748B" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Tip */}
      <mesh position={[0, 0, 0.02]}>
        <coneGeometry args={[0.015, 0.12, 8]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.4} roughness={0.4} />
      </mesh>
      {/* Droplet */}
      <mesh ref={dropRef} position={[0, 0, -0.04]}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <meshStandardMaterial
          color="#00D966"
          transparent
          opacity={0.6}
          emissive="#00D966"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

export function LabZone() {
  const groupRef = useRef<THREE.Group>(null);
  const activeZone = useZoneStore((s) => s.activeZone);
  const isActive = activeZone === "lab";

  // Shared pipette position state
  const pipeState = useRef<PipetteState>({ col: 0, row: 0 });

  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.3 : 0.65;
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05);
    groupRef.current.scale.setScalar(s);
    groupRef.current.visible = isActive || !activeZone;
  });

  return (
    <group ref={groupRef} scale={0.65}>
      <WellPlate pipeState={pipeState} />
      <Pipette pipeState={pipeState} />
    </group>
  );
}
