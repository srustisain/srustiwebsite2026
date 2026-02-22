"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useZoneStore } from "@/stores/zoneStore";
import { eegSignal } from "./eegSignal";

const WAVE_POINTS = 100;
const CHANNELS = 3;
const WAVE_WIDTH = 3;
const CHANNEL_SPACING = 0.8;
const COLORS = ["#00FFE5", "#FF4F5E", "#66FFEE"];

function EEGWaveforms() {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const lines = useMemo(() => {
    return Array.from({ length: CHANNELS }, (_, ch) => {
      const positions = new Float32Array(WAVE_POINTS * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      const mat = new THREE.LineBasicMaterial({
        color: COLORS[ch],
        transparent: true,
        opacity: 0.8,
      });
      return new THREE.Line(geo, mat);
    });
  }, []);

  useFrame((_, delta) => {
    timeRef.current += delta * 2;

    for (let ch = 0; ch < CHANNELS; ch++) {
      const geo = lines[ch].geometry;
      const pos = geo.attributes.position.array as Float32Array;
      const yOffset = (ch - 1) * CHANNEL_SPACING;

      for (let i = 0; i < WAVE_POINTS; i++) {
        const x = (i / WAVE_POINTS - 0.5) * WAVE_WIDTH;
        const t = timeRef.current - (WAVE_POINTS - i) * 0.02;
        const y = yOffset + eegSignal(t, ch) * 0.3;
        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = 0;
      }
      geo.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  );
}

function BrainModel() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef(0);

  const { leftGeo, rightGeo, cerebellumGeo } = useMemo(() => {
    const createHemisphere = (offsetX: number) => {
      const geo = new THREE.SphereGeometry(0.32, 32, 24);
      const pos = geo.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);

        // Elongate into brain shape: taller, narrower per-hemisphere, slightly flattened
        x *= 0.52;
        y *= 1.05;
        z *= 0.82;

        // Taper the back (negative z) to make frontal lobe wider
        const zFactor = 1 + z * 0.3;
        x *= Math.max(0.7, zFactor);

        // Create sulci/gyri wrinkle folds
        const len = Math.sqrt(x * x + y * y + z * z);
        if (len > 0.01) {
          const wrinkle =
            Math.sin(y * 18 + x * 6) * 0.01 +
            Math.sin(z * 14 + y * 10) * 0.008 +
            Math.sin(x * 12 + z * 8 + y * 7) * 0.007 +
            Math.sin(y * 25) * 0.005;

          x += (x / len) * wrinkle;
          y += (y / len) * wrinkle;
          z += (z / len) * wrinkle;
        }

        // Offset hemisphere left or right
        x += offsetX;

        pos.setXYZ(i, x, y, z);
      }

      geo.computeVertexNormals();
      return geo;
    };

    // Cerebellum: smaller, rounder, sits at back-bottom
    const createCerebellum = () => {
      const geo = new THREE.SphereGeometry(0.13, 20, 16);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);
        // Flatten slightly and add fine wrinkles
        x *= 1.3;
        y *= 0.7;
        const wrinkle = Math.sin(x * 30 + z * 20) * 0.004 + Math.sin(y * 25) * 0.003;
        const len = Math.sqrt(x * x + y * y + z * z);
        if (len > 0.01) {
          x += (x / len) * wrinkle;
          y += (y / len) * wrinkle;
          z += (z / len) * wrinkle;
        }
        pos.setXYZ(i, x, y, z);
      }
      geo.computeVertexNormals();
      return geo;
    };

    return {
      leftGeo: createHemisphere(-0.07),
      rightGeo: createHemisphere(0.07),
      cerebellumGeo: createCerebellum(),
    };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.25;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;

    // Subtle pulse
    pulseRef.current = 1 + Math.sin(t * 1.5) * 0.02;
    groupRef.current.scale.setScalar(pulseRef.current);
  });

  const matProps = {
    color: "#00FFE5",
    wireframe: true,
    transparent: true,
    opacity: 0.18,
    emissive: "#00FFE5",
    emissiveIntensity: 0.25,
  };

  return (
    <group ref={groupRef} position={[0, 0, -0.5]} rotation={[0.2, 0, 0]}>
      {/* Left hemisphere */}
      <mesh geometry={leftGeo}>
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Right hemisphere */}
      <mesh geometry={rightGeo}>
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Cerebellum */}
      <mesh geometry={cerebellumGeo} position={[0, -0.24, -0.15]}>
        <meshStandardMaterial {...matProps} opacity={0.14} />
      </mesh>
      {/* Brain stem */}
      <mesh position={[0, -0.36, -0.1]} rotation={[0.3, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.025, 0.14, 8]} />
        <meshStandardMaterial {...matProps} opacity={0.12} />
      </mesh>
    </group>
  );
}

export function NeuroZone() {
  const groupRef = useRef<THREE.Group>(null);
  const activeZone = useZoneStore((s) => s.activeZone);
  const isActive = activeZone === "neuro";

  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.3 : 0.5;
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05);
    groupRef.current.scale.setScalar(s);
    groupRef.current.visible = isActive || !activeZone;
  });

  return (
    <group ref={groupRef} scale={0.5}>
      <EEGWaveforms />
      <BrainModel />
    </group>
  );
}
