// OWNER: cast agent. Every CHARACTER card for "Tiny Bomb" (Canvas2D cards, ink outlines; drawings in cast_kit.ts,
// cast_bean.ts, cast_onion.ts, cast_folk.ts, cast_critters.ts). All pure functions of (id, t) keyed off story.ts state
// functions (hookAt, cellAt, boomAt, eyeAt, fieldAt, endAt). Expressions land 0-3 frames before their word. One
// feeling per line; BEAN's MEME face ONLY in shot 3 (the peak, boomAt.pop; fully on by 421).
// CARDS:
//   BEAN = two yaw-0 cards: a BODY card (scale 0.78, origin 0.8 m up: torso, apron "CHEF", arms, knife, the launched
//     toque) at z BEAN_K and a sharper HEAD card (scale 0.52) 1 cm in front (z BEAN_EYE_AT): both draw in shared bean units
//     (1 unit = SU * BEAN_SC m). The head is SOLVED from BEAN_EYE_L: his right eye's pupil (look 0) sits exactly on
//     BEAN_EYE_AT whenever his eyes are open in 512-522 (the push into his eye); the cast never tilts his head in shot 3.
//   ONIONS: hero (kitchen) card 0.22 with the bulb (r 0.075) centred on ONION_AT (the tick wobble = card roll, no redraw);
//     halves; the basket onions (fixed 480 x 800 canvases: shared); the garden sleepers (fixed size, shared by mood).
//   ENZYME + SULFUR (FOLK_SC), the SWIRL (one card at MIX_AT for mix > 0.5); the GAS (GAS_SC in shot 3, yaw 0 so its
//   poke fingers project exactly onto BEAN's eyes; ~1 m wide outside the eye window in shot 4); the NERVES (NERVE_SC);
//   the RABBIT (RABBIT_SC, on the path in front of the bed, facing right).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage, blob } from "../bridge/cast";
import { KITCHEN, EYE, V3, ONION_L, BEAN_EYE_L, FPS, W, SHOTS, BEAT, smooth, clamp01, camAt, hookAt, cellAt, boomAt, eyeAt, fieldAt, endAt } from "./story";
import { ENZ_HOME, SUL_HOME, MIX_AT, WALL } from "./cell";
import { WINDOW_AT } from "./eyeroom";
import { BASKET_AT, BED, BULBS } from "./sets";
import { PANIC_AT, VALVE_AT, floodY } from "./props";
import { P2, FaceS } from "./cast_kit";
import { BeanS, BeanMode, drawBeanBody, drawBeanHead, B_A, palmOf } from "./cast_bean";
import { heroOnion, halfOnion, littleOnion, fieldOnion, OnionMode, LittleMode, FieldMode } from "./cast_onion";
import { drawEnzyme, drawSulfur, drawSwirl, FolkS, FolkPose, drawNerve, NerveS, NerveMode, ENZ_HEAD, SUL_HEAD, NERVE_HEAD } from "./cast_folk";
import { drawGas, GasS, GasMode, drawRabbit, RabbitS, RabbitMode, RAB_HEAD } from "./cast_critters";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const F = (t: number) => Math.round(t * FPS);
const T = (f: number) => f / FPS;
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const sm = (f: number, f0: number, f1: number) => smooth((f - f0) / Math.max(1, f1 - f0));

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (kid; STANDS behind the counter, soles BEAN_K, card yaw FIXED 0 facing +z; head centre ~1.37, the counter hides
 *  him below the chest). His RIGHT eye (screen left) pupil is drawn at BEAN_EYE_AT (== story BEAN_EYE_L: fx's iris card +
 *  portal 2 sit on it) whenever his eyes are open and looking ahead. */
export const BEAN_SC = 0.95;
export const BEAN_K: V3 = at(KITCHEN, 0, 0, -0.6);
export const BEAN_EYE_AT: V3 = at(KITCHEN, ...BEAN_EYE_L);
/** the hero ONION on the board (bulb centre == KITCHEN + story ONION_L): shot 1 whole (ticking, fuse), shot 3 two HALVES
 *  (HALF_DX either side), shot 6 a fresh whole onion (hidden while endAt.pov: the camera IS it) that raises the WHITE
 *  FLAG at the end */
