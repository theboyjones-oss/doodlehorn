import { clamp, lerp, ss, rng } from './track.js'; const BANDS = 40;
const mixC = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), t)).toString(16).padStart(2, '0')).join('');
export { mixC };
/* Every poster is drawn from the mountain itself: a finger drawing, or the shape of a sound. */
export function drawPoster(g, w, h, o) {
  const P = o.pal, S = o.S, up = o.upto == null ? 1 : o.upto, R = rng(o.seed || 9), art = h * (o.name != null ? 0.84 : 1), n = S.prof ? 160 : 110;
  g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip();
  const bn = 6; for (let i = 0; i < bn; i++) { g.fillStyle = mixC(P.sky[0], P.sky[1], i / (bn - 1)); g.fillRect(0, art * 0.72 * i / bn, w, art); }
  const sx = w * 0.73, sy = art * (o.sunY || 0.2), sr = w * 0.135; g.fillStyle = P.sun; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill();
  const val = (i, a, b) => { const f = clamp(i / (n - 1), 0, 1) * (S.F - 1); let m = 0, c = 0; for (let d = -3; d <= 3; d++) { const q = clamp(Math.round(f + d * S.F / 160), 0, S.F - 1); let v = 0; for (let k = a; k < b; k++) v = Math.max(v, S.e[q * BANDS + k] || 0); const wt = 4 - Math.abs(d); m += v * wt; c += wt; } return m / c; };
  const DR = S.prof, pr = u => { const q = clamp(u, 0, 1) * (DR.length - 1), k = Math.min(DR.length - 2, q | 0); return lerp(DR[k], DR[k + 1], q - k); }, line = (a, b, base, amp, env, jag) => { const pts = [], r2 = rng(a * 31 + 7); for (let i = 0; i < n; i++) { const u = i / (n - 1), live = up >= 1 ? 1 : ss(up + 0.02, up - 0.05, u); if (DR) { const main = b - a === BANDS, h = main ? pr(u) : (pr(u - 0.09) + pr(u + 0.07) + pr(u) + pr(u - 0.03) + pr(u + 0.12)) / 5; pts.push([u * w, base - (main ? h * 0.56 : 0.05 + h * (a > 20 ? 0.44 : 0.38)) * art - (r2() - 0.5) * (main ? 0.004 : 0.02) * art]); continue; } const e = Math.exp(-Math.pow((u - 0.46) / 0.36, 2)); pts.push([u * w, base - (e * env * (0.35 + 0.65 * live) + Math.pow(val(i, a, b), 1.4) * amp * (0.35 + 0.65 * e) * live + (r2() - 0.5) * jag * (0.3 + live)) * art]); } return pts; };
  const fill = (pts, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(-2, h); for (const p of pts) g.lineTo(p[0], p[1]); g.lineTo(w + 2, h); g.fill(); };
  fill(line(24, 40, art * 0.6, 0.2, 0.1, 0.012), P.far[0]); fill(line(14, 26, art * 0.67, 0.24, 0.12, 0.012), P.far[1]);
  const main = line(0, 40, art * 0.79, 0.34, 0.17, 0.014); fill(main, P.shade);
  // Grassy faces catch the light on the side facing the sun.
  let i = 0; while (i < n - 1) {
    while (i < n - 1 && main[i + 1][1] <= main[i][1] + 0.4) i++; const a = i; while (i < n - 1 && main[i + 1][1] > main[i][1] - 0.4) i++; const b = i; if (b <= a) { i++; continue; } const drop = main[b][1] - main[a][1]; if (drop < art * 0.008) continue;
    const z = []; for (let k = b; k >= a; k--) { const u = (b - k) / (b - a); z.push([main[k][0] - (R() - 0.3) * w * 0.012, main[k][1] + (Math.min(drop, art * 0.13) * (0.25 + 1.5 * u) + art * 0.02 * R()) * (0.75 + 0.5 * R())]); }
    const poly = (c, m) => { g.fillStyle = c; g.beginPath(); g.moveTo(main[a][0], main[a][1]); for (let k = a; k <= b; k++) g.lineTo(main[k][0], main[k][1]); z.forEach((p, q) => { const t = main[b - q]; g.lineTo(p[0], t[1] + (p[1] - t[1]) * m); }); g.fill(); }; poly(P.mid, 1.45); poly(P.lit, 1);
  }
  const hill = u => art * (0.86 - 0.05 * Math.sin(u * 3.4 + 0.5) + 0.035 * u); g.fillStyle = P.mid; g.beginPath(); g.moveTo(0, h); for (let k = 0; k <= 40; k++) g.lineTo(k / 40 * w, hill(k / 40) - art * 0.018); g.lineTo(w, h); g.fill(); g.fillStyle = P.lit; g.beginPath(); g.moveTo(0, h); for (let k = 0; k <= 40; k++) g.lineTo(k / 40 * w, hill(k / 40)); g.lineTo(w, h); g.fill();
  const trail = (c, m) => { g.fillStyle = c; g.beginPath(); g.moveTo(w * (0.45 - 0.004 * m), hill(0.45) + 1); g.bezierCurveTo(w * (0.66 - 0.02 * m), art * 0.875, w * (0.24 - 0.04 * m), art * 0.9, w * (0.4 - 0.09 * m), art * 1.01); g.lineTo(w * (0.62 + 0.07 * m), art * 1.01); g.bezierCurveTo(w * (0.44 + 0.03 * m), art * 0.91, w * (0.74 + 0.01 * m), art * 0.88, w * (0.48 + 0.004 * m), hill(0.48) + 1); g.fill(); }; trail(P.d1, 1); trail(P.d0, 0.4);
  const tr = []; for (let k = 0; k < 26; k++) { const u = R() < 0.6 ? R() * 0.34 : 0.72 + R() * 0.3; tr.push([u, R()]); } tr.sort((a, b) => a[1] - b[1]); for (const [u, d] of tr) { const x = u * w, y = hill(u) + d * art * 0.09, s = art * (0.05 + 0.045 * d); for (const [c, k] of [[P.tree, -1], [P.treeLit, 1]]) { g.fillStyle = c; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + k * s * 0.2, y - s * 0.52); g.lineTo(x + k * s * 0.1, y - s * 0.52); g.lineTo(x + k * s * 0.28, y); g.lineTo(x, y); g.fill(); } }
  if (o.skier !== false) { // a rider in mid-air over the trail
    const s = w * 0.115, X = w * 0.53, Y = art * 0.845; g.fillStyle = P.d1; g.globalAlpha = 0.6; g.beginPath(); g.ellipse(X, art * 0.955, s * 0.8, s * 0.13, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.save(); g.translate(X, Y); g.rotate(-0.26); g.lineCap = g.lineJoin = 'round';
    const L = (c, wd, ...p) => { g.strokeStyle = c; g.lineWidth = s * wd; g.beginPath(); p.forEach(q => g.lineTo(q[0] * s, q[1] * s)); g.stroke(); }, C = (c, x, y, q, wd) => { g.beginPath(); g.arc(x * s, y * s, q * s, 0, 7); if (wd) { g.strokeStyle = c; g.lineWidth = s * wd; g.stroke(); } else { g.fillStyle = c; g.fill(); } };
    C(P.ink, -0.56, 0.36, 0.31, 0.1); C(P.ink, 0.62, 0.36, 0.31, 0.1); L(P.hot, 0.1, [-0.56, 0.36], [0, 0.32], [0.42, -0.06], [-0.2, -0.04], [0, 0.32]); L(P.hot, 0.08, [-0.56, 0.36], [-0.2, -0.04]); L(P.ink, 0.08, [0.62, 0.36], [0.42, -0.06], [0.36, -0.24]);
    L(P.ink, 0.17, [0.06, 0.34], [0.2, -0.06], [-0.34, -0.3]); L(P.hot, 0.27, [-0.3, -0.38], [0.06, -0.72]); L(P.hot, 0.12, [0.06, -0.7], [0.2, -0.42], [0.42, -0.26]); C(P.ink, 0.22, -0.96, 0.2); L(P.pale, 0.08, [0.22, -0.94], [0.44, -0.92]); g.restore();
  }
  if (o.name != null) {
    g.fillStyle = P.ink; g.fillRect(0, art, w, h - art + 1); g.fillStyle = P.pale; g.textBaseline = 'middle'; g.textAlign = 'center'; let fs = w * 0.15; const nm = o.name || ' '; do { g.font = `${fs}px Federo`; fs -= 1; } while (g.measureText(nm).width > w * 0.88 && fs > 8); g.fillText(nm, w / 2, art + (h - art) * (o.foot ? 0.41 : 0.53));
    if (o.foot) { g.font = `${w * 0.043}px Federo`; g.fillStyle = P.pale; g.fillText(o.foot, w / 2, art + (h - art) * 0.79); }
  }
  g.globalAlpha = 0.05; for (let k = 0; k < w * h / 260; k++) { g.fillStyle = k & 1 ? '#000' : '#fff'; g.fillRect(R() * w, R() * h, 1.6, 1.6); } g.globalAlpha = 1; g.restore();
}
