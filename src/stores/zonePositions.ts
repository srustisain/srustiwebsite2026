import * as THREE from "three";
import { ZoneId } from "@/types";

// Mutable position vectors updated every frame by OrbitHub.
// CameraController reads these for dynamic zone transitions.
export const zonePositions: Record<ZoneId, THREE.Vector3> = {
  lab: new THREE.Vector3(0, 3.5, 0),
  ai: new THREE.Vector3(-3, -1.75, 0),
  neuro: new THREE.Vector3(3, -1.75, 0),
};
