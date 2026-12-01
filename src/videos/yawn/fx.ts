// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat); drawings in fx_yawn.ts (+ the
// shared fx_pop / fx_draw kits). The list:
// (shot 1) HAAWWN yawn lines beside every yawning mouth (story YAWNS: soft, wavy, pastel; never on a face), the dotted
// EYE-LINE A -> B on "seeing" (chainAt.see), SOUND ARCS from B into C's ear on "hearing" (chainAt.hear) (the "YAWN" headline
// glow is drawn on D's newspaper by cast), the round forehead X-RAY (portal 1 out face: centred EXACTLY at XRAY_AT, XRAY_D
// across: the BRAIN TEMP gauge with the needle in the RED, opening as a round IRIS);
// (shot 2) the "SCIENTISTS SAY: TRY A YAWN" memo popping out of the pneumatic tube into the operator's hands (322-332), heat
// wiggles over the overheated operator, "CLUNK!" (the lever), "CLANG!" (the jaw at its widest), "BRRR!" + snowflakes in the
// icy blast, "WHOOSH!" on the fresh-blood front, hearts + "ahh..." in the bliss;
// (shot 3) THE PEAK: the "AHHH..." pop-art burst ABOVE his head, steam jets from both ears, icy suction streaks INTO the
// mouth, the friend's cap + a newspaper sheet sucked in, "CHOMP!"; the FACE COPIER thought-cloud (600-660), the
// CATCH-O-METER (FAMILY 100 % / FRIENDS 60 % / STRANGERS 10 %), "...hm." (the pathetic mini-yawn);
// (shot 4) "zzz" off the sleeping dog, HAAWWN + "yip!" on the dog's yawns, the HUMAN / OWNER / STRANGER tags with arrows, the
// big tick / cross, a cricket "chirp" + a tumbleweed when nothing happens (968-990).
// RULES: no pops (every card scales or fades), pure functions of (id, t) (two-drawing alternations on frame PAIRS), every
// effect gone before its shot's portal push / hard cut / blink (except the portal face), cards clear of faces, >= 0.6 m
// off the lens, and FITTED inside the frame (fit(): clear of the frame edges, the watermark corner (top-left) and the caption
// band) at every frame they are on.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, BEAT, FPS, BUS, HEAD, XRAY_L, XRAY_D, MEMO_L, LEVER_L, Who, YAWNS, yawnAt, hookAt, coolAt, peakAt, chainAt, dogAt, camAt, clamp01, smooth, SHOTS } from "./story";
import { thermoAng } from "./props";
import { headAt, beanEarAt, opAt, dogState, DOG_AT } from "./cast";
import { pipeAt } from "./body";
import * as D from "./fx_pop";
import * as Y from "./fx_yawn";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** (qa) word labels sit this far from the lens (slid along their line of sight): always in front of the set + the cast */
const NEAR_D = 1.15;
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
// ---------------- CONTRACTS (world metres) ----------------
/** the round forehead X-RAY circle on BEAN (centre == BUS + story XRAY_L, XRAY_D across, facing +z): portal 1 out face */
export const XRAY_AT: V3 = at(BUS, ...XRAY_L);
/** the speech-bubble anchor over a head (up and to the side, so the frame keeps it) */
export const bubbleAt = (head: V3, side = 1): V3 => at(head, 0.3 * side, 0.38, 0.02);

/** in/out envelope on FRAMES: scales in over din (a little overshoot), holds to f1, scales out over dout (0 outside) */
const env = (f: number, f0: number, f1: number, din = 5, dout = 5) => {
  if (f < f0 || f > f1 + dout) return 0;
  const u = clamp01((f - f0) / din);
  return Math.max(0, smooth(u) * (1 + 0.2 * Math.sin(u * Math.PI)) * (1 - smooth((f - f1) / dout)));
};

