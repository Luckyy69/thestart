// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat). The list:
// (shot 1) THE MOUTHPORT CARD: the crisp open AAH mouth (fx_port drawMouthFace: lips, teeth, the tongue + the chili chunk, the
// throat + uvula) EXACTLY on BEAN's mouth (cast MOUTHPORT_AT, story MOUTH_D) in the very same opening state as his head card
// (cast aahGeom), from 76 to the end of the dissolve (98): crisp at 2048 down to ~0.3 m; the "21°C" badge ping sparkles
// (24-34, round the badge, never over the digits); the CHOMP! burst + chili crumbs (65-75, beside his head, off his eyes);
// (shot 2) the lockpick's tink sparks (176-187, frame pairs), the CLICK burst + "CLICK!" at body LOCK_AT on 187 (off the 43°C
// digits, held to 197), red alarm rays behind the hero lamp (188-197: gone before the push covers it); (shot 3) a "!" over the
// officer on the jolt (220-232), the slam's impact ring at props FIRE_AT (241-249), "FIRE!" bursting out of his scream (238-254);
// (shot 4) THE MEME: THE FLAMETHROWER (fx_chili fxFlame: from his roaring mouth (cast mouthAt) to SCREEN-LEFT, >= 40 % of the
// frame width, its length FITTED to the frame so it never meets the edge, two drawings on frame pairs (memeAt.flick), never a
// strobe), STEAM jets from both ears (cast earAt, 257-), the pop-art ring BEHIND his head; (shot 5) smoke curls off his singed
// hair (334-400), the SPRINKLER sweat (reactAt.sweat), the TEAR FOUNTAINS (reactAt.cry: from his eyes (cast eyeAt) into two
// growing puddles), dust puffs under the running nose's feet, THE TUMBLEWEED (reactAt.tumble: rolling + bouncing across the
// street behind them at z TUMBLE_Z, x -2.2 -> 2.2); (shot 6) "GULP!" on each gulp (585, 627, 644, 656), THE CANDY SPARKLES
// (birdAt.candy: twinkles + wrapped candies round the bird, 661-676); (shot 7) a soft halo round the bird while it is small
// (690-784), THE SEEDS (seedsAt.drop: a sprinkle falling from the bird's feet), a leafy pop at each sprout (seedsAt.sprout(i));
// (shot 8) a leafy puff as the sign lands (856-866), the BONK burst + "BONK!" + a ring of cartoon STARS circling BEAN's head
// (940-960).
// The full-frame overlay is fx_vision.tsx (Chili.tsx draws it): LeafWipe (story leafAt).
// RULES: no pops (every card scales or fades in/out), pure functions of (id, t) (seeded; two-drawing alternations on frame
// PAIRS, never a strobe), every effect is GONE before its shot's portal push / hard cut / the leaf wipe (except the portal
// face), cards stay clear of faces and >= 0.6 m off the lens (except the portal face). Words / bursts / sparkles are CLAMPED
// into the frame from the shot's camera (story camAt): fully inside with a margin, out of the watermark corner (top-left) and
// the caption band. Small text: >= 5 % of the frame height or left out.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, MOUTH_D, PORTAL_SPANS, STREET, JUNGLE, TUMBLE_Z, SIGN_L, READ_L, camAt, clamp01, smooth, GULPS,
  hookAt, tongueAt, hqAt, memeAt, reactAt, birdAt, beanJAt, seedsAt, SPROUT_N,
} from "./story";
import { MOUTHPORT_AT, mouthAt, headAt, earAt, eyeAt, noseAt, aahAt, beanAt } from "./cast";
import { aahGeom, AAH } from "./cast_chili";
import { LOCK_AT, LAMP_AT } from "./body";
import { FIRE_AT, SPROUT_AT, LAST_PEP_AT } from "./props";
import { drawMouthFace } from "./fx_port";
import * as X from "./fx_chili";
import { dSound, dImpact, dOrbit } from "./fx_nose";
import { fxTumble, fxSmoke, fxPuff, glow, starPts } from "./fx_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pulse = (f: number, f0: number, up: number, hold: number, down: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, down));
const TUMBLE_ZF = 0.75;

