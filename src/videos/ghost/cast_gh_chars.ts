// OWNER: cast (agent c). THE SENSOR CREW (shots 3 + 4) and THE PAINTER (shot 7) for "Ghost Colours": generic beans on BEAN's skeleton
// (BEAN units, the same 3D-solved limbs: cast_tn_kit arm3 / armOnto / mixArmS) with THE SAME finger-level hand (cast_rl_limb rlArm ->
// cast_tn_hand tnHand) in their own skin tones + sleeves. Started from twonose cast_tn_chars (the map-reader + the philosopher).
//   THE CREW: three little workers (CREW_SC) in charcoal COVERALLS (a white tee at the collar, a chest pocket, a belt, boots) + a shiny
//     HARD HAT in their colour (RED / GREEN / BLUE; a matching SLEEVE BAND; no letters anywhere). They stand behind their desks (the body
//     card a little behind the desk's back edge: CREW_DZ). Arms that reach OVER the desk (the crank, the brace, the folded sleeping arms) go
//     on a FRONT card (an exact homothety of the body card: nearer(), the same units) in front of the desk + dial, clipped to above the
//     desk's front edge (+ the knob), so a hand can sit ON dialAt(who).knob while the hanging arms stay hidden behind the desk.
//     3: salutes as their dials light (591 / 596 / 601) -> BLUE yawns, BOTH arms up, open hands (640-662) -> BLUE braces in the blue blast
//     (686-726: grips the desk edge, hat knocked crooked, squint, sweat) -> BLUE slumps ASLEEP, head on his folded arms (758-770), a slow
//     snore bob -> RED + GREEN reach + CRANK their dials (hand ON the knob, 795-815) -> look up at the sign (826) -> CHEER, fists up + hop
//     (832-850+). 4: RED + GREEN beam, then squint + shield their eyes with a flat hand (864+); BLUE jolts awake (868), shields too.
//   THE PAINTER: a generic bean (PAINTER_SC): a dark BERET, a little curled moustache, a paint-smeared SMOCK with a red neckerchief, brown
//     trousers, shoes; the PALETTE on his left thumb (screen-right), a long BRUSH in his right fist (screen-left). 7: hovers, the LAST
//     STROKE (993-1001: the brush tip ON paintTip() at 1000), a flick, the proud step back (1002-1010) tucking the brush behind his ear,
//     PRESENTS the canvas with an open palm, fingers together (1010-1020), the smug nod (1022).
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { V3, EYE, STUDIO, sensorAt, turnAt, paintAt, paintTip, crewAt as crewSoles, CREW_SC, PAINTER_L, PAINTER_SC, DESK_H, DIAL_D, GH_PAL, dialOf, RED_L, GREEN_L, BLUE_L, CREW_DZ as CREW_DZ_S, DESK_Z1 } from "./story";
import { dialAt } from "./body";
import { CamB, Card, cardOf, worldU, unitW, nearer } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, cl01, face, FaceS, Expr } from "./cast_kit";
import { UM, mU, LegS, handP, solveLeg, rlArm, rlLeg, palmOf, PALM_C, BEAN_SC, SHOE_DY } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { F, fkey, at, sm, ramp, camOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB, rotH } from "./cast_tn_kit";

export { CREW_SC, PAINTER_SC };
const FIST_C = 23;
const norm = (v: P2): P2 => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const rotAbout = (P: P2, c: P2, a: number): P2 => { const x = P[0] - c[0], y = P[1] - c[1], co = Math.cos(a), si = Math.sin(a); return [c[0] + x * co - y * si, c[1] + x * si + y * co]; };
/** a keyed track of poses (smoothstep blends between keys, held outside) */
const track = <T>(f: number, K: [number, () => T][], mix: (a: T, b: T, u: number) => T): T => {
  if (f <= K[0][0]) return K[0][1]();
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) { const u = sm((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])); return u <= 0 ? K[i][1]() : mix(K[i][1](), K[i + 1][1](), u); }
  return K[K.length - 1][1]();
};
const standLegs = (pelvis: P2, spread = 0.1, lift = 0, dx = 0): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + dx + sd * spread * UM, 975 - 0.06 * UM - lift];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1), mk(1)];
};
const restArm = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] + sd * 0.07 * UM, S[1] + 0.47 * UM, 0.03 * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 });
const boot = (p: Pen, A: P2, sd: number, col: string, dk: string) => local(p, A[0], A[1] + SHOE_DY, 0, () => {
  p.poly([[-34 * sd, 4], [-38 * sd, -30], [-4 * sd, -36], [34 * sd, -24], [56 * sd, -8], [56 * sd, 6]], col, 4.6);
  p.poly(rrect(-40, -2, 58, 10, 4).map(([x, y]) => [x * sd, y] as P2), dk, 4);
  p.ell(10 * sd, -26, 11, 5, rgba(WHITE, 0.25), 0);
});

