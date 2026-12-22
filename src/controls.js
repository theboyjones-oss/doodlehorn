import { clamp, lerp } from './track.js';
const N = window.Native || null, DEG = 180 / Math.PI;
/* Two axes from the way the phone is held: steer (lean it left or right) and gas (tip it forward or back). */
export const Ctl = {
  mode: 'tilt', sens: 1, flip: false, steer: 0, gas: 0, p0: null, roll: 0, pitch: 0, live: false, touch: { steer: 0, gas: 0.45, id: null },
  has: () => !!(N && N.hasTilt && N.hasTilt()),
  on(v) { if (this.has()) N.tiltOn(!!v); this.live = false; },
  useTilt() { return this.mode === 'tilt' && this.has(); },
  read(dt) {
    if (!this.useTilt()) { const t = this.touch, a = Math.min(1, dt * 14); this.steer = lerp(this.steer, t.steer, a); this.gas = lerp(this.gas, t.gas, a); return; }
    const s = N.tilt(); if (!s) return; const [x, y, z] = s.split(',').map(Number), g = Math.hypot(x, y, z); if (!(g > 4)) return;
    this.roll = Math.asin(clamp(-x / g, -1, 1)) * DEG; this.pitch = Math.atan2(z, Math.hypot(x, y)) * DEG; this.live = true; if (this.p0 == null) this.p0 = this.pitch;
    const full = [32, 24, 17][this.sens], dz = (v, d) => Math.sign(v) * Math.max(0, Math.abs(v) - d), r = clamp(dz(this.roll, 1.5) / full, -1, 1), p = dz((this.pitch - this.p0) * (this.flip ? -1 : 1), 2.5);
    this.steer = Math.sign(r) * Math.pow(Math.abs(r), 1.18); this.gas = p > 0 ? clamp(p / [15, 12, 9][this.sens], 0, 1) : clamp(p / [15, 12, 9][this.sens], -1, 0);
  },
  /* Whatever angle you are holding the phone at becomes "coast". */
  centre() { if (this.useTilt()) this.p0 = this.pitch; }
};
