// OWNER: agent b (interior / props). The PROPS of "Human Ruler" (pure functions of (id, t); world coordinates; frustumCulled = false).
// Technique: eigengrau's FINAL props.ts + props_eg / props_tex / props_draw / props_sw (crisp painted canvases), body_mat Batch (merged
// vertex-coloured parts), body_glyph (chunky letters). Copy what you reuse under props_rl*.ts.
// THE TAPE (the hero prop, every shot): a generic bright-yellow TAPE MEASURE (RL_PAL tape / tapeHi / tapeDk: a slightly curved steel
//   ribbon with INK tick marks (1 cm short, 5 cm mid, 10 cm long) and ink NUMBERS every 10 cm, a brass hook tab at its tip; the CASE: a
//   chunky red rounded case (tapeCase) with a belt clip + a lock button; NO brand, NO text but the numbers). Built as a crisp canvas strip on
//   a thin ribbon mesh (ticks readable at phone size: the tape >= 2.2 % of the frame height wide where it is the subject), ink-outlined.
//   THE WORKBENCH (2):
//     tapeAt: the case on the bench at TAPE_CASE2_L; the tape SNAPS OUT along the foot + forearm stack (footAt.tape 150-160, overshoot 158:
//       the tip runs from the HEEL / ELBOW end (its zero) to the TOES / WRIST end, a little shudder on arrival), lying just in front of the
//       stack (z +0.06) so the stack stays readable; two END MARKERS (small red flags clipped on the tape) pop at both ends (footAt.read
//       165-175): the SAME reading at the toes and at the wrist (FOOT_M == FOREARM_M). Retracts never (it stays to the cut).
//     THE MATCH TAG (matchAt): a cream card tag (RL_PAL matchCard, ink rim) at MATCH_L, STAMPED (footAt.stamp 197-202: drops in from above
//       with a squash on impact 201; the dust puff is fx) with a RED rubber-stamp "MATCH" (RL_PAL match: chunky slightly-distressed stamp
//       caps, spelled exactly) + a big drawn GREEN CHECK (RL_PAL check). >= 6 % of the frame height in C2foot; beside the stack, NEVER over
//       BEAN's face or hands; held to the cut.
//     THE SHOE (shoeAt): his kicked-off right sneaker (RL_PAL shoe, white sole + laces, no logo) on its side on the grass at SHOE_L.
//     THE CRATE + BENCH are the SET's (sets_garden).
//   THE FENCE (3):
//     squareTapeAt: THE SQUARE (built on story spanTips + squareAt; side SPAN_M): (1) the ZIP (spanAt.zip 375-410): the tape runs from his
//       screen-left fingertip to his screen-right fingertip (the hook tab first, the strip unrolling behind it, just in front of his arms:
//       never across his face: his head is ABOVE ARM_Y), (2) the DROP (spanAt.drop 418-426): it slides straight down to the lawn = the
//       square's bottom edge, (3) the SIDES (spanAt.sides 426-438): two strips swing up 90 deg from the bottom corners like clock hands =
//       the square's sides, (4) the TOP (spanAt.top 434-440): a strip closes across the top, 1 cm above his hair (until he tiptoes):
//       A PERFECT SQUARE (438 "height": STILL; a tiny settle on 440). The tape stays to the end of the shot. A CASE sits on the lawn at the
//       bottom-left corner (the tape's source). Every strip readable (ticks + numbers), its numbers counting up from the bottom-left corner.
//     THE EASEL (easelAt): a generic wooden A-frame field easel (carried in by the ARTIST 500-524: his hand ON easelAt().grip; planted at
//       EASEL_L 524-530), a sheet of aged PARCHMENT (RL_PAL parchment, deckled edges, foxing spots) at PARCH_L (PARCH_W x PARCH_H) facing the
//       C3art camera: on it a SEPIA pencil SKETCH appears stroke by stroke (spanAt.sketch 530-585: CUMULATIVE, only grows): a CIRCLE, a
//       SQUARE, and inside them a doodle of BEAN (bean head, messy hair, nose, his T-pose + legs apart; a second faint pose of the arms
//       raised a little, like a study) + a few scribbled measure ticks: generic, cartoony, NOT a copy of any historic drawing; a little
//       RIBBON banner "500 YEARS" (ink caps on a cream ribbon, spelled exactly) unfurls across the parchment top (spanAt.ribbon 552-560).
//       The parchment >= 18 % of the frame height in C3art; "500 YEARS" >= 6 %. Never in the watermark corner.
//   THE HOOK SPOT (1, 4, 6, 7):
//     THE DECKCHAIR (deckAt): a generic striped garden deckchair (RL_PAL deck / deckCloth, a wooden frame) behind BEAN at DECK_L: frame 0
//       + the loop dressing; in THE PEAK he SWOONS into it (memeAt.swoon 822-834): the canvas sags + bounces on memeAt.land (832).
//     The TAPE CASE in his hand in the hook/loop is CAST's (drawn in his fist), like the ruler bands along his limbs.
// Signs + labels: spelled right, >= 6 % of the frame height on their key frames; never in the watermark corner (top-left); never under or
// over a character's face. Generic, no brands or logos. NOTHING pops: every change eases.
// BUILT (agent b): props_rl.ts holds the builders (TapeStrip + tapeTex, the case, the hook tab, the end flags, the MATCH tag, the shoe,
// the easel + Parchment + Ribbon, the Deckchair); this file keeps the contracts + drives them per frame.
import * as THREE from "three";
import {
  SHOTS, HOME, V3, Place, TAPE_CASE2_L, FOOT_HEEL_L, FOOT_TOE_L, MATCH_L, SHOE_L, EASEL_L, PARCH_L, PARCH_W, PARCH_H, ARTIST_IN_L, ARTIST_L,
  DECK_L, DECK_SEAT_L, SQ_Z, FPS, footAt, spanAt, memeAt, spanTips, squareAt, camAt,
} from "./story";
import {
  TapeStrip, TapeSpec, hookTab, tapeCase, CASE, endFlag, matchTag, MATCH, shoe, easel, EASEL, Parchment, Ribbon, RIBBON, Deckchair,
} from "./props_rl";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const cl01 = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
/** a pop scale 0 -> 1.15 -> 1 over u 0..1 (never a step) */
const popS = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : sm(u / 0.7) * 1.15 - 0.15 * sm((u - 0.7) / 0.3));
// ---------------- the workbench tape layout (world) ----------------
/** the tape's tick edge runs at y TAPE_Y, z TAPE_Z just in front of the foot (on the bench top), its width tilted toward the viewer */
const WB_W = 0.044, TAPE_Y = FOOT_HEEL_L[1], TAPE_Z = FOOT_HEEL_L[2] + 0.05;
const WB_EV: V3 = [0, -0.85, 0.527], WB_N: V3 = [0, 0.527, 0.85];
/** the workbench case: its bottom on the bench, its mouth on the tape line, right of the heel */
const WB_CASE: V3 = [TAPE_CASE2_L[0] + 0.01, TAPE_CASE2_L[1] - 0.04, TAPE_Z + 0.012];
const WB_MOUTH_X = HOME[0] + WB_CASE[0] - CASE.w / 2;
/** the easel faces the C3art camera (yaw about its base) */
// (cam pass) the easel faces the landed C3parch camera (580)
const EASEL_YAW = (() => { const c = camAt(3, 580).pos; return Math.atan2(c[0] - (HOME[0] + EASEL_L[0]), c[2] - (HOME[2] + EASEL_L[2])); })();
/** the artist's carrying grip on the easel (local, before the yaw): the LEDGE's left end */
const GRIP_L: V3 = [-(PARCH_W + 0.14) / 2 + 0.01, EASEL.ledgeY, 0.04];
/** THE SQUARE's tape width; the sides' length grows faster than they turn (they shoot out, then swing up) */
const SQ_W = 0.066;
const sideGrow = (u: number) => sm(u * 1.6);
const rotY = (v: V3, a: number): V3 => [v[0] * Math.cos(a) + v[2] * Math.sin(a), v[1], -v[0] * Math.sin(a) + v[2] * Math.cos(a)];
// ---------------- CONTRACTS (world metres) ----------------
/** THE WORKBENCH TAPE (shot 2): case (the case on the bench), zero (the tape's zero end = the HEEL / ELBOW end), end (its full-length end
 *  = the TOES / WRIST end), tip (the tip's current position: zero -> end by footAt.tape), read (0..1 the two end markers), on */
