// OWNER: lead (sets). THE TOWER on his cap: twelve square gift boxes with flat ribbons, the thought cubes, their whole life: they rain down in a stack (hook), follow him a moment later, wave like a snake, come down round him, hop back, tip over at the end.
// towerAt(id, f) is a pure function: every box = position of the middle of its BOTTOM, turns [x, y, z], size. The cap is read late (story lagOf): the higher, the later.
import * as THREE from "three";
import { tossL, tossY, TURNS, SHY, shyAt, V3, BOXES, BN, BASE_Y, TOWER_H, CUBES, CUBE_Y, FALLS, CFALL, BACK, BEAT, SHOTS, C0, TOTAL, hookSide, clockOf, frameOf, lagOf, landOf, dropY, swayAt, tipAt, nerveAt, ring, clamp01, smooth, pigeonAt, inShot, shotAt } from "./story";
import { capAt } from "./wa_cast";
import { canvasTex, rbox } from "./wa_pkit";
import { texMat } from "./wa_mat";
import { sign } from "./wa_geo";
export type BoxAt = { on: boolean; p: V3; r: V3; s: number; sq: number };
const OFFB: BoxAt = { on: false, p: [0, -50, 0], r: [0, 0, 0], s: 1, sq: 0 };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
/** the stack standing on the cap at frame f of shot id */
const stack = (id: number, f: number): BoxAt[] => {
  const hk = hookSide(f), g = clockOf(f), g0 = hk ? C0 : SHOTS[id - 1].a, cap = (q: number) => { const h = Math.max(g0, q); return capAt(hk ? 1 : id, hk ? frameOf(h) : h); }, out: BoxAt[] = []; let top = -1e9; const tp = tipAt(f);
  const N = [...BOXES.map((b, i) => ({ y: BASE_Y[i], h: b.h, ry: b.ry, ox: b.ox })), ...(id === 18 || id === 19 ? CUBES.map((c, i) => ({ y: CUBE_Y[i], h: c.s, ry: c.ry, ox: c.ox })) : [])];
  N.forEach((b, i) => {
    const L = Math.min(12, lagOf(Math.min(i, BN + 3))) * (hk ? 1 - smooth((g - 8) / 5) : 1), c = cap(g - L), sm = b.y + b.h / 2, x0 = swayAt(f, sm), sl = (swayAt(f, sm + 0.12) - swayAt(f, sm - 0.12)) / 0.24, tl = 0.16 * c.tilt;
    let y = Math.max(top, c.p[1] + b.y + (i ? 0 : 0)); if (i === 0) y = cap(g).p[1]; top = y + b.h;
    let x = c.p[0] + b.ox * (i ? 1 : 0) + x0 + tl * sm, z = c.p[2], rz = -Math.atan(sl + tl) * 0.95, rx = 0, sq = 0, ry = b.ry + 0.5 * nerveAt(f) * 0.3 * Math.sin(f * 0.23 - i * 0.7); const sp = cap(g - 1.5 * L).spin; if (sp) ry += sp;
    if (hk && i < BN) { const l = landOf(i); if (g < l) { const h = dropY(g, l, 3.2, 9, 0); y += h; x += 0.05 * h * Math.sin(i * 2.1); rz += 0.22 * Math.min(1, h) * Math.sin(i * 3.7); ry += 0.5 * h * Math.sin(i * 1.3 + 1); top = c.p[1] + b.y + b.h; } else { const w = BEAT.last + 0.35 * (BN - 1 - i); y += g > w ? 0.02 * (i + 1) / BN * Math.abs(Math.sin((g - w) * 0.75)) * Math.exp(-(g - w) / 3.5) : 0; sq = ring(g, l, -0.12, 2.4, 1); } }
    if (hk && i < BN && g > BEAT.toss) {   // THE TOSS: from where it stood at the take-off to where the cap will be when it lands
      const E1 = tossL(i); if (g < E1) { const u = (g - BEAT.toss) / (E1 - BEAT.toss), A = cap(BEAT.toss), Z = cap(E1), P = (q: { p: V3; tilt: number }, j: 0 | 2) => q.p[j] + (j ? 0 : 0.16 * q.tilt * sm + b.ox * (i ? 1 : 0)); x = lp(P(A, 0), P(Z, 0), u) + (0.05 + 0.03 * Math.sin(i * 2.6)) * Math.sin(Math.PI * u); z = lp(A.p[2], Z.p[2], u); y = lp(A.p[1], Z.p[1], u) + b.y + tossY(i, g); ry = b.ry + TURNS[i] * Math.PI * smooth(u); rz = lp(-Math.atan(0.16 * A.tilt), -Math.atan(0.16 * Z.tilt), u) + 0.16 * Math.sin(Math.PI * u) * Math.sin(i * 2.3 + 1); } else { ry = b.ry; sq = ring(g, E1, -0.11, 2.2, 1.1); } top = y + b.h;
    }
    if (id === 17 && !hk && i === SHY) x += shyAt(f);
    if (tp > 0) { const a = tp * (0.5 + 0.5 * (sm / TOWER_H)) * 1.5, R = sm + 0.25 * tp * sm; x += 0.28 * tp * Math.sin(i * 2.4 + 0.7) * (1 + sm); z += Math.sin(a) * R; y = c.p[1] + Math.cos(a) * R - b.h / 2 + 0.12 * tp; rx = a * 1.1; rz += tp * 0.5 * Math.sin(i * 3.1); }
    out.push({ on: true, p: [x, y, z], r: [rx, ry, rz], s: 1, sq });
  });
  return out;
};
const memo = new Map<string, BoxAt[]>();
/** all boxes (0 .. BN - 1), then the thought cubes */
export const towerAt = (id: number, f: number): BoxAt[] => {
  const key = id + "|" + f, hit = memo.get(key); if (hit) return hit; const hk = hookSide(f), ALLN = BN + CUBES.length; let out: BoxAt[] = Array.from({ length: ALLN }, () => OFFB);
  if (hk || inShot(id).includes("bean")) {
    const S = id === 20 || (id === 19 && f > 700) ? null : stack(id, f), rest = (i: number): BoxAt => ({ on: true, p: FALLS[i].p, r: [0, FALLS[i].ry, 0], s: 1, sq: 0 });
    if (hk || id < 19 || id === 22) { S!.forEach((b, i) => { if (i < BN) out[i] = b; }); if (id === 18 && !hk) CUBES.forEach((c, i) => { out[BN + i] = cubeUp(S![BN + i], c.land, f, i); }); }
    else if (id === 19) {
      const fall = (i: number, t0: number, L: number, end: V3, ry: number, turn: number): BoxAt => {
        if (f < t0) return (S ?? stack(19, t0))[i]; const a = stack(19, Math.floor(t0))[i], u = clamp01((f - t0) / (L - t0)), e = 1 - Math.pow(1 - u, 1.7), g = f - L;
        if (g >= 0) return { on: true, p: [end[0], end[1] + 0.05 * Math.abs(Math.sin(g * 0.8)) * Math.exp(-g / 2.4), end[2]], r: [0, ry, 0], s: 1, sq: ring(f, L, -0.14, 2, 1) };
        return { on: true, p: [lp(a.p[0], end[0], e), a.p[1] + (end[1] - a.p[1]) * Math.pow(u, 2) + 0.35 * Math.sin(Math.PI * u) * (1 - u), lp(a.p[2], end[2], e)], r: [a.r[0] * (1 - e) + (i % 2 ? 1 : -1) * Math.PI * 2 * (i % 3 === 0 ? 1 : 0) * e, lp(a.r[1], ry, e), a.r[2] + (turn - a.r[2]) * e], s: 1, sq: 0 };
      };
      BOXES.forEach((_, i) => { const q = FALLS[i]; out[i] = fall(i, q.t0, q.L, q.p, q.ry, (q.p[0] > 0 ? -1 : 1) * Math.PI * 2); });
      CUBES.forEach((c, i) => { const q = CFALL[i], pig = i === CUBES.length - 1, t0 = 695 + 0.25 * i; if (pig) return; if (f <= q[3]) out[BN + i] = fall(BN + i, t0, q[3], [q[0], q[1], q[2]], c.ry, (q[0] > 0 ? -1 : 1) * Math.PI); if (f > q[3] - 1) out[BN + i] = f > q[3] ? OFFB : { ...out[BN + i], s: 0.8 }; });
      const i = CUBES.length - 1, L = CFALL[i][3]; if (f < L) out[BN + i] = { ...fall(BN + i, 697, L, [CFALL[i][0], CFALL[i][1], CFALL[i][2]], 0, Math.PI * 2), s: lp(1, 0.62, clamp01((f - 697) / (L - 697))) };
    } else BOXES.forEach((_, i) => {   // the heap ... and home again
      const b = BACK[i]; if (id === 20 || f < b.t0) { out[i] = rest(i); return; } const Z = S![i], g = f - b.L; if (g >= 0) { out[i] = { ...Z, sq: ring(f, b.L, -0.12, 2.2, 1) }; return; }
      const u = clamp01((f - b.t0) / (b.L - b.t0)), A = FALLS[i].p, e = smooth(u), yk = 1 - Math.pow(1 - u, 2); out[i] = { on: true, p: [lp(A[0], Z.p[0], e * e), lp(A[1], Z.p[1], yk) + 0.35 * Math.sin(Math.PI * u), lp(A[2], Z.p[2], e)], r: [0, lp(FALLS[i].ry, Z.r[1], e), (A[0] > 0 ? 1 : -1) * Math.PI * 2 * e], s: 1, sq: 0 };
    });
  }
  // the one that stays on the pigeon's head
  const pg = pigeonAt(f); if (!hk && pg.on && pg.cube >= 0) { const c = Math.cos(pg.yaw), s = Math.sin(pg.yaw); out[ALLN - 1] = { on: true, p: [pg.p[0] + 0.1 * s, pg.p[1] + PIG_TOP * (1 + pg.sq), pg.p[2] + 0.1 * c], r: [0, pg.yaw + 0.2, 0], s: 0.62, sq: 0 }; }
  memo.set(key, out); if (memo.size > 40) memo.delete(memo.keys().next().value as string); return out;
};
/** the top of the pigeon's head above its seat */
export const PIG_TOP = 0.79;
/** a thought cube pops out behind his head, rises behind the tower and drops on top */
const cubeUp = (Z: BoxAt, land: number, f: number, i: number): BoxAt => {
  const n = 7, u = (f - land + n) / n; if (u <= 0) return OFFB; if (u >= 1) return { ...Z, sq: ring(f, land, -0.16, 2.2, 1) };
  const sd = i % 2 ? 1 : -1, yk = 1 - Math.pow(1 - u, 1.6); return { on: true, p: [lp(0, Z.p[0], u) + sd * 0.55 * Math.sin(Math.PI * Math.min(1, u * 1.1)), lp(1.2, Z.p[1] + 0.3 * Math.sin(Math.PI * u), yk), Z.p[2] - 0.5 * Math.sin(Math.PI * u) - 0.12 * (1 - u)], r: [0, Z.r[1] + 2 * (1 - u) * sd, 0.8 * (1 - u) * sd], s: lp(0.4, 1, smooth(u * 1.4)), sq: 0 };
};
/** the paper of a box: one flat ribbon over every side, crossed on top and below; the ribbon's edge is a painted line */
const paper = (k: string, c: string, r: string, asp: number) => canvasTex("waBox" + k, 256, Math.round(256 / asp), (g) => {
  const H = Math.round(256 / asp), q = g.createLinearGradient(0, 0, 0, H); g.fillStyle = c; g.fillRect(0, 0, 256, H); q.addColorStop(0, "rgba(255,255,255,0.22)"); q.addColorStop(0.35, "rgba(255,255,255,0)"); q.addColorStop(1, "rgba(60,0,90,0.2)"); g.fillStyle = q; g.fillRect(0, 0, 256, H);
  const band = (x: number, y: number, w: number, h: number, v: boolean) => { g.fillStyle = "#241736"; if (v) g.fillRect(x - 4, y, w + 8, h); else g.fillRect(x, y - 4, w, h + 8); g.fillStyle = r; g.fillRect(x, y, w, h); g.fillStyle = "rgba(255,255,255,0.35)"; if (v) g.fillRect(x + w * 0.16, y, w * 0.18, h); }; if (k.endsWith("t")) band(0, H * 0.5 - 27, 256, 54, false); band(100, 0, 56, H, true);
});
const thought = () => canvasTex("waThink", 256, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "#ffffff"); q.addColorStop(1, "#cbb8ff"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); sign(g, "?", 128, 138, 210, "#7a3ff0", "#241736", 0.1); });
export class Tower {
  root = new THREE.Group(); private g: THREE.Group[] = [];
  constructor() {
    BOXES.forEach((b, i) => { const side = texMat(paper(i + "s", b.c, b.r, b.w / b.h), 0.1), cap = texMat(paper(i + "t", b.c, b.r, b.w / b.d), 0.1); this.box(b.w, b.h, b.d, [side, side, cap, cap, side, side]); });
    const m = texMat(thought(), 0.2); CUBES.forEach((c) => this.box(c.s, c.s, c.s, [m, m, m, m, m, m]));
  }
  private box(w: number, h: number, d: number, m: THREE.Material[]) { const g = new THREE.Group(), o = new THREE.Mesh(rbox(w, h, d, 0.014, 2), m); o.position.y = h / 2; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); g.rotation.order = "YXZ"; this.root.add(g); this.g.push(g); }
  update(id: number, f: number) { towerAt(id, f).forEach((b, i) => { const g = this.g[i]; g.visible = b.on; if (!b.on) return; const h = i < BN ? BOXES[i].h : CUBES[i - BN].s; g.position.set(...b.p); g.rotation.set(...b.r); g.scale.set(b.s * (1 - 0.6 * b.sq), b.s * (1 + b.sq), b.s * (1 - 0.6 * b.sq)); (g.children[0] as THREE.Mesh).position.y = h / 2; { /* (every box turns about its own middle) */ const m = new THREE.Matrix4().makeRotationFromEuler(g.rotation), v = new THREE.Vector3(0, h / 2, 0).applyMatrix4(m); g.position.x -= v.x; g.position.y += h / 2 - v.y; g.position.z -= v.z; } }); void TOTAL; void shotAt; }
}
