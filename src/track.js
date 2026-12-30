/* Tracks, riding and racing. Pure code: the game, the tests and (later) an online server can all share it. */
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export function rng(s) { s = (s >>> 0) || 1; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const DS = 3, HALF = 6.5, WALL = HALF + 6.6, CELL = 3, GRADE = 0.17, GRIP = 17, PW = 160, PART = 1250, MAXP = 5;

/* ---------- shapes ---------- */
/* A course from a list of corners: difficulty 0 to 1 decides how tight and how many. */
export function course(seed, diff, length) {
  for (let tryN = 0; tryN < 60; tryN++) {
    const r = rng(seed * 97 + tryN * 7919), ks = [], put = (n, f) => { for (let i = 0; i < n; i++) ks.push(f(i / n)); }; let th = 0, sgn = r() < 0.5 ? 1 : -1, slow = 0; put(26, () => 0);
    while (ks.length * DS < length - 150) {
      const q = r(), kind = q < 0.30 + diff * 0.22 ? 'slow' : q < 0.66 ? 'mid' : 'fast', R = kind === 'slow' ? lerp(24, 13.5, diff) + r() * 5 : kind === 'mid' ? lerp(52, 32, diff) + r() * 14 : 85 + r() * 50, max = kind === 'slow' ? lerp(70, 135, diff) : kind === 'mid' ? 70 : 42, min = kind === 'slow' ? 55 : 24;
      sgn = th * sgn > 0.5 ? -sgn : r() < 0.82 ? -sgn : sgn; let a = (min + r() * (max - min)) * Math.PI / 180; const lim = 1.75; if (Math.abs(th + sgn * a) > lim) { if (Math.sign(th) === sgn) { sgn = -sgn; } a = Math.min(a, Math.abs(sgn * lim - th)); } if (a < 0.2) continue;
      const n = Math.max(4, Math.round(a * R * 1.35 / DS)), w = i => ss(0, 0.3, i) * (1 - ss(0.7, 1, i)); let sum = 0; for (let i = 0; i < n; i++) sum += w(i / n); const k = sgn * a / (sum * DS); put(n, i => k * w(i)); th += sgn * a; if (kind === 'slow') slow++;
      put(Math.round((kind === 'fast' ? 14 : lerp(46, 22, diff)) / DS + r() * (r() < 0.3 ? 40 : 12)), () => 0);
    }
    put(24, i => -th / (24 * DS)); put(26, () => 0);
    const p = [[0, 0]]; let h = 0; for (const k of ks) { h += k * DS; const q = p[p.length - 1]; p.push([q[0] + Math.sin(h) * DS, q[1] + Math.cos(h) * DS]); }
    const xs = p.map(q => q[0]), wide = Math.max(...xs) - Math.min(...xs); if (wide > 330 || slow < 1 + diff * 3 || p[p.length - 1][1] < length * 0.3) continue; let ok = true; for (let i = 0; i < p.length && ok; i += 3) for (let j = i + 24; j < p.length; j += 3) if (Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]) < 36) { ok = false; break; } if (ok) return p;
  }
  return course(seed + 1000, Math.max(0, diff - 0.15), length);
}
/* How a drawing is read: tight 0 is sweeping and flat out, 0.5 is the original feel, 1 swings wide into hairpins. */
export const bends = t => t < 0.5 ? { A: lerp(190, 270, t * 2), R: 80 * Math.pow(17 / 80, t * 2) } : { A: lerp(270, 390, t * 2 - 1), R: lerp(17, 13.5, t * 2 - 1) };
/* A course from a finger drawing: the line itself, seen from above. */
export function drawn(prof, tight) {
  const t = tight == null ? 0.5 : clamp(tight, 0, 1), ends = tight == null ? 0 : 55; if (t > 0.5) { const k = knees(prof, 0.09), w = Math.pow(t * 2 - 1, 0.75); prof = Array.from(prof, (v, i) => lerp(v, k[i], w)); }
  let { A, R } = bends(t), p = trace(prof, A, R, t, ends); if (t <= 0.5) return p;
  // wide swings must not run into themselves or go on for ever
  for (let k = 0; k < 9 && (p.length * DS > 4300 * prof.length / PW || crowded(p)); k++) { A *= 0.9; R = Math.min(20, R * 1.05); p = trace(prof, A, R, t, ends); } return p;
}
/* The same line as straights joined at its turning points, which is what makes a bend sharp. */
function knees(a, eps) { const n = a.length, o = new Array(n), go = (i, j) => { let m = 0, q = -1; for (let k = i + 1; k < j; k++) { const d = Math.abs(a[k] - lerp(a[i], a[j], (k - i) / (j - i))); if (d > m) { m = d; q = k; } } if (m > eps) { go(i, q); go(q, j); } else for (let k = i; k <= j; k++) o[k] = lerp(a[i], a[j], (k - i) / (j - i)); }; go(0, n - 1); return o; }
function crowded(p) { for (let i = 0; i < p.length; i += 3) for (let j = i + 22; j < p.length; j += 3) if (Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]) < 27) return true; return false; }
/* ends: how gently the track must leave the start and reach the finish */
function trace(prof, A, R0, t, ends) {
  const N = prof.length, soft = t < 0.5 ? Math.round(lerp(240, 14, Math.sqrt(t * 2))) : 14; let p = []; for (let i = -8; i < N + 8; i++) p.push([(0.5 - prof[clamp(i, 0, N - 1)]) * A, i * PART / PW]);
  const even = a => { const o = [a[0]]; let c = 0; for (let i = 1; i < a.length; i++) { let l = Math.hypot(a[i][0] - a[i - 1][0], a[i][1] - a[i - 1][1]), t = DS - c; while (t <= l) { o.push([lerp(a[i - 1][0], a[i][0], t / l), lerp(a[i - 1][1], a[i][1], t / l)]); t += DS; } c = l - (t - DS); } return o; };
  p = even(p); for (let it = 0; it < 900; it++) { let mx = 0; const n = p.length, q = new Array(n); q[0] = p[0]; q[n - 1] = p[n - 1]; for (let i = 1; i < n - 1; i++) { const k = Math.abs(turn(p, i)), R = ends && (i < 42 || i > n - 42) ? Math.max(R0, ends) : R0; mx = Math.max(mx, k * R / R0); const m = it < soft || k > 1 / R ? 0.5 : k > 1 / (R * 22 / 17) ? 0.25 : 0; q[i] = m ? [lerp(p[i][0], (p[i - 1][0] + p[i + 1][0]) / 2, m), lerp(p[i][1], (p[i - 1][1] + p[i + 1][1]) / 2, m)] : p[i]; } p = q; if (it % 25 === 24) p = even(p); if (it > soft && mx < 17 / (15 * R0)) break; }
  return even(p);
}
function turn(p, i) { const a = p[i - 1], b = p[i], c = p[i + 1], x = b[0] - a[0], y = b[1] - a[1], u = c[0] - b[0], v = c[1] - b[1], l = Math.hypot(x, y) || 1; return Math.asin(clamp((u * y - v * x) / (l * (Math.hypot(u, v) || 1)), -1, 1)) / l; }

