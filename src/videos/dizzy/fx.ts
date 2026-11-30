// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat) for "The Room Keeps Spinning".
// (shot 1) spin smear behind BEAN (0-36), the tally counter "... 8, 9, 10!" (16-36), "SCREECH!" + rock lines on the dead stop (36),
// "ta-da" sparkles (70), the round ear X-RAY circle (portal 0 out face, centred EXACTLY at XRAY_AT, XRAY_D across; the fluid
// STILL swirling on hookAt.swirl); (shot 2) "1 2 3" loop tags (164), "REAL SIZE: 6 mm" + a grain of rice (172), the hair-tufts'
// "hi!" (223), "SPIN!" + a big turning arrow (254), slosh splashes + "wheee!" (295-339), the PA's "WE'RE TURNING!" (386), "phew"
// (440) + a "SCREECH!" over the EYES screen (433), "STILL SPINNING!" from the EAR GUY (557) + the small squawk from the HQ EARS
// phone (616-741), "NO WE'RE NOT!" (640), the operator's "?!" (668-741); (shot 3) THE MEME: "WHOA..." burst ABOVE his head, orbiting
// stars + birdies, wobble lines; (shot 4) the spotting WHIP swish (876-918), the ONE lonely birdie (928-958), the calendar + its
// fluttering pages (970-996), "pfff..." (998), the "THIS BIT" arrow (1011-1050); (shot 5) tea steam, the muffled "spinning..." from
// the off-hook phone, the earmuff "thup" (1113); (shot 6) spin smear, "nailed it" sparkles + "ding!" (1138), the topple whoosh, "THUD"
// + a dust ring (1151). RULES: no pops (every card scales in/out), pure functions of (id, t), two-drawing alternations on frame
// PAIRS, every effect gone before its shot's portal push / spin wipe (except the portal faces), cards >= 0.6 m off the lens.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, BEAT, FPS, ROOM, EAR, STAGE, XRAY_L, XRAY_D, SCAN_L, PHONE_EAR_L, EYES_L, hookAt, earAt, hqAt, peakAt, stageAt, endAt, chairYaw, clamp01, smooth } from "./story";
import { headAt, handAt, beanAt, BEAN_FALL, whipAt } from "./cast";
import { loopAt } from "./body";
import * as D from "./fx_pop";
import * as C from "./fx_cards";
import * as Z from "./fx_dz";
import { fxDing } from "./fx_cards";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the round ear X-RAY circle over BEAN's screen-right ear (centre == ROOM + story XRAY_L, XRAY_D across, facing the camera): portal 0 out face */
export const XRAY_AT: V3 = at(ROOM, ...XRAY_L);
/** the speech-bubble anchor over a head (up and to the side, so the frame keeps it) */
export const bubbleAt = (head: V3, side = 1): V3 => at(head, 0.3 * side, 0.38, 0.02);