/** the MOUTHPORT card's world centre (== cast MOUTHPORT_AT, 1 cm toward the lens so it sits over the head card) */
export const MOUTHPORT_C = (id: number): V3 => at(MOUTHPORT_AT(id), 0, 0, 0.01);
/** is the MOUTHPORT card on at frame f of shot id (its alpha): portal 1 out (shot 1), from 76 (the mouth is ~open: it draws the
 *  same opening state as the head card, so the fade-in never shows) to the end of the dissolve */
export const portK = (id: number, f: number) => {
  let k = 0;
  for (const P of PORTAL_SPANS) if (P.out === id && id === 1) k = Math.max(k, clamp01((f - (P.f0 - 4)) / 3));
  return k;
};

// ---------------- the frame guard (the shot's camera: story camAt) ----------------
type Basis = { pos: V3; fw: V3; rt: V3; up: V3; ty: number; tx: number };
const basisOf = (id: number, f: number): Basis => {
  const c = camAt(id, f), d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], l = Math.hypot(...d) || 1;
  const fw: V3 = [d[0] / l, d[1] / l, d[2] / l], rr: V3 = [-fw[2], 0, fw[0]], rl = Math.hypot(...rr) || 1, rt: V3 = [rr[0] / rl, 0, rr[2] / rl];
  const up: V3 = [rt[1] * fw[2] - rt[2] * fw[1], rt[2] * fw[0] - rt[0] * fw[2], rt[0] * fw[1] - rt[1] * fw[0]];
  const ty = Math.tan((c.fov * Math.PI) / 360);
  return { pos: c.pos, fw, rt, up, ty, tx: ty * (1080 / 1920) };
};
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** keep a camera-facing card (centre P, w x h m) fully inside the frame with a margin, out of the watermark corner and (cap) the
 *  caption band: returns the shifted centre (moved in the camera plane) */