/* ---------- headings, bends and corners ---------- */
export function shape(pts) {
  const T = {}, n = T.n = pts.length, Len = T.len = (n - 1) * DS, px = T.px = new Float64Array(n), pz = T.pz = new Float64Array(n), th = T.th = new Float64Array(n), kp = T.k = new Float64Array(n);
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; pts.forEach(([x, z], i) => { px[i] = x; pz[i] = z; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); });
  for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); th[i] = Math.atan2(px[b] - px[a], pz[b] - pz[a]); }
  for (let i = 1; i < n; i++) { while (th[i] - th[i - 1] > Math.PI) th[i] -= 2 * Math.PI; while (th[i] - th[i - 1] < -Math.PI) th[i] += 2 * Math.PI; }
  const rawK = new Float64Array(n); for (let i = 1; i < n - 1; i++) rawK[i] = (th[i + 1] - th[i - 1]) / (2 * DS); for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = -2; j <= 2; j++) { const q = clamp(i + j, 0, n - 1), w = 3 - Math.abs(j); s += rawK[q] * w; c += w; } kp[i] = s / c; }
  // corners, with the speed each one can be taken at
  T.corners = []; for (let i = 0; i < n; i++) if (Math.abs(kp[i]) > 1 / 150) { const g = Math.sign(kp[i]), a = i; let m = 0, ap = i, an = 0; while (i < n && kp[i] * g > 1 / 170) { if (Math.abs(kp[i]) > m) { m = Math.abs(kp[i]); ap = i; } an += Math.abs(kp[i]) * DS; i++; } if (an > 0.22) { const v = vmaxOf(m); T.corners.push({ a: a * DS, b: i * DS, apex: ap * DS, dir: g, k: m, angle: an, v, level: v > 34 ? 0 : v > 23 ? 1 : 2 }); } }
  Object.assign(T, { x0, x1, z0, z1 }); return T;
}

