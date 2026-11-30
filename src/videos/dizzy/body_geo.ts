// OWNER: agent b (interior). THE EAR WORLD's shared GEOMETRY contracts (pure maths, no three.js scene): loopAt (the canal
// centrelines), the ampulla / window / cupula points, cupulaTip + hairBend, the smooth NERVE path (nerveAt), the ear guy's
// phone. body.ts re-exports all of it; the drawn meshes (body_canal / body_amp / body_nerve) read the SAME functions, so the
// drawn geometry and the contracts can never disagree.
import { EAR, V3, LOOPS, CANAL_R, AMP_L, AMPWIN_L, CUPULA_L, CUPULA_H, EARPHONE_L, NERVE_X, NERVE_Z, NERVE_Y0, NERVE_Y1, PLUG_EAR_L, earAt, W, FPS } from "./story";

export const at3 = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

/** a point on canal i's centreline (world), s 0..1 round the loop (s 0 = the loop's lowest point = the ampulla for loop A;
 *  increasing s runs counter-clockwise seen from +normal). The FLUID at phase p sits at loopAt(i, s + p). MUST match the
 *  drawn tube. */
export const loopAt = (i: number, s: number): V3 => {
  const L = LOOPS[i], a = -Math.PI / 2 + 2 * Math.PI * s, c = Math.cos(a), sn = Math.sin(a);
  const p: V3 = L.n[2] ? [c * L.r, sn * L.r, 0] : L.n[0] ? [0, sn * L.r, -c * L.r] : [c * L.r, 0, -sn * L.r];
  return at3(EAR, L.c[0] + p[0], L.c[1] + p[1], L.c[2] + p[2]);
};
export const CANAL_RADIUS = CANAL_R;
/** the AMPULLA bulb (centre, radius) + its round front window (centre == EAR + story AMPWIN_L, facing +z: portal 0 in face) */
export const AMP_AT: V3 = at3(EAR, ...AMP_L);
export const AMPWIN_AT: V3 = at3(EAR, ...AMPWIN_L);
/** the CUPULA: base centre (on the crista), height; cupulaTip(id,t) = its top centre (world): leans along x by earAt.bend
 *  (+-0.45 m at |bend| 1, + a soft jelly wobble); hairBend(id,t) = the hair-tufts' bend angle (radians, + = toward +x) */
export const CUPULA_AT: V3 = at3(EAR, ...CUPULA_L);
/** a soft damped overshoot wobble that rides on the bend (a jelly never stops dead): seconds since the last big change of bend */
const jelly = (id: number, t: number) => {
  if (id !== 2 && id !== 5) return 0;
  const e = earAt(id, t), e2 = earAt(id, t - 0.12);
  return 0.5 * (e.bend - e2.bend) + 0.025 * Math.sin(t * 6.3) * (0.4 + 0.6 * (e.idle + Math.abs(e.bend)));
};
export const cupulaTip = (id: number, t: number): V3 => {
  const b = earAt(id, t).bend, w = jelly(id, t);
  return at3(CUPULA_AT, 0.45 * b + 0.18 * w, CUPULA_H * (1 - 0.06 * Math.abs(b)), 0);
};
export const hairBend = (id: number, t: number) => 0.7 * earAt(id, t).bend + 0.12 * jelly(id, t);