export const tapeAt = (id: number, t: number): { case: V3; zero: V3; end: V3; tip: V3; read: number; on: boolean } => {
  const F = footAt(id, t), zero: V3 = at(HOME, FOOT_HEEL_L[0], TAPE_Y, TAPE_Z), end: V3 = at(HOME, FOOT_TOE_L[0], TAPE_Y, TAPE_Z);
  return { case: at(HOME, ...WB_CASE), zero, end, tip: lerp3(zero, end, F.tape), read: F.read, on: id === 2 && F.tape > 0.001 };
};
/** THE MATCH TAG (shot 2): P (its card centre), stake (where its wooden stake THUNKS into the bench at 201: the dust puff's spot), s (scale:
 *  the stamp-in 0..1.1..1), hit (the impact envelope at 201), on */
export const matchAt = (id: number, t: number): { P: V3; stake: V3; s: number; hit: number; on: boolean } => {
  const F = footAt(id, t), P = at(HOME, ...MATCH_L);
  return { P, stake: at(P, MATCH.sx, -MATCH.h / 2 - MATCH.stake, 0), s: F.stamp, hit: F.stampHit, on: id === 2 && F.stamp > 0.001 };
};
/** his kicked-off SHOE (shot 2) */
export const shoeAt = (id: number, _t: number): { P: V3; on: boolean } => ({ P: at(HOME, ...SHOE_L), on: id === 2 });
/** THE SQUARE OF TAPE (shot 3): segs = the visible tape strips [from, to] in world (the zip, the dropped bottom, the two rising sides,
 *  the closing top), done (1 once the square is complete), BL / TR its corners */
