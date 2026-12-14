// OWNER: agent c (cast). BEAN for "Name Gone": the ONE figure drawing (the buzz bzBean skeleton, the ONE limb renderer cast_rl_limb rlArm +
// the ONE finger-level hand cast_tn_hand) REPAINTED for the garden party: a CORAL SHORT-SLEEVED POLO (white flat collar, a short placket with
// 2 cream buttons; the sleeves reach near the elbow so the bare forearm stays short), KHAKI-OLIVE trousers with NO visible pockets (a plain
// waistband), RED sneakers. Same head (nbHead at HEAD_K), same lengths, same hands as every earlier short.
// Extras drawn ON his card (they can never drift off him): the FOLLOW sign (preL), the custom NO-TONGUE mouths (beam / shout / slack / mumble),
// THE MEME's spinner eyes (glyph drawSpinner on the blanked eye discs) + the antenna hair curl, the sweat bead.
// Also here: THE CLASP (drawClasp): the ONE handshake drawing (both right hands joined: Sam's hand BACK in front, his fingers curling round
// BEAN's palm edge, BEAN's fingertips curling up round Sam's little-finger edge, BOTH thumbs on top), drawn ONCE on its own card in front of
// both sleeves (cast.ts claspCard). The arms that own it are drawn WITHOUT their hands (rlArm part "arm") while it shows.
import { Pen, INK, mul, blobPts, thickAngle } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, glow } from "./cast_kit";
import { SKIN_B, B_A } from "./cast_bean";
import { NbHeadS, EYE_X, EYE_Y, MOUTH_C } from "./cast_nb";
import { NM_PAL } from "./story";
import { UM, ArmS, LegS, rlArm, LEG_W, L_FOOT, SHOE_DY } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY, Prop, drawProp } from "./cast_rl_bean";
import { drawSpinner } from "./glyph";

export type Layer = "back" | "front" | "top";
/** the custom mouths (head-local; NEVER a tongue): beam = an open happy D with a top-teeth band; shout = THE "SAM!" round open shout;
 *  slack = THE MEME's polite smile frozen HALF-OPEN (a wide shallow slot, top teeth, lopsided); mumble = the silent "bean... bean..." (a small
 *  round o / a pressed line two-drawing) */
export type XMouth = { kind: "beam" | "shout" | "slack" | "mumble"; k: number; ph?: number };
export type NmBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  legR: LegS; legL: LegS;
  armR: ArmS; armL: ArmS; layerR: Layer; layerL: Layer;
  /** false = that arm's HAND is drawn elsewhere (the clasp card) */
  handR?: boolean; handL?: boolean;
  head: NbHeadS; headTilt: number; headDy?: number;
  /** the head's wet glassy eyes 0..1 (the frozen panic) */
  glisten?: number;
  /** a custom mouth drawn over the (hidden) nb mouth */
  xm?: XMouth;
  /** THE MEME: spin k 0..1 (the spinner discs over the blanked eyes), angle (rad), ping 0..1 (-> the checks) */
  spin?: { k: number; angle: number; ping: number };
  /** THE ANTENNA HAIR curl (0 = lying flat in the hair .. 1 up; the spring may overshoot) + its wobble angle */
  antenna?: { up: number; wob: number };
  preL?: Prop; mid?: Prop; overHead?: Prop;
};

const SHIRT = NM_PAL.shirt, SHIRT_DK = NM_PAL.shirtDk, TROU = NM_PAL.trouser, TROU_DK = "#5e5e2e";

/** a red sneaker (heel-ankle point c, toe toward sd): white sole, white laces */
export const nmShoe = (p: Pen, c: P2, sd: number, col = NM_PAL.shoe, rot = 0) => local(p, c[0], c[1], rot, () => {
  const k = L_FOOT / 104;
  local(p, 0, 0, 0, () => {
    const sh: P2[] = [[-36 * sd, 0], [-38 * sd, -30], [-10 * sd, -36], [30 * sd, -26], [58 * sd, -14], [62 * sd, 4], [-36 * sd, 4]];
    p.poly(sh, col, 5);
    p.clip(sh, () => p.ell(44 * sd, -6, 22, 16, rgba(WHITE, 0.85), 0));
    p.poly(sh, null, 5);
    p.poly([[-38 * sd, -2], [64 * sd, -2], [64 * sd, 10], [-38 * sd, 10]], WHITE, 4.5);
    p.stroke([[0, -30], [14 * sd, -20]], 3.4, WHITE); p.stroke([[10 * sd, -33], [24 * sd, -22]], 3.4, WHITE);
    p.ell(-28 * sd, -40, 16, 9, TROU_DK, 4);
  }, k);
});
const nmLeg = (p: Pen, L: LegS) => {
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  const curve = thru(L.H, L.K, L.A, 12);
  p.stroke(curve, LEG_W + 2 * 5, INK); p.stroke(curve, LEG_W, TROU);
  p.stroke(thru([L.H[0] + 4, L.H[1] + 0.06 * UM], [L.K[0] + 4, L.K[1]], [L.A[0] + 4, L.A[1] - 0.04 * UM], 8), 2.6, rgba("#c8c890", 0.45));
  const sd = L.foot.kind === "shoe" ? L.foot.sd : 1;
  nmShoe(p, [L.A[0], L.A[1] + SHOE_DY], sd, NM_PAL.shoe, L.foot.kind === "shoe" ? L.foot.rot ?? 0 : 0);
};

