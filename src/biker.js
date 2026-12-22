import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, lerp } from './track.js';
const raw = h => new T.Color(h).convertLinearToSRGB(), V = (x, y, z) => new T.Vector3(x, y, z), UP = V(0, 1, 0);
/* Flat poster colour with one hard shadow edge. */
export function toon(c) { return new T.ShaderMaterial({ uniforms: { c: { value: raw(c) } }, vertexShader: `varying vec3 n; varying vec3 k; void main(){ mat4 m=modelMatrix; k=vec3(1.);
  #ifdef USE_INSTANCING
  m=m*instanceMatrix;
  #endif
  #ifdef USE_INSTANCING_COLOR
  k=instanceColor;
  #endif
  n=normalize(mat3(m)*normal); gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.); }`, fragmentShader: `uniform vec3 c; varying vec3 n; varying vec3 k; void main(){ float d=dot(normalize(n),normalize(vec3(-.55,.75,.05))); gl_FragColor=vec4(c*k*mix(.66,1.,smoothstep(.0,.05,d)),1.); }` }); }
const tube = (a, b, r) => { const d = b.clone().sub(a), g = new T.CylinderGeometry(r, r, d.length(), 7); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(UP, d.clone().normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); return g; };
const RW = 0.37, BB = V(0, 0.36, -0.02), HT = V(0, 0.86, 0.42), HB = V(0, 0.7, 0.47), ST = V(0, 0.78, -0.24), RA = V(0, RW, -0.56), FA = V(0, RW, 0.66), BAR = V(0, 1.02, 0.4);
let geo = null; function shared() {
  if (geo) return geo; const s = [-1, 1], fr = [tube(BB, HB, 0.05), tube(ST, HT, 0.045), tube(BB, ST, 0.04), ...s.map(k => tube(V(k * 0.05, 0.36, -0.02), V(k * 0.07, RW, -0.56), 0.025)), ...s.map(k => tube(V(k * 0.04, 0.78, -0.24), V(k * 0.07, RW, -0.56), 0.022))], dk = [...s.map(k => tube(V(k * 0.08, 0.72, 0.47), V(k * 0.08, RW, 0.66), 0.04)), tube(V(-0.09, 0.74, 0.46), V(0.09, 0.74, 0.46), 0.04), tube(HT, BAR, 0.035), tube(V(-0.4, 1.04, 0.36), V(0.4, 1.04, 0.36), 0.025), tube(ST, V(0, 0.9, -0.28), 0.025)]; const seat = new T.BoxGeometry(0.13, 0.06, 0.3); seat.translate(0, 0.92, -0.3); dk.push(seat); for (const k of s) { const g = tube(V(k * 0.28, 1.04, 0.36), V(k * 0.42, 1.04, 0.36), 0.04); dk.push(g); }
  const ty = new T.TorusGeometry(RW - 0.05, 0.062, 8, 22); ty.rotateY(Math.PI / 2); const sp = []; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI, y = Math.cos(a) * 0.3, z = Math.sin(a) * 0.3; sp.push(tube(V(0, -y, -z), V(0, y, z), 0.012)); }
  const strip = g => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; }, join = a => mergeGeometries(a.map(strip));
  const helmet = new T.SphereGeometry(0.2, 14, 10, 0, 6.3, 0, 1.75); helmet.scale(0.95, 1, 1.18); const peak = new T.BoxGeometry(0.27, 0.035, 0.2); peak.translate(0, 0.07, 0.27); const chin = new T.TorusGeometry(0.135, 0.045, 6, 12, Math.PI); chin.rotateX(Math.PI / 2); chin.translate(0, -0.07, 0.08);
  return (geo = { frame: join(fr), dark: join(dk), tyre: ty, spokes: join(sp), helmet: join([helmet, peak, chin]), face: new T.SphereGeometry(0.155, 10, 8), seg: new T.CylinderGeometry(1, 0.82, 1, 8), ball: new T.SphereGeometry(1, 10, 8), shoe: new T.BoxGeometry(0.11, 0.09, 0.28), torso: new T.CapsuleGeometry(0.17, 0.32, 4, 10), num: new T.PlaneGeometry(0.2, 0.22) });
}
export class Biker {
  constructor() {
    const G = shared(), m = this.m = { a: toon('#f00'), ink: toon('#222'), pale: toon('#fff'), skin: toon('#e0a57c'), grey: toon('#9aa4ad') }, M = (g, k) => new T.Mesh(g, k); this.g = new T.Group(); this.flip = new T.Group(); this.flip.position.y = 0.85; this.g.add(this.flip); this.in = new T.Group(); this.in.position.y = -0.85; this.flip.add(this.in);
    const b = this.bike = new T.Group(); this.in.add(b); b.add(M(G.frame, m.a), M(G.dark, m.ink)); this.wh = [RA, FA].map(p => { const w = new T.Group(); w.add(M(G.tyre, m.ink), M(G.spokes, m.grey)); w.position.copy(p); b.add(w); return w; });
    this.torso = M(G.torso, m.a); this.num = M(G.num, m.pale); this.num.material = m.pale; this.head = new T.Group(); this.head.add(M(G.helmet, m.a), M(G.face, m.skin)); this.in.add(this.torso, this.head, this.num); this.hips = M(G.ball, m.ink); this.hips.scale.set(0.19, 0.15, 0.17); this.in.add(this.hips);
    this.limb = {}; for (const k of [-1, 1]) for (const [n, r, mt] of [['ua', 0.068, 'a'], ['fa', 0.055, 'a'], ['th', 0.092, 'ink'], ['sh', 0.07, 'pale']]) { const q = M(G.seg, m[mt]); q.userData.r = r; this.in.add(q); this.limb[n + k] = q; } for (const k of [-1, 1]) { this.limb['shoe' + k] = M(G.shoe, m.ink); this.in.add(this.limb['shoe' + k]); this.limb['gl' + k] = M(G.ball, m.ink); this.limb['gl' + k].scale.setScalar(0.065); this.in.add(this.limb['gl' + k]); }
    this.g.traverse(o => { o.frustumCulled = false; }); this.g.scale.setScalar(1.32); this.up = V(0, 1, 0); this.c = 0;
  }
  paint(a, ink, pale) { this.m.a.uniforms.c.value.copy(raw(a)); this.m.ink.uniforms.c.value.copy(raw(ink)); this.m.pale.uniforms.c.value.copy(raw(pale)); }
  seg(n, a, b) { const q = this.limb[n], d = b.clone().sub(a), l = d.length() || 1e-3; q.position.copy(a).addScaledVector(d, 0.5); q.quaternion.setFromUnitVectors(UP, d.multiplyScalar(-1 / l)); q.scale.set(q.userData.r, l, q.userData.r); }
  pose(r, dt, now, sn, first) {
    const n = sn || V(0, 1, 0), fw = V(-Math.sin(r.th), 0, Math.cos(r.th)); if (sn) fw.addScaledVector(n, -fw.dot(n)).normalize(); else { fw.y = clamp(r.vy / Math.max(14, r.v), -0.7, 0.5) * 0.7; fw.normalize(); }
    this.up.lerp(n, first ? 1 : Math.min(1, dt * 9)).normalize(); const rt = V(0, 0, 0).crossVectors(this.up, fw).normalize(), up = V(0, 0, 0).crossVectors(fw, rt); this.g.position.set(-r.x, r.y, r.z); this.g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(rt, up, fw));
    const F = this.flip.rotation, a = r.rot ? r.rot.a * 6.283 : 0, kd = r.rot ? r.rot.k : ''; F.set(kd === 'back' ? -a : kd === 'front' ? a : 0, kd === 'spin' ? a : 0, r.lean * (r.air ? 0.3 : 0.55)); if (r.tumble > 0) { F.x = (1.05 - r.tumble) * 12; F.z += Math.sin(r.tumble * 8) * 0.8; }
    const whip = kd === 'whip', won = r.done && !r.air; this.bike.rotation.set(0, whip ? a : 0, !r.air && !won ? Math.sin(r.pedal * 0.5) * 0.06 : 0); this.bike.position.set(0, 0, 0); if (whip) this.bike.position.set(-Math.sin(a) * 0.4, 0.12, 0.4 - Math.cos(a) * 0.4);
    for (const w of this.wh) w.rotation.x += r.v * dt / RW * 0.75;
    let c = r.air ? (r.rot && !whip ? 1 : 0.35) : r.airWas ? 1 : 0.22 + 0.1 * Math.sin(r.pedal); r.airWas = r.air || (r.airWas && this.c < 0.8); if (won) c = -0.25; this.c = lerp(this.c, c, Math.min(1, dt * 11)); const q = this.c, bob = r.air ? 0 : Math.sin(now * 0.021 + r.x) * 0.012 * Math.min(1, r.v / 20);
    const hip = V(0, 1.1 - q * 0.2 + bob, -0.3 - q * 0.12), sho = V(0, 1.5 - q * 0.2 + bob, 0.1 - q * 0.02 - (won ? 0.2 : 0)); this.hips.position.copy(hip); this.torso.position.copy(hip).lerp(sho, 0.55); this.torso.quaternion.setFromUnitVectors(UP, sho.clone().sub(hip).normalize()); this.num.position.copy(this.torso.position).add(V(0, 0.1, -0.172)); this.num.rotation.set(-0.62, Math.PI, 0); this.head.position.copy(sho).add(V(0, 0.27, 0.12)); this.head.rotation.set(0.1 - q * 0.15, clamp(r.lean, -1, 1) * -0.25, 0);
    const mb = this.bike; mb.updateMatrix(); for (const k of [-1, 1]) {
      let hand = V(k * 0.35, 1.05, 0.36).applyMatrix4(mb.matrix); if (whip) hand = V(k * 0.3, 1.12, 0.42); if (won) hand = V(k * 0.5, 2.15 + 0.12 * Math.sin(now * 0.014 + k), 0.1); const s = sho.clone().add(V(k * 0.19, 0, 0)), el = s.clone().lerp(hand, 0.5).add(V(k * 0.17, won ? 0 : 0.02, -0.06)); this.seg('ua' + k, s, el); this.seg('fa' + k, el, hand); this.limb['gl' + k].position.copy(hand);
      const ph = r.air || r.v < 1 ? (k > 0 ? 0 : Math.PI) : r.pedal + (k > 0 ? 0 : Math.PI); let foot = V(k * 0.15, 0.36 + Math.sin(ph) * 0.15, -0.02 + Math.cos(ph) * 0.15).applyMatrix4(mb.matrix); if (whip) foot = V(k * 0.2, 0.62, -0.42); const h = hip.clone().add(V(k * 0.11, -0.03, 0)), kn = h.clone().lerp(foot, 0.48).add(V(k * 0.09, 0.05, 0.24)); this.seg('th' + k, h, kn); this.seg('sh' + k, kn, foot); const so = this.limb['shoe' + k]; so.position.copy(foot).add(V(0, 0, 0.05)); }
  }
}