// ======================================================================================================================
// THE SENSOR CREW
// ======================================================================================================================
export type CrewWho = "R" | "G" | "B";
const COVER = "#55596a", COVER_DK = "#3a3d4a", TEE_W = "#f6f2ea", BOOT_C = "#6a3e24", BOOT_DK = "#2a1a12";
const CREW_LOOK: Record<CrewWho, { hat: string; skin: string; hair: string; f0: number }> = {
  R: { hat: GH_PAL.hatR, skin: "#f6c29a", hair: "#6a3a22", f0: 591 },
  G: { hat: GH_PAL.hatG, skin: "#d99a6c", hair: "#2a1a14", f0: 596 },
  B: { hat: GH_PAL.hatB, skin: "#ffd6b8", hair: "#c8642a", f0: 601 },
};
/** the crew's body card sits this far in front of his soles (world m): just behind the desk's back edge (his hands reach the knob) */
const CREW_DZ = CREW_DZ_S;
/** the FRONT card (arms over the desk) this far in front of the body card (world m): in front of the desk front + the dial */
const FRONT_DZ = 0.38;
/** the crew head: radius (units) + centre (card units: a little higher than BEAN's so the chin clears the dial) */
const CR_A = 0.235 * UM;
const CREW_HC = mU(0, 1.34);
const DIAL_TOP = DESK_H + 0.05 + DIAL_D / 2;
const crewP = (who: CrewWho): V3 => (who === "R" ? RED_L : who === "G" ? GREEN_L : BLUE_L);
/** the crew's soles (world) = story crewAt */
export const crewAt = (who: CrewWho): V3 => crewSoles(who);
type CrewHead = { e: Expr; look: P2; lid: number; tilt: number; hatTilt: number; hatDy: number; sweat: number; k: number };
type CrewS = {
  who: CrewWho; lt: number; ph: number; pelvis: P2; hc: P2; head: CrewHead; armR: ArmX; armL: ArmX;
  /** each arm: "body" (on the body card, under the head), "top" (body card, over the head), "front" (the front card) */
  layR: "body" | "top" | "front"; layL: "body" | "top" | "front"; lean: number;
};
const hardHat = (p: Pen, a: number, col: string, lt: number) => {
  // (QA-A 9) a real CONSTRUCTION HELMET, never a baseball cap: a tall round dome with three raised ribs, a thin FLAT brim all round
  // (even depth: no forward visor), a shine rim along the brim
  const dk = mul(col, [0.66, 0.66, 0.72]);
  const dome: P2[] = [...thru([-1.0 * a, -0.44 * a], [-0.9 * a, -1.34 * a], [0, -1.42 * a], 12), ...thru([0, -1.42 * a], [0.9 * a, -1.34 * a], [1.0 * a, -0.44 * a], 12).slice(1)];
  p.gradFill(dome, col, dk, lt, 0.3); p.poly(dome, null, 5);
  // the raised ribs: the centre ridge + two side ribs following the dome
  const rg: P2[] = [...thru([-0.13 * a, -0.46 * a], [-0.15 * a, -1.16 * a], [0, -1.43 * a], 10), ...thru([0, -1.43 * a], [0.15 * a, -1.16 * a], [0.13 * a, -0.46 * a], 10).slice(1)];
  p.poly(rg, mul(col, [1.12, 1.12, 1.12]), 3.4);
  for (const sd of [-1, 1]) p.stroke(thru([sd * 0.55 * a, -0.47 * a], [sd * 0.62 * a, -1.0 * a], [sd * 0.3 * a, -1.33 * a], 10), 3.2, rgba(INK, 0.4));
  // the shine
  p.stroke(thru([-0.72 * a, -0.66 * a], [-0.66 * a, -1.06 * a], [-0.4 * a, -1.26 * a], 8), 0.07 * a, rgba(WHITE, 0.6));
  p.dot(-0.74 * a, -0.55 * a, 0.035 * a, rgba(WHITE, 0.7));
  // the thin flat brim all round (an even lip seen nearly edge-on) + its bright rim
  const brim: P2[] = [...thru([-1.2 * a, -0.46 * a], [0, -0.54 * a], [1.2 * a, -0.46 * a], 14), ...thru([1.2 * a, -0.46 * a], [0, -0.32 * a], [-1.2 * a, -0.46 * a], 14).slice(1)];
  p.poly(brim, mul(col, [0.9, 0.9, 0.94]), 5);
  p.stroke(thru([-1.08 * a, -0.45 * a], [0, -0.39 * a], [1.08 * a, -0.45 * a], 12), 2.6, rgba(WHITE, 0.45));
};
const crewHead = (p: Pen, s: CrewS) => {
  const L = CREW_LOOK[s.who], a = CR_A, h = s.head;
  local(p, s.hc[0], s.hc[1], h.tilt, () => {
    // ears + side hair tufts under the hat
    for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, L.skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
    // sideburn tufts peeking out under the brim (behind the head outline)
    for (const sd of [-1, 1]) p.poly([[sd * 0.78 * a, -0.46 * a], [sd * 1.08 * a, -0.42 * a], [sd * 1.04 * a, -0.2 * a], [sd * 0.9 * a, -0.06 * a]], L.hair, 3.4);
    const hp = blobPts(0, 0, headBlob(43, a, 0));
    p.shadedFill(hp, L.skin, mul(L.skin, [0.92, 0.8, 0.82]), s.lt, a, 0.4);
    p.inkRing(hp, 5.4, 7, 0.4);
    const fs: FaceS = { e: h.e, look: h.look, k: h.k };
    face(p, fs, a, L.skin, h.lid, { nose: mul(L.skin, [1.0, 0.78, 0.74]), browW: 1.25 });
    // sweat drops (the blast)
    if (h.sweat > 0.05) for (const [x, y, r] of (s.ph ? [[-1.18, -0.2, -0.6], [1.2, -0.05, 0.6], [1.08, 0.3, 0.5]] : [[-1.24, -0.02, -0.7], [1.14, -0.28, 0.5], [-1.06, 0.34, -0.5]]) as [number, number, number][])
      local(p, x * a, y * a, r, () => { p.poly([[0, -0.2 * a], [0.1 * a, 0.03 * a], [0, 0.13 * a], [-0.1 * a, 0.03 * a]], "#bfe8ff", 3.4); p.ell(-0.03 * a, 0, 0.025 * a, 0.04 * a, rgba(WHITE, 0.85), 0); }, h.sweat);
    local(p, 0, h.hatDy * a, h.hatTilt, () => hardHat(p, a, L.hat, s.lt));
  });
};
const crewBody = (p: Pen, s: CrewS, part: "body" | "front") => {
  const olS = p.ol; p.ol = 5;
  const L = CREW_LOOK[s.who];
  const dress = (A: ArmX): ArmX => ({ ...A, skin: L.skin, cloth: COVER, stripe: L.hat, sleeveK: 0.62 });
  if (part === "front") {
    if (s.layR === "front") rlArm(p, dress(s.armR));
    if (s.layL === "front") rlArm(p, dress(s.armL));
    p.ol = olS; return;
  }
  const pv = s.pelvis, B = bodyPts(pv, 0);
  const [lr, ll] = standLegs(pv, 0.1);
  for (const Lg of [ll, lr]) { rlLeg(p, Lg, COVER, COVER_DK); boot(p, Lg.A, Lg === lr ? -1 : 1, BOOT_C, BOOT_DK); }
  p.g.save(); p.g.translate(pv[0], pv[1]); p.g.rotate(s.lean); p.g.translate(-pv[0], -pv[1]);
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(L.skin, [0.92, 0.82, 0.84]), 4.5);
  const tp = blobPts(B.torso[0], B.torso[1], { a: TORSO_RX * 1.02, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 37 }, 60);
  p.shadedFill(tp, COVER, COVER_DK, s.lt, TORSO_RX, 0.4);
  const top = B.torso[1] - TORSO_RY, cx = B.torso[0];
  p.clip(tp, () => {
    // the white tee in the collar V + the collar flaps
    p.poly([[cx - 0.09 * UM, top - 10], [cx + 0.09 * UM, top - 10], [cx, top + 0.11 * UM]], TEE_W, 3.6);
    for (const sd of [-1, 1]) p.poly([[cx + sd * 0.012 * UM, top + 0.1 * UM], [cx + sd * 0.1 * UM, top - 4], [cx + sd * 0.15 * UM, top + 0.02 * UM], [cx + sd * 0.06 * UM, top + 0.13 * UM]], mul(COVER, [1.15, 1.15, 1.15]), 3.4);
    // the zip, the chest pocket (a hat-colour pen clipped in it), the belt
    p.stroke([[cx, top + 0.11 * UM], [cx, B.torso[1] + TORSO_RY]], 3.4, rgba(INK, 0.55));
    const pk: P2 = [cx + 0.09 * UM, top + 0.18 * UM];
    p.poly(rrect(pk[0] - 0.045 * UM, pk[1], pk[0] + 0.045 * UM, pk[1] + 0.07 * UM, 5), mul(COVER, [0.88, 0.88, 0.92]), 3.4);
    p.poly(rrect(pk[0] + 0.012 * UM, pk[1] - 0.035 * UM, pk[0] + 0.026 * UM, pk[1] + 0.02 * UM, 3), L.hat, 2.6);
    const by = B.torso[1] + 0.12 * UM;
    p.poly(rrect(cx - 0.3 * UM, by, cx + 0.3 * UM, by + 0.045 * UM, 3), "#2a2a32", 3.4);
    p.poly(rrect(cx - 0.035 * UM, by - 4, cx + 0.035 * UM, by + 0.045 * UM + 4, 4), "#e8c84a", 3);
  });
  p.poly(tp, null, 5);
  p.g.restore();
  if (s.layR === "body") rlArm(p, dress(s.armR));
  if (s.layL === "body") rlArm(p, dress(s.armL));
  crewHead(p, s);
  if (s.layR === "top") rlArm(p, dress(s.armR));
  if (s.layL === "top") rlArm(p, dress(s.armL));
  p.ol = olS;
};