/* ---------- the mountain around the track ---------- */
/* Where the game puts jumps itself: on the longer straights. */
export function autoJumps(T, rnd) { const o = [], kp = T.k; let last = 0; for (let s = 110; s < T.len - 170; s += 9) if (s - last > 170 && quiet(T, s - 24, s + 62, 200) && rnd() < 0.8) { o.push(s); last = s; } return o; }
function quiet(T, a, b, R) { for (let i = Math.max(0, a / DS | 0); i <= Math.min(T.n - 1, b / DS); i++) if (Math.abs(T.k[i]) > 1 / R) return false; return true; }
/* Jumps you place yourself are kept as [how far down the drawing, size 1 or 2]. A jump needs a clear run and somewhere to land. */
export const spot = (T, u) => { const z = u * PART; let a = 0, b = T.n - 1; while (a < b) { const m = (a + b) >> 1; T.pz[m] < z ? a = m + 1 : b = m; } return a * DS; }, spotU = (T, s) => T.pz[clamp(Math.round(s / DS), 0, T.n - 1)] / PART;
export const jumpOk = (T, s, size) => s < 90 ? 'start' : s > T.len - (size > 1 ? 175 : 150) ? 'finish' : quiet(T, s - 22, s + (size > 1 ? 78 : 56), 75) ? '' : 'bend';
export function placed(T, list) { const o = []; for (const [u, z] of list.slice().sort((a, b) => a[0] - b[0])) { const s = spot(T, u); if (!jumpOk(T, s, z) && (!o.length || s - o[o.length - 1][0] > 62)) o.push([s, z]); } return o; }
export function build(pts, seed, jumps) {
  const T = shape(pts), rnd = rng(seed), { n, len: Len, px, pz, th, k: kp, x0, x1, z0, z1 } = T; T.seed = seed;
  // height along the track: downhill, with rollers and a few jumps on the straights
  const e = T.e = new Float64Array(n), base = z => -GRADE * (z - z0) - 9 * Math.sin((z - z0) * 0.011 + seed); for (let i = 0; i < n; i++) e[i] = base(pz[i]); for (let q = 0; q < 6; q++) for (let i = 1; i < n - 1; i++) e[i] = (e[i - 1] + 2 * e[i] + e[i + 1]) / 4;
  const own = jumps ? placed(T, jumps) : null; T.jumps = own ? own.map(j => j[0]) : autoJumps(T, rnd); T.big = T.jumps.map((_, i) => own && own[i][1] > 1 ? 1.5 : 1);
  T.bumps = []; for (let s = 90; s < Len - 120; s += 12) if (quiet(T, s - 6, s + 56, 200) && T.jumps.every(j => Math.abs(j - s - 20) > 75) && T.bumps.every(b => Math.abs(b - s) > 150) && rnd() < 0.5) T.bumps.push(s);
  // terrain grid
  const M = 120, W = T.W = Math.ceil((x1 - x0 + 2 * M) / CELL) * CELL, D = T.D = Math.ceil((z1 - z0 + 2 * M) / CELL) * CELL, C = T.C = W / CELL + 1, R = T.R = D / CELL + 1, ox = T.ox = x0 - M, oz = T.oz = z0 - M, h = T.h = new Float32Array(C * R), dist = T.dist = new Float32Array(C * R).fill(99), near = new Int32Array(C * R).fill(-1), P = Array.from({ length: 24 }, () => rnd() * 6.28);
  for (let i = 0; i < n; i++) { const c0 = Math.round((px[i] - ox) / CELL), r0 = Math.round((pz[i] - oz) / CELL); for (let r = Math.max(0, r0 - 11); r <= Math.min(R - 1, r0 + 11); r++) for (let c = Math.max(0, c0 - 11); c <= Math.min(C - 1, c0 + 11); c++) { const d = Math.hypot(ox + c * CELL - px[i], oz + r * CELL - pz[i]), q = r * C + c; if (d < dist[q]) { dist[q] = d; near[q] = i; } } }
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const x = ox + c * CELL, z = oz + r * CELL, q = r * C + c; let v = base(z); for (let j = 0; j < 6; j++) v += 5.5 / (1 + j * 0.8) * Math.sin(x * (0.013 + j * 0.011) + P[j]) * Math.sin(z * (0.009 + j * 0.012) + P[j + 9]); const ed = Math.max(0, 1 - Math.min(x - ox, ox + W - x) / 105); v += ed * ed * 62 + 7 * ss(HALF + 4.4, HALF + 24.4, dist[q]); if (near[q] >= 0) { const k = 1 - ss(HALF + 2, HALF + 21, dist[q]); const i = near[q], sd = clamp((x - px[i]) * Math.cos(th[i]) - (z - pz[i]) * Math.sin(th[i]), -HALF - 3.4, HALF + 3.4); v = lerp(v, e[i] - sd * clamp(kp[i] * 5.5, -0.26, 0.26) - 1.5 * (1 - ss(HALF + 2.4, HALF + 7.4, dist[q])), k); } h[q] = v; }
  T.grid = (x, z) => { const u = clamp((x - ox) / CELL, 0, C - 1.001), v = clamp((z - oz) / CELL, 0, R - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, q = j * C + i; return lerp(lerp(h[q], h[q + 1], a), lerp(h[q + C], h[q + C + 1], a), b); };
  const mix = (a, s) => { const u = clamp(s / DS, 0, n - 1.001), i = u | 0; return lerp(a[i], a[i + 1], u - i); }; T.kap = s => mix(kp, s); T.head = s => mix(th, s); T.elev = s => mix(e, s);
  T.lift = s => { let v = 0; for (let i = 0; i < T.jumps.length; i++) { const q = s - T.jumps[i]; if (q > -15 && q < 8) v += 1.75 * T.big[i] * (q < 0 ? Math.pow((q + 15) / 15, 1.8) : 1 - ss(0, 8, q)); } for (const b of T.bumps) { const q = s - b; if (q > 0 && q < 48) v += 0.36 * (1 - Math.cos(q / 48 * 6 * Math.PI)) * ss(0, 8, q) * (1 - ss(40, 48, q)); } return v; };
  T.bank = s => clamp(T.kap(s) * 5.5, -0.26, 0.26);
  T.top = (s, d) => { const b = T.bank(s), a = clamp(d, -HALF - 2, HALF + 2), out = -a * Math.sign(b); return T.elev(s) + T.lift(s) - a * b + (out > 0 ? Math.abs(b) * 0.32 * Math.pow(out / HALF, 3) : 0); };
  T.at = (s, d) => { const t = T.head(s); return [mix(px, s) + Math.cos(t) * d, mix(pz, s) - Math.sin(t) * d]; };
  T.ground = (s, d) => { const a = Math.abs(d), k = ss(HALF + 0.8, HALF + 4, a); if (k <= 0) return T.top(s, d); const [x, z] = T.at(s, d); return lerp(T.top(s, d), T.grid(x, z), k); };
  // fastest line: pull a string tight between the edges
  const lim = HALF - 1.1, ln = T.line = new Float64Array(n); for (let q = 0; q < 420; q++) for (let i = 1; i < n - 1; i++) { const A = [px[i - 1] + Math.cos(th[i - 1]) * ln[i - 1], pz[i - 1] - Math.sin(th[i - 1]) * ln[i - 1]], B = [px[i + 1] + Math.cos(th[i + 1]) * ln[i + 1], pz[i + 1] - Math.sin(th[i + 1]) * ln[i + 1]], mx = (A[0] + B[0]) / 2 - px[i], mz = (A[1] + B[1]) / 2 - pz[i]; ln[i] = clamp(lerp(ln[i], mx * Math.cos(th[i]) - mz * Math.sin(th[i]), 0.9), -lim, lim); }
  T.lineAt = s => mix(ln, s); const vm = T.vm = new Float64Array(n); for (let i = 0; i < n; i++) { let k = 0; for (let j = -2; j <= 2; j++) k = Math.max(k, Math.abs(kp[clamp(i + j, 0, n - 1)])); vm[i] = vmaxOf(k * 0.9); } T.vAt = s => mix(vm, s);
  T.finish = Len - 60; T.start = 24; T.drop = Math.round((e[0] - e[n - 1]) * 3); return T;
}
export const vmaxOf = k => Math.min(46, Math.sqrt(GRIP * 1.12 / Math.max(k, 1e-4)));