/** THE POLO (torso-local): shaded coral, a short placket + 2 cream buttons, side creases, the hem */
const polo = (p: Pen, s: NmBeanS, c: P2) => {
  const RX = TORSO_RX, RY = TORSO_RY, lt = s.light;
  local(p, c[0], c[1], s.lean, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 31 }, 60);
    p.shadedFill(pts, SHIRT, SHIRT_DK, lt, RX, 0.4);
    p.clip(pts, () => {
      p.poly(rrect(-0.02 * UM, -RY * 1.1, 0.02 * UM, -0.34 * RY, 0.01 * UM), rgba(SHIRT_DK, 0.3), 0);
      for (const x of [-0.02, 0.02]) p.stroke([[x * UM, -RY], [x * UM, -0.34 * RY]], 2.2, rgba(SHIRT_DK, 0.75));
      p.stroke([[-0.02 * UM, -0.34 * RY], [0.02 * UM, -0.34 * RY]], 2.2, rgba(SHIRT_DK, 0.75));
      for (let i = 0; i < 2; i++) { const y = -0.78 * RY + i * 0.24 * RY; p.ell(0, y, 0.011 * UM, 0.011 * UM, NM_PAL.button, 2.2); p.dot(-2, y - 2, 1.6, rgba(WHITE, 0.9)); }
      p.stroke(thru([-RX, 0.86 * RY], [0, 0.98 * RY], [RX, 0.86 * RY], 12), 3, rgba(SHIRT_DK, 0.6));
      for (const sd of [-1, 1]) p.stroke(thru([sd * 0.62 * RX, 0.25 * RY], [sd * 0.7 * RX, 0.5 * RY], [sd * 0.6 * RX, 0.78 * RY], 6), 2.6, rgba(SHIRT_DK, 0.45));
      // a soft warm rim from the low sun behind (screen-left top)
      p.stroke(thru([-0.96 * RX, 0.1 * RY], [-0.7 * RX, -0.75 * RY], [0, -RY], 10), 6, rgba("#ffd8a8", 0.35));
    });
    p.inkRing(pts, 5, thickAngle(lt), 0.4);
  });
};
/** the flat white POLO COLLAR round the neck (two rounded points) */
const collar = (p: Pen, neck: P2, lean: number) => local(p, neck[0], neck[1], lean, () => {
  for (const sd of [-1, 1]) p.poly(thru([sd * 0.006 * UM, 0.062 * UM], [sd * 0.05 * UM, -0.01 * UM], [sd * 0.1 * UM, 0.02 * UM], 8).concat([[sd * 0.088 * UM, 0.06 * UM], [sd * 0.03 * UM, 0.09 * UM]]), NM_PAL.collar, 4);
});