// ---------------------------------------------------------------- the NERVE CABLE (a smooth rounded-corner path)
const NR: [V3, number][] = [
  [[CUPULA_L[0] + 0.3, 0.2, CUPULA_L[2] - 0.4], 0],
  [[NERVE_X, NERVE_Y0, CUPULA_L[2] - 0.4], 0.7],
  [[NERVE_X, NERVE_Y0, NERVE_Z], 0.6],
  [[NERVE_X, NERVE_Y1, NERVE_Z], 0.35],                                   // (cam) a tight bend: the cable stays inside the annex
  [[2.05, NERVE_Y1, NERVE_Z], 0.3],                                       // (cam) straight through the wall-hole centre (x 2.4, z NERVE_Z, y NERVE_Y1)
  [[PLUG_EAR_L[0] + 0.3, NERVE_Y1, PLUG_EAR_L[2] + 0.05], 0.18],
  [[PLUG_EAR_L[0], PLUG_EAR_L[1], PLUG_EAR_L[2] + 0.05], 0],
];
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len3 = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const NPTS: V3[] = (() => {
  const out: V3[] = [NR[0][0]];
  for (let i = 1; i < NR.length - 1; i++) {
    const B = NR[i][0], A = NR[i - 1][0], C = NR[i + 1][0];
    const d1 = sub3(A, B), d2 = sub3(C, B), l1 = len3(d1), l2 = len3(d2);
    const t = Math.min(NR[i][1], l1 * 0.48, l2 * 0.48);
    const P0: V3 = [B[0] + (d1[0] / l1) * t, B[1] + (d1[1] / l1) * t, B[2] + (d1[2] / l1) * t];
    const P1: V3 = [B[0] + (d2[0] / l2) * t, B[1] + (d2[1] / l2) * t, B[2] + (d2[2] / l2) * t];
    for (let k = 0; k <= 14; k++) {
      const u = k / 14, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u;
      out.push([a * P0[0] + b * B[0] + c * P1[0], a * P0[1] + b * B[1] + c * P1[1], a * P0[2] + b * B[2] + c * P1[2]]);
    }
  }
  out.push(NR[NR.length - 1][0]);
  return out;
})();
const NCUM: number[] = (() => { const c = [0]; for (let i = 1; i < NPTS.length; i++) c.push(c[i - 1] + len3(sub3(NPTS[i], NPTS[i - 1]))); return c; })();
export const NERVE_LEN = NCUM[NCUM.length - 1];
/** the NERVE CABLE centreline (world), s 0..1: from the crista (under the cupula) out of the bulb's back-right, along the
 *  floor to the riser (NERVE_X, NERVE_Z), straight up, into BRAIN HQ through its right wall, to the EAR jack (PLUG_EAR_L).
 *  Corners are rounded. The signal pulse rides it. MUST match the drawn cable (it is drawn from this function). */
export const nerveAt = (s: number): V3 => {
  const d = Math.max(0, Math.min(1, s)) * NERVE_LEN;
  let lo = 0, hi = NCUM.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (NCUM[m] <= d) lo = m; else hi = m; }
  const u = NCUM[hi] > NCUM[lo] ? (d - NCUM[lo]) / (NCUM[hi] - NCUM[lo]) : 0, a = NPTS[lo], b = NPTS[hi];
  return at3(EAR, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u);
};
/** the s where the cable crosses HQ's right wall (x = 2.4): the static cable ends here, the loose end (plug) is a rope */
export const NERVE_WALL_S = (() => { for (let i = 1; i < NPTS.length; i++) if (NPTS[i][1] > 8.0 && NPTS[i][0] < 2.45) return NCUM[i] / NERVE_LEN; return 0.95; })();
/** where the signal pulse is (0..1 along the cable) and how bright (0..1): derived from the story's two nerve events
 *  (330-356 and 584-616; story earAt.signal is the pulse's *progress* value while it runs) */
export const signalAt = (id: number, t: number) => {
  if (id !== 2) return { s: 0, k: 0 };
  const f = t * FPS;
  const ev = (f0: number, f1: number) => (f >= f0 - 0.5 && f <= f1 + 6 ? { s: Math.max(0, Math.min(1, (f - f0) / (f1 - f0))), k: Math.min(1, (f - f0 + 0.5) / 3) * (1 - Math.max(0, Math.min(1, (f - f1) / 6))) } : null);
  return ev(330, 356) ?? ev(584, 616) ?? { s: 0, k: 0 };
};
/** the EAR GUY's little red phone (world; the handset rest): he lifts the receiver on earAt.phone (cast draws the receiver
 *  in his hand; mine hides then; the curly cord is mine, from the base to cast's handAt(id,t,"earguy")) */
export const EARPHONE_AT: V3 = at3(EAR, ...EARPHONE_L);
void W;
