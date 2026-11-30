// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat). See the brief's fx list.
// (shot 1) the "SNACK TIME!" thought bubble as BEAN springs up (a sandwich drawing), a whoosh + jump lines, the round
// X-RAY circle over his belly + thighs (the portal 0 out face: centred EXACTLY at XRAY_AT, XRAY_D across; inside: a
// cartoon x-ray of his tummy + legs where the little red-cell guys go WHEEE down a slide into his legs on hookAt.slide),
// "wheee!", a first tiny twinkle by his head on "Seriously"; (shot 2) the "1 L" splash + a cannonball splash ring (169),
// the heart's little sweat drops, "LOW" battery blinks, the operator's "?" hover, the plug's YANK spark (389); (shot 3)
// the MEME: "WHOA..." + "HEAD RUSH!" burst ABOVE his head (never on the face), orbiting stars + birdies, the wobble lines,
// the neck X-RAY circle (the portal 1 out face: XRAY2_AT, XRAY2_D: inside, the neck's two little bouncers peeking out);
// (shot 4) "PRESSURE SENSOR" badge glints, the "!" over the bouncers (652), "SQUEEZE!" from the megaphone (676: a huge
// shaky word + rings down the shaft), the heart's steam + "BA-DUM BA-DUM" (709), the vein squeeze lines (745), the
// tube's WHOOSH lines (781), the "3 SEC" STOPWATCH (841); (shot 5) the "9 G" pressure lines, the squeeze lines on legs /
// belly / arms (1042), the TOILET GAG thought bubble (a cartoon toilet with a little lid + a toilet-paper roll, tasteful,
// 1080-1112), sweat drops; (shot 6) BEAN's straining "nnngh" lines, then a single tiny sparkle that fizzles out + a "✓".
// The full-frame VISION effect (grey + sparkly stars + the black-out tunnel) is fx_vision.tsx (yours; Headrush.tsx draws it
// from story visionAt). RULES: no pops (every card scales or fades in/out), pure functions of (id, t) (seeded; two-drawing
// alternations on frame PAIRS, never a strobe), every effect is GONE before its shot's dissolve / portal push (except the
// portal faces), cards stay clear of faces and >= 0.6 m off the lens (except the portal faces).
// BUILT: drawings in fx_cards.ts (bubble, jump lines, meme words, orbit stars, sound rings, clamps, stopwatch, G lines, toilet
// bubble, nnngh, fizzle), fx_xray.ts (the two round x-ray circles), fx_draw.ts / fx_pop.ts (door + asleep kits).
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, BEAT, FPS, ROOM, W, XRAY_L, XRAY_D, XRAY2_L, XRAY2_D, VEIN_Y0, VEIN_Y1, hookAt, bodyAt, peakAt, neckAt, turnAt, endAt, smooth, clamp01, camAt } from "./story";
import { headAt, handAt, beanAt, BOUNCER_AT, BOUNCER_SC, OP_AT } from "./cast";
import { RING_AT, GAUGE_AT, HEART_AT, tubeAt, slideAt, veinAt } from "./body";
import { HUD_AT } from "./props";
import { BATT_AT, PLUG_AT } from "./sets";
import { SU } from "../bridge/cast";
import * as D from "./fx_pop";
import * as C from "./fx_cards";
import { fxSpark, fxWord } from "./fx_draw";
import { fxXrayBelly, fxXrayNeck } from "./fx_xray";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the round X-RAY circle over BEAN's belly + thighs (centre == ROOM + story XRAY_L, XRAY_D across, facing the camera):
 *  portal 0 out face; the neck X-RAY circle (== ROOM + story XRAY2_L, XRAY2_D across): portal 1 out face */
export const XRAY_AT: V3 = at(ROOM, ...XRAY_L);
export const XRAY2_AT: V3 = at(ROOM, ...XRAY2_L);
/** the thought-bubble centre over a head (up and to the right of it, so the shot-1 frame keeps it): "SNACK TIME!" (shot 1) */
export const bubbleAt = (head: V3): V3 => at(head, 0.3, 0.38, 0.02);

/** in/out envelope on FRAMES: scales in over din (a little overshoot), holds to f1, scales out over dout (0 outside) */
const env = (f: number, f0: number, f1: number, din = 5, dout = 5) => {
  if (f < f0 || f > f1 + dout) return 0;
  const u = clamp01((f - f0) / din);
  return Math.max(0, smooth(u) * (1 + 0.2 * Math.sin(u * Math.PI)) * (1 - smooth((f - f1) / dout)));
};
/** a point on the screen of shot id at frame f: (sx, sy) in -1..1 of the frame, d metres in front of the camera; also the world
 *  size of the full frame width at that depth (for cards that must sit in a tight close-up) */