// ---------------- the head extras (head-local, B_A units) ----------------
const MY = 0.45 * B_A;
export const drawXMouth = (p: Pen, m: XMouth) => {
  const k = cl01(m.k);
  if (k < 0.02) return;
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (m.kind) {
    case "beam": {
      const w = 30 + 4 * k, d = 10 + 16 * k;
      const o: P2[] = [...thru([-w, MY - 4], [0, MY + 2], [w, MY - 4], 12), ...thru([w, MY - 4], [0, MY + d], [-w, MY - 4], 14).slice(1)];
      p.poly(o, MOUTH_C, 5); p.clip(o, () => p.poly(rrect(-w - 2, MY - 10, w + 2, MY + 4, 3), WHITE, 0)); p.poly(o, null, 5);
      for (const sd of [-1, 1]) p.arc(sd * (w + 3), MY - 4, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3);
      break;
    }
    case "shout": {
      // THE "SAM!" SHOUT: a big round open O, top teeth, NO tongue (dark all the way down)
      const rx = 13 + 9 * k, ry = 15 + 15 * k, o: P2[] = [];
      for (let i = 0; i < 36; i++) { const t = (i / 36) * Math.PI * 2; o.push([Math.cos(t) * rx, MY + 8 + Math.sin(t) * ry]); }
      p.poly(o, MOUTH_C, 5); p.clip(o, () => p.poly(rrect(-rx, MY + 8 - ry - 2, rx, MY + 8 - ry + 7, 2), WHITE, 0)); p.poly(o, null, 5);
      break;
    }
    case "slack": {
      // THE MEME: the polite smile FROZEN HALF-OPEN: a wide shallow lopsided slot, a top-teeth band, the corners stuck up
      const o: P2[] = [...thru([-30, MY - 3], [2, MY + 1], [28, MY - 6], 12), ...thru([28, MY - 6], [4, MY + 15], [-30, MY - 3], 14).slice(1)];
      p.poly(o, MOUTH_C, 5); p.clip(o, () => p.poly(rrect(-32, MY - 9, 30, MY + 4, 2), WHITE, 0)); p.poly(o, null, 5);
      p.stroke([[-34, MY - 6], [-30, MY - 3]], 4); p.stroke([[28, MY - 6], [33, MY - 11]], 4);
      break;
    }
    case "mumble": {
      if (m.ph) p.ell(0, MY + 5, 7, 8, MOUTH_C, 4.5);
      else p.stroke(thru([-14, MY + 4], [0, MY + 7], [14, MY + 4], 8), 6);
      break;
    }
  }
};
/** THE SPINNER EYES (head-local): a white loading disc over each (blanked) eye: the glyph spinner (one bright dot chasing round) */
const spinnerEyes = (p: Pen, k: number, angle: number, ping: number) => {
  const R = 33 * cl01(k);
  if (R < 1) return;
  for (const sd of [-1, 1]) drawSpinner(p.g, sd * EYE_X, EYE_Y + 1, R, angle, ping);
};
/** THE ANTENNA HAIR: ONE short bent curl sproinging up out of his crown (never a long strand) */
const antennaHair = (p: Pen, up: number, wob: number) => {
  if (up < 0.02) return;
  const a = B_A, L = 0.42 * a * Math.min(1.25, up);
  local(p, 0.08 * a, -1.0 * a, 0.12 + wob, () => {
    const c = thru([0, 0], [0.06 * a, -0.55 * L], [-0.02 * a, -L], 10).concat(thru([-0.02 * a, -L], [0.14 * a, -1.18 * L], [0.12 * a, -0.86 * L], 8).slice(1));
    p.g.lineCap = "round"; p.g.lineJoin = "round";
    p.stroke(c, 9 + 2 * 4.5, INK); p.stroke(c, 9, NM_PAL.hair);
    p.stroke(c.slice(2, 7).map(([x, y]) => [x - 1.5, y] as P2), 2.6, rgba("#c08a5a", 0.8));
  });
};

export const nmBean = (p: Pen, s: NmBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean);
  const armPass = (L: Layer) => {
    if (s.layerR === L) rlArm(p, s.armR, s.handR === false ? "arm" : "all");
    if (s.layerL === L) { drawProp(p, s.preL); rlArm(p, s.armL, s.handL === false ? "arm" : "all"); }
  };
  armPass("back");
  nmLeg(p, s.legL); nmLeg(p, s.legR);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => {
    p.ell(0, 0.02 * UM, 0.205 * UM, 0.1 * UM, TROU, 5);
    p.stroke(thru([-0.19 * UM, -0.02 * UM], [0, 0.01 * UM], [0.19 * UM, -0.02 * UM], 10), 3, rgba(TROU_DK, 0.8));
  });
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), SKIN_B, 4.5));
  polo(p, s, B.torso);
  collar(p, B.neck, s.lean);
  drawProp(p, s.mid);
  armPass("front");
  const hc: P2 = [B.head[0], B.head[1] + (s.headDy ?? 0)];
  const h: NbHeadS = s.xm ? { ...s.head, mouthS: 0.0001, mouthB: undefined } : s.head;
  if (s.spin && s.spin.k > 0.01) h.blank = 1;
  rlHead(p, h, hc, 0, s.headTilt, s.glisten ?? 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.headTilt, () => {
    if (s.xm) drawXMouth(p, s.xm);
    if (s.spin && s.spin.k > 0.01) spinnerEyes(p, s.spin.k, s.spin.angle, s.spin.ping);
    if (s.antenna) antennaHair(p, s.antenna.up, s.antenna.wob);
  }, HEAD_K);
  drawProp(p, s.overHead);
  armPass("top");
  p.ol = olS;
};