export const ONION_AT: V3 = at(KITCHEN, ...ONION_L);
export const ONION_SC = 0.12, HALF_DX = 0.07;
/** the little onions in the basket (bulb centres when they pop up to SCREAM in shot 6; in shots 1 + 3 they peek over
 *  the rim 4.5 cm lower) */
export const BASKET_ONIONS: V3[] = [at(BASKET_AT, -0.08, 0.1, 0.02), at(BASKET_AT, 0.0, 0.12, -0.03), at(BASKET_AT, 0.08, 0.1, 0.03)];
/** the cell folk: the ENZYME (left flat) + the SULFUR guy (right flat): soles at (id,t). From "they never meet" they
 *  stand at the dividing wall (just in front of its side faces, near the cut face so the cameras see them), stay there
 *  through the blade + the crack, run at each other through the gap (run) and crash + swirl at MIX_AT (mix) */
export const FOLK_SC = 0.55;
const ENZ_WALL: V3 = [MIX_AT[0] + WALL.x0 - 0.22, 0, MIX_AT[2] + 0.4], SUL_WALL: V3 = [MIX_AT[0] + WALL.x1 + 0.22, 0, MIX_AT[2] + 0.4];
const wallK = (t: number) => smooth((t - (W.they - 0.1)) / 0.3);
export const enzAt = (id: number, t: number): V3 => { const c = cellAt(id, t); return lerp3(lerp3(ENZ_HOME, ENZ_WALL, id === 2 ? wallK(t) : 0), at(MIX_AT, -0.2 * (1 - c.mix), 0, 0), c.run); };
export const sulAt = (id: number, t: number): V3 => { const c = cellAt(id, t); return lerp3(lerp3(SUL_HOME, SUL_WALL, id === 2 ? wallK(t) : 0), at(MIX_AT, 0.2 * (1 - c.mix), 0, 0), c.run); };
/** the GAS: a sneaky little tear-gas cloud character (cloud centre at (id,t)). Shot 3: rises off the halves (462-483),
 *  tiptoes up BEAN's face (484-512) to sit on his nose, pokes both eyes (boomAt.poke 523); shot 4: OUTSIDE the eye window
 *  squashing its face on the glass, then hosed away up + right (eyeAt.wash); null when absent */
export const GAS_SC = 0.16;
const GAS_R = 200; // the cloud radius in gas-card design units (r = 0.069 m at GAS_SC)
const U = SU * BEAN_SC;
const EX = 300 + (BEAN_EYE_AT[0] - BEAN_K[0]) / U, EY = 975 - (BEAN_EYE_AT[1] - BEAN_K[1]) / U;
/** BEAN's head centre in bean units, solved so the right eye's pupil (round/wide eyes, look 0) lands on BEAN_EYE_AT */
const B_HEAD: P2 = [EX + 0.37 * B_A, EY + 0.05 * B_A + B_A / 50];
const beanW = (P: P2, z = BEAN_K[2]): V3 => [BEAN_K[0] + (P[0] - 300) * U, BEAN_K[1] + (975 - P[1]) * U, z];
const HEAD_W = beanW(B_HEAD, BEAN_EYE_AT[2]);
const LEFT_EYE_W: V3 = [BEAN_EYE_AT[0] + 2 * 0.37 * B_A * U, BEAN_EYE_AT[1], BEAN_EYE_AT[2]];
const gas3 = (f: number): V3 => {
  const A = at(ONION_AT, 0, 0.03, 0.03), B = at(ONION_AT, -0.01, 0.17, 0.02), C = at(HEAD_W, 0.02, -0.26, 0.17), D = at(HEAD_W, 0.0, -0.09, 0.15), E = at(HEAD_W, 0.0, -0.1, 0.14);
  if (f < 483) return lerp3(A, B, sm(f, 462, 483));
  if (f < 498) { const u = sm(f, 483, 498); const p = lerp3(B, C, u); return [p[0], p[1] + 0.04 * Math.sin(Math.PI * u), p[2]]; }
  if (f < 512) { const u = sm(f, 498, 512); const p = lerp3(C, D, u); return [p[0] + 0.006 * Math.sin(f * 1.6), p[1], p[2]]; }
  if (f < 527) return lerp3(D, E, sm(f, 512, 520));
  // (cam) after the poke it drops off his face (527-536) so the portal 2 dive into his eye is clear (out of frame by ~533)
  const k = sm(f, 527, 536); return [E[0] + 0.06 * k, E[1] - 0.34 * k * k, E[2]];
};
export const gasAt = (id: number, t: number): V3 | null => {
  const f = F(t);
  if (id === 3) return f >= 462 && f < 537 ? gas3(f) : null;
  if (id === 4) { const w = eyeAt(id, t).wash; if (w >= 0.999) return null; return at(WINDOW_AT, 0.08 + 1.1 * w * w, -0.05 + 0.75 * w * w, -0.08 - 0.45 * w); }
  return null;
};
/** the NERVE guys (eye room): soles behind the sensor desk, facing +z; ZAPPED (eyeAt.sting), frozen (alarm), panic
 *  (scurry in tight loops behind the desk); the CHIEF (i 0) runs round the desk's right end to the PANIC console and
 *  stands at PANIC_AT's left on 596-612 (slam 602); nerve 1 runs round the left end to the TEAR DUCT valve (at it from
 *  620, spins it 625); then all three float on the flood in rubber rings (soles = floodY - 0.37) and cheer */
