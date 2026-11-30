// OWNER: agent c (cast + fx). Every CHARACTER card for "The Door Did It" (Canvas2D cards, ink outlines; drawings in
// cast_kit.ts, cast_bean.ts (asleep's BEAN, reused + extended) and new cast_*.ts files). All pure functions of (id, t)
// keyed off story.ts state functions (hookAt, editAt, peakAt, labAt, turnAt, ED_STOPS). Expressions land 0-3 frames
// before their word. One feeling per line; BEAN's MEME face ONLY in shot 3 (peakAt.meme; fully on by 637).
// LEAD PLACEHOLDER: shot 5 already uses the REAL asleep BEAN ("game" mode, sitting on the rug); everything else is a
// labelled blob at the contract positions. Replace the drawings + logic; KEEP the exports. Effect cards (thought bubbles,
// poofs, ✓ / ✗, SNIP!, the spoon ghost ...) belong to fx.ts (also yours).
// CARDS: BEAN = body card + a sharper head card 1 cm in front (as asleep). Keys start "bean" (world.ts never near-culls
// them). Yaw FIXED 0 in shots 1 + 5; in shot 3 yaw +PI/2 (he faces +x: into the cupboard = the camera).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, hh, lidAt, q, prepStage, blob } from "../bridge/cast";
import { Expr } from "./cast_kit";
import { HOUSE, EDIT, LAB, ROOM, V3, FPS, SHOTS, camAt, BEAN_WALK_Z, BEAN_K_L, BEAN_SIT_L, ED_STOPS, SCI_L, LANE_X, LANE_Z0, hookAt, peakAt, labAt, turnAt, laneAz, laneBz, editAt } from "./story";
import { BeanS, drawBeanBody, drawBeanHead, headOf } from "./cast_bean";
import { Who, Pose, RigS, rigHead, drawRigBody, drawRigHead } from "./cast_door";
import { EdPose, drawEditor } from "./cast_editor";
import { SciPose, drawSci } from "./cast_sci";
import { W, BEAT, clamp01 } from "./story";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (kid). Shot 1: MARCHING along the hall (soles beanAt: x from story hookAt.x, z BEAN_WALK_Z; head centre ~1.28),
 *  stopping blank in the kitchen doorway. Shot 3: standing in the kitchen (BEAN_K, yaw +PI/2). Shot 5: SITTING on the
 *  living-room rug gaming (BEAN_SIT; head centre ~0.82). */
export const BEAN_SC = 0.95;
export const BEAN_K: V3 = at(HOUSE, ...BEAN_K_L);
export const BEAN_SIT: V3 = at(ROOM, ...BEAN_SIT_L);
export const BEAN_YAW = (id: number) => (id === 3 ? Math.PI / 2 : 0);
export const beanAt = (id: number, t: number): V3 => (id === 1 ? at(HOUSE, hookAt(id, t).x, 0, BEAN_WALK_Z) : id === 3 ? BEAN_K : BEAN_SIT);
/** the EDITOR (shot 2): a little film editor (headphones round the neck, rolled sleeves, a grease pencil behind the ear)
 *  on a rolling chair, scooting between story ED_STOPS (10-frame zooms ending on each stop's frame) */
export const EDITOR_SC = 0.75;
export const editorAt = (id: number, t: number): V3 => {
  const f = t * FPS;
  let p: V3 = at(EDIT, ED_STOPS[0][1], 0, ED_STOPS[0][2]);
  for (let i = 1; i < ED_STOPS.length; i++) {
    const [f1, x, z] = ED_STOPS[i], [, x0, z0] = ED_STOPS[i - 1], u = Math.max(0, Math.min(1, (f - (f1 - 10)) / 10));
    if (u > 0) p = at(EDIT, x0 + (x - x0) * u, 0, z0 + (z - z0) * u);
  }
  void id;
  return p;
};
/** the SCIENTISTS (shot 4, soles == LAB + story SCI_L): two GENERIC cartoon scientists (lab coats, goggles, clipboard,
 *  stopwatch) */