// ======================================================================================================================
// THE CLASP: the ONE handshake drawing (local units = BEAN card units at the clasp's depth; x right, y down; centre = the joined palms).
// Sam's RIGHT hand comes from the LEFT (its BACK to the lens: knuckles, 4 finger backs curling down round BEAN's palm edge, nails), BEAN's
// RIGHT hand from the RIGHT (behind it: his palm block + his fingertips curling UP round Sam's little-finger edge), BOTH thumbs on top.
// The wrists (CLASP_WS = Sam's, CLASP_WB = BEAN's) are where the two forearms end (each arm's wrist target).
// ======================================================================================================================
export const CLASP_WS: P2 = [-46, 2], CLASP_WB: P2 = [46, 0];
const nail = (p: Pen, c: P2, an: number, r: number) => local(p, c[0], c[1], an, () => { p.ell(0, 0, r, r * 0.72, rgba("#ffe8ee", 0.85), 2); });
const capsule = (p: Pen, pts: P2[], w: number, col: string) => { p.g.lineCap = "round"; p.g.lineJoin = "round"; p.stroke(pts, w + 2 * 4.2, INK); p.stroke(pts, w, col); };
export const drawClasp = (p: Pen, skinB: string, skinS: string) => {
  const shB = mul(skinB, [0.92, 0.82, 0.84]), shS = mul(skinS, [0.86, 0.78, 0.8]);
  // BEAN's hand (behind): the palm block + its heel, a crease
  const bp: P2[] = rrect(-4, -21, 50, 19, 15);
  p.poly(bp, skinB, 4.4);
  p.clip(bp, () => { p.stroke(thru([40, -12], [26, -4], [22, 12], 8), 2.4, rgba(shB, 0.9)); p.ell(30, 12, 18, 8, rgba(shB, 0.5), 0); });
  // BEAN's fingertips that will show BELOW Sam's hand (curling up round its little-finger edge): drawn first, Sam's hand covers their roots
  for (let i = 0; i < 3; i++) {
    const x = -30 + i * 10;
    capsule(p, thru([x + 4, 10], [x - 1, 25], [x - 4, 15], 8), 9, skinB);
    nail(p, [x - 3.5, 15.5], 0.2, 3);
  }
  // Sam's hand (in front): the BACK of the hand, from the wrist (left) to the knuckles (right)
  const sp: P2[] = [[-48, -12], [-20, -18], [6, -19], [12, -12], [13, 0], [12, 12], [4, 20], [-22, 20], [-48, 13]];
  p.poly(sp, skinS, 4.4);
  p.clip(sp, () => { p.ell(-16, 14, 30, 7, rgba(shS, 0.55), 0); for (const y of [-11, -3, 5]) p.stroke([[-6, y + 1], [6, y + 2]], 2, rgba(shS, 0.8)); });
  // Sam's 4 finger backs: right over BEAN's palm, curling DOWN round its edge (the nails on the last segments)
  for (let i = 0; i < 4; i++) {
    const y = -13 + i * 8.6, L = i === 3 ? 0.78 : i === 0 ? 0.92 : 1;
    capsule(p, thru([7, y], [22 * L + 6, y + 1.5], [30 * L + 4, y + 9], 8), i === 3 ? 7.8 : 8.6, skinS);
    nail(p, [28 * L + 4, y + 6.5], 1.1, 2.8);
  }
  // the knuckle bumps on Sam's hand back
  for (let i = 0; i < 4; i++) p.ell(8, -13 + i * 8.6, 3.2, 2.4, rgba(mul(skinS, [1.1, 1.08, 1.06]), 0.8), 0);
  // THE THUMBS on top: Sam's along the top toward BEAN, BEAN's wrapping over Sam's knuckles toward Sam
  capsule(p, thru([-26, -14], [-6, -27], [16, -24], 10), 11, skinS);
  nail(p, [12, -25.5], 0.25, 3.6);
  capsule(p, thru([34, -17], [18, -31], [-4, -26], 10), 11.5, skinB);
  nail(p, [0, -27.5], -0.35, 3.8);
};
export { B_A };
