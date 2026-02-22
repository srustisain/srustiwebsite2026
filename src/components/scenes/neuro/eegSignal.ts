import { eegConfigs } from "@/data/portfolio";

export function eegSignal(t: number, ch: number): number {
  const cfg = eegConfigs[ch];
  let val = 0;
  for (const w of cfg.waves) {
    val += Math.sin(t * w.freq * 0.3 + ch * 1.7) * w.amp;
  }
  // Pseudo-noise
  val +=
    (Math.sin(t * 97.3 + ch * 31.7) * 0.5 +
      Math.sin(t * 153.1 + ch * 67.2) * 0.3 +
      Math.sin(t * 211.7 + ch * 43.9) * 0.2) *
    cfg.noise;
  // Occasional spike
  if (Math.sin(t * 0.7 + ch * 2.3) > 0.98) {
    val += 0.3 * Math.sin(t * 50);
  }
  return val;
}