export const NERVES: V3[] = [at(EYE, -0.6, 0, -1.6), at(EYE, 0, 0, -1.65), at(EYE, 0.6, 0, -1.6)];
export const NERVE_SC = 0.6;
const CHIEF_AT: V3 = [PANIC_AT[0] - 0.42, 0, PANIC_AT[2] + 0.25], VALVER_AT: V3 = [VALVE_AT[0] + 0.27, 0, VALVE_AT[2] + 0.08];
const route = (pts: V3[], u: number): V3 => { const n = pts.length - 1, k = Math.min(n - 1, Math.floor(clamp01(u) * n)); return lerp3(pts[k], pts[k + 1], clamp01(u) * n - k); };
const nerveGround = (id: number, t: number, i: number): V3 => {
  const f = F(t), e = eyeAt(id, t), p = NERVES[i];
  const loop = (c: V3, k: number): V3 => { const a = t * 7 + i * 2.1; return [c[0] + 0.3 * k * Math.cos(a), 0, c[2] + 0.12 * k * Math.sin(a)]; };
  const pan = smooth(e.panic * 2) * (1 - e.flood);
  if (i === 0) {
    const r = [p, [p[0], 0, -1.78], at(EYE, 1.32, 0, -1.78), at(EYE, 1.32, 0, -0.95), at(EYE, 0.95, 0, -0.95), CHIEF_AT] as V3[]; // (qa2) round the console's corner, not through it
    if (f < 586) return loop(p, pan);
    if (f < 596) return route(r, sm(f, 586, 596));
    return f < 612 ? CHIEF_AT : loop(CHIEF_AT, smooth((f - 612) / 6) * 0.6 * (1 - e.flood));
  }
  if (i === 1) {
    const r = [p, [p[0], 0, -1.8], at(EYE, -1.4, 0, -1.8), at(EYE, -1.45, 0, -0.9), VALVER_AT] as V3[]; // (qa2) waypoints in EYE space (were raw local: the nerve flew off-set)
    if (f < 606) return loop(p, pan);
    if (f < 620) return route(r, sm(f, 606, 620));
    return VALVER_AT;
  }
  return loop(p, pan);
};
export const nerveAt = (id: number, t: number, i: number): V3 => {
  const g = nerveGround(id, t, i), y = Math.max(0, floodY(id, t) - EYE[1] - 0.37);
  return [g[0], EYE[1] + y + (y > 0 ? 0.015 * Math.sin(t * 3 + i * 2) : 0), g[2]];
};
/** the garden: the onions in the bed (sets BULBS; [0] = the HERO) + the RABBIT (soles on the path in front of the bed:
 *  hops in from RABBIT_FROM, stops just left of + in front of the hero (RABBIT_AT: sits up, digs, CHOMPs the hero's top),
 *  then flees on its hind legs to RABBIT_TO) */
