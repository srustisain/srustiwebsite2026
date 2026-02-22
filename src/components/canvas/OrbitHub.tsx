"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Html } from "@react-three/drei";
import * as THREE from "three";
import { useZoneStore } from "@/stores/zoneStore";
import { zones } from "@/data/portfolio";
import { ZoneId } from "@/types";
import { LabZone } from "@/components/scenes/lab/LabZone";
import { AIZone } from "@/components/scenes/ai/AIZone";
import { NeuroZone } from "@/components/scenes/neuro/NeuroZone";

const ZONE_IDS: ZoneId[] = ["lab", "ai", "neuro"];

const ZoneComponents: Record<ZoneId, React.ComponentType> = {
  lab: LabZone,
  ai: AIZone,
  neuro: NeuroZone,
};

/* ── Tiny particles that drift around the name ── */
function NameParticles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const COUNT = 24;

  const data = useMemo(() => {
    const angles = new Float32Array(COUNT);
    const radii = new Float32Array(COUNT);
    const speeds = new Float32Array(COUNT);
    const yOff = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      angles[i] = Math.random() * Math.PI * 2;
      radii[i] = 0.6 + Math.random() * 1.4;
      speeds[i] = 0.08 + Math.random() * 0.14;
      yOff[i] = (Math.random() - 0.5) * 0.5;
    }
    return { angles, radii, speeds, yOff };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < COUNT; i++) {
      const a = data.angles[i] + t * data.speeds[i];
      dummy.position.set(
        Math.cos(a) * data.radii[i],
        data.yOff[i] + Math.sin(t * 0.3 + i) * 0.08,
        Math.sin(a) * data.radii[i] * 0.25
      );
      dummy.scale.setScalar(0.4 + Math.sin(t * 0.7 + i * 0.6) * 0.3);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <sphereGeometry args={[0.01, 4, 4]} />
      <meshBasicMaterial
        color="#ffffff"
        transparent
        opacity={0.25}
        toneMapped={false}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/* ── 3D name in the center of the scene ── */
function CenterName() {
  const groupRef = useRef<THREE.Group>(null);
  const nameMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const activeZone = useZoneStore((s) => s.activeZone);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    groupRef.current.position.y = 0.15 + Math.sin(t * 0.45) * 0.06;

    if (nameMatRef.current) {
      const b = 1.05 + Math.sin(t * 0.7) * 0.12;
      nameMatRef.current.color.setScalar(b);
    }

    groupRef.current.visible = !activeZone;
  });

  return (
    <group ref={groupRef} position={[0, 0.15, 0]}>
      <Text
        fontSize={0.48}
        letterSpacing={-0.01}
        anchorX="center"
        anchorY="middle"
        maxWidth={10}
      >
        Srusti Sain
        <meshBasicMaterial
          ref={nameMatRef}
          color="#ffffff"
          transparent
          opacity={0.95}
          toneMapped={false}
        />
      </Text>

      <Text
        fontSize={0.085}
        letterSpacing={0.2}
        anchorX="center"
        anchorY="middle"
        position={[0, -0.38, 0]}
        maxWidth={10}
      >
        LAB AUTOMATION · AI/ML · NEUROSCIENCE
        <meshBasicMaterial
          color="#666666"
          transparent
          opacity={0.6}
          toneMapped={false}
        />
      </Text>

      <NameParticles />
    </group>
  );
}

/* ── Particles flowing along one triangle edge ── */
function EdgeParticles({
  from,
  to,
}: {
  from: THREE.Vector3;
  to: THREE.Vector3;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const COUNT = 5;

  const particles = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        t: Math.random(),
        // Bidirectional: 3 go forward, 2 go backward
        speed: (i < 3 ? 1 : -1) * (0.0012 + Math.random() * 0.002),
      })),
    []
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!meshRef.current) return;
    for (let i = 0; i < COUNT; i++) {
      const p = particles[i];
      p.t += p.speed;
      if (p.t > 1) p.t -= 1;
      if (p.t < 0) p.t += 1;

      dummy.position.lerpVectors(from, to, p.t);
      // Fade near endpoints, peak in middle
      const fade = Math.sin(p.t * Math.PI);
      dummy.scale.setScalar(0.3 + fade * 0.7);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <sphereGeometry args={[0.025, 6, 6]} />
      <meshBasicMaterial
        color="#ffffff"
        transparent
        opacity={0.25}
        toneMapped={false}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/* ── Triangle edges with flowing knowledge particles ── */
function FlowEdges() {
  const activeZone = useZoneStore((s) => s.activeZone);
  const groupRef = useRef<THREE.Group>(null);

  const { lineGeo, edges } = useMemo(() => {
    const verts = zones.map((z) => new THREE.Vector3(...z.hubPosition));
    const edgeList = [
      { from: verts[0], to: verts[1] },
      { from: verts[1], to: verts[2] },
      { from: verts[2], to: verts[0] },
    ];

    const positions: number[] = [];
    for (const e of edgeList) {
      positions.push(e.from.x, e.from.y, e.from.z);
      positions.push(e.to.x, e.to.y, e.to.z);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    return { lineGeo: geo, edges: edgeList };
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.visible = !activeZone;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Very subtle edge lines */}
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.04} />
      </lineSegments>

      {/* Flowing data particles along each edge */}
      {edges.map((edge, i) => (
        <EdgeParticles key={i} from={edge.from} to={edge.to} />
      ))}
    </group>
  );
}

/* ── Static triangle hub ── */
export function OrbitHub() {
  const activeZone = useZoneStore((s) => s.activeZone);
  const setActiveZone = useZoneStore((s) => s.setActiveZone);
  const isTransitioning = useZoneStore((s) => s.isTransitioning);

  const handleClick = (zoneId: ZoneId) => {
    if (!isTransitioning && !activeZone) {
      setActiveZone(zoneId);
    }
  };

  return (
    <>
      <CenterName />
      <FlowEdges />

      {ZONE_IDS.map((id) => {
        const zone = zones.find((z) => z.id === id)!;
        const ZoneScene = ZoneComponents[id];

        return (
          <group key={id} position={zone.hubPosition}>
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

            {/* Floating label below each zone */}
            {!activeZone && (
              <Html center position={[0, -1.1, 0]} zIndexRange={[10, 0]}>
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