/** in/out envelope on FRAMES: scales in over din (a little overshoot), holds to f1, scales out over dout (0 outside) */
const env = (f: number, f0: number, f1: number, din = 5, dout = 5) => {
  if (f < f0 || f > f1 + dout) return 0;
  const u = clamp01((f - f0) / din);
  return Math.max(0, smooth(u) * (1 + 0.2 * Math.sin(u * Math.PI)) * (1 - smooth((f - f1) / dout)));
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), pair = Math.floor(f / 2) % 2, tri = Math.floor(f / 3) % 2;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  /** a speech bubble card (512 x 256, aspect 2:1), width w, scaled by e */
  const say = (key: string, text: string, P: V3, w: number, e: number, o: { shout?: boolean; tx?: number; ty?: number; fill?: string; col?: [string, string]; ph?: number; size?: number } = {}) => {
    if (e <= 0.01) return;
    card(`${key}|${o.ph ?? 0}`, (p) => Z.dSpeech(p, text, o), P, w * e, (w * e) / 2, { cw: 512, ch: 256 });
  };
  const word = (key: string, text: string, cols: [string, string], P: V3, w: number, tilt = -0.1) => card(`${key}${pair}`, (p) => D.dWord(p, text, cols, tilt + 0.03 * pair), P, w, w / 2, { cw: 512, ch: 256 });
  if (id === 1) {
    const h = hookAt(id, t), hd = headAt(id, t), O = beanAt(id, t), yawNow = chairYaw(id, t), sp = Math.min(1, Math.abs(yawNow - chairYaw(id, t - 1 / FPS)) / (2 * Math.PI) / 0.05);
    if (h.xray > 0.003) { const cw = f >= 112 ? 2048 : 1024, sw = Math.round((h.swirl % 1) * 24) / 24; card(`xr|${cw}|${sw}`, (p) => { p.g.save(); p.g.scale(cw / 2048, cw / 2048); Z.dXray(p, sw); p.g.restore(); }, XRAY_AT, XRAY_D * h.xray, XRAY_D * h.xray, { cw, ch: cw }); }
    // the spin smear BEHIND him (soft)
    if (sp > 0.12 && f < BEAT.stop + 3) { const k = Math.round(Math.min(1, sp * 1.1) * 8) / 8; card(`sm|${pair}|${k}`, (p) => Z.dSmear(p, pair, k), at(O, 0, 0.62, -0.14), 1.9, 0.95, { cw: 768, ch: 384, soft: true }); }
    // the tally counter: right of his head, up
    const c = env(f, BEAT.count, BEAT.stop + 8, 6, 6);
    if (c > 0) { const h2 = hookAt(id, t - 1 / FPS), press = h.count !== h2.count ? 1 : 0; card(`cnt|${h.count}|${press}`, (p) => Z.dTally(p, h.count, press), at(O, -0.44, 0.34, 0.1), 0.36 * c * (h.count >= 10 ? 1.2 : 1)); }
    // the dead stop: SCREECH! + rock lines
    const sc = env(f, BEAT.stop, BEAT.stop + 14, 2, 6);
    if (sc > 0) {
      card(`scr${pair}`, (p) => C.fxShake(p, "SCREECH!", pair), at(O, 0.1, 1.22, 0.14), 0.72 * sc, 0.36 * sc, { cw: 1024, ch: 512 });
      card(`rock${pair}`, (p) => Z.dRock(p, pair), at(O, 0, 0.18, 0.2), 1.7 * sc, 0.85 * sc, { cw: 512, ch: 256 });
    }
    // ta-da sparkles + word
    const td = env(f, BEAT.stopped - 2, BEAT.stopped + 22, 4, 6);
    if (td > 0) {
      for (const [x, y, s] of [[-0.46, 0.14, 0.24], [0.46, 0.14, 0.24], [-0.3, 0.4, 0.2], [0.3, 0.4, 0.2]] as const) card(`tada|${x}|${pair}`, (p) => Z.dTada(p, pair), at(hd, x, y, 0.05), s * td);
      word("tdw", "ta-da!", ["#ffffff", "#ffc83a"], at(hd, 0.1, 0.5, 0.05), 0.4 * td, 0.05); // (qa) right + down: clear of the watermark
    }
  } else if (id === 2) {
    const E = earAt(id, t), Hq = hqAt(id, t);
    // 1 2 3 tags on the loops
    const tg = E.tags;
    if (tg > 0.02) {
      const P3: V3[] = [at(loopAt(0, 0.75), 0, 0, 0.35), at(loopAt(1, 0.75), 0, 0.0, 0.3), at(loopAt(2, 0), 0, -0.38, 0.3)] // (qa) tag 3 under the BALANCE DEPT. banner (at loop C's front it hid behind it);
      P3.forEach((P, i) => { const e = env(f, BEAT.three + i * 3 - 2, BEAT.three + 24, 4, 6); if (e > 0) card(`tag${i}`, (p) => Z.dBadge(p, i + 1), P, 0.62 * e); });
    }
    // REAL SIZE + the rice grain
    const rs = env(f, BEAT.tiny, BEAT.tiny + 18, 5, 6);
    if (rs > 0) card("rice", (p) => Z.dRice(p), at(EAR, 1.45, 1.95, -0.3), 1.0 * rs, 0.5 * rs, { cw: 512, ch: 256 });
    // hi! from the hair-tuft guys
    if (E.wave > 0.05) for (const i of [0, 1, 3, 4]) { const hd = headAt(id, t, `hair${i}`), sd = i < 2 ? -1 : 1, e = env(f, BEAT.hairs - 2 + i, BEAT.hairs + 18, 3, 6), dx = [0.1, 0.04, 0, -0.04, -0.1][i], dy = [0.24, 0.5, 0, 0.5, 0.24][i]; if (e > 0) say(`hi${i}`, "hi!", at(hd, dx, dy + 0.1, 0.05), 0.34, e, { tx: sd < 0 ? 400 : 110, ty: 240, size: 100 }); }
    // SPIN! + the big turning arrow
    const sp = env(f, BEAT.spin - 2, BEAT.spin + 26, 3, 6);
    if (sp > 0) card(`spin${pair}`, (p) => Z.dCircArrow(p, pair), at(EAR, 0, 1.78, -1.1), 0.8 * sp);
    // (qa) the fluid SLOSHING / still SWIRLING made visible in the bulb: speed-line streaks + bubbles rushing across the window
    // in the flow's direction (loop A is outside the ampulla framing), 262-339 and 470-520
    if ((f >= 262 && f < 334) || (f >= 470 && f < 524)) {
      const fl = E.flow, dir = fl >= 0 ? 1 : -1, ef = (f < 334 ? env(f, 262, 324, 8, 8) : env(f, 470, 514, 6, 8)) * Math.min(1, Math.abs(fl) * 1.3);
      for (let i = 0; i < 5; i++) {
        const u = (((E.phase * 1.4 + i * 0.21) % 1) + 1) % 1, k = ef * Math.sin(Math.PI * u);
        if (k > 0.05) card(`flow${i}|${(f >> 1) % 2}|${dir}`, (p) => Z.dFlow(p, (f >> 1) % 2), at(EAR, -1.0 + 2.0 * u, 1.25 + 0.17 * i + 0.05 * Math.sin(f * 0.2 + i), -2.0 + 0.05 * i), 0.95 * k, 0.24 * k, { cw: 512, ch: 128, rot: dir > 0 ? 0 : Math.PI });
      }
    }
    // splashes riding loop A while it sloshes + wheee!
    if (f >= BEAT.slosh - 4 && f < BEAT.bends + 24) {
      for (let i = 0; i < 3; i++) {
        const e = env(f, BEAT.slosh - 4 + i * 5, BEAT.bends + 8, 4, 6), s = (0.12 + i * 0.28 + (f - BEAT.slosh) * 0.006 + 1) % 1;
        if (e > 0) card(`spl${i}|${(f + i) % 2}`, (p) => Z.dSplash(p, (f + i) % 2), at(loopAt(0, s), 0, 0.1, 0.4), 0.6 * e, 0.6 * e, { cw: 256, ch: 256 });
      }
      const wh = env(f, BEAT.bends, BEAT.bends + 22, 3, 6);
      if (wh > 0) say("whee", "wheeee!", at(headAt(id, t, "hair3"), -0.05, 0.52, 0.05), 0.6, wh, { tx: 120, ty: 240, col: ["#ff8ac8", "#e8208a"], ph: pair });
    }
    // BRAIN HQ
    if (Hq.pa > 0.02) say("pa", "WE'RE\nTURNING!", at(EAR, 0.55, 10.0, 0.5), 0.68, Hq.pa, // (qa) up under the ceiling, near the lens: the whirling EYES screen stays clear
      { shout: true, tx: 150, ty: 246, fill: "#fff6c8", col: ["#ff8a2a", "#e8402a"], ph: pair });
    const ph = env(f, BEAT.stop2 + 6, BEAT.stop2 + 26, 4, 6);
    if (ph > 0) card(`phew${pair}`, (p) => Z.dPhew(p, pair), at(headAt(id, t, "op"), 0.55, 0.32, 0.2), 0.6 * ph);
    const scr = env(f, BEAT.stop2, BEAT.stop2 + 12, 2, 5);
    if (scr > 0) card(`scrE${pair}`, (p) => C.fxShake(p, "SCREECH!", pair), at(EAR, EYES_L[0] + 0.62, EYES_L[1] + 0.45, EYES_L[2] + 0.4), 0.9 * scr, 0.45 * scr, { cw: 1024, ch: 512 });
    if (E.yell > 0.03) say("still", "STILL\nSPINNING!", at(headAt(id, t, "earguy"), -0.02, 0.27, 0.15), 0.4, E.yell, { shout: true, tx: 130, ty: 246, fill: "#ffe8e8", col: ["#ff4a3a", "#c8101e"], ph: tri });
    if (Hq.squawk > 0.5 && f >= 616) {
      const e = env(f, 616, BEAT.cut - 10, 6, 6);
      if (e > 0) card(`sqk|${Math.floor(f / 4) % 2}`, (p) => Z.dSquawk(p, "spinning!!", Math.floor(f / 4) % 2), at(EAR, PHONE_EAR_L[0] - 0.05 + 0.18 * smooth((f - 668) / 30), PHONE_EAR_L[1] + 0.4 - 0.36 * smooth((f - 668) / 30), PHONE_EAR_L[2] + 0.25 + 0.15 * smooth((f - 668) / 30)) /* (qa) during the push: down over the red phone, in frame, off her face */, 0.62 * e, 0.31 * e, { cw: 256, ch: 128 });
    }
    if (Hq.eyeYell > 0.03) say("not", "NO WE'RE\nNOT!", at(EAR, 0.62, 10.0, 0.5), 0.68, Hq.eyeYell, { shout: true, tx: 420, // (qa) under the ceiling: off the SPIN-O-METER
      ty: 246, fill: "#e4f0ff", col: ["#3a8ae8", "#1a4aa8"], ph: tri });
    const pn = env(f, BEAT.brain2 + 2, BEAT.cut - 6, 6, 5);
    if (pn > 0) { card(`qe${tri}`, (p) => Z.dPanic(p, tri), at(headAt(id, t, "op"), 0.36, 0.26, 0.2), 0.4 * pn); card(`qf${tri}`, (p) => Z.dPanic(p, 1 - tri), at(headAt(id, t, "op"), -0.36, 0.3, 0.2), 0.34 * pn); } // (qa) beside her ears, off the EYES screen
  } else if (id === 3) {
    const k = peakAt(id, t), hd = headAt(id, t);
    const wa = env(f, BEAT.peakFace - 1, BEAT.wipe1 - 8, 3, 6); if (wa > 0) card(`whoa${pair}`, (p) => Z.dWhoa(p, pair), at(hd, 0.05 * cam.right.x, 0.5, 0.05 * cam.right.z + 0.02), 0.36 * wa); // (qa) ABOVE his head (the brief), inside the swirl overlay's clear face zone
    if (k.birds > 0.02 && f < BEAT.wipe1 - 2) {
      const ang = Math.round(f * 0.2 * 10) / 10, e = k.birds * (1 - smooth((f - (BEAT.wipe1 - 10)) / 8));
      card(`orb|${ang}|${pair}`, (p) => C.fxOrbit(p, ang, pair), at(hd, 0, 0.3, 0.03), 0.86 * e, 0.43 * e, { cw: 512, ch: 256 });
      card(`wob${pair}`, (p) => C.fxWobble(p, pair), at(hd, 0, -0.02, 0.03), 1.5 * e, 0.75 * e, { cw: 512, ch: 256 });
    }
  } else if (id === 4) {
    const S = stageAt(id, t), hd = headAt(id, t, "dancer");
    if (whipAt(id, t)) card(`whip${pair}`, (p) => Z.dSwish(p, pair), at(hd, 0, 0.0, 0.08), 1.05, 0.525, { cw: 512, ch: 256 });
    // the one lonely birdie
    if (S.birdie > 0.02) {
      const u = (f - 928) / 30, flick = f >= 948, tq = (f - 948) / 10;
      const px = flick ? 0.45 + 1.3 * tq : 1.4 - 0.95 * smooth(u / 0.55) + 0.05 * Math.sin(f * 0.5), py = flick ? 0.1 + 0.9 * tq * tq + 0.3 * tq : 0.55 - 0.45 * smooth(u / 0.55) + 0.05 * Math.sin(f * 0.8 + 1);
      card(`bird|${Math.floor(f / 2) % 2}|${flick ? Math.round(tq * 8) : 0}`, (p) => Z.dBirdie(p, Math.floor(f / 2) % 2, flick ? tq * 9 : 0), at(hd, px, py - 0.1, 0.1), 0.34 * S.birdie, 0.34 * S.birdie, { cw: 256, ch: 256 });
      const pf = env(f, 948, 951, 1, 3); if (pf > 0) card(`pew${pair}`, (p) => Z.dTada(p, pair), at(hd, 0.5, 0.05, 0.12), 0.3 * pf);
    }
    // the calendar + its pages
    const cl = env(f, 966, 998, 5, 6), CAL = at(STAGE, -0.42, 2.3, -1.1);
    if (cl > 0) card("cal", (p) => Z.dCalendar(p, 0), CAL, 0.72 * cl);
    for (let i = 0; i < 6; i++) {
      const f0 = 974 + i * 3.5, u = (f - f0) / 24; if (u <= 0 || u >= 1) continue;
      const e = Math.min(smooth(u / 0.15), 1 - smooth((u - 0.8) / 0.2));
      const x = CAL[0] + 0.3 * u + 0.12 * Math.sin(u * 9 + i), y = CAL[1] + 0.28 + 0.3 * u + 0.08 * Math.sin(u * 7 + i * 2); // (qa) a short flutter up off the top of the calendar: in frame, under the scan
      card(`pg${i}`, (p) => Z.dPage(p, i * 2), [x, y, CAL[2] + 0.1], 0.34 * e, 0.34 * e, { cw: 256, ch: 256, rot: 0.9 * Math.sin(u * 8 + i) });
    }
    const SC = at(STAGE, SCAN_L[0], SCAN_L[1], SCAN_L[2]);
    const pf = env(f, BEAT.shrank, BEAT.shrank + 16, 3, 6); if (pf > 0) card(`pfff${pair}`, (p) => Z.dPfff(p, pair), at(SC, 0.72, -0.12, 0.3), 0.7 * pf); // (qa) beside the shrinking blob
    const pt = env(f, 1011, 1026, 6, 6); // (qa) gone before the portal push if (pt > 0) card(`pt${pair}`, (p) => Z.dPoint(p, pair), at(SC, 0.5, -0.5 + 0.03 * Math.sin(f * 0.3), 0.3), 0.95 * pt, 0.475 * pt, { cw: 512, ch: 256 });
  } else if (id === 5) {
    const Hq = hqAt(id, t), hd = headAt(id, t, "dop");
    const st = env(f, 1074, 1098, 6, 8);
    if (st > 0 && hqAt(id, t).sip < 0.3) { const hnd = handAt(id, t, "dop"); for (let i = 0; i < 2; i++) card(`wisp${i}`, (p) => Z.dWisp(p, 0.8, Math.round(f * 0.25 * 4) / 4 + i * 2), at(hnd, (i ? 0.04 : -0.03), 0.2, 0.06), 0.2 * st, 0.4 * st, { cw: 128, ch: 256, soft: true }); }
    const mu = env(f, 1072, BEAT.wipe2 - 4, 8, 6);
    if (mu > 0) card(`mut|${Math.floor(f / 5) % 2}`, (p) => Z.dMuffled(p, Math.floor(f / 5) % 2), at(EAR, PHONE_EAR_L[0] + 0.12, PHONE_EAR_L[1] + 0.3, PHONE_EAR_L[2] + 0.3), 0.5 * mu, 0.275 * mu, { cw: 256, ch: 128 });
    const tp = env(f, BEAT.ears3, BEAT.ears3 + 8, 2, 5); if (tp > 0) card(`thup${pair}`, (p) => Z.dThup(p, pair), at(hd, 0.32, 0.12, 0.1), 0.36 * tp);
    void Hq;
  } else if (id === 6) {
    const O = beanAt(id, t), hd = headAt(id, t), E = endAt(id, t), sp = Math.min(1, Math.abs(chairYaw(id, t) - chairYaw(id, t - 1 / FPS)) / (2 * Math.PI) / 0.05);
    if (sp > 0.12 && f < BEAT.stop3 + 3) { const k = Math.round(Math.min(1, sp * 1.1) * 8) / 8; card(`sm|${pair}|${k}`, (p) => Z.dSmear(p, pair, k), at(O, 0, 0.62, -0.14), 1.9, 0.95, { cw: 768, ch: 384, soft: true }); }
    const na = env(f, BEAT.stop3, BEAT.topple, 2, 3);
    if (na > 0) {
      for (const [x, y, s] of [[0.42, 0.18, 0.24], [-0.3, 0.32, 0.18]] as const) card(`nail|${x}|${pair}`, (p) => Z.dTada(p, pair), at(hd, x, y, 0.05), s * na);
      card("ding", (p) => fxDing(p), at(hd, -0.36, 0.06, 0.05), 0.36 * na, 0.21 * na, { cw: 256, ch: 128 }); // (qa) beside his head (it was above the frame)
    }
    const wo = env(f, BEAT.topple, BEAT.thud - 1, 2, 3); if (wo > 0 && E.topple > 0.02) card(`woosh${pair}`, (p) => Z.dWhoosh(p, pair), at(O, -0.4, 0.3, 0.12), 1.0 * wo, 1.0 * wo);
    const th = env(f, BEAT.thud, BEAT.thud + 12, 2, 8);
    if (th > 0) {
      card(`thud${pair}`, (p) => Z.dThud(p, pair), at(BEAN_FALL, 0.2, 1.05, 0.2), 1.0 * th, 0.5 * th, { cw: 512, ch: 256 });
      const v = clamp01((f - BEAT.thud) / 16); card(`dust|${Math.round(v * 8)}`, (p) => D.dDust(p, Math.round(v * 8) / 8), at(BEAN_FALL, 0.0, 0.03, 0.15), 1.9, 1.9, { flat: true, soft: true });
    }
  }
  void cam; void EAR;
  return out;
};