const guard = (B: Basis, P: V3, w: number, h: number, o: { cap?: boolean; m?: number; max?: number } = {}): V3 => {
  const v: V3 = [P[0] - B.pos[0], P[1] - B.pos[1], P[2] - B.pos[2]], d = dot(v, B.fw);
  if (d < 0.3) return P;
  const sx = d * B.tx, sy = d * B.ty, m = o.m ?? 0.06;
  let x = dot(v, B.rt) / sx, y = dot(v, B.up) / sy;
  const hw = w / 2 / sx, hh = h / 2 / sy;
  const yLo = (o.cap ?? true) ? -0.62 : -1 + m;
  x = Math.max(-1 + m + hw, Math.min(1 - m - hw, x));
  y = Math.max(yLo + hh, Math.min(1 - m - hh, y));
  // the watermark corner (top-left: x < -0.2 NDC, y > 0.74): drop below it
  if (x - hw < -0.2 && y + hh > 0.72) y = 0.72 - hh;
  let dx = x * sx - dot(v, B.rt), dy = y * sy - dot(v, B.up);
  if (o.max !== undefined) { const l = Math.hypot(dx, dy); if (l > o.max) { dx *= o.max / l; dy *= o.max / l; } }
  return [P[0] + B.rt[0] * dx + B.up[0] * dy, P[1] + B.rt[1] * dx + B.up[1] * dy, P[2] + B.rt[2] * dx + B.up[2] * dy];
};
/** how much room (m, in the plane of P) there is from P to the frame's left (sd -1) / right (sd +1) edge (with a margin) */
const roomSide = (B: Basis, P: V3, sd: number, m = 0.05) => {
  const v: V3 = [P[0] - B.pos[0], P[1] - B.pos[1], P[2] - B.pos[2]], d = dot(v, B.fw);
  const sx = d * B.tx, x = dot(v, B.rt) / sx;
  return Math.max(0, (sd < 0 ? x - (-1 + m) : 1 - m - x) * sx);
};
const roomLeft = (B: Basis, P: V3, m = 0.05) => roomSide(B, P, -1, m);

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), pair = Math.floor(f / 2) % 2, B = basisOf(id, f);
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (Math.abs(w) < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  /** a sound word on a jagged burst (1024 x 512), scaled in over 3 frames, held, faded; clamped into the frame */
  const word = (key: string, text: string, P: V3, h: number, k: number, burst: [string, string], txt: string[], tilt = -0.08) => {
    if (k <= 0.01) return;
    const s = 0.5 + 0.5 * k, w = 2 * h;
    card(`${key}|${text}|${pair}|${Math.round(s * 10)}`, (p) => { p.g.globalAlpha = Math.min(1, k * 1.5); dSound(p, text, pair, burst, txt, tilt); p.g.globalAlpha = 1; }, guard(B, P, w, h), w * s, h * s, { cw: 1024, ch: 512 });
  };
  // ================= shot 1: THE HOOK =================
  if (id === 1) {
    // ---- the portal face: BEAN's open mouth, in the head card's opening state, crisp ----
    const ek = portK(id, f);
    if (ek > 0.01) {
      const G = aahGeom(aahAt(id, t)), px = 1300 / AAH.w, cy = 1024 + (G.y - AAH.y) * px, wpx = G.w * px;
      // (qa) the chili chunk shrinks away (swallowed) before the dissolve (82-88): no ghost chunk drifting over the tongue world
      const chk = Math.round((1 - rmp(f, 82, 6)) * 8) / 8;
      card(`mouthport|${Math.round(ek * 8)}|${Math.round(wpx)}|${chk}`, (p) => { p.g.globalAlpha = ek; drawMouthFace(p.g, 1024, cy, wpx, { chunk: chk }); p.g.globalAlpha = 1; }, MOUTHPORT_C(id), MOUTH_D * 1.58, MOUTH_D * 1.58, { cw: 2048, ch: 2048 });
    }
    // ---- the "21°C" badge ping: sparkles round the badge (24-34) ----
    const H = hookAt(id, t);
    if (H.ping > 0.02) card(`ping|${pair}|${Math.round(H.ping * 6)}`, (p) => { p.g.globalAlpha = H.ping; ring4(p, pair); p.g.globalAlpha = 1; }, at(STREET, READ_L[0], READ_L[1], READ_L[2] + 0.08), 0.32 * (0.7 + 0.3 * H.ping));
    // ---- the CHOMP! burst (beside his head, screen-left, off his eyes) + chili crumbs at the bite ----
    const ch = pulse(f, 65, 2, 6, 3);
    if (ch > 0.01) {
      const hd = headAt(id, t);
      word("chomp", "CHOMP!", at(hd, 0.36, 0.3, 0.12), 0.17, ch, ["#fff04a", "#ff8a2a"], ["#ffffff", "#ffe0a0", "#ff6a2a"], -0.12);
      const v = clamp01((f - 64) / 10);
      card(`crumbs|${Math.round(v * 10)}`, (p) => dChiliCrumbs(p, v), at(mouthAt(id, t), 0.14, -0.16, 0.1), 0.2, 0.3, { cw: 256, ch: 384 });
    }
  }
  // ================= shot 2: TONGUE SECURITY =================
  if (id === 2) {
    const Tg = tongueAt(id, t);
    const key: V3 = [LOCK_AT[0], LOCK_AT[1] - 0.025, LOCK_AT[2] + 0.07];
    // the lockpick's tink sparks (frame pairs)
    if (f >= 176 && f < 187 && pair) card(`tink|${f % 4 < 2 ? 0 : 1}`, (p) => X.fxSparkles(p, 1, 3, 11 + (f % 4 < 2 ? 0 : 1)), at(key, 0.02, 0.02, 0.01), 0.09);
    // THE CLICK: an impact ring at the lock + "CLICK!" beside the box (off the 43°C digits)
    if (f >= 187 && f < 198) {
      const v = clamp01((f - 187) / 10), k = rmp(f, 187, 2) * (1 - rmp(f, 194, 4));
      // (qa) the ring rings the whole PLATE (never across its digits); "CLICK!" big, up + right over the tongue
      card(`clickring|${Math.round(v * 10)}`, (p) => clickRing(p, v), at(LOCK_AT, 0, 0, 0.06), 0.72);
      word("click", "CLICK!", at(LOCK_AT, 0.5, 0.5, 0.15), 0.27, k, ["#fff6b0", "#ffd23a"], ["#ffffff", "#e8f4ff", "#7ab8ff"], -0.1);
    }
    // red alarm rays behind the hero lamp (188-197)
    if (f >= 188 && f < 198 && Tg.red > 0.01) { const v = clamp01((f - 188) / 10); card(`rays|${pair}|${Math.round(v * 10)}`, (p) => X.fxRays(p, v, pair), at(LAMP_AT, 0, 0, -0.05), 0.62, 0.62, { soft: true }); }
  }
  // ================= shot 3: BRAIN ALARM =================
  if (id === 3) {
    const H = hqAt(id, t), hd = headAt(id, t, "officer");
    const bang = pulse(f, 220, 2, 8, 3);
    if (bang > 0.01) card(`bang|${pair}`, (p) => { p.g.globalAlpha = bang; X.fxBangMark(p, pair); p.g.globalAlpha = 1; }, guard(B, at(hd, 0.28, 0.32, 0.15), 0.16, 0.24), 0.16 * (0.6 + 0.4 * bang), 0.24 * (0.6 + 0.4 * bang), { cw: 256, ch: 384 });
    // (qa) the impact burst sits BEHIND the slam arm's front card (z +0.24): the palm on the cap reads over it
    if (f >= 241 && f < 250) { const v = (f - 241) / 9; card(`slam|${Math.round(v * 9)}`, (p) => dImpact(p, v, 7), at(FIRE_AT, 0, 0.06, 0.12), 0.5); }
    // (qa) "FIRE!" big (>= 6 % of the frame height) over the ALARM screen's glass, above his head: off the bezel + the sign
    const fk = pulse(f, 238, 3, 11, 3);
    word("fire", "FIRE!", at(hd, 0.17, 1.06, 0.5), 0.62, fk, ["#ff3a2a", "#ffd23a"], ["#ffffff", "#fff0a0", "#ff8a2a"], -0.1);
    void H;
  }
  // ================= shot 4: THE PEAK (the meme) =================
  if (id === 4) {
    const M = memeAt(id, t), m = mouthAt(id, t), hd = headAt(id, t);
    // the pop-art ring BEHIND his head
    card(`ring|${M.buzz}`, (p) => X.fxPopRing(p, 1, M.buzz), at(hd, 0, 0.05, -0.2), 1.25, 1.25, { cw: 1024, ch: 1024, soft: true });
    // THE FLAMETHROWER: the root at his mouth, to screen-left; its length fitted to the frame (>= 40 % of its width)
    const P0: V3 = at(m, 0, 0, 0.07), room = roomLeft(B, P0, 0.09), Lw = Math.min(0.9, room / 0.977);
    // (qa) a FAT jet (h 0.62 w: the 2:1 drawing stretched taller = billowing lobes), not a laser
    const fk = Math.round(M.fire * 8) / 8, w = Lw * (0.92 + 0.08 * M.fire), h = w * 0.8;
    const C: V3 = [P0[0] - B.rt[0] * (0.4766 * w), P0[1] - B.rt[1] * (0.4766 * w), P0[2] - B.rt[2] * (0.4766 * w)];
    card(`flame|${M.flick}|${fk}`, (p) => X.fxFlame(p, M.flick, fk), C, w, h, { cw: 2048, ch: 1024 });
    // STEAM jets out of both ears (rising + outward), two drawings
    if (M.steam > 0.01) for (const sd of [-1, 1]) {
      const e = earAt(id, t, sd), rot = -sd * (sd > 0 ? 0.28 : 0.45), L = 0.54 * (0.5 + 0.5 * M.steam), W2 = L / 2.2;   // (qa) fat, opaque, up beside the hair: in frame, off the thermometer
      // the jet's base (the card's bottom centre) sits on the ear: the centre is half a length along the (rotated) up
      const ux = -Math.sin(rot), uy = Math.cos(rot), c: V3 = [e[0] + (B.rt[0] * ux + B.up[0] * uy) * L / 2, e[1] + (B.rt[1] * ux + B.up[1] * uy) * L / 2, e[2] + 0.07];   // (qa) in FRONT of the meme head card (+0.035)
      card(`steam${sd}|${(f >> 1) % 2}|${Math.round(M.steam * 6)}`, (p) => X.fxSteamJet(p, ((f >> 1) + (sd > 0 ? 1 : 0)) % 2, M.steam), c, W2, L, { cw: 256, ch: 768, rot, soft: true });
    }
    // (qa) the deadpan "21°C" ping on "room temperature" (284-): sparkles round the badge (as in shot 1), the digits stay clear
    const dp = pulse(f, 284, 3, 6, 5);
    if (dp > 0.02) card(`ping4|${pair}|${Math.round(dp * 6)}`, (p) => { p.g.globalAlpha = dp; ring4(p, pair); p.g.globalAlpha = 1; }, at(STREET, READ_L[0], READ_L[1], READ_L[2] + 0.08), 0.34 * (0.7 + 0.3 * dp));
  }
  // ================= shot 5: THE REACTIONS =================
  if (id === 5) {
    const R = reactAt(id, t), hd = headAt(id, t);
    // smoke curls off his singed hair (334-400)
    const sm = 1 - rmp(f, 380, 20);
    if (sm > 0.01) for (const sd of [-1, 1]) card(`smoke${sd}|${(f >> 2) % 3}|${Math.round(sm * 6)}`, (p) => fxSmoke(p, 0.85 * sm, ((f >> 2) % 3) * 0.9 + (sd > 0 ? 1.5 : 0)), at(hd, sd * 0.13, 0.36 + 0.02 * ((f >> 2) % 3), 0.02), 0.16, 0.24, { cw: 256, ch: 384, soft: true });
    // THE SPRINKLER: two arcing jets of sweat from his scalp, sweeping
    if (R.sweat > 0.01) {
      // the card is as wide as the wider side allows; each side's reach is fitted to its own room (never meets the frame edge)
      const noz: V3 = at(hd, 0, 0.2, 0.09), rl = roomSide(B, noz, -1), rr = roomSide(B, noz, 1), W2 = Math.min(1.1, 2 * 0.98 * Math.max(rl, rr)), H2 = W2 * (1024 / 1536), cy = H2 * ((1000 - 512) / 1024);
      const kl = Math.min(1, rl / (W2 / 2)), kr = Math.min(1, rr / (W2 / 2));
      card(`sprink|${pair}|${Math.round(R.spin * 4) % 40}|${Math.round(R.sweat * 6)}|${Math.round(kl * 10)}|${Math.round(kr * 10)}`, (p) => X.fxSprinkler(p, R.spin * 0.5, R.sweat, pair, kl, kr), at(noz, 0, cy, 0), W2, H2, { cw: 1536, ch: 1024 });
    }
    // THE TEAR FOUNTAINS: from his eyes, arcing out into two growing puddles beside his feet
    if (R.cry > 0.01) for (const sd of [-1, 1]) {
      // (qa) the right arc lands in the gap IN FRONT of the thermometer's bulb (never across its face); the left stays inside
      // the frame with its splash (a wider margin)
      const e = eyeAt(id, t, sd), W2 = Math.min(sd > 0 ? 0.36 : 0.56, roomSide(B, e, sd, 0.15) / 0.84) * (0.6 + 0.4 * R.cry), H2 = 1.5, ex = (70 / 1024 - 0.5) * W2, ey = (0.5 - 120 / 1024) * H2;
      const c: V3 = [e[0] + sd * (-ex + 0.03), e[1] - ey, e[2] + 0.05];
      card(`tears${sd}|${pair}|${Math.round(R.cry * 6)}`, (p) => X.fxFountain(p, R.cry, pair), c, sd * W2, H2, { cw: 1024, ch: 1024 });
    }
    const pk = rmp(f, 380, 24) * (1 - rmp(f, 452, 12));
    if (pk > 0.01) for (const sd of [-1, 1]) card(`puddle${sd}|${Math.round(pk * 8)}|${pair}`, (p) => X.fxPuddle(p, pk, pair), at(beanAt(id, t), sd < 0 ? -0.5 : 0.36, 0.006, 0.12), 0.46, 0.23, { cw: 512, ch: 256, flat: true });
    // dust puffs under the running nose's feet (once it is on the cobbles)
    const nz = noseAt(id, t);
    if (nz && f >= 438) for (let i = 0; i < 3; i++) {
      const fi = f - 2 * i - (f % 2), nzi = noseAt(id, fi / FPS);
      if (!nzi) continue;
      const a = 0.8 * (1 - i / 3);
      card(`npuff${i}|${fi % 4}`, (p) => fxPuff(p, a, 3 + (fi % 4), "#efe2cc", "#fff6e8"), [nzi[0] - 0.05, 0.04, nzi[2] - 0.01], 0.1 + 0.03 * i, 0.08 + 0.02 * i, { soft: true });
    }
    // THE TUMBLEWEED: rolling + bouncing across the street behind them (450-496)
    // (qa) it rolls IN FRONT of them (z TUMBLE_ZF: never hidden behind BEAN + the thermometer), in from screen-left at 450,
    // across their feet, over the BEAN-thermometer gap ON "nothing" (463), out screen-right by ~478 (before the leaf wipe)
    if (R.tumble > 0 && R.tumble < 1 && f < 482) {
      const x = -0.6 + 0.068 * (f - 450), r = 0.25, bounce = Math.abs(Math.sin((f - 450) * 0.36)) * 0.1, rot = -(x + 2.2) / r;
      card(`tumble|${Math.round(rot * 8) % 50}|${pair}`, (p) => { p.g.scale(2, 2); fxTumble(p, pair); }, at(STREET, x, r + bounce, TUMBLE_ZF), 2 * r, 2 * r, { rot });
      if (bounce < 0.03) card(`tdust|${Math.round(x * 4)}`, (p) => fxPuff(p, 0.7, 5, "#e8d8bc", "#f6ecd8"), at(STREET, x - 0.18, 0.06, TUMBLE_ZF - 0.05), 0.34, 0.18, { soft: true });
    }
  }
  // ================= shots 6-8: THE JUNGLE (one timeline: global frame) =================
  if (id >= 6) {
    const Bd = birdAt(id, t), J = beanJAt(id, t), S = seedsAt(id, t);
    // GULP! on each gulp (held 11 frames, the newest one only)
    let gi = -1; for (let i = 0; i < 4; i++) if (f >= GULPS[i] - 1 && f < GULPS[i] + 11) gi = i;
    if (gi >= 0 && Bd.mode === "perch") {
      const g0 = GULPS[gi] - 1, k = rmp(f, g0, 2) * (1 - rmp(f, g0 + 9, 3)), bh = headAt(id, t, "bird");
      word(`gulp${gi}`, "GULP!", at(bh, -0.42, 0.22, 0.12), 0.26, k, ["#ffffff", "#bff0ff"], ["#ffffff", "#e0f8ff", "#3ab0e8"], -0.1 + 0.05 * gi);
    }
    // THE CANDY SPARKLES (661-676): twinkles + three wrapped candies circling the bird
    if (Bd.candy > 0.01) {
      const bh = headAt(id, t, "bird"), k = Bd.candy;
      card(`candyS|${pair}|${Math.round(k * 6)}`, (p) => { p.g.globalAlpha = k; ring4(p, pair); p.g.globalAlpha = 1; }, at(bh, 0, -0.02, 0.1), 0.95 * (0.7 + 0.3 * k));
      // (qa B8) three BIG wrapped candies (3x) orbiting a point left of the bird (toward the frame centre), each kept fully in frame
      const oc = at(bh, -0.36, -0.04, 0.16);
      for (let i = 0; i < 3; i++) {
        const a = (f - 661) * 0.22 + (i / 3) * Math.PI * 2, w = 0.3 * k, P = guard(B, at(oc, Math.cos(a) * 0.3, Math.sin(a) * 0.17, 0.05 * Math.sin(a)), 0.32, 0.32, { m: 0.04 });
        card(`candy${i}|${Math.round(k * 8)}`, (p) => X.fxCandy(p, ["#ff4a8a", "#3ac8ff", "#ffb82a"][i]), P, w, w / 2, { cw: 256, ch: 128, rot: a * 0.5 });
      }
    }
    // the take-off + the valley: a soft warm halo round the bird while it is small (690-784)
    if (Bd.mode === "fly" && f >= 690 && f < 784) {
      const hk = rmp(f, 696, 10) * (1 - rmp(f, 772, 10));
      if (hk > 0.01) card(`halo|${Math.round(hk * 6)}`, (p) => { glow(p, 256, 256, 250, "#fff6c8", 0.3 * hk); glow(p, 256, 256, 120, "#ffffff", 0.22 * hk); }, at(Bd.pos, 0, 0.12, -0.05), 1.6, 1.6, { soft: true });
    }
    // THE SEEDS: a sprinkle from the bird's feet falling in an arc (738-756), five releases
    if (S.drop > 0.01) for (let i = 0; i < 5; i++) {
      const fi = 738 + 3 * i, dt = (f - fi) / FPS;
      if (dt < 0 || dt > 0.9) continue;
      const b0 = birdAt(id, fi / FPS).pos, b1 = birdAt(id, (fi + 1) / FPS).pos;
      const vx = (b1[0] - b0[0]) * FPS * 0.6, vz = (b1[2] - b0[2]) * FPS * 0.6;
      const P: V3 = [b0[0] + vx * dt, b0[1] - 0.05 - 0.5 * 9.8 * dt * dt * 0.6, b0[2] + vz * dt];
      card(`seeds${i}|${pair}`, (p) => { p.g.globalAlpha = S.drop * (1 - Math.max(0, dt - 0.6) / 0.3); X.fxSeeds(p, pair); p.g.globalAlpha = 1; }, P, 0.9, 0.9, { soft: true });
    }
    // a leafy pop at each sprout
    for (let i = 0; i < SPROUT_N; i++) {
      const k = S.sprout(i);
      if (k > 0.01 && k < 0.999) { const v = k; card(`sprout${i}|${Math.round(v * 10)}`, (p) => X.fxLeafPuff(p, v, 0.35), at(SPROUT_AT(i), 0, 0.6, 0.3), 2.4); }
    }
    // a leafy puff as the sign lands in the bush (856-866)
    if (f >= 855 && f < 867) { const v = (f - 855) / 12; card(`signpuff|${Math.round(v * 12)}`, (p) => { p.g.globalAlpha = 0.85; X.fxLeafPuff(p, v, 0); p.g.globalAlpha = 1; }, at(JUNGLE, SIGN_L[0], 0.3, SIGN_L[2] + 0.22), 0.7); }   // (qa B14) leaves only, low at the stake
    // (qa B15) a glint on the last pepper as BEAN eyes it + reaches (924-940)
    const gl = pulse(f, 922, 4, 10, 4);
    if (gl > 0.02) card(`lpGlint|${pair}|${Math.round(gl * 6)}`, (p) => { p.g.globalAlpha = gl; p.poly(starPts(256, 256, 150 + 40 * pair, 4, 0.18, 0.2 * pair), "#ffffff", 6); p.dot(256, 256, 30, "#fffbe0"); p.g.globalAlpha = 1; }, at(LAST_PEP_AT, -0.03, 0.06, 0.12), 0.26, 0.26);
    // THE BONK (940): an impact burst at the contact (his crown), "BONK!", then a ring of stars + birdies circling his head
    if (f >= 940) {
      // (qa B9) 2x: the burst on his crown, the "BONK!" word just right of his head (below the tipped board, off its text)
      const hd = headAt(id, t), top = at(hd, 0, 0.24, 0.12), v = clamp01((f - 940) / 10);
      if (f < 950) card(`bonkI|${Math.round(v * 10)}`, (p) => dImpact(p, v, 9), top, 1.0);
      const k = rmp(f, 940, 2) * (1 - rmp(f, 952, 6));
      word("bonk", "BONK!", at(hd, 0.58, -0.06, 0.15), 0.4, k, ["#fff04a", "#ffffff"], ["#ffffff", "#fff0a0", "#ff6a2a"], 0.1);
      const sk = rmp(f, 942, 4), ang = (f - 942) * 0.32;
      if (sk > 0.01) { const oc = guard(B, at(hd, 0, 0.29, 0), 0.86, 0.43, { cap: false, m: 0.03, max: 0.16 }); for (const front of [false, true]) card(`orbit${front ? 1 : 0}|${Math.round(ang * 10) % 63}|${pair}`, (p) => dOrbit(p, ang, pair, front), at(oc, 0, 0, front ? 0.12 : -0.06), 0.86 * sk, 0.43 * sk); }
    }
    void J;
  }
  void cam; void glow;
  return out;
};