export const SCI_SC = 0.8;
export const SCI_AT: V3[] = SCI_L.map((p) => at(LAB, ...p));
/** the LAB BEANS (shot 4): i = 0 lane A (no door), 1 lane B (the door); soles on the lane centre at story laneAz / laneBz */
export const LBEAN_SC = 0.5;
export const labBeanAt = (id: number, t: number, i: number): V3 => {
  const L = labAt(id, t);
  return at(LAB, LANE_X[i], 0, i === 0 ? laneAz(L.walkA) : laneBz(L.walkB));
};
/** the head centre of a character at (id, t) (for fx placement: thought bubbles sit ~0.35 m above): "bean" | "editor" |
 *  "sci0" | "sci1" | "lab0" | "lab1" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "editor") return at(editorAt(id, t), 0, 0.95, 0);
  if (who.startsWith("sci")) return at(SCI_AT[Number(who.slice(3)) || 0], 0, Number(who.slice(3)) ? 0.88 : 1.38, 0);
  if (who.startsWith("lab")) return at(labBeanAt(id, t, Number(who.slice(3)) || 0), 0, 0.68, 0);
  const b = beanAt(id, t);
  return id === 5 ? at(b, 0, 0.82, 0) : at(b, 0, 1.28, 0);
};
/** a hand point for fx / props (BEAN's controller in shot 5, his empty hands in shot 3, the editor's hand) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "editor") return at(editorAt(id, t), 0.3, 0.75, 0.05);
  const b = beanAt(id, t);
  return id === 5 ? at(b, 0.05, 0.5, 0.08) : id === 3 ? at(b, 0.12, 0.85, 0) : at(b, 0.25, 0.8, 0.05);
};

// ---------------- the real BEAN rig (shot 5: sitting on the rug, gaming: asleep's "game" mode) ----------------
const BU = SU * BEAN_SC;
const HEAD_S = 0.62, HEAD_CY = 640; // the head card: scale + the design y its head centre lands on
const beanW = (O: V3, P: [number, number]): V3 => [O[0] + (P[0] - 300) * BU, O[1] + (975 - P[1]) * BU, O[2]];
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final (textures <= 2048) */
const tierOf = (id: number, t: number, cam: CamInfo, P: V3, cardH: number, cap = 2048): [number, number, number] => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, F(t)))), th = Math.tan((c.fov * Math.PI) / 360);
  const d = Math.max(0.2, Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z)), px = (cardH / (2 * d * th)) * 2560;
  const h = Math.min(cap, px < 330 ? 400 : px < 700 ? 800 : px < 1150 ? 1280 : 2048);
  return [Math.round(h * 0.6), h, h / 1000];
};
const view = (k0: number, A0: V3, S: number, O: V3, fn: (p: Pen) => void) => (p: Pen) => {
  const s1 = SU * S, r = k0 / s1, X0 = 300 + (A0[0] - O[0]) / s1, Y0 = 975 - (A0[1] - O[1]) / s1, g = p.g;
  g.save(); g.translate(X0 - 300 * r, Y0 - 975 * r); g.scale(r, r); fn(p); g.restore();
};
/** the head card's view: the head point H (bean units) lands on the card's (300, HEAD_CY); char scale sc, card scale S */
const headView = (sc: number, S: number, H: [number, number], fn: (p: Pen) => void) => (p: Pen) => {
  const r = sc / S, g = p.g;
  g.save(); g.translate(300 - H[0] * r, HEAD_CY - H[1] * r); g.scale(r, r); fn(p); g.restore();
};