/* A wet track, 0 dry to 1 soaked: less hold in corners and longer braking, the same for everyone. */
export const hold = w => 1 - 0.17 * (w || 0), stop = w => 1 - 0.2 * (w || 0);

/* ---------- riding ---------- */
/* input: steer -1 left to 1 right, gas -1 brake to 1 flat out. Position is distance along the track and distance off its centre. */
export class Rider {
  constructor(T, o) { this.T = T; Object.assign(this, { s: T.start, d: 0, v: 0, a: 0, steer: 0, gas: 0, help: 0.55, f: 1, y: 0, vy: 0, air: false, airT: 0, tumble: 0, t: 0, lean: 0, slide: 0, draft: 0, boost: 0, bd: 0, pedal: 0, done: '', rot: null, crashes: 0, top: 0, dirt: true, walls: 0 }, o || {}); this.place(); this.y = T.ground(this.s, this.d); }
  place() { const p = this.T.at(this.s, this.d); this.x = p[0]; this.z = p[1]; this.th = this.T.head(this.s) + this.a; }
  trick(k) { if (this.air && !this.rot && !this.tricked) { this.rot = { k, a: 0 }; this.tricked = true; } }
  step(dt) {
    const T = this.T, ev = []; this.t += dt; if (this.tumble > 0) { this.tumble -= dt; if (this.tumble <= 0) { this.d = clamp(this.d, -HALF + 1.5, HALF - 1.5); this.a = 0; } } if (this.boost > 0) this.boost -= dt;
    const k = T.kap(this.s), off = Math.abs(this.d) > HALF + 0.5; this.dirt = !off; let gas = this.done ? -0.7 : this.tumble > 0 ? 0 : clamp(this.gas, -1, 1), st = this.tumble > 0 || this.done ? 0 : clamp(this.steer, -1, 1), v = this.v;
    // drive, drag, brakes
    if (!this.air) { const g0 = T.elev(this.s - 2), g1 = T.elev(this.s + 2), grade = (g1 - g0) / 4, push = gas >= 0 ? 2.9 + 8.3 * gas : 2.9 * (1 + gas), c = 0.0076 / (this.f * this.f); let acc = push - 9 * (grade + 0.1) - c * v * v + this.draft * 3.4 + (this.boost > 0 ? 7 : 0) - (gas < 0 ? -gas * 15 * stop(this.w) : 0) - this.slide * 5; if (v < 15 && gas > -0.2) acc += (15 - v) * 0.45; if (off) acc -= 1.5 + Math.max(0, v - 16) * 0.6; this.v = v = Math.max(this.done ? 0 : this.tumble > 0 ? 3 : gas < -0.6 ? 6 : 7 * Math.min(1, this.t), v + acc * dt); }
    this.top = Math.max(this.top, v); this.pedal += dt * (gas > 0.1 ? 10 + 7 * gas : 3);
    // steering: the tyres can only bend the path so far, and less the faster you go
    const grip = GRIP * (off ? 0.75 : 1) * (1 + Math.abs(T.bank(this.s)) * 0.45) * (gas < -0.4 ? 0.92 : 1) * this.f * hold(this.w), most = this.air ? 0.25 : Math.min(2.1, grip / Math.max(v, 5)), track = k * v, want = this.auto != null ? this.auto : st * Math.max(0.7, Math.min(2.1, 1.25 * grip / Math.max(v, 5))) + this.help * track - this.a * (1.5 + 1.6 * this.help) * (1 - 0.55 * Math.abs(st)), yaw = clamp(want, -most, most); this.slide = this.air ? 0 : lerp(this.slide, clamp((Math.abs(want) - most) * v / 14 * (1 + 0.6 * (this.w || 0)), 0, 1) * (v > 11 ? 1 : 0), Math.min(1, dt * 8));
    this.a = clamp(this.a + (yaw - track / Math.max(0.3, 1 - k * this.d)) * dt, -1.25, 1.25); const lat = yaw * v / GRIP; this.lean += (clamp(lat * 0.95, -1, 1) - this.lean) * Math.min(1, dt * 8);
    this.bd *= Math.exp(-dt * 5); const s0 = this.s, d0 = this.d; this.s += v * Math.cos(this.a) / Math.max(0.35, 1 - k * this.d) * dt; this.d += (v * Math.sin(this.a) + this.bd) * dt; if (this.s > T.len - 4) { this.s = T.len - 4; this.v = 0; }
    // straw bales line the course
    let wall = WALL; if (k * this.d > 0 && Math.abs(k) > 0.02) wall = Math.min(WALL, 1 / Math.abs(k) - 2.2); if (Math.abs(this.d) > wall) { const g = Math.sign(this.d), hit = Math.abs(v * Math.sin(this.a)) + Math.abs(this.bd) * 0.4; this.d = g * wall; this.bd = -g * 3; this.a = -g * Math.min(0.25, Math.abs(this.a) * 0.4); this.walls++; this.v = Math.max(5, this.v - 16 * dt); if (this.tumble <= 0 && !this.done) { if (hit > 13 && !this.air) this.crash(ev, 'bales'); else if (hit > 1.5) { this.v *= 0.78; ev.push(['wall', hit]); } } }
    const g = T.ground(this.s, this.d), gv = (g - T.ground(s0, d0)) / dt; if (this.gv == null) this.gv = this.vy = gv; else this.gv = lerp(this.gv, gv, Math.min(1, dt * 25));
    if (!this.air) { if (this.vy - 20 * dt > gv + 1.5 && v > 15 && this.tumble <= 0 && !this.done && this.y + this.vy * 0.2 - 0.4 > T.ground(this.s + v * 0.2, this.d) + 0.22) { this.air = true; this.airT = 0; this.tricked = false; this.vy = Math.max(this.vy, 0.5) + 1.5; ev.push(['jump']); } else { this.y = g; this.vy = this.gv; } }
    if (this.air) { this.airT += dt; this.vy -= 20 * dt; this.y += this.vy * dt; if (this.rot) { this.rot.a += dt * 1.9; if (this.rot.a >= 1) { this.rot = null; this.styled = true; } } if (this.y <= g) { this.y = g; this.air = false; const bad = this.rot && this.rot.a > 0.15 && this.rot.a < 0.72; if (this.rot && !bad) this.styled = true; this.rot = null; this.vy = this.gv = gv; if (bad) this.crash(ev, 'land'); else { if (this.styled) this.boost = 0.8; ev.push(['land', this.airT, this.styled]); } this.styled = false; } }
    if (!this.done && this.s >= T.finish) { this.done = 'finish'; this.time = this.t - (this.s - T.finish) / Math.max(1, v); ev.push(['finish']); }
    this.place(); return ev;
  }
  hang() { let t = 0, y = this.y, vy = this.vy, s = this.s; while (t < 3 && (t < 0.1 || y > this.T.ground(s, this.d))) { t += 0.05; vy -= 1; y += vy * 0.05; s += this.v * 0.05; } return t; }
  crash(ev, why) { this.tumble = 1.15; this.v = Math.min(this.v * 0.3, 6); this.crashes++; this.air = false; this.rot = null; this.boost = 0; this.slide = 0; ev.push(['crash', why]); }
}
/* Drives any rider: brakes for what is coming, then aims along the fast line. care below 1 brakes late, above 1 early. */
export function drive(r, care, lane, wob) {
  const T = r.T, v = r.v; let lim = 99; for (let q = 0; q < 75; q += 5) { const c = T.vAt(r.s + q) * Math.sqrt(r.f * hold(r.w)) / care, b = Math.sqrt(c * c + 2 * 10.5 * stop(r.w) * Math.max(0, q - 3)); if (b < lim) lim = b; } r.gas = clamp((lim - v) * 0.55, -1, 1);
  const look = 7 + v * 0.42, to = clamp(T.lineAt(r.s + look * 0.85) + (lane || 0) * ss(1 / 25, 1 / 200, Math.abs(T.kap(r.s + look))), -HALF + 0.9, HALF - 0.9), aim = Math.atan2(to - r.d, look) + (wob || 0); return T.kap(r.s + v * 0.05) * v + (aim - r.a) * 4.2;
}