// ---------------- small local drawings ----------------
/** four twinkly stars round a disc (512 x 512): the badge PING (the middle stays clear: the digits) */
const ring4 = (p: Pen, ph: number) => {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.4 + 0.15 * ph, r = 215, x = 256 + Math.cos(a) * r, y = 256 + Math.sin(a) * r, s = (i + ph) % 2 ? 36 : 24;
    p.poly(starPts(x, y, s, 4, 0.25, 0), i % 2 ? "#fff6a0" : "#ffffff", 5);
  }
};
/** the CLICK ring (512 x 512): an expanding ring of speed ticks + a thin ring, the middle (the lock's digits) left clear */
const clickRing = (p: Pen, v: number) => {
  p.g.globalAlpha = 1 - v * v;
  p.arc(256, 256, 150 + 70 * v, 150 + 70 * v, 0, 360, 10, "#ffffff");
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + 0.26, r0 = 175 + 60 * v, r1 = r0 + 50; p.stroke([[256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1]], 12, "#241726"); p.stroke([[256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1]], 5, "#fff6b0"); }
  p.g.globalAlpha = 1;
};
/** red chili CRUMBS + a bite puff (256 x 384): v 0..1 (they fly + fall + fade) */
const dChiliCrumbs = (p: Pen, v: number) => {
  for (let i = 0; i < 9; i++) {
    const x = 128 + 150 * (Math.sin(i * 7.3) * 0.5) * (0.5 + v), y = 40 + 260 * v * (0.5 + 0.5 * Math.abs(Math.sin(i * 3.1))), s = 14 + 7 * (i % 3);
    // (qa) round inked blobs at full alpha that SHRINK away (no see-through outlines)
    const k = s * (1 - v * v);
    if (k > 1.5) p.ell(x, y, k, k * 0.8, i % 3 ? "#e8241e" : "#ffd8b0", 3.5);
  }
};
