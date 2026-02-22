import { Zone, Skill, Project, Achievement, CodeLine } from "@/types";

export const zones: Zone[] = [
  {
    id: "lab",
    pillarNumber: "01",
    title: "Lab Automation",
    subtitle: "Programming robots to make science move faster",
    color: "#00D966",
    colorDim: "rgba(0,217,102,0.12)",
    colorRgb: [0, 217, 102],
    hubPosition: [0, 2.5, 0],
    cameraTarget: [0, 2.5, 0],
    cameraPosition: [0, 2.5, 3],
  },
  {
    id: "ai",
    pillarNumber: "02",
    title: "AI & Machine Learning",
    subtitle: "Neural networks & LLMs for lab intelligence",
    color: "#D4A574",
    colorDim: "rgba(212,165,116,0.12)",
    colorRgb: [212, 165, 116],
    hubPosition: [-3, -2, 0],
    cameraTarget: [-3, -2, 0],
    cameraPosition: [-3, -2, 3],
  },
  {
    id: "neuro",
    pillarNumber: "03",
    title: "Neuroscience",
    subtitle: "Decoding neural signals to bridge brain and machine",
    color: "#00FFE5",
    colorDim: "rgba(0,255,229,0.12)",
    colorRgb: [0, 255, 229],
    hubPosition: [3, -2, 0],
    cameraTarget: [3, -2, 0],
    cameraPosition: [3, -2, 3],
  },
];

export const skills: Skill[] = [
  // Lab
  { name: "Hamilton STAR", percentage: 95, zone: "lab" },
  { name: "Beckman Biomek", percentage: 88, zone: "lab" },
  { name: "Opentrons", percentage: 90, zone: "lab" },
  { name: "Method Dev", percentage: 93, zone: "lab" },
  { name: "Python Scripting", percentage: 92, zone: "lab" },
  // AI
  { name: "PyTorch / TF", percentage: 82, zone: "ai" },
  { name: "LLMs & NLP", percentage: 78, zone: "ai" },
  { name: "Computer Vision", percentage: 75, zone: "ai" },
  { name: "Predictive Models", percentage: 80, zone: "ai" },
  { name: "Data Pipelines", percentage: 88, zone: "ai" },
  // Neuro
  { name: "EEG Analysis", percentage: 78, zone: "neuro" },
  { name: "BCI", percentage: 70, zone: "neuro" },
  { name: "Signal Processing", percentage: 75, zone: "neuro" },
  { name: "Neural Net Design", percentage: 80, zone: "neuro" },
  { name: "Comp. Neuro", percentage: 72, zone: "neuro" },
];

export const projects: Project[] = [
  {
    title: "High-Throughput NGS Library Prep",
    description:
      "Automated 96-sample workflow on Hamilton STAR, achieving 80% reduction in hands-on time with consistent library quality.",
    badge: "DEPLOYED",
    zone: "lab",
    side: "left",
  },
  {
    title: "Multi-Platform Lab Orchestrator",
    description:
      "Unified API coordinating Hamilton, Biomek, and Opentrons platforms for seamless cross-instrument workflow execution.",
    badge: "DEPLOYED",
    zone: "lab",
    side: "right",
  },
  {
    title: "LLM Protocol Generator",
    description:
      "Scientists describe experiments in natural language; the system generates optimized automation protocols for liquid-handling robots.",
    badge: "IN PROGRESS",
    zone: "ai",
    side: "left",
  },
  {
    title: "AI-Powered Protocol Optimization",
    description:
      "ML model predicting and preventing dispensing errors before they occur, reducing failed runs by 40%.",
    badge: "DEPLOYED",
    zone: "ai",
    side: "right",
  },
  {
    title: "Neural Signal Classifier",
    description:
      "Deep learning CNN classifying EEG patterns with 94% accuracy for BCI applications.",
    badge: "PUBLISHED",
    zone: "neuro",
    side: "left",
  },
  {
    title: "Brain-Inspired Automation",
    description:
      "Exploring how neural feedback loops can create self-optimizing lab systems.",
    badge: "RESEARCH",
    badgeColor: "nr",
    zone: "neuro",
    side: "right",
  },
];

export const achievements: Achievement[] = [
  // Lab
  { value: 50, suffix: "+", label: "Methods Built", zone: "lab" },
  { value: 99.7, suffix: "%", label: "Uptime", decimal: 1, zone: "lab" },
  { value: 80, suffix: "%", label: "Time Reduction", zone: "lab" },
  // AI
  { value: 12, suffix: "", label: "ML Models", zone: "ai" },
  { value: 94, suffix: "%", label: "Peak Accuracy", zone: "ai" },
  { value: 12, suffix: "ms", label: "Inference", zone: "ai" },
  // Neuro
  { value: 94, suffix: "%", label: "EEG Accuracy", zone: "neuro" },
  { value: 3, suffix: "", label: "Frequency Bands", zone: "neuro" },
  { value: 0, suffix: "", label: "BCI Processing", zone: "neuro" },
];

export const codeLines: CodeLine[] = [
  {
    tokens: [
      { t: "model", c: "" },
      { t: " = ", c: "op" },
      { t: "ProtocolNet", c: "fn" },
      { t: "(", c: "op" },
      { t: "layers", c: "" },
      { t: "=", c: "op" },
      { t: "[", c: "op" },
      { t: "128", c: "num" },
      { t: ", ", c: "op" },
      { t: "64", c: "num" },
      { t: ", ", c: "op" },
      { t: "32", c: "num" },
      { t: "]", c: "op" },
      { t: ")", c: "op" },
    ],
  },
  {
    tokens: [
      { t: "model", c: "" },
      { t: ".", c: "op" },
      { t: "train", c: "fn" },
      { t: "(", c: "op" },
      { t: "lab_data", c: "" },
      { t: ", ", c: "op" },
      { t: "epochs", c: "" },
      { t: "=", c: "op" },
      { t: "100", c: "num" },
      { t: ")", c: "op" },
    ],
  },
  {
    tokens: [
      { t: "protocol", c: "" },
      { t: " = ", c: "op" },
      { t: "model", c: "" },
      { t: ".", c: "op" },
      { t: "generate", c: "fn" },
      { t: "(", c: "op" },
      { t: '"NGS library prep"', c: "str" },
      { t: ")", c: "op" },
    ],
  },
];

export const HUB_CAMERA = {
  position: [0, 0, 8] as [number, number, number],
  target: [0, 0, 0] as [number, number, number],
};

export const AI_LAYERS = [4, 6, 8, 6, 3];

export const eegConfigs = [
  {
    waves: [
      { freq: 10, amp: 0.35 },
      { freq: 8.5, amp: 0.2 },
      { freq: 12, amp: 0.15 },
      { freq: 20, amp: 0.05 },
      { freq: 3, amp: 0.08 },
    ],
    noise: 0.12,
  },
  {
    waves: [
      { freq: 18, amp: 0.22 },
      { freq: 22, amp: 0.18 },
      { freq: 14, amp: 0.15 },
      { freq: 28, amp: 0.1 },
      { freq: 6, amp: 0.06 },
    ],
    noise: 0.15,
  },
  {
    waves: [
      { freq: 5.5, amp: 0.4 },
      { freq: 7, amp: 0.25 },
      { freq: 4, amp: 0.18 },
      { freq: 15, amp: 0.04 },
      { freq: 2, amp: 0.1 },
    ],
    noise: 0.08,
  },
];
