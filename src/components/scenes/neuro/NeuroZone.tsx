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
const WAVE_COLORS = ["#00FFE5", "#FF4F5E", "#66FFEE"];

const REGION_NAMES = ["frontal", "parietal", "temporal", "occipital"] as const;

const REGION_FILTERS: Record<string, (y: number, z: number) => boolean> = {
  frontal: (y, z) => y >= 0 && z >= 0,
  parietal: (y, z) => y >= 0 && z < 0,
  temporal: (y, z) => y < 0 && z >= 0,
  occipital: (y, z) => y < 0 && z < 0,
};

const REGION_COLORS: Record<string, string> = {
  frontal: "#00FFE5",
  parietal: "#00DDD0",
  temporal: "#33FFD0",
  occipital: "#00E8CC",
};

/* ── Extract triangle faces matching a spatial filter ── */
function extractRegionFaces(
  baseGeo: THREE.BufferGeometry,
  testFn: (y: number, z: number) => boolean
): THREE.BufferGeometry {
  const pos = baseGeo.attributes.position;
  const idx = baseGeo.index!;
  const verts: number[] = [];
  const indices: number[] = [];
  const map = new Map<number, number>();

  for (let f = 0; f < idx.count; f += 3) {
    const a = idx.getX(f);
    const b = idx.getX(f + 1);
    const c = idx.getX(f + 2);
    const cy = (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3;
    const cz = (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3;

    if (!testFn(cy, cz)) continue;

    for (const v of [a, b, c]) {
      if (!map.has(v)) {
        map.set(v, verts.length / 3);
        verts.push(pos.getX(v), pos.getY(v), pos.getZ(v));
      }
      indices.push(map.get(v)!);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/* ── Create deformed hemisphere for anatomical brain shape ── */
function createHemisphereShape(offsetX: number): THREE.SphereGeometry {
  const geo = new THREE.SphereGeometry(0.32, 32, 24);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    x *= 0.52;
    y *= 1.05;
    z *= 0.82;

    const zFactor = 1 + z * 0.3;
    x *= Math.max(0.7, zFactor);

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

    x += offsetX;
    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/* ── EEG Waveforms ── */
function EEGWaveforms() {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const lines = useMemo(() => {
    return Array.from({ length: CHANNELS }, (_, ch) => {
      const positions = new Float32Array(WAVE_POINTS * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
      );
      const mat = new THREE.LineBasicMaterial({
        color: WAVE_COLORS[ch],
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

/* ── Brain with 8 independently-highlighted regions ── */
function BrainModel() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef(0);

  const { regionMeshData, materials, cerebellumGeo } = useMemo(() => {
    const leftBase = createHemisphereShape(-0.07);
    const rightBase = createHemisphereShape(0.07);

    const meshData: { geo: THREE.BufferGeometry; regionIdx: number }[] = [];
    const mats: THREE.MeshStandardMaterial[] = [];

    for (let r = 0; r < REGION_NAMES.length; r++) {
      const name = REGION_NAMES[r];
      const filter = REGION_FILTERS[name];
      const color = REGION_COLORS[name];

      // Left hemisphere region
      meshData.push({ geo: extractRegionFaces(leftBase, filter), regionIdx: r });
      mats.push(
        new THREE.MeshStandardMaterial({
          color,
          wireframe: true,
          transparent: true,
          opacity: 0.15,
          emissive: new THREE.Color(color),
          emissiveIntensity: 0.15,
        })
      );

      // Right hemisphere region
      meshData.push({
        geo: extractRegionFaces(rightBase, filter),
        regionIdx: r,
      });
      mats.push(
        new THREE.MeshStandardMaterial({
          color,
          wireframe: true,
          transparent: true,
          opacity: 0.15,
          emissive: new THREE.Color(color),
          emissiveIntensity: 0.15,
        })
      );
    }

    // Cerebellum
    const cbGeo = new THREE.SphereGeometry(0.13, 20, 16);
    const cbPos = cbGeo.attributes.position;
    for (let i = 0; i < cbPos.count; i++) {
      let x = cbPos.getX(i);
      let y = cbPos.getY(i);
      let z = cbPos.getZ(i);
      x *= 1.3;
      y *= 0.7;
      const wrinkle =
        Math.sin(x * 30 + z * 20) * 0.004 + Math.sin(y * 25) * 0.003;
      const len = Math.sqrt(x * x + y * y + z * z);
      if (len > 0.01) {
        x += (x / len) * wrinkle;
        y += (y / len) * wrinkle;
        z += (z / len) * wrinkle;
      }
      cbPos.setXYZ(i, x, y, z);
    }
    cbGeo.computeVertexNormals();

    return { regionMeshData: meshData, materials: mats, cerebellumGeo: cbGeo };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.25;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;

    pulseRef.current = 1 + Math.sin(t * 1.5) * 0.02;
    groupRef.current.scale.setScalar(pulseRef.current);

    // EEG-driven region highlighting
    const signals = [
      Math.abs(eegSignal(t, 0)),
      Math.abs(eegSignal(t, 1)),
      Math.abs(eegSignal(t, 2)),
    ];

    for (let i = 0; i < materials.length; i++) {
      const mat = materials[i];
      const regionIdx = regionMeshData[i].regionIdx;
      const signalIdx = regionIdx % 3;
      const threshold = 0.2 + (regionIdx % 3) * 0.05;
      const active = signals[signalIdx] > threshold;

      const targetEmissive = active ? 0.8 : 0.15;
      const targetOpacity = active ? 0.35 : 0.15;

      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        targetEmissive,
        0.1
      );
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.1);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -0.5]} rotation={[0.2, 0, 0]}>
      {regionMeshData.map((r, i) => (
        <mesh key={i} geometry={r.geo} material={materials[i]} />
      ))}
      {/* Cerebellum */}
      <mesh geometry={cerebellumGeo} position={[0, -0.24, -0.15]}>
        <meshStandardMaterial
          color="#00FFE5"
          wireframe
          transparent
          opacity={0.12}
          emissive="#00FFE5"
          emissiveIntensity={0.15}
        />
      </mesh>
      {/* Brain stem */}
      <mesh position={[0, -0.36, -0.1]} rotation={[0.3, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.025, 0.14, 8]} />
        <meshStandardMaterial
          color="#00FFE5"
          wireframe
          transparent
          opacity={0.1}
          emissive="#00FFE5"
          emissiveIntensity={0.1}
        />
      </mesh>
      {/* Midline separator */}
      <mesh>
        <boxGeometry args={[0.003, 0.7, 0.003]} />
        <meshBasicMaterial color="#00FFE5" transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

/* ── Synapse particles drifting around the brain ── */
function SynapseParticles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const COUNT = 30;

  const particles = useMemo(
    () =>
      Array.from({ length: COUNT }, () => ({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 2.5,
          (Math.random() - 0.5) * 1.5
        ),
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.004
        ),
        life: Math.random(),
        decay: 0.002 + Math.random() * 0.004,
      })),
    []
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!meshRef.current) return;
    for (let i = 0; i < COUNT; i++) {
      const p = particles[i];
      p.pos.add(p.vel);
      p.life -= p.decay;

      if (p.life <= 0) {
        p.pos.set(
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 2.5,
          (Math.random() - 0.5) * 1.5
        );
        p.life = 1;
        p.vel.set(
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.004
        );
      }

      dummy.position.copy(p.pos);
      dummy.scale.setScalar(Math.max(0.01, p.life * 0.8));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <sphereGeometry args={[0.015, 6, 6]} />
      <meshBasicMaterial
        color="#00FFE5"
        transparent
        opacity={0.4}
        toneMapped={false}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

export function NeuroZone() {
  const groupRef = useRef<THREE.Group>(null);
  const activeZone = useZoneStore((s) => s.activeZone);
  const isActive = activeZone === "neuro";

  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.3 : 0.65;
    const s = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      targetScale,
      0.05
    );
    groupRef.current.scale.setScalar(s);
    groupRef.current.visible = isActive || !activeZone;
  });

  return (
    <group ref={groupRef} scale={0.65}>
      <EEGWaveforms />
      <BrainModel />
      <SynapseParticles />
    </group>
  );
}