export const FIELD_SC = 0.2, RABBIT_SC = 0.42;
export const HERO_AT: V3 = BULBS[0];
export const RABBIT_FROM: V3 = at(HERO_AT, -2.4, -HERO_AT[1], 0.25), RABBIT_AT: V3 = at(HERO_AT, -0.2, -HERO_AT[1], 0.18), RABBIT_TO: V3 = at(HERO_AT, 2.8, -HERO_AT[1], 0.4);
export const rabbitAt = (id: number, t: number): V3 | null => {
  const s = fieldAt(id, t), f = F(t);
  if (s.rabbit <= 0.001) return null;
  const moving = s.rabbit < 0.999 || s.flee > 0.001;
  const hop = moving ? Math.abs(Math.sin((Math.PI * f) / 8)) * (s.flee > 0 ? 0.03 : 0.07) : 0;
  const p = s.flee > 0 ? lerp3(RABBIT_AT, RABBIT_TO, s.flee) : lerp3(RABBIT_FROM, RABBIT_AT, s.rabbit);
  return [p[0], p[1] + hop, p[2]];
};
const rabbitMode = (id: number, t: number): RabbitMode => {
  const s = fieldAt(id, t), f = F(t);
  if (s.cry > 0.5) return "cry";
  if (s.chomp > 0.5) return "chomp";
  if (s.rabbit < 0.999) return "hop";
  return f < F(W.trying) + 4 ? "sniff" : "dig";
};
/** the head centre of a character at (id, t) (for fx placement): "bean" | "onion" | "enzyme" | "sulfur" | "gas" | "hero"
 *  | "rabbit" | "nerve0".."nerve2" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "onion") return ONION_AT;
  if (who === "enzyme") { const P = enzAt(id, t); return [P[0], P[1] + (975 - ENZ_HEAD[1]) * SU * FOLK_SC, P[2]]; }
  if (who === "sulfur") { const P = sulAt(id, t); return [P[0], P[1] + (975 - SUL_HEAD[1]) * SU * FOLK_SC, P[2]]; }
  if (who === "gas") return gasAt(id, t) ?? ONION_AT;
  if (who === "hero") return HERO_AT;
  if (who === "rabbit") { const r = rabbitAt(id, t) ?? RABBIT_AT, h = RAB_HEAD[rabbitMode(id, t)], k = SU * RABBIT_SC; return [r[0] + h[0] * k, r[1] - h[1] * k, r[2]]; }
  if (who.startsWith("nerve")) { const P = nerveAt(id, t, Number(who.slice(5)) || 0); return [P[0], P[1] + (975 - NERVE_HEAD[1]) * SU * NERVE_SC, P[2]]; }
  return HEAD_W;
};

// ---------------- BEAN rig ----------------
const beanRig = (id: number, t: number, light: number): BeanS | null => {
  const f = F(t);
  if (id === 1) {
    const H = hookAt(id, t), kn = clamp01((H.knife - 0.65) / 0.35);
    if (H.gulp > 0.5) return { mode: "gulp", face: { e: "uhoh", look: [0.1, 0.75], shake: f < BEAT.bomb + 12 ? Math.floor(f / 2) % 2 : 0 }, lid: 0, light, head: B_HEAD, knife: q(kn, 20) };
    return { mode: "wary", face: { e: "suspect", look: [0.15, 0.8] }, lid: 0, light, head: B_HEAD, knife: q(kn, 20) };
  }
  if (id === 3) {
    const B = boomAt(id, t);
    if (B.settle < 0.5) return { mode: "meme", face: { e: "blast", k: 1.25, shake: f % 2 }, lid: 0, light, head: B_HEAD, buzz: f % 2, toque: false };
    let mode: BeanMode = "stunned", fe: FaceS = { e: "dazed" }, lid = 0;
    if (B.sting > 0.5 && f >= BEAT.poke + 4) { mode = "sting"; fe = { e: "sting", shake: Math.floor(f / 3) % 2 }; }
    else if (B.poke > 0.5) { mode = "ow"; fe = { e: "owch", k: 1, shake: f % 2 }; }
    else if (f >= BEAT.up) { mode = "uhoh"; fe = { e: "uhoh", look: [0, 0], shake: Math.floor(f / 3) % 2 }; }
    else if (f >= F(W.that)) { mode = "cross"; fe = { e: "cross", cross: true }; }
    else lid = q(lidAt(t, 7, [T(445), T(462)]), 2);
    return { mode, face: fe, lid, light, head: B_HEAD, toque: false };
  }
  if (id === 6) {
    const E = endAt(id, t);
    if (E.lights < 0.5) {
      const glint = clamp01((f - (BEAT.monster - 3)) / 3) * (1 - clamp01((f - (BEAT.monster + 9)) / 8));
      return { mode: "monster", face: { e: "monster", look: [0, 0.6] }, lid: 0, light, head: B_HEAD, under: q(0.8 + 0.2 * E.monster, 10), glint: q(glint, 6) };
    }
    if (E.sniff > 0.5) return { mode: "sniff", face: { e: "sobbing", shake: Math.floor(f / 3) % 2 }, lid: 0, light, head: B_HEAD }; // (qa2) still SOBBING behind the tissue
    return { mode: "sob", face: { e: "sobbing", shake: Math.floor(f / 3) % 2 }, lid: 0, light, head: B_HEAD };
  }
  return null;
};
// card scales of the drawings (design units -> metres via SU * scale)
const BODY_S = 0.78, HEAD_S = 0.52, ONION_CARD = 0.22, LITTLE_CARD = 0.15, FIELD_CARD = FIELD_SC;
const BODY_O: V3 = [BEAN_K[0], 0.8, BEAN_K[2]];
const HEAD_O: V3 = [HEAD_W[0], HEAD_W[1] - (975 - 650) * SU * HEAD_S, BEAN_EYE_AT[2]];
const OR = 158, OCY = 700; // the kitchen onion's bulb radius + centre (design units) on its card (r 0.075 m)
/** a hand point for fx / props: "bean" = his knife hand (palm), "onion" = the shot-6 onion's flag hand */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "onion") { const fl = smooth(endAt(id, t).flag), k = SU * ONION_CARD; return at(ONION_AT, OR * k * (0.95 - 0.2 * fl), -OR * k * (0.2 - 1.2 * fl), 0.01); } // (qa2) matches the new flag arm
  const s = beanRig(id, t, -2.3);
  if (!s) return beanW([300, 600]);
  const kn = s.knife ?? 1;
  const P: P2 = s.mode === "wary" || s.mode === "gulp" ? palmOf([128, 420], [150, 300 - 70 * kn], -0.15) : s.mode === "meme" ? palmOf([112, 360], [84, 200], -0.3)
    : s.mode === "monster" ? palmOf([140, 300], [200, 150], -0.1) : s.mode === "ow" || s.mode === "sting" ? palmOf([120, 430], [130, 330], -0.2) : s.mode === "sob" ? palmOf([150, 560], [178, 600], 0.2) : palmOf([150, 560], [175, 500], 0.1);
  return beanW(P, BEAN_K[2] + 0.005);
};