export const squareTapeAt = (id: number, t: number): { segs: [V3, V3][]; done: number; BL: V3; TR: V3; on: boolean } => {
  const S = spanAt(id, t), Q = squareAt(id, t), tips = spanTips(id, t), side = Q.side;
  const segs: [V3, V3][] = [];
  if (id === 3 && S.zip > 0) {
    const y = tips.L[1] + (Q.BL[1] - tips.L[1]) * S.drop, z = Q.BL[2];
    const A: V3 = [tips.L[0], y, z], B: V3 = [tips.L[0] + (tips.R[0] - tips.L[0]) * S.zip, y, z];
    segs.push([A, B]);
    if (S.sides > 0) {
      // the sides shoot OUT of the bottom corners along the lawn and swing up like clock hands, OUTSIDE the square (never across BEAN)
      const a = (Math.PI / 2) * S.sides, L = side * sideGrow(S.sides), w = SQ_W;
      const PL: V3 = [Q.BL[0] - w, Q.BL[1], z], PR: V3 = [Q.TR[0] + w, Q.BL[1], z];
      segs.push([PL, at(PL, -L * Math.cos(a), L * Math.sin(a), 0)]);
      segs.push([PR, at(PR, L * Math.cos(a), L * Math.sin(a), 0)]);
    }
    if (S.top > 0) segs.push([[Q.BL[0] - SQ_W, Q.TR[1], z], [Q.BL[0] - SQ_W + (side + 2 * SQ_W) * S.top, Q.TR[1], z]]);
  }
  return { segs, done: S.square, BL: Q.BL, TR: Q.TR, on: id === 3 && S.zip > 0 };
};
/** THE EASEL (shot 3): P (its base), grip (the artist's carrying hand point while carried), carried (true 500-524), parch (the parchment
 *  centre), w / h, sketch (0..1, only grows), ribbon (0..1), on */
export const easelAt = (id: number, t: number): { P: V3; grip: V3; carried: boolean; parch: V3; w: number; h: number; sketch: number; ribbon: number; on: boolean } => {
  const S = spanAt(id, t), walk = lerp3(at(HOME, ...ARTIST_IN_L), at(HOME, ...ARTIST_L), S.artist), carriedP = at(walk, 0.52, 0.1, 0.08);
  const P = lerp3(carriedP, at(HOME, ...EASEL_L), S.setup), d: V3 = [P[0] - HOME[0] - EASEL_L[0], P[1] - HOME[1] - EASEL_L[1], P[2] - HOME[2] - EASEL_L[2]];
  const g = rotY(GRIP_L, EASEL_YAW);
  return { P, grip: at(P, g[0], g[1], g[2]), carried: S.setup < 1, parch: at(at(HOME, ...PARCH_L), d[0], d[1], d[2]), w: PARCH_W, h: PARCH_H, sketch: S.sketch, ribbon: S.ribbon, on: id === 3 && S.artist > 0.001 };
};
/** THE DECKCHAIR (the hook spot: 1, 4, 6, 7): P (its base), seat (the seat point he swoons into), sag (0..1 the canvas sag: the swoon),
 *  bounce (the landing envelope), on */
