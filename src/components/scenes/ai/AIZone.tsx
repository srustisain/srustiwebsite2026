"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useZoneStore } from "@/stores/zoneStore";
import { AI_LAYERS } from "@/data/portfolio";
import { buildNetwork } from "./NetworkBuilder";

function NeuralNetwork() {
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const activations = useRef<Float32Array>();
  const frame = useRef(0);

  const { nodes, connections } = useMemo(() => buildNetwork(AI_LAYERS, 3, 2.5), []);

  // Line geometry for connections
  const lineGeometry = useMemo(() => {
    const positions: number[] = [];
    for (const conn of connections) {
      const from = nodes[conn.from];
      const to = nodes[conn.to];
      positions.push(from.x, from.y, from.z, to.x, to.y, to.z);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [nodes, connections]);

  // Particle positions along connections
  const maxParticles = 60;
  const particleData = useMemo(() => {
    const positions = new Float32Array(maxParticles * 3);
    const progress = new Float32Array(maxParticles);
    const speeds = new Float32Array(maxParticles);
    const connIdx = new Int32Array(maxParticles);
    for (let i = 0; i < maxParticles; i++) {
      const ci = Math.floor(Math.random() * connections.length);
      connIdx[i] = ci;
      progress[i] = Math.random();
      speeds[i] = 0.008 + Math.random() * 0.012;
    }
    return { positions, progress, speeds, connIdx };
  }, [connections.length]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!nodesRef.current) return;
    frame.current++;

    if (!activations.current) {
      activations.current = new Float32Array(nodes.length).fill(0);
    }

    // Training flash
    if (frame.current % 500 === 0) {
      activations.current.fill(0.8);
    }

    // Update node instances
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      activations.current[i] *= 0.97;
      const scale = 1 + activations.current[i] * 0.5;
      dummy.position.set(n.x, n.y, n.z);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      nodesRef.current.setMatrixAt(i, dummy.matrix);
    }
    nodesRef.current.instanceMatrix.needsUpdate = true;

    // Update particles
    if (particlesRef.current) {
      const posArr = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < maxParticles; i++) {
        particleData.progress[i] += particleData.speeds[i];
        if (particleData.progress[i] >= 1) {
          // Activate target node
          const conn = connections[particleData.connIdx[i]];
          if (conn) activations.current[conn.to] = 1;
          // Reset
          particleData.connIdx[i] = Math.floor(Math.random() * connections.length);
          particleData.progress[i] = 0;
        }

        const conn = connections[particleData.connIdx[i]];
        if (conn) {
          const from = nodes[conn.from];
          const to = nodes[conn.to];
          const t = particleData.progress[i];
          posArr[i * 3] = from.x + (to.x - from.x) * t;
          posArr[i * 3 + 1] = from.y + (to.y - from.y) * t;
          posArr[i * 3 + 2] = from.z + (to.z - from.z) * t;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Connections */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#D4A574" transparent opacity={0.12} />
      </lineSegments>

      {/* Nodes */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial
          color="#D4A574"
          emissive="#D4A574"
          emissiveIntensity={0.5}
          transparent
          opacity={0.8}
        />
      </instancedMesh>

      {/* Data particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particleData.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#E8C49C"
          size={0.05}
          transparent
          opacity={0.9}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export function AIZone() {
  const groupRef = useRef<THREE.Group>(null);
  const activeZone = useZoneStore((s) => s.activeZone);
  const isActive = activeZone === "ai";

  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.3 : 0.65;
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05);
    groupRef.current.scale.setScalar(s);
    groupRef.current.visible = isActive || !activeZone;
  });

  return (
    <group ref={groupRef} scale={0.65}>
      <NeuralNetwork />
    </group>
  );
}
