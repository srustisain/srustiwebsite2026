import { Vector3Tuple } from "three";

export type ZoneId = "lab" | "ai" | "neuro";

export interface Zone {
  id: ZoneId;
  pillarNumber: string;
  title: string;
  subtitle: string;
  color: string;
  colorDim: string;
  colorRgb: [number, number, number];
  hubPosition: Vector3Tuple;
  cameraTarget: Vector3Tuple;
  cameraPosition: Vector3Tuple;
}

export interface Skill {
  name: string;
  percentage: number;
  zone: ZoneId;
}

export interface Project {
  title: string;
  description: string;
  badge: string;
  badgeColor?: string;
  zone: ZoneId;
  side: "left" | "right";
}

export interface Achievement {
  value: number;
  suffix: string;
  label: string;
  decimal?: number;
  zone: ZoneId;
}

export interface CodeToken {
  t: string;
  c: "" | "kw" | "fn" | "str" | "num" | "op";
}

export interface CodeLine {
  tokens: CodeToken[];
}