// ---------------- the camera frame (story camAt; the tiny road bob + kicks ignored: margins cover them) ----------------
type CB = { pos: V3; fw: V3; r: V3; u: V3; th: number };
const ASP = 1080 / 1920;
const camB = (id: number, f: number): CB => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b - 1, f)));
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], l = Math.hypot(...d) || 1, fw: V3 = [d[0] / l, d[1] / l, d[2] / l];
  const rr: V3 = [-fw[2], 0, fw[0]], rl = Math.hypot(...rr) || 1, r: V3 = [rr[0] / rl, 0, rr[2] / rl];
  const u: V3 = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]];
  return { pos: c.pos, fw, r, u, th: Math.tan((c.fov * Math.PI) / 360) };
};
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** screen coords of a world point: [sx -1..1 left->right, sy -1..1 bottom->top, depth] */
const scr = (B: CB, P: V3): [number, number, number] => { const d: V3 = [P[0] - B.pos[0], P[1] - B.pos[1], P[2] - B.pos[2]], z = Math.max(0.05, dot(d, B.fw)); return [dot(d, B.r) / (z * B.th * ASP), dot(d, B.u) / (z * B.th), z]; };
const unscr = (B: CB, sx: number, sy: number, z: number): V3 => {
  const x = sx * z * B.th * ASP, y = sy * z * B.th;
  return [B.pos[0] + B.fw[0] * z + B.r[0] * x + B.u[0] * y, B.pos[1] + B.fw[1] * z + B.r[1] * x + B.u[1] * y, B.pos[2] + B.fw[2] * z + B.r[2] * x + B.u[2] * y];
};
/** move a card (centre P, w x h metres) so it sits fully inside the frame: margins m (fraction), its bottom above the caption
 *  band (bot = top-fraction its bottom edge must stay above) and above the given head tops (above: world points), out of the
 *  watermark corner (top-left: x < 0.42, y < 0.125). When it cannot fit it shrinks (k, down to kmin). dx = how far it had
 *  to slide sideways (in card widths). */
const fitX = (id: number, f: number, P: V3, w: number, h: number, o: { bot?: number; top?: number; m?: number; above?: V3[]; kmin?: number } = {}) => {
  const B = camB(id, f), [sx0, sy0, z] = scr(B, P), m = 2 * (o.m ?? 0.03);
  let hw = w / 2 / (z * B.th * ASP), hh = h / 2 / (z * B.th), k = 1;
  let yb = 1 - 2 * (o.bot ?? 0.78);
  for (const Q of o.above ?? []) { const s = scr(B, Q); if (Math.abs(s[0] - sx0) < hw + 0.25) yb = Math.max(yb, s[1]); }
  if (hw * 2 > 2 - 2 * m) { k = (2 - 2 * m) / (hw * 2); }
  let sx = Math.max(-1 + m + hw * k, Math.min(1 - m - hw * k, sx0));
  const left = (sx - hw * k + 1) / 2, topF = left < 0.42 ? Math.max(o.top ?? 0.03, 0.125) : o.top ?? 0.03, avail = 1 - 2 * topF - yb;
  if (hh * 2 * k > avail) k = Math.max(o.kmin ?? 0.45, avail / (hh * 2));
  hw *= k; hh *= k;
  sx = Math.max(-1 + m + hw, Math.min(1 - m - hw, sx0));
  const sy = Math.min(1 - 2 * topF - hh, Math.max(yb + hh, sy0));
  return { P: unscr(B, sx, sy, z), k, dx: Math.abs(sx - sx0) / (2 * hw || 1) };
};
const fit = (id: number, f: number, P: V3, w: number, h: number, o: { bot?: number; top?: number; m?: number } = {}): V3 => fitX(id, f, P, w, h, o).P;
/** the screen-plane angle from world point A to world point B (for line / arc cards) + their 3D distance */
const between = (id: number, f: number, A: V3, Bp: V3): { mid: V3; ang: number; len: number } => {
  const B = camB(id, f), a = scr(B, A), b = scr(B, Bp);
  const ax = a[0] * ASP * a[2], ay = a[1] * a[2], bx = b[0] * ASP * b[2], by = b[1] * b[2];
  return { mid: lerp3(A, Bp, 0.5), ang: Math.atan2(by - ay, bx - ax), len: Math.hypot(Bp[0] - A[0], Bp[1] - A[1], Bp[2] - A[2]) };
};

// ---------------- the yawn lines (every yawn in YAWNS) ----------------
/** head half-width (m) per yawner + the side its lines go (+1 screen right) */
const YAWNER: Record<Who, { key: string; a: number; side: number }> = {
  bean: { key: "bean", a: 0.234, side: 1 }, mom: { key: "mom", a: 0.216, side: -1 }, friend: { key: "friend", a: 0.2, side: -1 },
  commA: { key: "commA", a: 0.21, side: 1 }, commB: { key: "commB", a: 0.216, side: 1 }, commC: { key: "commC", a: 0.23, side: 1 }, commD: { key: "commD", a: 0.21, side: -1 },
  extras: { key: "", a: 0, side: 1 }, stranger: { key: "stranger", a: 0.22, side: 1 }, dog: { key: "dog", a: 0.13, side: 1 },
};