/* ---------- a race for six: you, rivals, or (later) people online ---------- */
export class Race {
  constructor(T, rivals, seed, help) {
    this.T = T; this.rnd = rng(seed || 3); this.t = 0; const lanes = [0, -2.6, 2.6, -2.6, 2.6, 0], rows = [0, 5, 5, 11, 11, 16];
    this.riders = lanes.map((d, i) => new Rider(T, { s: T.start + rows[i], d, id: i, w: 0, kind: i ? 'ai' : 'me', name: i ? rivals[i - 1].name : 'You', skill: i ? rivals[i - 1].skill : 1, lane: d, next: 0.5 + i * 0.3, help: i ? 0 : help == null ? 0.55 : help, care: 1, wob: 0 })); this.me = this.riders[0]; this.order();
  }
  order() { const s = this.riders.slice().sort((a, b) => (a.done && b.done ? a.time - b.time : a.done ? -1 : b.done ? 1 : b.s - a.s)); s.forEach((r, i) => { r.pos = i + 1; }); return s; }
  step(dt) {
    this.t += dt; const out = [], me = this.me, R = this.riders; for (const r of R) r.w = this.wet || 0;
    for (const r of R) { let dr = 0; for (const q of R) if (q !== r && !q.done) { const g = q.s - r.s; if (g > 2 && g < 15 && Math.abs(q.d - r.d) < 1.5 && !r.air && r.v > 14) dr = Math.max(dr, 1 - Math.abs(g - 5) / 12); } r.draft = lerp(r.draft, clamp(dr, 0, 1), Math.min(1, dt * 3)); }
    for (const r of R) {
      if (r.kind === 'ai') {
        const gap = me.s - r.s; r.f = clamp(r.skill * (1 + clamp(gap, -120, 120) * 0.0004) * (1 - 0.02 * (r.w || 0)), 0.6, 1.08);
        if ((r.next -= dt) < 0) { r.next = 0.9 + this.rnd() * 2; r.want = (this.rnd() - 0.5) * 5; r.care = 1.02 + (1 - r.skill) * 0.35 + (this.rnd() < 0.06 ? -0.24 : (this.rnd() - 0.5) * 0.08); r.wob = (this.rnd() - 0.5) * 0.10 * (1.25 - r.skill); for (const q of R) if (q !== r && q.s > r.s && q.s - r.s < 12 && q.v < r.v + 1 && Math.abs(q.d - r.d) < 1.8) r.want = q.d > 0 ? -3.4 : 3.4; } r.lane = lerp(r.lane, r.want || 0, Math.min(1, dt * 1.3)); r.auto = drive(r, r.care, r.lane, r.wob);
      }
      for (const e of r.step(dt)) { if (r.kind === 'ai' && e[0] === 'jump' && r.hang() > 0.8 && this.rnd() < 0.3) r.trick(['back', 'whip', 'spin'][Math.floor(this.rnd() * 3)]); out.push([r, e]); }
    }
    for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) {
      const a = R[i], b = R[j], ds = a.s - b.s, dd = a.d - b.d; if (Math.abs(ds) > 2.2 || Math.abs(dd) > 1.15 || Math.abs(a.y - b.y) > 1.5 || a.tumble > 0 || b.tumble > 0) continue; const g = dd === 0 ? (i & 1 ? 1 : -1) : Math.sign(dd), hit = 3.2 + Math.min(5, Math.abs(a.v * Math.sin(a.a) - b.v * Math.sin(b.a))) * 0.6, o = (1.15 - Math.abs(dd)) / 2; a.d += g * o; b.d -= g * o; a.bd = g * hit; b.bd = -g * hit; if (Math.abs(ds) > 1.2) { const f = ds > 0 ? a : b, k = ds > 0 ? b : a; if (k.v > f.v) { const m = (k.v + f.v) / 2; k.v = m * 0.98; f.v = m * 1.01; } } if (i === 0 || j === 0) out.push([me, ['bump', i === 0 ? b : a, hit]]);
    }
    this.order(); return out;
  }
}
/* The next corner worth a warning, and how it compares with your speed. */
export function note(T, r) { for (const c of T.corners) { if (c.b < r.s + 4) continue; const q = c.a - r.s; if (q > 20 + r.v * 3.2) return null; return { c, dist: Math.max(0, q), inside: q <= 0 }; } return null; }