// ---------------- helpers ----------------
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final (textures <= 2048) */
const tierOf = (id: number, t: number, cam: CamInfo, P: V3, cardH: number, cap = 2048): [number, number, number] => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, F(t)))), th = Math.tan((c.fov * Math.PI) / 360);
  const d = Math.max(0.3, Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z)), px = (cardH / (2 * d * th)) * 2560;
  const h = Math.min(cap, px < 330 ? 400 : px < 700 ? 800 : px < 1150 ? 1280 : 2048);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** map a drawing made in another card's units (unit k0 m, soles A0) onto this card (scale S, origin O) */
const view = (k0: number, A0: V3, S: number, O: V3, fn: (p: Pen) => void) => (p: Pen) => {
  const s1 = SU * S, r = k0 / s1, X0 = 300 + (A0[0] - O[0]) / s1, Y0 = 975 - (A0[1] - O[1]) / s1, g = p.g;
  g.save(); g.translate(X0 - 300 * r, Y0 - 975 * r); g.scale(r, r); fn(p); g.restore();
};
/** draw in a local frame centred at design (cx, cy) */
const centred = (cx: number, cy: number, fn: (p: Pen) => void) => (p: Pen) => { const g = p.g; g.save(); g.translate(cx, cy); fn(p); g.restore(); };
/** a world point seen through the camera, projected onto a yaw-0 card plane (soles A, unit u) -> design units */
const onCard = (cam: CamInfo, A: V3, P: V3, u: number): P2 => {
  const c = cam.pos, dz = P[2] - c.z, k = Math.abs(dz) > 1e-4 ? (A[2] - c.z) / dz : 1;
  return [300 + (c.x + (P[0] - c.x) * k - A[0]) / u, 975 - (c.y + (P[1] - c.y) * k - A[1]) / u];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t);
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) => {
    const size = o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048);
    out.places.push({ key: `on|${key}`, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size });
  };
  /** an onion-style card whose design centre (300, OCY) lands on world C */
  const cardAt = (C: V3, sc: number): V3 => [C[0], C[1] - (975 - OCY) * SU * sc, C[2]];
  if (id === 1 || id === 3 || id === 6) {
    // ---- BEAN (body + head; keys start "bean": world.ts exempts them from the near-cull for portal 2) ----
    const s = beanRig(id, t, lt)!;
    const bk = fkey(s);
    out.places.push({ key: `beanB|${bk}`, draw: view(U, BEAN_K, BODY_S, BODY_O, (p) => drawBeanBody(p, s)), x: BODY_O[0], y: BODY_O[1], z: BODY_O[2], scale: BODY_S, yaw: 0, size: tierOf(id, t, cam, [BODY_O[0], 1.4, BODY_O[2]], 2.16 * BODY_S) });
    out.places.push({ key: `beanH|${bk}`, draw: view(U, BEAN_K, HEAD_S, [HEAD_O[0], HEAD_O[1], BEAN_K[2]], (p) => drawBeanHead(p, s)), x: HEAD_O[0], y: HEAD_O[1], z: HEAD_O[2], scale: HEAD_S, yaw: 0, size: tierOf(id, t, cam, HEAD_W, 2.16 * HEAD_S) });
    // ---- the hero onion / halves / the fresh onion ----
    if (id === 1) {
      const H = hookAt(id, t), mode: OnionMode = H.fuse > 0.5 ? "fuse" : H.tick > 0.3 ? "tick" : "calm", ph = Math.floor(f / 4) % 2, lid = mode === "calm" ? blinkAt(t, 11) : 0;
      const roll = (0.11 * H.tick + 0.05 * H.fuse) * Math.sin(t * Math.PI * 4);
      push(`onion|${mode}|${ph}|${lid}`, centred(300, OCY, (p) => heroOnion(p, OR, mode, lt, lid, ph)), cardAt(ONION_AT, ONION_CARD), ONION_CARD, { roll });
    } else if (id === 3) {
      const ph = Math.floor(f / 4) % 2, d = f - BEAT.peak, jolt = d >= 0 && d < 8 ? 0.08 * Math.exp(-d / 3) : 0;
      for (const sd of [-1, 1]) push(`half|${sd}|${ph}`, centred(300, OCY, (p) => halfOnion(p, OR, sd, lt, ph)), cardAt(at(ONION_AT, sd * HALF_DX, -0.012, 0), ONION_CARD), ONION_CARD, { roll: -sd * jolt });
    } else {
      const E = endAt(id, t);
      if (E.pov < 0.5) {
        const mode: OnionMode = f >= BEAT.flag - 2 ? "flag" : "scared", ph = Math.floor(f / 5) % 2, fl = q(E.flag, 12);
        push(`onion6|${mode}|${ph}|${fl}`, centred(300, OCY, (p) => heroOnion(p, OR, mode, lt, 0, ph, fl)), cardAt(ONION_AT, ONION_CARD), ONION_CARD, { roll: 0.035 * Math.sin(f * 2.7) * (1 - 0.6 * E.flag) });
      }
    }
    // ---- the basket onions (fixed canvas size: the three share by mood) ----
    const E = endAt(id, t);
    BASKET_ONIONS.forEach((Q, i) => {
      let mode: LittleMode = "peek", dy = -0.045, roll = 0;
      if (id === 6) {
        const up = smooth((t - (W.onion4 - 0.25)) / 0.15);
        dy = -0.045 * (1 - up);
        if (E.scream > 0.5) mode = "scream";
        if (i === 2 && f >= BEAT.scream + 14) { mode = "faint"; const k = sm(f, BEAT.scream + 14, BEAT.scream + 22); roll = -1.25 * k; dy = -0.03 * k; }
        else if (f >= F(W.youre) - 10 && E.scream < 0.5) { mode = "peek"; dy = -0.045 * sm(f, F(W.youre) - 10, F(W.youre)); }
      }
      if (id === 3) dy = -0.07 + 0.025 * sm(f, 432, 446); // ducked below the rim for the blast, then peek back up
      const ph = Math.floor(f / 3 + i) % 2, sp = mode === "scream" ? ph : 0, lid = mode === "peek" ? blinkAt(t, 20 + i) : 0;
      push(`little|${i}|${mode}|${sp}|${lid}`, centred(300, OCY, (p) => littleOnion(p, OR, i, mode, lt, sp, lid)), cardAt(at(Q, 0, dy, 0), LITTLE_CARD), LITTLE_CARD, { roll, size: [480, 800, 0.8] });
    });
    // ---- the gas (shot 3) ----
    const g = gasAt(id, t);
    if (g && id === 3) {
      const B = boomAt(id, t), mode: GasMode = f < 484 ? "rise" : f < 512 ? "tiptoe" : "poke", grow = sm(f, 462, 472);
      const sc = GAS_SC * (0.35 + 0.65 * grow), A: V3 = [g[0], g[1] - (975 - 700) * SU * sc, g[2]];
      let tgt: [P2, P2] | undefined;
      if (mode === "poke") { // the hands: wound up in front of the eyes, then jabbed onto them (projected through the lens)
        const k = SU * sc, toL = (P: V3): P2 => { const c = onCard(cam, A, P, k); return [c[0] - 300, c[1] - 700]; };
        const e0 = toL(BEAN_EYE_AT), e1 = toL(LEFT_EYE_W), u = 0.6 + 0.4 * B.poke;
        // the two fingers extend ~0.6 r past the hand: the hand stops short of the eye along the arm
        const hand = (e: P2, sd: number): P2 => { const s0: P2 = [sd * 0.5 * GAS_R, -0.05 * GAS_R], dx = e[0] - s0[0], dy = e[1] - s0[1], L = Math.hypot(dx, dy) || 1, reach = Math.max(0.2 * GAS_R, L * u - 0.5 * GAS_R); return [q(s0[0] + (dx / L) * reach, 0.5), q(s0[1] + (dy / L) * reach, 0.5)]; };
        tgt = [hand(e0, -1), hand(e1, 1)];
      }
      const gs: GasS = { mode, ph: mode === "tiptoe" ? Math.floor(f / 5) % 2 : Math.floor(f / 3) % 2, light: lt, tgt };
      push(`gas|${fkey(gs)}`, centred(300, 700, (p) => drawGas(p, gs, GAS_R)), A, sc, { yaw: 0 });
    }
  } else if (id === 2) {
    const c = cellAt(id, t);
    if (c.mix > 0.5) {
      const ph = Math.floor(f / 3) % 2, ss = { light: lt, ph, green: q(c.mix, 4) };
      push(`swirl|${fkey(ss)}`, (p) => drawSwirl(p, ss), at(MIX_AT, 0, 0, 0), FOLK_SC * 1.05);
      blob(out, MIX_AT[0], MIX_AT[1], MIX_AT[2], 1.1, 1);
    } else {
      const ph = c.run > 0.02 ? Math.floor(f / 3) % 2 : c.knock;
      let pose: FolkPose = "home", fe: FaceS = { e: "intent", look: [-0.5, 0.6] }, fs: FaceS = { e: "fine" };
      if (c.run > 0.02) { pose = "run"; fe = fs = { e: "beam" }; }
      else if (c.crack > 0.3) { pose = "up"; fe = { e: "gasp", k: 1, shake: f % 2 }; fs = { e: "gasp", k: 1, shake: (f + 1) % 2 }; }
      else if (c.shadow > 0.3) { pose = "up"; fe = fs = { e: "scream", k: 1, look: [0, -1], shake: f % 2 }; }
      else if (wallK(t) > 0.5) { pose = f >= F(W.meet) - 2 && f < F(W.meet) + 16 ? "knock" : "yearn"; fe = fs = { e: "yearn" }; }
      else if (f >= F(W.separate) - 3 && f < F(W.as)) { pose = "plates"; fe = { e: "proudPt" }; fs = { e: "smirk" }; }
      const still = pose === "run" || pose === "up";
      const es: FolkS = { pose, face: fe, lid: still ? 0 : blinkAt(t, 31), light: lt, ph };
      const ss: FolkS = { pose, face: fs, lid: still ? 0 : blinkAt(t, 32), light: lt, ph };
      const E = enzAt(id, t), S = sulAt(id, t);
      push(`enz|${fkey(es)}`, (p) => drawEnzyme(p, es, 1), E, FOLK_SC);
      push(`sul|${fkey(ss)}`, (p) => drawSulfur(p, ss, -1), S, FOLK_SC);
      blob(out, E[0], E[1], E[2], 0.6, 1); blob(out, S[0], S[1], S[2], 0.7, 1);
    }
  } else if (id === 4) {
    const e = eyeAt(id, t);
    for (let i = 0; i < 3; i++) {
      const P = nerveAt(id, t, i), floating = P[1] - EYE[1] > 0.01;
      let mode: NerveMode = "work", sd = 1;
      if (floating) mode = e.cheer > 0.5 ? "cheer" : "float";
      else if (i === 0 && f >= 596 && f < 612) mode = "slam";
      else if (i === 1 && f >= 620) { mode = "valve"; sd = 1; } // (qa2) reach LEFT, to the wheel on the left wall
      else if (e.panic > 0.25 || (i === 0 && f >= 586) || (i === 1 && f >= 606)) mode = "panic";
      else if (f >= BEAT.alarm + 4) mode = "frozen";
      else if (e.sting > 0.5) mode = "zap";
      const ph = mode === "slam" ? (e.slam > 0.5 ? 1 : 0) : mode === "valve" ? Math.floor(f / 4) % 2 : mode === "float" ? Math.floor(f / 12 + i) % 2 : Math.floor(f / 3 + i) % 2;
      const ns: NerveS = { i, mode, lid: mode === "work" || mode === "float" ? blinkAt(t, 40 + i) : 0, light: lt, ph, sd };
      push(`nerve|${fkey(ns)}`, (p) => drawNerve(p, ns), P, NERVE_SC, { cap: 1280 });
      if (!floating) blob(out, P[0], P[1], P[2], 0.6, 1);
    }
    const g = gasAt(id, t);
    if (g) {
      const w = e.wash, mode: GasMode = w > 0.02 ? "washed" : f < 562 ? "squish" : "blow", sc = 1.0 * (1 - 0.55 * w);
      const gs: GasS = { mode, ph: Math.floor(f / 4) % 2, light: lt };
      push(`gasE|${fkey(gs)}`, centred(300, 700, (p) => drawGas(p, gs, GAS_R)), [g[0], g[1] - (975 - 700) * SU * sc, g[2]], sc, { roll: mode === "washed" ? -1.2 * w : 0, cap: 1280 });
    }
  } else if (id === 5) {
    const s = fieldAt(id, t);
    // ---- the garden onions (the sleepers share canvases by cap + phase) ----
    BULBS.forEach((Qb, i) => {
      const hero = i === 0, R = hero ? 162 : 139, stemTop = OCY - (BED.soilY - Qb[1]) / (SU * FIELD_CARD);
      let mode: FieldMode = "sleep", bite = 0, ph = Math.floor(f / 20 + i * 0.5) % 2;
      if (hero) {
        if (f >= 898) mode = "shut";
        else if (f >= 890) mode = "wide";
        else if (s.flee > 0.05) mode = "smug";
        else if (s.chomp > 0.5) mode = "bitten";
        else if (s.defend > 0 || s.innocent > 0) mode = s.defend >= s.innocent ? "defend" : "innocent"; // no 1-frame "sleep" gap at the hand-off (816)
        bite = s.chomp > 0.5 ? 1 : 0;
        ph = mode === "innocent" || mode === "bitten" || mode === "wide" ? Math.floor(f / 6) % 2 : 0;
      }
      const cap = i === 1 ? "#5a7aff" : i === 3 ? "#ff6a8a" : undefined, lid = hero && (mode === "defend" || mode === "smug") ? blinkAt(t, 50) : 0;
      const top = Math.round(stemTop - OCY);
      const key = `bulb|${hero ? "H" : "s"}|${mode}|${cap ?? ""}|${ph}|${bite}|${lid}|${top}`;
      push(key, centred(300, OCY, (p) => fieldOnion(p, R, mode, lt, { cap, lid, ph, stemTop: top, bite })), cardAt(Qb, FIELD_CARD), FIELD_CARD, { yaw: 0, size: hero ? undefined : [480, 800, 0.8] });
    });
    // ---- the rabbit ----
    const r = rabbitAt(id, t);
    if (r) {
      const mode = rabbitMode(id, t), ph = mode === "hop" ? Math.floor(f / 8) % 2 : mode === "chomp" ? Math.floor(f / 3) % 2 : Math.floor(f / 4) % 2;
      const rs: RabbitS = { mode, ph, light: lt, lid: mode === "hop" || mode === "sniff" ? blinkAt(t, 60) : 0 };
      push(`rabbit|${fkey(rs)}`, centred(300, 975, (p) => drawRabbit(p, rs)), r, RABBIT_SC);
      blob(out, r[0], 0, r[2], 0.45, 1);
    }
  }
  return out;
};