/** the faces on screen in shot id (key, head centre, half-width m): words + yawn lines never land on one */
const FACES: Record<number, [string, number][]> = {
  1: [["bean", 0.234], ["mom", 0.216], ["friend", 0.2], ["commA", 0.21], ["commB", 0.216], ["commC", 0.23], ["commD", 0.21]],
  2: [["op", 0.15]], 3: [["bean", 0.234], ["mom", 0.216], ["friend", 0.2], ["stranger", 0.22]], 4: [["bean", 0.234], ["dog", 0.17], ["stranger", 0.22]],
};
/** does a card (centre P, w x h) overlap any face but `self` (screen space, faces nearer than the card or level with it)? */
const onFace = (id: number, f: number, t: number, P: V3, w: number, h: number, self: string) => {
  const B = camB(id, f), [sx, sy, z] = scr(B, P), hw = w / 2 / (z * B.th * ASP), hh = h / 2 / (z * B.th);
  for (const [k, a] of FACES[id] ?? []) {
    if (k === self || (k === "stranger" && id === 4 && (f < 930 || f > 1030)) || (k === "stranger" && id === 3 && f < 690)) continue;
    const [fx, fy, fz] = scr(B, headAt(id, t, k)), rx = (a * 0.9) / (fz * B.th * ASP), ry = (a * 0.9) / (fz * B.th);
    if (Math.abs(fx - sx) < hw + rx && Math.abs(fy - sy) < hh + ry) return true;
  }
  return false;
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), pair = Math.floor(f / 2) % 2;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    // never inside 0.6 m of the lens (except the portal face, keyed "xr")
    if (!key.startsWith("xr") && Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z) < 0.6) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  /** (qa) a label slid along its line of sight to NEAR_D from the lens (same screen spot + size): never hidden by the set */
  /** (qa) the world width that spans `frac` of the frame width at P's depth (readable boards keep their screen size) */
  const scrW = (P: V3, frac: number) => { const B = camB(id, f), z = scr(B, P)[2]; return frac * 2 * z * B.th * ASP; };
  const near = (P: V3, w: number): [V3, number] => {
    const B = camB(id, f), [sx, sy, z] = scr(B, P);
    return z > NEAR_D ? [unscr(B, sx, sy, NEAR_D), (w * NEAR_D) / z] : [P, w];
  };
  /** a word card (512 x 256) fitted into the frame */
  const word = (key: string, text: string, cols: [string, string], P: V3, w: number, o: { tilt?: number; bot?: number; soft?: boolean } = {}) => {
    if (w < 0.01) return;
    const [Q, wq] = near(fit(id, f, P, w, w / 2, { bot: o.bot }), w);
    card(`${key}${pair}|${text}`, (p) => (o.soft ? Y.fxSoft(p, text, cols, (o.tilt ?? -0.1) + 0.03 * pair) : D.dWord(p, text, cols, (o.tilt ?? -0.1) + 0.03 * pair)), Q, wq, wq / 2, { cw: 512, ch: 256 });
  };
  /** a word BESIDE a head (half-width a): the preferred side, else the other side, else nothing (never pushed onto the face) */
  const sideWord = (key: string, text: string, cols: [string, string], hd: V3, a: number, w: number, side: number, dy = 0, soft = false, self = "bean") => {
    if (w < 0.01) return;
    for (const s2 of [side, -side]) {
      const R = fitX(id, f, at(hd, s2 * (a * 1.05 + w / 2), dy, 0.05), w, w / 2, { m: 0.02, bot: 0.8 });
      if (R.dx > 0.2 || R.k < 0.99 || onFace(id, f, t, R.P, w, w / 2, self)) continue;
      const [Q, wq] = near(R.P, w);
      card(`${key}${pair}|${text}`, (p) => (soft ? Y.fxSoft(p, text, cols, -0.1 + 0.03 * pair) : D.dWord(p, text, cols, -0.1 + 0.03 * pair)), Q, wq, wq / 2, { cw: 512, ch: 256 });
      return;
    }
  };
  /** HAAWWN lines beside a yawning head (the mouth side), sized by the yawn; chorus = lines only */
  const haw = (who: Who, o: { chorus?: boolean; side?: number; k?: number; until?: number } = {}) => {
    const Yw = yawnAt(who, f), Z = YAWNER[who];
    if (Yw.open < 0.3 || !Z.key) return;
    const fo = o.until ? 1 - clamp01((f - (o.until - 8)) / 8) : 1;   // (cam) fade out over 8 frames before `until` (was a hard pop)
    if (fo <= 0.02) return;
    const k = clamp01((Yw.open - 0.3) / 0.4) * (o.k ?? 1) * fo, sd = o.side ?? Z.side, hd = headAt(id, t, Z.key), w = (o.chorus ? 0.26 : 0.36) * (Z.a / 0.22) * k * (who === "dog" ? 1.4 : 1);
    const wd = o.chorus || id >= 3 ? "" : who === "dog" ? "awwrooo" : "haawwn";   // (qa) shots 3-4: lines only (the micro-labels were unreadable on a phone)
    // the preferred side; if the frame edge would push the lines back over the face, the other side; else none
    for (const s2 of [sd, -sd]) {
      const R = fitX(id, f, at(hd, s2 * (Z.a * 1.12 + w / 2), -0.38 * Z.a, id === 4 && who === "stranger" ? 0.5 : 0.05), w, w / 2, { m: 0.02, bot: 0.9, top: 0.02 });
      if (R.dx > 0.25 || R.k < 0.99 || onFace(id, f, t, R.P, w, w / 2, Z.key)) continue;
      card(`haw${who}${pair}|${wd}${s2}`, (p) => Y.fxHaawn(p, pair, wd, who === "dog" ? "#ffc89a" : who === "bean" ? "#b8a8ff" : "#9ad8ff", s2 < 0), R.P, w, w / 2, { cw: 512, ch: 256 });
      break;
    }
  };

  if (id === 1) {
    const h = hookAt(id, t), C = chainAt(id, t), chorus = f >= 276;
    // ---- the yawn lines ----
    (["bean", "commB", "commA", "commC", "commD"] as Who[]).forEach((w) => haw(w, { chorus, until: BEAT.portal1 + 8 }));
    if (chorus) { haw("mom", { chorus, until: BEAT.portal1 + 8 }); haw("friend", { chorus, until: BEAT.portal1 + 8 }); }
    // ---- seeing: the dotted eye-line from A's eyes to B's yawning mouth ----
    if (C.see > 0.02) {
      // an arc of dots bowing UP over the heads between them (drawn left -> right on screen; rev = it starts at the right end)
      const A = at(headAt(id, t, "commA"), -0.08, 0.04, 0.06), Bm = at(headAt(id, t, "commB"), 0.02, -0.07, 0.06), L = between(id, f, A, Bm), v = Math.min(1, (f - 190) / 6);
      // (qa) the dots span EXACTLY A's eyes -> B's mouth (884 of 1024 px) and bow high OVER C's head (card 2:1, peak ~0.5 m up)
      const rev = Math.cos(L.ang) < 0, ang = rev ? L.ang + Math.PI : L.ang, w = L.len * (1024 / 884), hgt = w / 2, up: V3 = [0, hgt * (476 / 512 - 0.5), 0];
      card(`eyeT${Math.round(v * 8)}${rev ? "r" : ""}`, (p) => Y.fxEyeLine(p, v, rev, true), at(L.mid, ...up), w, hgt, { cw: 1024, ch: 512, rot: ang });
    }
    // ---- hearing: sound arcs from B's mouth into C's (perked) ear ----
    if (C.hear > 0.02) {
      // (qa) the heads touch: the arcs ride ABOVE them (from over B's head, angled down into C's perked ear), never on a face
      const hb = headAt(id, t, "commB"), hc = headAt(id, t, "commC"), Bm = at(hb, 0.05, 0.36, 0.08), Ce = at(hc, -0.2, 0.1, 0.08), L = between(id, f, Bm, Ce), v = ((f - 212) % 8) / 8;
      card(`arcsB${Math.round(v * 8)}`, (p) => Y.fxSoundArcs(p, v, 2.6), lerp3(Bm, Ce, 0.5), 0.5 * C.hear, 0.5 * C.hear, { soft: true, rot: L.ang });   // (qa) bold: readable at row-4 distance
    }
    // ---- the forehead X-RAY: an iris opening on the gauge (portal 1 out face) ----
    if (h.xray > 0.003) { const cw = f >= 298 ? 2048 : 1024, ir = Math.round(h.xray * 40) / 40; const na = Math.round(thermoAng(2, t) * 100) / 100; card(`xr|${cw}|${ir}|${na}`, (p) => Y.fxXrayGauge(p, ir, na, cw), XRAY_AT, XRAY_D, XRAY_D, { cw, ch: cw }); }
  } else if (id === 2) {
    const Cc = coolAt(id, t), op = headAt(id, t, "op");
    // ---- the memo pops out of the tube and flies into her hands (322-332) ----
    if (f >= 322 && f < 333) {
      const u = smooth((f - 322) / 10), M0 = at(HEAD, MEMO_L[0], MEMO_L[1], MEMO_L[2] + 0.1), M1 = at(opAt(id, t), 0, 0.82, 0.06), P = lerp3(M0, M1, u);
      P[1] += 0.35 * Math.sin(u * Math.PI);
      const w = 0.12 + 0.12 * u;
      card(`memo${pair}`, (p) => Y.fxMemo(p, pair), P, w, w * 0.75, { cw: 512, ch: 384, rot: 0.6 * (1 - u) });
      const pp = env(f, 322, 326, 2, 4); if (pp > 0) word("pop", "pop!", ["#ffffff", "#ffd27a"], at(HEAD, MEMO_L[0] + 0.05, MEMO_L[1] + 0.25, MEMO_L[2] + 0.1), 0.34 * pp);
    }
    // ---- heat wiggles over the sweating operator ----
    if (Cc.heat > 0.3 && f < 470) { const ph = Math.floor(f / 3) % 3, k = clamp01((Cc.heat - 0.3) / 0.3); card(`heat${ph}`, (p) => Y.fxHeat(p, ph), at(op, 0.05, 0.36, 0.04), 0.3 * k, 0.6 * k, { cw: 256, ch: 512, soft: true }); }
    // ---- CLUNK! (the lever) ----
    const cl = env(f, BEAT.lever, BEAT.lever + 6, 3, 4);   // (qa) gone before the ride (it slid into the watermark corner) if (cl > 0) word("clunk", "CLUNK!", ["#ffffff", "#ff8a2a"], at(HEAD, LEVER_L[0] + 0.3, LEVER_L[1] + 0.62, LEVER_L[2] + 0.2), 0.62 * cl, { tilt: 0.12, bot: 0.8 });
    // ---- CLANG! (the jaw at its widest) ----
    const cg = env(f, BEAT.wide, BEAT.wide + 14, 2, 6); if (cg > 0) word("clang", "CLANG!", ["#ffffff", "#ffd23a"], at(HEAD, -0.95, 4.25, -3.6), 1.4 * cg, { tilt: -0.14, bot: 0.86 });   // (qa) up on the upper teeth (top-left), off Mom's face outside
    // ---- BRRR! + snowflakes in the blast ----
    const br = env(f, BEAT.cool + 2, 468, 4, 6); if (br > 0) word("brrr", "BRRR!", ["#ffffff", "#5ad0ff"], at(HEAD, -1.25, 1.7, -2.6), 1.3 * br, { tilt: 0.1, bot: 0.86 });
    if (Cc.air > 0.02) for (let i = 0; i < 14; i++) {
      const life = 22, s0 = 434 + ((i * 7) % 26), u = (f - s0) / life;
      if (u < 0 || u > 1) continue;
      const x0 = -1.6 + 3.2 * ((i * 0.618) % 1), y0 = 1.6 + 2.0 * ((i * 0.381) % 1), P: V3 = at(HEAD, x0 * (1 + 0.5 * u), y0 + 0.4 * Math.sin(u * 5 + i), -4.0 + 5.4 * u);
      const w = (0.1 + 0.06 * (i % 3)) * Math.sin(Math.PI * Math.min(1, u * 1.4)) * Cc.air, fr = (i + Math.floor(f / 2)) % 3;
      card(`flake${fr}`, (p) => Y.fxFlake(p, fr * 0.35), P, w, w, { cw: 256, ch: 256 });
    }
    // ---- (qa) the crew's HARD HAT blown off (440): it tumbles up + out toward the lens with the blast ----
    if (f >= 440 && f < 458) {
      const u = (f - 440) / 18, H0 = at(headAt(id, t, "crew"), 0, 0.2, 0.05), H1 = at(HEAD, -0.55, 3.75, 1.2), Ph = lerp3(H0, H1, u * u * (1.6 - 0.6 * u));
      Ph[1] += 0.35 * Math.sin(u * Math.PI);
      card(`hat${Math.round(u * 18) % 6}`, (p) => Y.fxHardHat(p, (Math.round(u * 18) % 6) * 1.05), Ph, 0.3, 0.3, { cw: 256, ch: 256 });
    }
    // ---- WHOOSH! on the fresh-blood front ----
    const wh = env(f, 478, 496, 3, 4); if (wh > 0) word("whoosh", "WHOOSH!", ["#ffffff", "#ff4a4a"], at(pipeAt(Math.min(0.98, Cc.blood)), -0.55, 0.15, 0.35), 0.8 * wh, { tilt: -0.2, bot: 0.8 });
    // ---- the bliss: hearts + "ahh..." ----
    if (Cc.bliss > 0.05) {
      const v = ((f - 510) % 24) / 24;
      // (qa) the hearts float ABOVE her beehive, "ahh..." beside her head (her head is ~0.24 m half-wide on the padded card)
      card(`hearts${Math.round(v * 12)}`, (p) => Y.fxHearts(p, v), fit(id, f, at(op, -0.4, 0.8, 0.08), 0.5, 0.5, { bot: 0.8 }), 0.5 * Cc.bliss, 0.5 * Cc.bliss);
      word("ahh", "ahh...", ["#ffffff", "#ff8ac8"], at(op, 0.3, 0.6, 0.05), 0.46 * Cc.bliss, { soft: true, bot: 0.8 });
    }
  } else if (id === 3) {
    const P = peakAt(id, t), hd = headAt(id, t), mouth = at(hd, 0, -1.6 * 0.234, 0.04);
    // ---- THE PEAK: the AHHH... burst above his head (fitted: inside the frame, off the face, clear of the captions) ----
    const wa = env(f, BEAT.peakFace, 545, 2, 5);
    if (wa > 0) { const R = ahhhFit(f), w = R.w * wa; card(`ahhh${pair}`, (p) => Y.fxAhhh(p, pair), R.P, w, w * 0.75, { cw: 1024, ch: 768 }); }
    // ---- steam jets out of both ears (the brain venting heat) ----
    // (qa) the screen-right jet blasts out sideways; the screen-left one (Mom sits there) shoots UP along his skull, over his hair
    if (P.steam > 0.02) for (const sd of [-1, 1]) { const E = beanEarAt(id, t, sd), k = P.steam; card(`steam${sd}${pair}`, (p) => Y.fxSteamJet(p, pair, 1), sd > 0 ? at(E, 0.13 * k, 0.17 * k, 0.04) : at(E, 0.07 * k, 0.24 * k, 0.05), 0.17 * k, 0.34 * k, { cw: 256, ch: 512, rot: sd > 0 ? -0.75 : -0.22 }); }
    // (the icy suction streaks pouring INTO the mouth are fx_vision's ChillOverlay: they converge on beanMouthAt)
    // ---- the friend's cap + a newspaper sheet sucked in ----
    if (f >= 531 && f < 545) {
      const u = smooth((f - 531) / 14), A0 = at(headAt(id, t, "friend"), 0.05, 0.1, 0.1), Pc = lerp3(A0, at(mouth, 0, 0.05, 0.1), u); Pc[1] -= 0.16 * Math.sin(u * Math.PI);   // (qa) dips UNDER Mom's chin (across her book), then into the mouth
      const w = 0.2 * (1 - 0.7 * u);
      card(`cap${f % 4}`, (p) => Y.fxCap(p, (f % 4) * 1.4), Pc, w, w, { cw: 256, ch: 256 });
    }
    if (f >= 529 && f < 543) {
      const u = smooth((f - 529) / 14), A0: V3 = at(hd, -1.1, -0.2, 0.1), Ps = lerp3(A0, at(mouth, -0.02, -0.08, 0.1), u), w = 0.24 * (1 - 0.75 * u);   // (qa) low: across Mom's book, never her face
      card(`sheet${f % 3}`, (p) => Y.fxSheet(p, (f % 3) * 0.9, pair), Ps, w, w, { cw: 256, ch: 256 });
    }
    // ---- CHOMP! the jaw snaps shut (549-556) ----
    const ch = env(f, 549, 553, 2, 4); if (ch > 0) word("chomp", "CHOMP!", ["#ffffff", "#ff7a4a"], at(hd, 0.27 + 0.21 * ch, -0.05, 0.05), 0.42 * ch, { bot: 0.8 });   // (qa) a fitted word (sideWord rejected some frames: it blinked on/off)
    // ---- the FACE COPIER thought-cloud (600-660) ----
    const cp = env(f, 600, 656, 6, 6);
    if (cp > 0) {
      const A = at(hd, -0.06, 0.55, 0.08), c = Math.floor(Math.max(0, f - 604) / 2) / 15, hearts = clamp01((f - 630) / 6), ph = Math.floor(f / 4) % 2, w = scrW(A, 0.56) * cp;   // (qa) ~half the frame wide: the copier gag must read at phone size
      const R = fitX(id, f, A, w, w * 0.75, { bot: 0.6, kmin: 0.8, above: [at(hd, 0, 0.2, 0), at(headAt(id, t, "mom"), 0, 0.18, 0)] });
      const [Q, wq] = near(R.P, w * R.k);   // (qa) slid toward the lens: never cut by a ceiling rail / ad
      card(`copier${Math.round(c * 15) % 30}|${Math.round(hearts * 4)}|${ph}`, (p) => Y.fxCopier(p, c % 1, hearts, ph), Q, wq, wq * 0.75, { cw: 1024, ch: 768 });
    }
    // ---- the CATCH-O-METER (696-786): one card, rows fill in turn ----
    const mk = env(f, 696, 782, 6, 6);
    if (mk > 0) {
      const A = at(hd, 0.1, 0.52, 0.1), v1 = smooth((f - 702) / 8), v2 = 0.6 * smooth((f - 731) / 8), v3 = 0.1 * smooth((f - 774) / 6), hi = f < 719 ? 0 : f < 750 ? 1 : 2, w = scrW(A, 0.5) * mk;   // (qa) a fixed ~46 % of the frame width in every framing: "60%" / "10%" readable
      const ph = Math.floor(f / 4) % 2, vals: [number, number, number] = [Math.round(v1 * 50) / 50, Math.round(v2 * 50) / 50, Math.round(v3 * 50) / 50];
      const R = fitX(id, f, A, w, w * 0.75, { bot: 0.55, kmin: 0.9, above: [at(hd, 0, 0.3, 0), at(headAt(id, t, "mom"), 0, 0.3, 0), at(headAt(id, t, "stranger"), 0, 0.3, 0)] });
      const [Q, wq] = near(R.P, w * R.k);   // (qa) slid toward the lens: the handrails + ceiling ads never cut the board
      card(`meter${vals.join(",")}|${hi}|${ph}`, (p) => Y.fxMeter(p, vals, hi, ph), Q, wq, wq * 0.75, { cw: 1024, ch: 768 });
    }
    // ---- the yawn lines (Mom, BEAN's catches, the friend, the courier) ----
    haw("mom", { side: -1, until: 786 }); haw("friend", { until: 786 }); haw("bean", { until: 786 }); haw("stranger", { side: -1, until: 786 });
    // ---- "...hm." (the pathetic mini-yawn) ----
    const hm = env(f, 776, 784, 3, 3); if (hm > 0) sideWord("hm", "...hm.", ["#ffffff", "#c8c8d8"], hd, 0.25, 0.36 * hm, -1, 0.12, true);
  } else if (id === 4) {
    const G = dogAt(id, t), dh = headAt(id, t, "dog"), ds = dogState(id, t);
    // ---- zzz off the sleeping dog ----
    const zz = env(f, BEAT.turn, 810, 1, 5) * (1 - ds.awake);
    if (zz > 0.02) { const v = ((f - 790) % 20) / 20; card(`zzz${Math.round(v * 10)}`, (p) => Y.fxZzz(p, v), at(dh, 0.2, 0.22, 0.04), 0.22 * zz, 0.33 * zz, { cw: 256, ch: 384 }); }
    // ---- the yawn lines + "yip!" at the end of each dog yawn ----
    haw("bean", { side: -1 }); haw("dog", { side: 1 }); haw("stranger", { side: 1 });
    for (const [, b] of YAWNS.dog) { const yp = env(f, b - 5, b + 3, 2, 4); if (yp > 0) sideWord("yip", "yip!", ["#ffffff", "#ffd27a"], dh, 0.17, 0.3 * yp, -1, 0.12, false, "dog"); }
    // ---- the tags with arrows ----
    if (G.tag) {
      const tg = G.tag, f0 = tg === "HUMAN" ? 888 : tg === "OWNER" ? 918 : 953, f1 = tg === "HUMAN" ? 910 : tg === "OWNER" ? 941 : 982, k = env(f, f0, f1, 5, 4);
      const who = tg === "STRANGER" ? "stranger" : "bean", hP = headAt(id, t, who), w = (tg === "STRANGER" ? 0.46 : 0.4) * k;
      const col = tg === "HUMAN" ? "#3a9aff" : tg === "OWNER" ? "#2fbf6a" : "#ee5533";
      // (the courier stands outside the window: his tag hangs on the ROOM side of the wall, in front of the glass)
      if (k > 0.02) card(`tag${tg}`, (p) => Y.fxTagArrow(p, tg, col), fit(id, f, at(hP, 0, 0.34 + w * 0.3, who === "stranger" ? 0.6 : 0.06), w, w * 0.75, { bot: 0.7 }), w, w * 0.75, { cw: 512, ch: 384 });
    }
    // ---- the big tick / cross by the dog ----
    if (G.mark) {
      // (qa) above-LEFT of the dog's head (it judges the dog; screen-right of it are BEAN's hands)
      const f0 = G.mark > 0 ? 940 : 966, f1 = G.mark > 0 ? 949 : 984, k = env(f, f0, f1, 4, 4);
      if (k > 0.02) card(`mark${G.mark}${pair}`, (p) => (G.mark > 0 ? D.dTick(p, pair) : D.dCross(p, pair)), fit(id, f, at(dh, -0.27, 0.22, 0.06), 0.26 * k, 0.26 * k, { bot: 0.8 }), 0.26 * k, 0.26 * k);
    }
    // ---- nothing happens: a cricket + a tumbleweed ----
    const cr = env(f, 968, 984, 4, 4); if (cr > 0) { const ph = Math.floor(f / 3) % 2; card(`cricket${ph}`, (p) => Y.fxCricket(p, ph), fit(id, f, at(DOG_AT, 0.46, 0.08, 0.25), 0.44 * cr, 0.22 * cr, { bot: 0.8 }), 0.44 * cr, 0.22 * cr, { cw: 512, ch: 256 }); }   // (qa) bigger: "chirp" readable
    if (f >= 970 && f < 992) { const u = (f - 970) / 22, x = -1.1 + 2.3 * u, rot = -u * 9; card(`tumble${Math.round(rot * 4)}`, (p) => Y.fxTumble(p, rot), at(DOG_AT, x, 0.19 + 0.04 * Math.abs(Math.sin(u * 14)), -0.5), 0.36, 0.36, { cw: 256, ch: 256 }); }   // (qa) 2x, on the rug BEHIND the dog (above the caption band)
  }
  return out;
};
/** the AHHH burst: above BEAN's head (its bottom above his hair), inside the frame; shrinks when the framing is tight */
const ahhhFit = (f: number) => { const id = 3, hd = headAt(id, f / FPS), R = fitX(id, f, at(hd, 0.05, 0.62, 0.06), 0.62, 0.465, { bot: 0.3, top: 0.025, above: [at(hd, 0, 0.36, 0)], kmin: 0.5 }); return { P: R.P, w: 0.62 * R.k }; };
/** the AHHH burst's screen rect (top fractions 0..1: x0, y0, x1, y1) for fx_vision's ChillOverlay (keeps the burst clear) */
export const ahhhRect = (f: number): [number, number, number, number] | null => {
  const wa = env(f, BEAT.peakFace, 545, 2, 5);
  if (wa <= 0) return null;
  const R = ahhhFit(f), w = R.w * wa, B = camB(3, f), [sx, sy, z] = scr(B, R.P), hw = w / 2 / (z * B.th * ASP), hh = (w * 0.375) / (z * B.th);
  return [(sx - hw + 1) / 2, (1 - (sy + hh)) / 2, (sx + hw + 1) / 2, (1 - (sy - hh)) / 2];
};
/** a world point's position on screen at frame f of shot id (fractions 0..1 from the top-left), null when behind the lens */
export const screenOf = (id: number, f: number, P: V3): [number, number] | null => {
  const B = camB(id, f), d: V3 = [P[0] - B.pos[0], P[1] - B.pos[1], P[2] - B.pos[2]];
  if (dot(d, B.fw) < 0.05) return null;
  const [sx, sy] = scr(B, P);
  return [(sx + 1) / 2, (1 - sy) / 2];
};
