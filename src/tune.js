import { clamp, PW } from './track.js';
export const RATE = 16000, DUR = 4;
const SC = [0, 2, 4, 7, 9]; export const pitch = h => { const k = Math.round(clamp(h, 0, 1) * 13); return 196 * Math.pow(2, (SC[k % 5] + 12 * Math.floor(k / 5)) / 12); };
/* The drawing as a tune, always in key, so every scribble sounds like music. */
export function tune(prof) {
  const o = new Float32Array(DUR * RATE), st = Math.round(RATE * 0.125), n = o.length / st | 0; let last = 0;
  for (let k = 0; k < n; k++) { const h = prof[Math.min(PW - 1, Math.round(k / (n - 1) * (PW - 1)))]; if (h < 0.035) { last = 0; continue; } const f = pitch(h); if (f === last && k % 4) continue; last = f; const v = 0.3 + 0.5 * h, len = Math.min(o.length - k * st, RATE * 1.1 | 0); for (let i = 0; i < len; i++) { const t = i / RATE, a = Math.min(1, i / 60); o[k * st + i] += v * a * (Math.sin(6.28318 * f * t) * Math.exp(-t * 3.6) + 0.35 * Math.sin(6.28318 * f * 2 * t) * Math.exp(-t * 6) + 0.22 * Math.sin(6.28318 * f * 3.98 * t) * Math.exp(-t * 14)); } }
  let m = 0.2; for (const v of o) m = Math.max(m, Math.abs(v)); for (let i = 0; i < o.length; i++) o[i] *= 0.8 / m; return o;
}