type CrewPlan = { K: Card; Kf: Card; J: Proj; s: CrewS; bb: BB; bbF: BB; clipY: number; knob?: [P2, number]; dial: [P2, number] };
const crewPlan = (id: number, t: number, who: CrewWho, C: V3, lt: number): CrewPlan => {
  const f = F(t), P = crewP(who), L = CREW_LOOK[who];
  const O = at(EYE, P[0], P[1], P[2] + CREW_DZ), K = cardOf(O, BEAN_SC * CREW_SC, C), J = projector(K, C), Kf = nearer(K, C, FRONT_DZ);
  const cp = (X: V3) => worldU(K, X, C);
  const S3 = sensorAt(id, t), Tn = turnAt(id, t), D = dialAt(id, t, who);
  const ph = Math.floor(f / 2) % 2;
  const head: CrewHead = { e: "jolly", look: [0, 0], lid: 0, tilt: 0, hatTilt: 0, hatDy: 0, sweat: 0, k: 1 };
  // the hop (the cheer: two bounces), the snore bob, the slump
  const cheer = id === 3 && who !== "B" ? S3.cheer : 0;
  const hopU = cheer > 0.01 ? Math.abs(Math.sin(((f - 832) / 9) * Math.PI)) * (f < 850 ? 1 : Math.exp(-(f - 850) / 6)) : 0;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.04 * UM * hopU];
  const B = bodyPts(pelvis, 0);
  const droop = who === "B" ? S3.droop : 0, dk = sm(droop);
  // (QA-B 6) ASLEEP: he slumps sideways onto the desk top to the screen-LEFT of his dial (never on top of it): the torso leans over, his
  // right forearm lies flat on the desk as a pillow and his head rests on it (cheek down, the top of the head tipped toward the dial, the
  // hat knocked crooked), the other arm hangs behind the desk. The head sits clearly below its awake height, hands nowhere near his chin.
  let lean = -0.3 * dk;
  const snore = droop > 0.5 ? 0.008 * UM * Math.sin((f / 44) * Math.PI * 2) : 0;
  const hc0: P2 = [CREW_HC[0], CREW_HC[1] + (pelvis[1] - PELVIS0[1])];
  const PIL_X = -0.24, pil = worldU(K, at(EYE, P[0] + PIL_X, DESK_H + 0.075, P[2] + 0.2), C), hcS: P2 = [pil[0] + 0.03 * UM, pil[1] - 0.86 * CR_A];
  let hc: P2 = [lerp(hc0[0], hcS[0], dk), lerp(hc0[1], hcS[1], dk) + snore];
  head.tilt = 0.3 * dk;
  const shY = 0.04 * UM * dk;
  const shR: P2 = rotAbout([B.shR[0], B.shR[1] + shY], pelvis, lean), shL: P2 = rotAbout([B.shL[0], B.shL[1] + shY], pelvis, lean);
  /** head-local (CR_A units) -> card */
  const hp2 = (v: P2): P2 => rotAbout([hc[0] + v[0] * CR_A, hc[1] + v[1] * CR_A], hc, head.tilt);
  // ---- the arm poses ----
  const rest = (sd: -1 | 1) => restArm(J, sd < 0 ? shR : shL, sd);
  const salute = (): ArmX => {
    const H = handP("flat", -1, true), tip = hp2([-0.78, -0.42]);
    return armOnto(J, shR, tip, 0.1 * UM, [0, -0.135 * UM / 0.98 * 0.98], 0.95, H, [-1, 0.2, -0.6]);
  };
  const yawnUp = (sd: -1 | 1): ArmX => { const S = sd < 0 ? shR : shL; return arm3(J, S, [S[0] + sd * 0.12 * UM, S[1] - 0.45 * UM, 0.05 * UM], [sd, 0.3, -0.3], handP("splay", sd, true), { ha: sd * 0.3 }); };
  // (QA-B 13) the brace grips the desk's FRONT CORNERS, outside the dial's bezel (outer radius ~0.18)
  const edge = (sd: -1 | 1) => at(EYE, P[0] + sd * 0.31, DESK_H + 0.01, P[2] + DESK_Z1 + 0.03);
  const braceA = (sd: -1 | 1): ArmX => { const X = edge(sd); return armOnto(J, sd < 0 ? shR : shL, cp(X), J.zOf(X), [0, -FIST_C], Math.PI - sd * 0.25, handP("grip", sd, false), [sd, 0.4, -0.3]); };
  /** the sleeping pose's arms: his RIGHT forearm flat on the desk top under his head (the hand pointing toward the dial, tucked in front of
   *  his face's side, never under the chin), his LEFT arm hanging relaxed behind the desk */
  const foldA = (sd: -1 | 1): ArmX => {
    if (sd > 0) return restArm(J, shL, 1);
    const X = at(EYE, P[0] + PIL_X - 0.1, DESK_H + 0.045, P[2] + 0.22);
    return armOnto(J, shR, cp(X), J.zOf(X), [0, -PALM_C], -1.5, handP("rest", -1, false), [-1, -0.2, 0.6]);
  };
  void DIAL_TOP;
  const crankA = (wig: number): ArmX => { const X = D.knob; return armOnto(J, shL, cp(X), J.zOf(X), [0, -FIST_C], 0.35 + 0.55 * wig, handP("grip", 1, false), [1, 0.5, -0.3]); };
  const fistUp = (sd: -1 | 1, pump: number): ArmX => { const S = sd < 0 ? shR : shL; return arm3(J, S, [S[0] + sd * 0.17 * UM, S[1] - (0.4 + 0.04 * pump) * UM, 0.06 * UM], [sd, 0.4, -0.3], handP("fist", sd, true), { ha: sd * 0.15 }); };
  const shield = (): ArmX => armOnto(J, shR, hp2([-0.3, -0.62]), 0.2 * UM, [0, -PALM_C], Math.PI / 2 + 0.22, handP("flat", -1, false), [-1, 0.1, -0.6]);
  const startle = (sd: -1 | 1): ArmX => { const S = sd < 0 ? shR : shL; return arm3(J, S, [S[0] + sd * 0.3 * UM, S[1] - 0.14 * UM, 0.1 * UM], [sd, 0.6, -0.3], handP("splay", sd, true), { ha: sd * 0.7 }); };
  let armR = rest(-1), armL = rest(1);
  let layR: CrewS["layR"] = "body", layL: CrewS["layL"] = "body";
  let knob: [P2, number] | undefined;
  if (id === 3) {
    // the salute as his dial lights
    const sal = ramp(f, L.f0 - 1, 4) * (1 - ramp(f, L.f0 + 13, 6));
    if (sal > 0.001) { armR = mixArmS(armR, salute(), sal); if (sal > 0.4) layR = "top"; head.e = "proud"; head.look = [0, -0.1]; }
    if (f >= 572 && f < L.f0 - 2) { head.e = "intent"; head.look = [0, 0.45]; }   // watching his dial
    if (f >= L.f0 + 19 && f < 640) head.e = "jolly";
    if (who === "B") {
      // THE YAWN (640-662): both arms up, open hands, a huge yawn
      const yw = S3.yawn;
      if (yw > 0.001) { armR = mixArmS(armR, yawnUp(-1), yw); armL = mixArmS(armL, yawnUp(1), yw); if (yw > 0.5) { head.e = "yawn"; layR = "top"; layL = "top"; } else if (f < 652) head.e = "sleep"; head.tilt = -0.06 * yw; }
      // (QA-B 12) the drowsy hold runs right up to the brace (no default grin at 686-689)
      if (f >= 662 && f < 690) { head.e = "sleep"; head.lid = 0.6; }
      // THE BRACE (688-726): grips the desk edge, hat knocked crooked, squint, sweat, leaning back
      const br = S3.brace;
      if (br > 0.001) {
        armR = mixArmS(armR, braceA(-1), br); armL = mixArmS(armL, braceA(1), br);
        if (br > 0.35) { layR = "front"; layL = "front"; }
        head.e = "crackSq"; head.lid = 0; head.hatTilt = 0.32 * sm(S3.blast) + 0.04 * (ph ? 1 : -1) * S3.blast; head.hatDy = 0.08 * S3.blast; head.sweat = br;
        lean = -0.04 * br; hc = [hc[0] + 0.02 * UM * br, hc[1] + 0.01 * UM * br]; head.tilt = 0.08 * br + 0.015 * (ph ? 1 : -1) * S3.blast;
      }
      // (QA-B 4) the sleepy hold covers 726 until the slump takes over (droop is 0 at 758: no 1-frame default face)
      if (f >= 726 && f < 772) { head.e = "sleep"; head.lid = 0.5; head.hatTilt = 0.32; head.hatDy = 0.08; }
      // ASLEEP (758-770 slump, held): head on his folded arms on the desk, snoring
      if (droop > 0.001) {
        armR = mixArmS(armR, foldA(-1), sm(droop)); armL = mixArmS(armL, foldA(1), sm(droop));
        if (droop > 0.35) layR = "front";
        head.e = droop > 0.6 ? "snore" : "sleep"; head.lid = 0; head.hatTilt = lerp(0.32, 0.22, sm(droop)); head.hatDy = lerp(0.08, -0.06, sm(droop));
      }
    } else {
      // RED + GREEN: reach + CRANK (795-815: the left hand ON the knob, the wrist turning) -> look up at the sign -> CHEER
      const reach = ramp(f, 789, 6) * (1 - ramp(f, 817, 6));
      const wig = f >= 795 && f < 816 ? Math.sin(((f - 795) / 7) * Math.PI * 2) : 0;
      if (reach > 0.001) {
        armL = mixArmS(armL, crankA(wig), reach);
        if (reach > 0.3) layL = "front";
        if (reach > 0.4) { knob = [cp(D.knob), 0.08 * UM]; head.e = "strain"; head.look = [0.4, 0.5]; head.tilt = 0.06 + 0.02 * wig; lean = 0.03 * reach; }
      }
      if (f >= 817 && f < 832) { head.e = "eureka"; head.look = [0, -0.9]; }
      if (cheer > 0.001) {
        const pump = Math.abs(Math.sin(((f - 832) / 9) * Math.PI));
        armR = mixArmS(armR, fistUp(-1, pump), cheer); armL = mixArmS(armL, fistUp(1, pump), cheer);
        layR = "top"; layL = "top"; head.e = "laugh"; head.look = [0, 0];
      }
    }
  } else if (id === 4) {
    // THE TURN: beaming at the cut; the flood: squint + shield (864+); BLUE asleep until the jolt (868)
    const sq = Tn.squint;
    if (who === "B") {
      const d = droop;
      armR = mixArmS(foldA(-1), rest(-1), 1 - sm(d)); armL = mixArmS(foldA(1), rest(1), 1 - sm(d));
      if (d > 0.35) layR = "front";
      head.e = d > 0.6 ? "snore" : "startle"; head.hatTilt = lerp(0.1, 0.22, sm(d)); head.hatDy = lerp(0, -0.06, sm(d));
      if (f >= 868) {
        const j = ramp(f, 868, 3) * (1 - ramp(f, 875, 6));
        armR = mixArmS(armR, startle(-1), j); armL = mixArmS(armL, startle(1), j);
        if (j > 0.3) { layR = "top"; layL = "top"; }
        hc = [hc[0], hc[1] - 0.03 * UM * Tn.jolt];
        head.hatDy = lerp(head.hatDy, -0.3, Tn.jolt); head.e = "startle";
      }
      const shB = ramp(f, 876, 6);
      if (shB > 0.001) { armR = mixArmS(armR, shield(), shB); layR = "top"; head.e = "crackSq"; head.look = [0, -0.3]; }
    } else {
      head.e = "happy";
      // (QA-B 16) the cheer carries over the cut: fists up at 857, easing down by 863 into the startle
      const ch = 1 - ramp(f, 857, 6);
      if (ch > 0.001) { armR = mixArmS(armR, fistUp(-1, 0.3), ch); armL = mixArmS(armL, fistUp(1, 0.3), ch); if (ch > 0.3) { layR = "top"; layL = "top"; head.e = "laugh"; } }
      if (f >= 859 && f < 866) { head.e = "startle"; head.look = [0, -0.8]; }
      if (sq > 0.001) { armR = mixArmS(armR, shield(), sq); if (sq > 0.3) layR = "top"; head.e = "crackSq"; head.look = [0, -0.3]; lean = -0.03 * sq; }
    }
  }
  const s: CrewS = { who, lt, ph, pelvis, hc, head, armR, armL, layR, layL, lean };
  // the bounding boxes: the body card (head + hat, torso, soles, the body arms); the front card (its arms)
  const pts: P2[] = [[hc[0] - 1.4 * CR_A, hc[1] - 1.45 * CR_A], [hc[0] + 1.4 * CR_A, hc[1] + 1.1 * CR_A], [300 - 0.32 * UM, 975], [300 + 0.32 * UM, 975], [B.torso[0] - 0.28 * UM, B.torso[1]], [B.torso[0] + 0.28 * UM, B.torso[1]]];
  const fpts: P2[] = [];
  for (const [A, lay] of [[armR, layR], [armL, layL]] as [ArmX, string][]) (lay === "front" ? fpts : pts).push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0] - 0.17 * UM, A.W[1] - 0.17 * UM], [A.W[0] + 0.17 * UM, A.W[1] + 0.17 * UM]);
  const edgeY = cp(at(EYE, P[0], DESK_H, P[2] + 0.45))[1];
  void dialOf;
  const dc = cp(D.C), dr = Math.abs(cp([D.C[0] + DIAL_D / 2, D.C[1], D.C[2]])[0] - dc[0]);
  return { K, Kf, J, s, bb: bbOf(pts, 0.06 * UM), bbF: fpts.length ? bbOf(fpts, 0.06 * UM) : [0, 0, 0, 0], clipY: edgeY, knob, dial: [dc, dr] };
};
const crewPlanAt = (id: number, t: number, who: CrewWho) => crewPlan(id, t, who, camOf(id, F(t)).C, -2.3);
export const crewHeadW = (id: number, t: number, who: CrewWho): V3 => { const P = crewPlanAt(id, t, who); return unitW(P.K, P.s.hc); };
/** a crew member's hand (world): R = his RIGHT (screen-left) palm / fist centre, L = his LEFT (the crank hand, ON the knob) */
export const crewHandW = (id: number, t: number, who: CrewWho, side: "R" | "L"): V3 => {
  const P = crewPlanAt(id, t, who), A = side === "R" ? P.s.armR : P.s.armL;
  return P.J.world(P.J.un(palmOf(A), A.W[2]));
};
export const crewCards = (out: Place[], id: number, t: number, B: CamB, C: V3, lt: number) => {
  for (const who of ["R", "G", "B"] as CrewWho[]) {
    const P = crewPlan(id, t, who, C, lt), s = P.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL) };
    const key = fkey(st);
    windowed(out, B, `crew${who}|${key}`, P.K, P.bb, (p) => crewBody(p, s, "body"), { shadow: false });
    if (s.layR === "front" || s.layL === "front") {
      const cy = P.clipY, kn = P.knob;
      windowed(out, B, `crewF${who}|${key}|${Math.round(cy)}|${P.dial[0].map(Math.round).join(",")}|${kn ? kn[0].map(Math.round).join(",") : ""}`, P.Kf, P.bbF, (p) => {
        const g = p.g; g.save(); g.beginPath(); g.rect(-1e4, -1e4, 2e4, 1e4 + cy);
        if (kn) { g.moveTo(kn[0][0] + kn[1], kn[0][1]); g.arc(kn[0][0], kn[0][1], kn[1], 0, Math.PI * 2); }
        g.clip();
        // never over the dial's face (the arms pass BEHIND it; the knob sits outside its rim)
        // (QA-B 13) the hole is the OUTER BEZEL (1.2 x the face radius): an arm passing behind the dial is hidden by its whole rim
        const [dc, dr0] = P.dial, dr = dr0 * 1.2; g.beginPath(); g.rect(-1e4, -1e4, 2e4, 2e4); g.moveTo(dc[0] + dr, dc[1]); g.arc(dc[0], dc[1], dr, 0, Math.PI * 2); g.clip("evenodd");
        crewBody(p, s, "front"); g.restore();
      }, { shadow: false });
    }
  }
};