const scr = (id: number, f: number, sx: number, sy: number, d: number): { p: V3; fw: number } => {
  const c = camAt(id, f), fw = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], l = Math.hypot(...fw) || 1, fv = fw.map((v) => v / l);
  const right: V3 = [-fv[2], 0, fv[0]], rl = Math.hypot(right[0], right[2]) || 1, r: V3 = [right[0] / rl, 0, right[2] / rl];
  const up: V3 = [r[1] * fv[2] - r[2] * fv[1], r[2] * fv[0] - r[0] * fv[2], r[0] * fv[1] - r[1] * fv[0]];
  const ul = Math.hypot(...up) || 1, th = Math.tan((c.fov * Math.PI) / 360), hh = d * th, hw = hh * (9 / 16);
  return { p: [c.pos[0] + fv[0] * d + r[0] * sx * hw + (up[0] / ul) * sy * hh, c.pos[1] + fv[1] * d + (up[1] / ul) * sy * hh, c.pos[2] + fv[2] * d + r[2] * sx * hw + (up[2] / ul) * sy * hh], fw: 2 * hw };
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), pair = Math.floor(f / 2) % 2;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  const burst = (key: string, text: string, P: V3, w: number, cols: [string, string] = ["#ffffff", "#ff3a3a"]) =>
    card(`${key}${pair}`, (p) => D.dBurst(p, text, "#ffe92e", "#fff6a0", cols, { ph: pair, spikes: 12 }), P, w);
  const word = (key: string, text: string, cols: [string, string], P: V3, w: number, tilt = -0.1) => card(`${key}${pair}`, (p) => D.dWord(p, text, cols, tilt + 0.03 * pair), P, w, w / 2, { cw: 512, ch: 256 });
  if (id === 1) {
    const h = hookAt(id, t), hd = headAt(id, t), O = beanAt(id, t);
    if (h.snack > 0.01) card(`snack${pair}`, (p) => C.fxSnack(p, pair), bubbleAt(hd), 0.52 * h.snack);
    const jl = env(f, BEAT.jump, BEAT.land - 2, 2, 4); if (jl > 0) card(`jump${pair}`, (p) => C.fxJump(p, pair), at(O, 0, 0.62, 0.1), 0.95 * jl, 0.95 * jl);
    if (f >= BEAT.land && f < BEAT.land + 10) { const v = (f - BEAT.land) / 10; card(`land${Math.round(v * 10)}`, (p) => C.fxLand(p, v), at(O, 0, 0.03, 0.05), 1.3, 1.3, { flat: true, soft: true }); }
    if (h.xray > 0.003) { const big = f >= 92, cw = big ? 2048 : 1024, sl = Math.round(h.slide * 100) / 100; card(`xrb|${cw}|${sl}`, (p) => fxXrayBelly(p, sl, cw), XRAY_AT, XRAY_D * h.xray, XRAY_D * h.xray, { cw, ch: cw }); }
    const tw = h.twinkle; if (tw > 0.02) card(`tw${pair}`, (p) => D.dTing(p, pair), at(hd, 0.28, 0.12, 0.05), 0.1 * tw, 0.1 * tw, { cw: 256, ch: 256 });
  } else if (id === 2) {
    const B = bodyAt(id, t);
    const wh = env(f, 121, 156, 4, 8); if (wh > 0) card(`wheee${pair}`, (p) => C.fxTiny(p, "WHEEE!", ["#ffffff", "#ffe08a"], -0.2 + 0.05 * pair), at(slideAt(0.25), 0.55, 0.35, 0.5), 0.8 * wh, 0.4 * wh, { cw: 512, ch: 256 });
    const lt = env(f, BEAT.liter, BEAT.legs - 4, 5, 6); if (lt > 0) card("liter", (p) => D.dTag(p, "1 LITER"), at(RING_AT, -1.15, -1.1 + 0.4 * B.pool, 0.9), 0.7 * lt, 0.35 * lt, { cw: 512, ch: 256 });
    const sp = env(f, BEAT.legs, BEAT.legs + 14, 3, 8); if (sp > 0) burst("splash", "SPLASH!", at(RING_AT, 0.9, -0.7, 0.9), 0.7 * sp, ["#ffffff", "#2a8aff"]);
    if (B.batt < 0.5) card(`low${Math.floor(f / 8) % 2}`, (p) => D.dWord(p, "LOW!", Math.floor(f / 8) % 2 ? ["#fff6a0", "#ff4a3a"] : ["#ffffff", "#ff4a3a"], -0.1), at(BATT_AT, 0, -0.42, 0.1), 0.4, 0.2, { cw: 512, ch: 256 });
    const hdO = at(OP_AT, 0, 0.9, 0), q = env(f, BEAT.first - 3, BEAT.vision - 8, 4, 4); if (q > 0) card(`q${pair}`, (p) => D.dQ(p, pair), at(hdO, 0.18 + 0.05 * Math.sin(f * 0.4), 0.52, 0.15), 0.2 * q, 0.3 * q, { cw: 256, ch: 384 });
    const y = env(f, BEAT.vision, BEAT.vision + 10, 2, 6); if (y > 0) { burst("yank", "YANK!", at(PLUG_AT, 0.25, 0.3, 0.3), 0.45 * y); card(`ysp${pair}`, (p) => fxSpark(p, pair ? "#fff27a" : "#ffffff"), at(PLUG_AT, 0.08, -0.05, 0.15), 0.32 * y, 0.32 * y, { cw: 256, ch: 256 }); }
  } else if (id === 3) {
    const k = peakAt(id, t), hd = headAt(id, t);
    const wa = env(f, BEAT.peakFace - 1, BEAT.rush - 8, 3, 3); if (wa > 0) card(`whoa${pair}`, (p) => C.fxMeme(p, "WHOA...", pair), at(hd, 0.2, 0.38, 0.02), 0.42 * wa);
    const hr = env(f, BEAT.rush - 7, BEAT.clear - 6, 3, 6); if (hr > 0) card(`hr${pair}`, (p) => C.fxMeme(p, "HEAD\nRUSH!", pair), at(hd, 0.2, 0.4, 0.02), 0.46 * hr);
    if (k.meme > 0.02) {
      const ang = Math.round(f * 0.2 * 10) / 10;
      card(`orb|${ang}|${pair}`, (p) => C.fxOrbit(p, ang, pair), at(hd, 0, 0.27, 0.03), 0.86 * k.meme, 0.43 * k.meme, { cw: 512, ch: 256 });
      card(`wob${pair}`, (p) => C.fxWobble(p, pair), at(hd, 0, 0.02, 0.03), 0.9 * k.meme, 0.45 * k.meme, { cw: 512, ch: 256 });
    }
    if (k.xray2 > 0.003) { const cw = f >= 548 ? 2048 : 1024; card(`xrn|${cw}|${pair}`, (p) => fxXrayNeck(p, pair, cw), XRAY2_AT, XRAY2_D * k.xray2, XRAY2_D * k.xray2, { cw, ch: cw }); }
  } else if (id === 4) {
    const N = neckAt(id, t);
    const al = env(f, BEAT.drop, BEAT.drop + 20, 3, 5);
    if (al > 0) for (let i = 0; i < 2; i++) card(`al${i}${pair}`, (p) => C.fxBang(p, pair), at(headAt(id, t, i ? "b1" : "b0"), 0, 0.42, 0.12), 0.3 * al, 0.3 * al, { cw: 256, ch: 256 });
    const sq = env(f, BEAT.squeeze - 1, BEAT.squeeze + 22, 3, 6);
    if (sq > 0) {
      card(`sqz${pair}`, (p) => C.fxShake(p, "SQUEEZE!", pair), [(BOUNCER_AT[0][0] + BOUNCER_AT[1][0]) / 2, BOUNCER_AT[0][1] + 2.0, BOUNCER_AT[0][2] + 0.25], 1.25 * sq, 0.62 * sq, { cw: 1024, ch: 512 });
      const r = clamp01((f - BEAT.squeeze) / 20), k0 = 0.002052 * (BOUNCER_SC / 0.95), bx = BOUNCER_AT[1][0] + (107 - 300) * k0, by = BOUNCER_AT[1][1] + (975 - 493) * k0, wv = 1.5 * Math.min(1, 0.4 + r);
      card(`snd|${Math.round(r * 12)}`, (p) => C.fxSound(p, r), [bx - 0.086 * wv, by - 0.109 * wv, BOUNCER_AT[1][2] + 0.2], wv, wv, { soft: true });
    }
    const tb = env(f, BEAT.turbo, BEAT.turbo + 26, 4, 6); if (tb > 0) burst("bpm", Math.floor(f / 5) % 2 ? "DUM!" : "BA-", at(HEART_AT, 0.95, 0.95, 0.5), 0.62 * tb);
    if (N.turbo > 0.3) for (const sd of [-1, 1]) { const a = 0.4 + 0.3 * Math.sin(f * 0.9 + sd); card(`stm${sd}${pair}`, (p) => C.fxPuffUp(p, a, pair + (sd > 0 ? 2 : 0)), at(HEART_AT, sd * 0.62, 1.0, 0.45), 0.5 * N.turbo, 0.75 * N.turbo, { cw: 256, ch: 384, soft: true }); }
    const vw = N.veins > 0.02 && f < BEAT.shoot - 6 ? N.veins : 0;
    if (vw > 0) for (let j = 0; j < 4; j++) { const u = ((f - BEAT.veins) / 22 + j * 0.25) % 1, s = 0.12 + 0.8 * u, a = veinAt(0, s), b = veinAt(1, s); card(`clamp${pair}`, (p) => C.fxClamp(p, pair), [(a[0] + b[0]) / 2, a[1], a[2] + 0.28], 1.5 * Math.sqrt(Math.sin(Math.PI * u)) * Math.min(1, vw * 3), 1.5 * Math.sqrt(Math.sin(Math.PI * u)) * Math.min(1, vw * 3)); }
    void VEIN_Y0; void VEIN_Y1;
    const S = N.shoot;
    if (S > 0.01 && S < 1) { const sc = Math.sqrt(Math.sin(Math.PI * S)); card(`strk${pair}`, (p) => C.fxStreak(p, pair), at(tubeAt(Math.max(0, S - 0.05)), 0.05, 0, 0.45), 0.55 * sc, 2.2 * sc, { cw: 256, ch: 1024, soft: true }); }
    const wo = env(f, BEAT.shoot, BEAT.shoot + 30, 3, 8); if (wo > 0) card(`wh${pair}`, (p) => C.fxTiny(p, "WHOOSH", ["#ffffff", "#ff6a4a"], -0.2 + 0.05 * pair), at(tubeAt(Math.min(1, S + 0.06)), 0.8, 0, 0.35), 0.9 * wo, 0.45 * wo, { cw: 512, ch: 256 });
    if (N.watch > 0.01) { const n = Math.max(0, Math.min(3, Math.floor(clamp01((t - W.all) / (W.seconds + 0.15 - W.all)) * 3.4))); card(`watch|${n}|${n >= 3 ? pair : 0}`, (p) => C.fxWatch(p, n, pair), at(headAt(id, t, "op"), 0.85, 0.5, 0.25), 0.62 * N.watch); }
  } else if (id === 5) {
    const T5 = turnAt(id, t), hd = headAt(id, t, "pilot");
    const gl = f >= BEAT.pull && f < BEAT.black ? env(f, BEAT.pull, BEAT.black - 8, 8, 6) : 0; if (gl > 0) { const k = Math.round(clamp01((T5.g - 1) / 8) * 5) / 5; card(`gl|${k}|${pair}`, (p) => C.fxG(p, Math.max(0.2, k), pair), at(hd, 0, 0.0, 0.0), 1.2 * gl, 1.2 * gl); }
    if (T5.g > 3 && f < BEAT.black - 2) card("g9", (p) => D.dWord(p, `${Math.round(T5.g)} G!`, ["#ffffff", "#ff3a3a"], -0.1), at(HUD_AT, 0.0, 0.25, 0.05), 0.24, 0.12, { cw: 512, ch: 256 });
    const sq = env(f, BEAT.train, 1070, 4, 6); if (sq > 0) { const s = scr(5, f, 0.46, 0.55, 1.0); burst("psq", "SQUEEZE!", s.p, Math.min(0.36 * s.fw, 0.9) * sq); }
    const bd = env(f, BEAT.whole, 1076, 5, 6); if (bd > 0) card(`body${pair}`, (p) => C.fxBody(p, pair), at(hd, 0, -0.34, 0.12), 0.95 * bd, 1.19 * bd, { cw: 512, ch: 640 });
    if (T5.toilet > 0.02 && f >= BEAT.toilet + 4 && f < BEAT.portal3) { const s = scr(5, f, 0.4, 0.66, 0.85), e = env(f, BEAT.toilet + 4, BEAT.portal3 - 8, 6, 6); card(`toilet${pair}`, (p) => C.fxToilet(p, pair), s.p, 0.36 * s.fw * e); }
  } else if (id === 6) {
    const hd = headAt(id, t), E = endAt(id, t);
    const nn = env(f, 1118, 1130, 3, 4); if (nn > 0) card(`nn${pair}`, (p) => C.fxNnngh(p, pair), at(hd, 0, 0.09, 0.05), 1.15 * nn);
    if (f >= 1124 && f < 1141) { const v = clamp01((f - 1129) / 10), a = smooth((f - 1124) / 3) * (1 - smooth((f - 1136) / 5)); card(`fiz|${Math.round(v * 6)}`, (p) => C.fxFizzle(p, v), at(hd, 0.3, 0.24, 0.05), 0.15 * a, 0.15 * a, { cw: 256, ch: 256 }); }
    const ok = env(f, BEAT.ok, 1155, 4, 1); if (ok > 0) { card(`ok${pair}`, (p) => D.dTick(p, pair), at(hd, 0.27, 0.32, 0.05), 0.24 * ok); card("ding", (p) => C.fxDing(p), at(hd, 0.3, 0.1, 0.05), 0.2 * ok, 0.1 * ok, { cw: 256, ch: 128 }); }
    void E;
  }
  void cam; void handAt; void SU; void fxWord;
  return out;
};
