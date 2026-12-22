import { clamp, lerp, HALF } from './track.js';
/* The little map in the corner. It turns with you, so up is always the way you are riding. */
export const Mini = {
  load(M, pal, tint) {
    const line = (a, b) => { const p = new Path2D(); for (let s = a, i = 0; ; s += 4, i++) { const e = Math.min(s, b), q = M.at(e, 0); i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]); if (e >= b) break; } return p; };
    this.M = M; this.pal = pal; this.tint = tint; this.all = line(4, M.len - 4); this.cor = M.corners.filter(c => c.level).map(c => [line(Math.max(5, c.a), Math.min(M.len - 5, c.b)), c.level]); const f = M.finish + 1.5, a = M.at(f, -HALF - 2), b = M.at(f, HALF + 2); this.fin = new Path2D(); this.fin.moveTo(...a); this.fin.lineTo(...b); this.R = 30; this.t = 0;
  },
  draw(cv, race, hd, dt, now) {
    // zoom so that the three nearest riders fit: close in for a scrap, further out when it is spread
    const near = race.riders.slice(1).map(q => Math.abs(q.s - race.me.s)).sort((a, b) => a - b)[2]; this.R = lerp(this.R, clamp(11 + near * 1.25, 17, 105), Math.min(1, dt * 1.1)); this.t += dt; if (this.t < 0.03 && this.done === race) return; this.t = 0; this.done = race;
    const w = cv.clientWidth, h = cv.clientHeight; if (!w) return; const D = Math.min(window.devicePixelRatio || 1, 2); if (cv.width !== Math.round(w * D)) { cv.width = Math.round(w * D); cv.height = Math.round(h * D); }
    const g = cv.getContext('2d'), P = this.pal, me = race.me, k = h * 0.6 / this.R, cx = w / 2, cy = h * 0.64, c = Math.cos(hd), n = Math.sin(hd), at = q => { const dx = q.x - me.x, dz = q.z - me.z; return [cx + k * (dx * c - dz * n), cy - k * (dx * n + dz * c)]; };
    g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = P.mid; g.fillRect(0, 0, w, h); g.lineJoin = 'round'; g.lineCap = 'round';
    g.setTransform(D * k * c, -D * k * n, -D * k * n, -D * k * c, D * (cx - k * (me.x * c - me.z * n)), D * (cy + k * (me.x * n + me.z * c))); const wd = Math.max(HALF * 2 + 1.5, 13 / k), ln = (p, s, l) => { g.strokeStyle = s; g.lineWidth = l; g.stroke(p); }; ln(this.all, P.ink, wd + 5 / k); ln(this.all, P.pale, wd); g.lineCap = 'butt'; for (const [p, l] of this.cor) ln(p, l === 2 ? '#ff6a58' : '#ffcf5c', wd); ln(this.fin, P.ink, 4.5); g.setLineDash([2.4, 2.4]); ln(this.fin, '#fff', 4.5); g.setLineDash([]);
    g.setTransform(D, 0, 0, D, 0, 0); const dot = (x, y, r, f, s, b) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); g.lineWidth = b; g.strokeStyle = s; g.stroke(); };
    // anyone off the map sits on its edge, smaller, so you still know which way they are
    for (const q of race.riders.slice(1)) { const [x, y] = at(q), X = clamp(x, 8, w - 8), Y = clamp(y, 8, h - 8), off = Math.abs(X - x) + Math.abs(Y - y) > 2; dot(X, Y, off ? 4 : 5.2, this.tint[q.id], P.ink, off ? 1.5 : 2); }
    g.translate(cx, cy); g.rotate(clamp(me.th - hd, -1.2, 1.2)); g.beginPath(); g.moveTo(0, -9.5); g.lineTo(6.5, 7); g.lineTo(0, 3.6); g.lineTo(-6.5, 7); g.closePath(); g.lineWidth = 5; g.strokeStyle = P.ink; g.stroke(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.fillStyle = this.tint[0]; g.fill(); g.stroke();
  }
};