export const deckAt = (id: number, t: number): { P: V3; seat: V3; sag: number; bounce: number; on: boolean } => {
  const M = memeAt(id, t);
  return { P: at(HOME, ...DECK_L), seat: at(HOME, ...DECK_SEAT_L), sag: M.swoon, bounce: M.land, on: id === 1 || id === 4 || id === 6 || id === 7 };
};


// ---------------- the tape specs (canvas <= 2048 px) ----------------
/** the workbench tape: -12..36 cm, numbers every 2 cm (tens red), the strip runs screen-LEFT: glyphs turned 180 deg */
const WB_SPEC: TapeSpec = { key: "wb", cm0: -12, cm1: 36, pxcm: 42, h: 150, cw: 180, tickTop: false, numEvery: 2, num: 0.46, half: true };
/** THE SQUARE: 0..160 cm, numbers every 10; horizontal strips read left -> right; the vertical sides carry upright (90 deg) glyphs */
const SQ_H: TapeSpec = { key: "sqh2", cm0: -8, cm1: 160, pxcm: 12.1, h: 128, cw: 0, tickTop: false, numEvery: 10, num: 0.44 };
const SQ_L: TapeSpec = { key: "sql", cm0: 0, cm1: 160, pxcm: 12.8, h: 128, cw: 90, tickTop: false, numEvery: 10, num: 0.44 };
const SQ_R: TapeSpec = { key: "sqr", cm0: 0, cm1: 160, pxcm: 12.8, h: 128, cw: 90, tickTop: true, numEvery: 10, num: 0.44 };
const basis = (o: THREE.Object3D, P: V3, eu: V3, ev: V3, n: V3, k = 1) => {
  o.matrixAutoUpdate = false; o.matrix.makeBasis(new THREE.Vector3(...eu).multiplyScalar(k), new THREE.Vector3(...ev).multiplyScalar(k), new THREE.Vector3(...n).multiplyScalar(k)); o.matrix.setPosition(P[0], P[1], P[2]); o.matrixWorldNeedsUpdate = true;
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), chest: new THREE.Group() };
  // the workbench (2)
  private wb = new THREE.Group(); private wbStrip: TapeStrip; private wbTab: THREE.Group; private flags: THREE.Group[] = [];
  private match = new THREE.Group(); private matchIn: THREE.Group;
  // the fence (3)
  private sq = new THREE.Group(); private strips: TapeStrip[] = []; private tabs: THREE.Group[] = [];
  private easelO = new THREE.Group(); private easelI = new THREE.Group(); private parch: Parchment; private ribbon: Ribbon;
  // the hook spot (1, 4, 6, 7)
  private deck: Deckchair;
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    const H = G.home;
    // ---- THE WORKBENCH ----
    H.add(this.wb);
    const cs = tapeCase(); cs.position.set(HOME[0] + WB_CASE[0], HOME[1] + WB_CASE[1], HOME[2] + WB_CASE[2]); this.wb.add(cs);
    this.wbStrip = new TapeStrip(this.wb, WB_SPEC, WB_W, false, 0.26);
    this.wbTab = hookTab(WB_W); this.wb.add(this.wbTab);
    for (let i = 0; i < 2; i++) { const fl = endFlag(); this.flags.push(fl); this.wb.add(fl); }
    const sh = shoe(); sh.position.set(HOME[0] + SHOE_L[0], HOME[1] + SHOE_L[1], HOME[2] + SHOE_L[2]); sh.rotation.y = 0.55; this.wb.add(sh);
    this.matchIn = matchTag(); this.matchIn.position.set(-MATCH.sx, MATCH.h / 2 + MATCH.stake, 0); this.match.add(this.matchIn); H.add(this.match);
    // ---- THE FENCE: the square's four strips (the zip = the bottom, the left + right sides, the top) + their hook tabs + the case ----
    H.add(this.sq);
    this.strips = [new TapeStrip(this.sq, SQ_H, SQ_W), new TapeStrip(this.sq, SQ_L, SQ_W, true), new TapeStrip(this.sq, SQ_R, SQ_W), new TapeStrip(this.sq, SQ_H, SQ_W)];
    for (let i = 0; i < 4; i++) { const tb = hookTab(SQ_W / 1.5); this.tabs.push(tb); this.sq.add(tb); }
    const Q0 = squareAt(3, 0), lc = tapeCase(); lc.scale.set(-1.25, 1.25, 1.25); lc.position.set(Q0.BL[0] - SQ_W - 0.075, Q0.BL[1], Q0.BL[2] + 0.03); this.sq.add(lc);
    // ---- THE EASEL (rotates about the carrying grip while carried: outer = the grip, inner = the easel) ----
    this.easelO.add(this.easelI); H.add(this.easelO);
    const pr: V3 = [PARCH_L[0] - EASEL_L[0], PARCH_L[1] - EASEL_L[1], PARCH_L[2] - EASEL_L[2]];
    this.easelI.add(easel(pr, PARCH_W, PARCH_H));
    this.parch = new Parchment(this.easelI, PARCH_W, PARCH_H); this.parch.mesh.position.set(pr[0], pr[1], pr[2] + 0.002);
    this.ribbon = new Ribbon(this.easelI); this.ribbon.grp.position.set(pr[0], pr[1] + PARCH_H / 2 + RIBBON.h * 0.18, pr[2] + 0.09);
    // ---- THE DECKCHAIR ----
    this.deck = new Deckchair(H); this.deck.grp.position.set(HOME[0] + DECK_L[0], HOME[1] + DECK_L[1], HOME[2] + DECK_L[2]);
    void DECK_SEAT_L;
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place !== "home") return;
    // ---- THE WORKBENCH (2) ----
    this.wb.visible = id === 2;
    if (id === 2) {
      const Tp = tapeAt(id, t), tipX = Tp.on ? Tp.tip[0] : WB_MOUTH_X - 0.004, L = Math.max(0.0005, WB_MOUTH_X - tipX);
      const c0 = (Tp.zero[0] - WB_MOUTH_X) * 100;
      this.wbStrip.mesh.visible = Tp.on;
      if (Tp.on) this.wbStrip.set([WB_MOUTH_X, TAPE_Y, TAPE_Z], [-1, 0, 0], WB_EV, WB_N, c0, L);
      basis(this.wbTab, [tipX, TAPE_Y, TAPE_Z], [-1, 0, 0], WB_EV, WB_N);
      // the END MARKERS: the heel / elbow end (0) then the toes / wrist end (24 = FOOT_M = FOREARM_M), pennants flying outward
      const r = [cl01(Tp.read * 2), cl01(Tp.read * 2 - 1)];
      this.flags.forEach((fl, i) => {
        const s = popS(r[i]); fl.visible = s > 0.001;
        const x = i ? Tp.end[0] : Tp.zero[0];
        const k = 1.3 * Math.max(1e-3, s); fl.position.set(x, TAPE_Y - 0.002, TAPE_Z - 0.004); fl.scale.set((i ? -1 : 1) * k, k, k);
      });
    }
    // ---- THE MATCH TAG (2): drops from above the frame, its stake THUNKS into the bench at 201, a squash + settle ----
    const M = matchAt(id, t); this.match.visible = M.on && f >= 197;
    if (this.match.visible) {
      // (QA fix A4) a short drop (it never crosses the watermark corner) with a quick grow-in; the whole tag 1.04x (MATCH caps >= 6 %)
      const u = cl01((f - 197) / 4), drop = 0.07 * (1 - u * u), d = f - 201, hit = d >= 0 ? Math.exp(-d / 4) * Math.cos(d * 0.95) : 0;
      const g = 1.04 * (0.55 + 0.45 * cl01((f - 196) / 2)), sy = (1 - 0.16 * hit) * g, sx = (1 + 0.1 * hit) * g;
      this.match.position.set(M.P[0] + MATCH.sx, M.P[1] - MATCH.h / 2 - MATCH.stake + drop, M.P[2]);
      this.match.rotation.set(0, 0.06, -0.04 + 0.04 * hit); this.match.scale.set(sx, sy, g);
    }
    // ---- THE SQUARE (3) ----
    const Q = squareTapeAt(id, t); this.sq.visible = id === 3;
    if (id === 3) {
      const S = spanAt(id, t), tips = spanTips(id, t), seg = Q.segs, z = SQ_Z + HOME[2], dz = [0, 0.004, 0.004, 0.008];
      this.strips.forEach((s, i) => { s.mesh.visible = false; this.tabs[i].visible = false; });
      if (seg[0]) {
        // (QA fix B10) as it drops, the bottom strip lands on the GRASS just in front of his toes and lies back (tilted toward him), so
        // its top edge stays BELOW his soles on screen: the sneakers stay fully visible for the tiptoe
        const [A, B] = seg[0], dk = sm(S.drop), y = A[1] - (SQ_W / 2) * (1 - S.drop) + 0.003 * dk, L = B[0] - A[0], zz = z + 0.2 * dk;
        const evy = 1 - 0.45 * dk, evz = -0.835 * dk, el = Math.hypot(evy, evz), ev: V3 = [0, evy / el, evz / el], nv: V3 = [0, -evz / el, evy / el];
        this.strips[0].mesh.visible = L > 0.002; this.strips[0].set([A[0], y, zz], [1, 0, 0], ev, nv, 0, Math.max(0.001, L));
        this.tabs[0].visible = true; basis(this.tabs[0], [A[0] + L, y, zz], [1, 0, 0], ev, nv, 1.5);
      }
      if (S.sides > 0) {
        // pivots at the OUTER bottom corners; the strips end up exactly beside the square's sides (their inner edges ON the fingertip lines)
        const a = (Math.PI / 2) * S.sides, c = Math.cos(a), sn = Math.sin(a), L = Math.max(0.001, (Q.TR[0] - Q.BL[0]) * sideGrow(S.sides));
        const defs: [V3, V3, V3][] = [[[Q.BL[0] - SQ_W, Q.BL[1], z + dz[1]], [-c, sn, 0], [sn, c, 0]], [[Q.TR[0] + SQ_W, Q.BL[1], z + dz[2]], [c, sn, 0], [-sn, c, 0]]];
        defs.forEach(([P0, eu, ev], k) => {
          const st = this.strips[1 + k]; st.mesh.visible = true; st.set(P0, eu, ev, [0, 0, 1], 0, L);
          this.tabs[1 + k].visible = true; basis(this.tabs[1 + k], [P0[0] + eu[0] * L, P0[1] + eu[1] * L, P0[2]], eu, ev, [0, 0, 1], 1.5);
        });
      }
      if (S.top > 0) {
        // the top closes across from the outer top-left corner (over the left side's end) to the outer top-right corner
        const side = Q.TR[0] - Q.BL[0], L = (side + 2 * SQ_W) * S.top, P0: V3 = [Q.BL[0] - SQ_W, Q.TR[1], z + dz[3]];
        this.strips[3].mesh.visible = L > 0.002; this.strips[3].set(P0, [1, 0, 0], [0, 1, 0], [0, 0, 1], -SQ_W * 100, Math.max(0.001, L));
        this.tabs[3].visible = true; basis(this.tabs[3], [P0[0] + L, P0[1], P0[2]], [1, 0, 0], [0, 1, 0], [0, 0, 1], 1.5);
      }
      void tips;
      // ---- THE EASEL + PARCHMENT + RIBBON ----
      const E = easelAt(id, t); this.easelO.visible = E.on;
      if (E.on) {
        const sway = E.carried ? 0.045 * Math.sin(t * Math.PI * 2 * 1.7) * (1 - S.setup) * sm(S.artist * 6) : 0;
        const g = rotY(GRIP_L, EASEL_YAW);
        this.easelO.position.set(E.grip[0], E.grip[1], E.grip[2]); this.easelO.rotation.set(0, 0, sway);
        this.easelI.position.set(-g[0], -g[1], -g[2]); this.easelI.rotation.set(0, EASEL_YAW, 0);
        this.parch.draw(E.sketch); this.ribbon.set(E.ribbon);
      }
    } else this.easelO.visible = false;
    // ---- THE DECKCHAIR (1, 4, 6, 7): the swoon lands at 832: the sling sags deeper + bounces ----
    const D = deckAt(id, t); this.deck.grp.visible = D.on;
    if (D.on) {
      const d = f - 832, bounce = id === 6 && d >= 0 ? 0.055 * Math.exp(-d / 4.5) * Math.cos(d * 0.95) : 0;
      this.deck.set(0.03 * D.sag + bounce);
    }
  }
}