// ======================================================================================================================
// THE PAINTER
// ======================================================================================================================
const PT_SKIN = "#f2c09a", PT_HAIR = "#4a2a1a", PT_TROUSER = "#6a4a3a", PT_SHOE = "#3a2418", PT_SCARF = "#e0403a";
const PT_A = 0.21 * UM;
/** the brush (hand-local: wrist at 0,0, fingers toward -y): through the fist, its tip along -x, BR_L long */
const BR_L = 0.4 * UM;
const Q_TIP: P2 = [-BR_L, -FIST_C], Q_BUTT: P2 = [0.1 * UM, -FIST_C];
export const painterAt = (id: number, t: number): V3 => {
  const f = F(t), A = paintAt(id, t);
  void f;
  return at(STUDIO, PAINTER_L[0] + 0.1 * A.proud, PAINTER_L[1], PAINTER_L[2]);
};
type PtHead = { e: Expr; look: P2; lid: number; tilt: number };
type PtS = { lt: number; pelvis: P2; lean: number; hc: P2; head: PtHead; armR: ArmX; armL: ArmX; brush: "hand" | "ear"; ph: number; topR: boolean };
const brushDraw = (p: Pen, a: P2, b: P2, wet: number) => {
  const d = norm([b[0] - a[0], b[1] - a[1]]), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const fe: P2 = [b[0] - d[0] * 0.09 * UM, b[1] - d[1] * 0.09 * UM], br: P2 = [b[0] - d[0] * 0.035 * UM, b[1] - d[1] * 0.035 * UM];
  void L;
  p.g.lineCap = "round";
  p.stroke([a, fe], 15, INK); p.stroke([a, fe], 8, "#c8442e"); p.stroke([a, fe], 2.5, rgba(WHITE, 0.35));
  p.stroke([fe, br], 15, INK); p.stroke([fe, br], 9, "#d8d8e0");
  const n: P2 = [-d[1], d[0]];
  p.poly([[br[0] + n[0] * 7, br[1] + n[1] * 7], [b[0] + n[0] * 2, b[1] + n[1] * 2], [b[0] + d[0] * 4, b[1] + d[1] * 4], [b[0] - n[0] * 2, b[1] - n[1] * 2], [br[0] - n[0] * 7, br[1] - n[1] * 7]], wet > 0.5 ? "#e8302a" : "#c89a6a", 3.4);
};
const palette = (p: Pen, c: P2, rot: number) => local(p, c[0], c[1], rot, () => {
  const w = 0.15 * UM, h = 0.095 * UM;
  const pts: P2[] = [];
  for (let i = 0; i < 40; i++) { const an = (i / 40) * Math.PI * 2; const r = 1 + 0.08 * Math.sin(an * 2 + 0.6); pts.push([Math.cos(an) * w * r, Math.sin(an) * h * r]); }
  p.gradFill(pts, GH_PAL.palette, mul(GH_PAL.palette, [0.8, 0.74, 0.7]), -2.3, 0.3); p.poly(pts, null, 4.6);
  p.ell(-0.62 * w, 0.15 * h, 0.17 * h, 0.2 * h, "#8a6a4a", 3);
  const blobs: [number, number, string][] = [[-0.1, -0.5, "#e8302a"], [0.3, -0.55, "#ffd23a"], [0.62, -0.18, "#2a6ae8"], [0.55, 0.35, "#2ab84a"], [0.15, 0.55, WHITE], [-0.25, 0.4, "#ff9ab8"]];
  for (const [x, y, col] of blobs) { p.ell(x * w, y * h, 0.2 * h, 0.17 * h, col, 3); p.dot(x * w - 3, y * h - 3, 2.2, rgba(WHITE, 0.7)); }
});
const painterHead = (p: Pen, s: PtS) => local(p, s.hc[0], s.hc[1], s.head.tilt, () => {
  const a = PT_A, h = s.head;
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.1 * a, 0.15 * a, 0.21 * a, PT_SKIN, 4.4); p.ell(sd * 0.97 * a, 0.1 * a, 0.07 * a, 0.11 * a, rgba("#b86a4a", 0.45), 0); }
  if (s.brush === "ear") brushDraw(p, [-1.05 * a, 0.25 * a], [-0.78 * a, -0.85 * a], 1);
  const hp = blobPts(0, 0, headBlob(59, a, 0));
  p.shadedFill(hp, PT_SKIN, mul(PT_SKIN, [0.9, 0.78, 0.8]), s.lt, a, 0.4);
  p.inkRing(hp, 5.2, 7, 0.4);
  // dark side hair under the beret
  for (const sd of [-1, 1]) p.poly([[sd * 0.92 * a, -0.5 * a], [sd * 1.02 * a, -0.14 * a], [sd * 0.84 * a, 0.0], [sd * 0.74 * a, -0.34 * a]], PT_HAIR, 3.4);
  if (s.brush === "ear") local(p, -0.97 * a, 0.08 * a, 0, () => p.ell(0, 0, 0.15 * a, 0.2 * a, PT_SKIN, 4.4));
  face(p, { e: h.e, look: h.look }, a, PT_SKIN, h.lid, { nose: "#f08a7a", browW: 1.3, browCol: PT_HAIR });
  // the little curled moustache (over the top lip)
  const my = 0.34 * a;
  for (const sd of [-1, 1]) {
    const m: P2[] = [...thru([sd * 0.02 * a, my - 0.03 * a], [sd * 0.2 * a, my - 0.08 * a], [sd * 0.33 * a, my + 0.02 * a], 8), ...thru([sd * 0.33 * a, my + 0.02 * a], [sd * 0.18 * a, my + 0.02 * a], [sd * 0.02 * a, my + 0.04 * a], 8).slice(1)];
    p.poly(m, PT_HAIR, 3);
    p.arc(sd * 0.37 * a, my - 0.03 * a, 0.05 * a, 0.05 * a, sd > 0 ? 90 : -270, sd > 0 ? 300 : -60, 4, PT_HAIR);
  }
  // THE BERET: a floppy disc tipped to his left (screen-right) + the little stalk
  local(p, 0.12 * a, -0.78 * a, 0.22, () => {
    const bp: P2[] = [];
    for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; bp.push([Math.cos(an) * 1.08 * a + (Math.sin(an) > 0 ? 0 : 0), Math.sin(an) * (Math.sin(an) < 0 ? 0.42 : 0.2) * a]); }
    p.gradFill(bp, GH_PAL.beret, mul(GH_PAL.beret, [0.66, 0.66, 0.72]), s.lt, 0.3); p.poly(bp, null, 5);
    p.stroke(thru([-0.9 * a, 0.08 * a], [0, 0.2 * a], [0.9 * a, 0.08 * a], 10), 3, rgba(WHITE, 0.18));
    p.poly([[-0.05 * a, -0.4 * a], [0.06 * a, -0.4 * a], [0.02 * a, -0.56 * a]], GH_PAL.beret, 3);
    p.ell(-0.45 * a, -0.18 * a, 0.25 * a, 0.07 * a, rgba(WHITE, 0.2), 0, 0, 360, -0.2);
  });
});
const SMEARS: [number, number, number, string][] = [[-0.12, -0.08, 0.035, "#e8302a"], [0.1, 0.05, 0.03, "#2a6ae8"], [-0.05, 0.16, 0.028, "#ffd23a"], [0.13, -0.15, 0.022, "#2ab84a"], [-0.15, 0.24, 0.025, "#ff9ab8"], [0.04, 0.3, 0.03, "#e8302a"]];
const painterBody = (p: Pen, s: PtS) => {
  const olS = p.ol; p.ol = 5;
  const pv = s.pelvis, B = bodyPts(pv, 0);
  const [lr, ll] = standLegs(pv, 0.11, 0, pv[0] - PELVIS0[0]);
  for (const Lg of [ll, lr]) { rlLeg(p, Lg, PT_TROUSER, "#4a2e22"); boot(p, Lg.A, Lg === lr ? -1 : 1, PT_SHOE, "#1a1008"); }
  p.g.save(); p.g.translate(pv[0], pv[1]); p.g.rotate(s.lean); p.g.translate(-pv[0], -pv[1]);
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.07 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(PT_SKIN, [0.92, 0.82, 0.84]), 4.5);
  // the SMOCK: a loose bell to the knees
  const T0 = B.torso, top = T0[1] - TORSO_RY;
  const sm0: P2[] = [[T0[0] - 0.16 * UM, top + 0.02 * UM], ...thru([T0[0] - 0.16 * UM, top + 0.02 * UM], [T0[0] - 0.24 * UM, T0[1] + 0.1 * UM], [T0[0] - 0.29 * UM, T0[1] + 0.42 * UM], 10).slice(1),
    ...thru([T0[0] - 0.29 * UM, T0[1] + 0.42 * UM], [T0[0], T0[1] + 0.47 * UM], [T0[0] + 0.29 * UM, T0[1] + 0.42 * UM], 10).slice(1),
    ...thru([T0[0] + 0.29 * UM, T0[1] + 0.42 * UM], [T0[0] + 0.24 * UM, T0[1] + 0.1 * UM], [T0[0] + 0.16 * UM, top + 0.02 * UM], 10).slice(1),
    ...thru([T0[0] + 0.16 * UM, top + 0.02 * UM], [T0[0], top - 0.03 * UM], [T0[0] - 0.16 * UM, top + 0.02 * UM], 8).slice(1)];
  p.gradFill(sm0, GH_PAL.smock, mul(GH_PAL.smock, [0.78, 0.76, 0.8]), s.lt, 0.3);
  p.clip(sm0, () => {
    for (const x of [-0.18, -0.06, 0.07, 0.19]) p.stroke(thru([T0[0] + x * 0.5 * UM, T0[1] + 0.05 * UM], [T0[0] + x * 0.8 * UM, T0[1] + 0.25 * UM], [T0[0] + x * UM, T0[1] + 0.46 * UM], 8), 2.6, rgba(INK, 0.22));
    for (const [x, y, r, col] of SMEARS) { p.ell(T0[0] + x * UM, T0[1] + y * UM, r * UM, r * 0.7 * UM, col, 0, 0, 360, x * 3); p.ell(T0[0] + (x + 0.02) * UM, T0[1] + (y + 0.015) * UM, r * 0.4 * UM, r * 0.3 * UM, col, 0); }
    // a big front pocket
    p.poly(rrect(T0[0] - 0.12 * UM, T0[1] + 0.2 * UM, T0[0] + 0.12 * UM, T0[1] + 0.32 * UM, 8), mul(GH_PAL.smock, [0.94, 0.92, 0.94]), 3.4);
  });
  p.poly(sm0, null, 5);
  // the red neckerchief knot + its two tails
  const nk: P2 = [T0[0], top + 0.04 * UM];
  p.poly([[nk[0] - 0.1 * UM, nk[1] - 0.03 * UM], [nk[0] + 0.1 * UM, nk[1] - 0.03 * UM], [nk[0] + 0.02 * UM, nk[1] + 0.05 * UM], [nk[0] - 0.02 * UM, nk[1] + 0.05 * UM]], PT_SCARF, 4);
  for (const sd of [-1, 1]) p.poly([[nk[0], nk[1] + 0.03 * UM], [nk[0] + sd * 0.05 * UM, nk[1] + 0.13 * UM], [nk[0] + sd * 0.01 * UM, nk[1] + 0.14 * UM]], mul(PT_SCARF, [0.86, 0.86, 0.9]), 3.4);
  p.ell(nk[0], nk[1] + 0.02 * UM, 0.025 * UM, 0.022 * UM, PT_SCARF, 3.4);
  p.g.restore();
  const dress = (A: ArmX): ArmX => ({ ...A, skin: PT_SKIN, cloth: GH_PAL.smock, stripe: "#e8302a", sleeveK: 0.7 });
  // the palette arm (his LEFT, screen-right): the arm, then the palette over the hand, his thumb through the hole
  const aL = dress(s.armL);
  rlArm(p, aL);
  const pc = palmOf(aL);
  palette(p, [pc[0] + 0.08 * UM, pc[1] - 0.01 * UM], -0.12);
  p.ell(pc[0] + 0.08 * UM - 0.62 * 0.15 * UM, pc[1] - 0.01 * UM + 0.012 * UM, 0.018 * UM, 0.022 * UM, PT_SKIN, 3.4);
  if (!s.topR) rlArm(p, dress(s.armR));
  painterHead(p, s);
  if (s.topR) rlArm(p, dress(s.armR));
  p.ol = olS;
};
type PtPlan = { K: Card; J: Proj; s: PtS; bb: BB; tip: V3 | null };
const painterPlan = (id: number, t: number, C: V3, lt: number): PtPlan => {
  const f = F(t), A = paintAt(id, t), O = painterAt(id, t), K = cardOf(O, BEAN_SC * PAINTER_SC, C), J = projector(K, C);
  const cp = (X: V3) => worldU(K, X, C);
  // the body: leaning in toward the canvas to paint, back upright + proud (chest out) after the stroke
  const leanIn = 1 - ramp(f, 1002, 8);
  const nodK = A.nod * Math.sin(((f - 1022) / 6) * Math.PI);
  const lean = -0.2 * leanIn + 0.05 * A.proud;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  const B = bodyPts(pelvis, 0), lp = (Q: P2) => rotAbout(Q, pelvis, lean);
  const shR = lp(B.shR), shL = lp(B.shL);
  const hc0 = lp([B.head[0], B.head[1] + 0.02 * UM]);
  const hc: P2 = [hc0[0], hc0[1] + 0.02 * UM * nodK];
  const head: PtHead = { e: "intent", look: [-0.85, -0.45], lid: 0, tilt: -0.1 * leanIn + 0.12 * nodK };
  // ---- the brush arm (his RIGHT, screen-left): the tip ON paintTip() at 1000 ----
  const T = paintTip(), Tp = cp(T), zT = J.zOf(T);
  const brushAt = (Tc: P2, z: number): ArmX => {
    const d = norm([Tc[0] - shR[0], Tc[1] - shR[1]]), ha = Math.atan2(-d[1], -d[0]);
    return armOnto(J, shR, Tc, z, Q_TIP, ha, handP("grip", -1, false), [-1, 0.6, -0.2]);
  };
  // hover (985-993: a little measuring wiggle) -> THE STROKE (993-1001: an arc in from the upper right onto the nose) -> a flick away
  const st = cl01((f - 993) / 7);
  // (QA-B 19) the hover waits BELOW + right of the nose (the cheek / air: never on the portrait's eye); the flick goes DOWN + away
  const hov: P2 = [0.07 * UM, 0.06 * UM];
  const wig = f < 993 ? 0.012 * UM * Math.sin(f * 0.6) : 0;
  const arcK = 1 - sm(st);
  const flick = ramp(f, 1001, 3);
  const Tc: P2 = [Tp[0] + hov[0] * arcK + 0.06 * UM * flick + wig, Tp[1] + hov[1] * arcK * (1 - 0.6 * Math.sin(st * Math.PI)) + 0.07 * UM * flick];
  const strokeA = () => brushAt(Tc, zT + 0.02 * UM * arcK + 0.06 * UM * flick);
  // the tuck behind his ear (1003-1008): the fist up beside his head, the brush already in the ear's direction
  const a = PT_A, earB0: P2 = [hc[0] - 1.05 * a, hc[1] + 0.25 * a], earB1: P2 = [hc[0] - 0.78 * a, hc[1] - 0.85 * a];
  const earA = (): ArmX => {
    const d = norm([earB1[0] - earB0[0], earB1[1] - earB0[1]]), ha = Math.atan2(-d[1], -d[0]);
    // the fist centre so the brush segment matches the ear brush (butt at earB0 - ...); the tip lands on earB1
    return armOnto(J, shR, earB1, 0.03 * UM, Q_TIP, ha, handP("grip", -1, false), [-1, 0.5, -0.3]);
  };
  const presentA = (): ArmX => arm3(J, shR, [shR[0] - 0.36 * UM, shR[1] + 0.1 * UM, 0.12 * UM], [-1, 0.6, -0.2], handP("flat", -1, true), { ha: -1.25 });
  const RK: [number, () => ArmX][] = [[1001, strokeA], [1004, strokeA], [1008, earA], [1010, earA], [1018, presentA]];
  const armR = f < 1004 ? strokeA() : track(f, RK, mixArmS);
  const brush: PtS["brush"] = f >= 1009 ? "ear" : "hand";
  if (brush === "hand") {
    const wet = f >= 999 ? 1 : 0;
    armR.under = (p: Pen) => brushDraw(p, Q_BUTT, Q_TIP, wet);
    (armR as ArmX & { bw?: number }).bw = wet;
  }
  // the palette arm (his LEFT): held at his waist, a little lift on the proud beat
  const pal = (): ArmX => arm3(J, shL, [shL[0] + 0.12 * UM, shL[1] + 0.33 * UM - 0.04 * UM * A.proud, 0.16 * UM], [1, 0.5, -0.3], handP("rest", 1, true), { ha: 0.9 });
  const armL = pal();
  // ---- the face ----
  if (f >= 993 && f < 1001) { head.e = "intent"; head.look = [-0.9, -0.5]; }
  if (f >= 1001 && f < 1010) { head.e = "proud"; head.look = [-0.7, -0.3]; head.tilt += 0.05; }
  if (f >= 1010) { head.e = "smug"; head.look = [0.1, 0]; head.tilt += -0.04; }
  // (QA-B 19) the ear tuck passes BEHIND his head (the arm + brush under the head layer 1003-1016), never across his eye + beret
  const s: PtS = { lt, pelvis, lean, hc, head, armR, armL, brush, ph: Math.floor(f / 2) % 2, topR: !(f >= 1003 && f < 1016) };
  const pts: P2[] = [[hc[0] - 1.25 * a, hc[1] - 1.45 * a], [hc[0] + 1.35 * a, hc[1] + 1.1 * a], mU(-0.36, 0), mU(0.36, 0), mU(-0.34, 0.5), mU(0.34, 0.5)];
  for (const Ar of [armR, armL]) pts.push([Ar.E[0], Ar.E[1]], [Ar.W[0] - 0.2 * UM, Ar.W[1] - 0.2 * UM], [Ar.W[0] + 0.2 * UM, Ar.W[1] + 0.2 * UM]);
  pts.push([palmOf(armL)[0] + 0.28 * UM, palmOf(armL)[1] + 0.12 * UM]);
  let tip: V3 | null = null;
  if (brush === "hand") {
    const r = rotH(Q_TIP, armR.ha ?? 0), k = armR.hk ?? 1, Tq: P2 = [armR.W[0] + k * r[0], armR.W[1] + k * r[1]];
    pts.push(Tq);
    tip = J.world(J.un(Tq, f < 1004 ? zT + 0.02 * UM * arcK + 0.06 * UM * flick : 0.03 * UM));
  }
  return { K, J, s, bb: bbOf(pts, 0.06 * UM), tip };
};
const ptPlanAt = (id: number, t: number) => painterPlan(id, t, camOf(id, F(t)).C, -2.3);
export const painterHeadW = (id: number, t: number): V3 => { const P = ptPlanAt(id, t); return unitW(P.K, P.s.hc); };
/** the painter's hand (world): R = the brush / presenting hand (screen-left), L = the palette hand */
export const painterHandW = (id: number, t: number, side: "R" | "L"): V3 => {
  const P = ptPlanAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return P.J.world(P.J.un(palmOf(A), A.W[2]));
};
/** the brush tip (world; on paintTip() at 1000); null once the brush is behind his ear */
export const brushTipW = (id: number, t: number): V3 | null => (id === 7 ? ptPlanAt(id, t).tip : null);
export const painterCards = (out: Place[], id: number, t: number, B: CamB, C: V3, lt: number) => {
  const P = painterPlan(id, t, C, lt), s = P.s;
  const st = { ...s, armR: { ...armKey(s.armR), bw: (s.armR as ArmX & { bw?: number }).bw }, armL: armKey(s.armL) };
  windowed(out, B, `painter|${fkey(st)}`, P.K, P.bb, (p) => painterBody(p, s), { shadow: false });
};
void STUDIO;