// ---------------- the casting: which drawing, when ----------------
const fr = (s: number) => Math.round(s * FPS);
const lerpN = (a: number, b: number, u: number) => a + (b - a) * u;
/** is the editor scooting between two stops at frame f (the 10-frame zooms of editorAt)? */
const scooting = (f: number) => { for (let i = 1; i < ED_STOPS.length; i++) { const u = (f - (ED_STOPS[i][0] - 10)) / 10; if (u > 0.02 && u < 0.98) return true; } return false; };
const editorPose = (f: number, E: ReturnType<typeof editAt>): { pose: EdPose; k: number; ph: number; e: Expr } => {
  const ph2 = Math.floor(f / 3) % 2;
  if (scooting(f)) return { pose: "zoom", k: 0, ph: ph2, e: "wheee" };
  if (f < fr(W.doesnt) - 3) return { pose: "idle", k: 0, ph: ph2, e: "hum" };
  if (f < fr(W.day) + 8) return { pose: "nope", k: 0, ph: Math.floor(f / 4) % 2, e: "tsk" };
  if (f < fr(W.one) - 3) return { pose: "idle", k: 0, ph: ph2, e: "hum" };
  if (f < 204) return { pose: "proud", k: 0, ph: Math.floor(f / 5) % 2, e: "beam" };
  if (f < fr(W.scenes) - 1) return { pose: "snip", k: Math.round(E.snip * 2), ph: ph2, e: "strain" };
  if (f < 262) return { pose: "look", k: 0, ph: Math.floor(f / 5) % 2, e: "lookup" };
  if (f < 370) return { pose: "point", k: 0, ph: (f >= BEAT.clap - 2 && f < BEAT.clap + 3) || (f >= BEAT.clap2 - 2 && f < BEAT.clap2 + 3) ? 1 : 0, e: "smug" };
  if (f < fr(W.so) - 2) return { pose: "idle", k: 0, ph: ph2, e: "hum" };
  if (f < BEAT.hits - 5) return { pose: "slam", k: 0, ph: Math.floor(f / 2) % 2, e: "determined" };
  if (E.press > 0.05) return { pose: "slam", k: 4, ph: 0, e: "determined" };
  if (f < BEAT.hits + 28) return { pose: "idle", k: 0, ph: ph2, e: "calm" };
  if (f < 468) return { pose: "mouse", k: Math.max(0, Math.min(4, Math.round(Math.sin(E.cursor * 6) * 2 + 2))), ph: 0, e: "intent" };
  if (f < 500) return { pose: "look", k: 0, ph: Math.floor(f / 5) % 2, e: "lookup" };
  return { pose: "wave", k: 0, ph: Math.floor(f / 4) % 2, e: "calm" };
};
const sciPose = (f: number, i: number, L: ReturnType<typeof labAt>): { pose: SciPose; k: number; ph: number } => {
  const d = i * 2, g = f - d, ph = Math.floor(f / 3) % 2;
  if (g >= BEAT.popB + 16) return { pose: "scribble", k: 0, ph };
  if (g >= BEAT.popB + 2) return { pose: "gasp", k: 0, ph };
  if (g >= BEAT.tested - 2 && g < BEAT.tested + 14) return { pose: "click", k: g >= BEAT.tested && g < BEAT.tested + 4 ? 1 : 0, ph };
  if (g >= BEAT.gotA - 2 && g < BEAT.gotA + 22) return { pose: "nod", k: 0, ph: Math.floor(f / 4) % 2 };
  if (L.drop > 0.04 && g < BEAT.drop + 8) return { pose: "look", k: 0, ph };
  if ((L.tape > 0.1 && g < BEAT.walkA + 30) || (g >= BEAT.drop + 8 && g < BEAT.popB + 2)) return { pose: "lean", k: i === 0 ? 1 : -1, ph };
  return { pose: "watch", k: 0, ph };
};
const labPose = (id: number, f: number, i: number, L: ReturnType<typeof labAt>): { pose: Pose; ph: number; k: number } => {
  const ph = Math.floor(f / 3) % 2;
  if (i === 0) {
    if (L.gotA > 0.6) return { pose: "proud", ph: Math.floor(f / 5) % 2, k: 0 };
    if (L.gotA > 0.35) return { pose: "turn", ph: 0, k: 0 };
    if (L.gotA > 0.05) return { pose: "back", ph: 0, k: 1 }; // reaching for the spoon
    return { pose: "back", ph: L.walkA > 0 && L.walkA < 1 ? ph : 0, k: 0 };
  }
  if (f >= BEAT.popB + 9) return { pose: "blank", ph: 0, k: 0 };
  if (f >= BEAT.popB + 6) return { pose: "turn", ph: 0, k: 0 };
  return { pose: "back", ph: L.walkB > 0 && L.walkB < 1 ? ph : 0, k: 0 };
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t);
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; size?: [number, number, number] } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale) });
  /** a rig (BEAN or a lab bean): body card + a sharper head card 1 cm in front */
  const rig = (who: Who, key: string, s: RigS, O: V3, sc: number, yaw: number, headCap = 2048) => {
    const bk = `${key}|${fkey(s)}`, H = rigHead(s), BUs = SU * sc, a = yaw ? 1 : 0;
    push(`${key}B|${bk}`, (p) => drawRigBody(p, s), O, sc, { yaw });
    const hy = O[1] + (975 - H[1]) * BUs, off = (H[0] - 300) * BUs;
    const HW: V3 = a ? [O[0], hy, O[2] - off] : [O[0] + off, hy, O[2]];
    const hOff = (975 - HEAD_CY) * SU * HEAD_S;
    const HO: V3 = a ? [HW[0] + 0.01, HW[1] - hOff, HW[2]] : [HW[0], HW[1] - hOff, HW[2] + 0.01];
    push(`${key}H|${bk}`, headView(sc, HEAD_S, H, (p) => drawRigHead(p, s)), HO, HEAD_S, { yaw, size: tierOf(id, t, cam, HW, 1.34 * 0.8, headCap) });
    void who;
  };
  const rs = (who: Who, pose: Pose, o: Partial<RigS> = {}): RigS => ({ who, pose, ph: 0, step: 0, light: lt, lid: 0, shift: 0, k: 0, ...o });
  if (id === 1) {
    const h = hookAt(id, t), O = beanAt(id, t), lid = blinkAt(t, 1);
    if (h.moving > 0.55) {
      const st = Math.floor(h.step * 8) / 8;
      rig("bean", "bean", rs("bean", "march", { step: st }), at(O, 0, 0.012 * Math.abs(Math.sin(st * Math.PI * 4)), 0), BEAN_SC, 0);
    } else if (h.moving > 0.02) rig("bean", "bean", rs("bean", "skid", { ph: Math.floor(f / 2) % 2 }), O, BEAN_SC, 0);
    else {
      const sinceStop = f - (BEAT.stop + 1);
      const sh = sinceStop < 3 ? 0.55 : 0;
      if (h.huh > 0.3) rig("bean", "bean", rs("bean", "huh", { ph: Math.floor(f / 5) % 2, shift: 0, lid: 0 }), O, BEAN_SC, 0);
      else rig("bean", "bean", rs("bean", "blank", { shift: sh, lid }), O, BEAN_SC, 0);
    }
    blob(out, O[0], 0, BEAN_WALK_Z, 0.7, 1);
  } else if (id === 2) {
    const E = editAt(id, t), P = editorPose(f, E), O = editorAt(id, t), lid = blinkAt(t, 2);
    const key = `editor|${P.pose}|${P.ph}|${P.k}|${P.e}|${lid}`;
    push(key, (p) => drawEditor(p, { pose: P.pose, ph: P.ph, k: P.k, light: lt, lid, e: P.e }), O, EDITOR_SC);
    blob(out, O[0], 0, O[2], 0.9, 1);
  } else if (id === 3) {
    const k = peakAt(id, t), lid = blinkAt(t, 3);
    const lean = clamp01((f - BEAT.cut - 15) / 70) * 0.035, kick = f >= BEAT.peakFace ? 0.055 * Math.exp(-(f - BEAT.peakFace) / 5) : 0;
    const sc = BEAN_SC * (1 + lean + kick);
    if (k.meme > 0.5) rig("bean", "bean", rs("bean", "meme", { ph: k.buzz >= 0.5 ? 1 : 0 }), BEAN_K, sc, BEAN_YAW(3));
    else if (k.hands > 0.5) rig("bean", "bean", rs("bean", "hands", { lid: k.hands > 0.95 ? lid : 0, k: 1 }), BEAN_K, sc, BEAN_YAW(3));
    else rig("bean", "bean", rs("bean", "blank", { lid }), BEAN_K, sc, BEAN_YAW(3));
    blob(out, BEAN_K[0], 0, BEAN_K[2], 0.8, 1);
  } else if (id === 4) {
    const L = labAt(id, t);
    SCI_AT.forEach((P, i) => {
      const S = sciPose(f, i, L), lid = blinkAt(t, 10 + i);
      push(`sci${i}|${S.pose}|${S.ph}|${S.k}|${lid}`, (p) => drawSci(p, { who: i as 0 | 1, pose: S.pose, ph: S.ph, k: S.k, light: lt, lid }), P, SCI_SC);
      blob(out, P[0], 0, P[2], 0.8, 1);
    });
    for (let i = 0; i < 2; i++) {
      const S = labPose(id, f, i, L), O = labBeanAt(id, t, i), who: Who = i === 0 ? "l1" : "l2";
      rig(who, `lab${i}`, rs(who, S.pose, { ph: S.ph, k: S.k, lid: S.pose === "blank" ? blinkAt(t, 20 + i) : 0 }), at(O, 0, 0.012 * (S.ph && S.pose === "back" ? 1 : 0), 0), LBEAN_SC, 0, 1280);
      blob(out, O[0], 0, O[2], 0.45, 1);
    }
  } else if (id === 5) {
    const T = turnAt(id, t);
    const popped = T.pop > 0.5, stare = T.stare > 0.5, side = T.side > 0.5;
    const e: Expr = side ? "glare" : stare ? "suspect" : popped ? "puzzled" : "gamer";
    const look: [number, number] = side ? [1, 0.05] : stare ? [0.1, 1] : popped ? [1, 0.1] : [1, 0.1];
    const calm = popped || stare || side;
    const s: BeanS = { mode: "game", face: { e, look }, lid: calm ? (side ? 0 : blinkAt(t, 3)) : blinkAt(t, 3), light: lt, ph: calm ? 0 : Math.floor(f / 3) % 2, foot: [0, 0], shift: side ? 0.55 : 0 };
    const O = BEAN_SIT, bk = fkey(s), H = headOf(s);
    push(`beanB|${bk}`, (p) => drawBeanBody(p, s), O, BEAN_SC, { yaw: 0 });
    const HW = beanW(O, H), HO: V3 = [HW[0], HW[1] - (975 - 640) * SU * 0.5, O[2] + 0.01];
    push(`beanH|${bk}`, view(BU, O, 0.5, HO, (p) => drawBeanHead(p, s)), HO, 0.5, { yaw: 0, size: tierOf(id, t, cam, HW, 1.0) });
    blob(out, BEAN_SIT[0] + 0.05, 0, BEAN_SIT[2] + 0.05, 1.1, 1);
  }
  void hh; void lerpN; void LANE_Z0;
  return out;
};
