// OWNER: agent c (cast + fx). Every EFFECT card for "Mirror Eyes" (camera-facing cards, story state only; nothing over BEAN's eyes, nothing
// in the watermark corner (top-left: x < 560, y 170-320 px of 1440 x 2560); every show condition is a closed frame range; things pop / fade
// in + out (never a strobe: two-drawing wobbles on frame PAIRS at most).
//   THE HOOK + TEST (1): the squint tension ticks beside his head (34-41), the wipe squeak twinkles on the glass (100-108), the hop dust
//     (103-116), the TRY strain ticks at his temples (267-312), ANNOYED: steam puffs rising from his ears (hookAt.huff 321-351).
//   THE FRIEND (2): SPEED LINES beside BEAN's head on the trailing side of every zip (gazeAt(2).zip; never across the eyes), a springy coil
//     above his head on each jump (no letters); the friend's SNORT puff (412-423) + laugh tears and squiggle lines (428-456; no letters).
//   THE BOOTH (3): the switch CLUNK star on every OFF (VISION_OFF), the operator's flying sweat (554-592), his pant puffs (604-661); the
//     projector CLACK star at the lever (644) + the lamp twinkle; the tap ring on the black frame (700), the SNIP spark (739-745), the bin
//     plonk puff (759-770), the tape shine (772-780), the editor's dusting twinkles (776-790); the clock stall wobble arcs (818-862).
//   LIFE (4): the SPLICE FLASH on each jump-cut (902 / 914: a soft white wipe + a film-scratch line over BEAN, 4 frames, never full-frame),
//     foam bubbles off the brush (888-901), the duck's squeak twinkle + sound arcs (902-910), gargle bubbles beside the cup (914-929).
//   THE MEME (5): the splice TAPE is cast's (castAt: drawn on the seam); here: the fat sweat drop on the TOP half's temple, the snip spark at
//     the seam's screen-right end (961), THE SCRAP: a black film frame with sprocket holes dropping out of the seam end + fluttering (961-983).
//   FOLLOW (6): the sign pop twinkles (984-995), THE POOF where the sign was (1040-1056), then NOTHING (frame 0 carries no fx).
// THE ON-SCREEN TEXT LIST (exhaustive, spelled exactly): "ON", "OFF" (body: the switch plate), "FOLLOW" (the cast sign). No letters here.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, MI_PAL, SACC, VISION_OFF, BOOTH, BIN_L, FILM_FW, OP_SC, gazeAt, hookAt, friendAt, boothAt, lifeAt, memeAt, endAt, popAt } from "./story";
import { headAt, eyesAt, mouthAt, handAt, seamAt, signAt, beanAt, BEAN_SC } from "./cast";
import { crewHeadW, crewHandW } from "./cast_mi_chars";
import { switchAt, projectorAt, filmAt, clockHandAt } from "./body";
import { P2, rgba, local, alpha, glow, starPts, puffPts, rnd, WHITE, fxPuff, fxDustRing, fxLines } from "./fx_draw";
import { twinkle, dRlSpeed, dRlPing, dRlWiggle } from "./fx_rl_draw";

const TAU = Math.PI * 2;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const q8 = (v: number) => Math.round(v * 8) / 8;
/** BEAN's head radius (world m); the operator's by his scale */
const HR = 0.22 * BEAN_SC, HR_OP = HR * OP_SC;

// ---------------- drawings (pure functions of their quantised params) ----------------
/** a twinkle (256) of size k (0..1.2) */
const tw = (p: Pen, k: number, col = "#fff6c0") => { if (k > 0.03) twinkle(p, 128, 128, 104 * k, col); };
/** paired strain ticks either side of a head (1024 x 512): the head spans the middle ~50 %, the ticks sit OUTSIDE it */
const sideTicks = (p: Pen, ph: number, a: number, n = 3, col = "#fff4c8") => {
  for (const sd of [-1, 1]) for (let i = 0; i < n; i++) {
    const an = -0.5 + (n > 1 ? i / (n - 1) : 0.5), s2 = Math.sin(an), x = 512 + sd * (300 + 14 * ph), y = 256 + s2 * 120;
    const L: P2[] = [[x + sd * 16, y], [x + sd * 110, y + s2 * 44]];
    p.stroke(L, 24, rgba(INK, a)); p.stroke(L, 10, rgba(col, a));
  }
};
/** (QA B10) STRAIN marks either side of a head (1024 x 512): curved temple THROBS (three short arcs hugging each temple, pulsing out) +
 *  a sweat drop: never straight horizontal streaks (those read as motion lines, and he can't see his eyes move) */
const throbs = (p: Pen, ph: number, a: number) => alpha(p, Math.min(1, a), () => {
  for (const sd of [-1, 1]) {
    const cx = 512 + sd * 262, cy = 230, k = 1 + 0.12 * ph;
    for (let i = 0; i < 3; i++) {
      const r = (40 + 26 * i) * k, a0 = sd > 0 ? -50 : 130, a1 = sd > 0 ? 50 : 230;
      p.arc(cx, cy, r, r * 1.15, a0, a1, 20, INK); p.arc(cx, cy, r, r * 1.15, a0, a1, 9, "#fff4c8");
    }
    local(p, cx + sd * 40, cy + 150, sd * 0.3, () => { p.poly([[0, -46], [24, 10], [18, 32], [0, 40], [-18, 32], [-24, 10]], "#bfe8ff", 9); p.ell(-7, 10, 6, 10, rgba(WHITE, 0.9), 0); });
  }
});
/** a teardrop (256), rot */
const drop = (p: Pen, rot = 0, col = "#bfe8ff") => local(p, 128, 128, rot, () => {
  p.poly([[0, -100], [52, 20], [40, 70], [0, 90], [-40, 70], [-52, 20]], col, 12);
  p.ell(-16, 22, 14, 22, rgba(WHITE, 0.9), 0);
});
/** a spring coil (256 x 512): s = the stretch (0.5 squashed .. 1.5 stretched), drawn up from the base */
const coil = (p: Pen, s: number, a: number) => alpha(p, a, () => {
  const pts: P2[] = [], n = 60, H = 300 * s, turns = 4.5;
  for (let i = 0; i <= n; i++) { const u = i / n; pts.push([128 + 58 * Math.sin(u * turns * TAU), 470 - u * H]); }
  p.stroke(pts, 26, INK); p.stroke(pts, 12, "#fff6d8");
  for (const sd of [-1, 1]) { const L: P2[] = [[128 + sd * 70, 452 - H], [128 + sd * 104, 420 - H]]; p.stroke(L, 18, INK); p.stroke(L, 8, "#fff6d8"); }
});
/** a laugh squiggle burst (512): three wavy lines fanning up out of the head (ph two drawings) */
const squiggles = (p: Pen, ph: number, a: number) => alpha(p, a, () => {
  for (let i = 0; i < 3; i++) {
    const an = -Math.PI / 2 + (i - 1) * 0.62, c = Math.cos(an), s = Math.sin(an), nx = -s, ny = c, pts: P2[] = [];
    for (let k = 0; k <= 16; k++) { const u = k / 16, r = 120 + 110 * u, w = 16 * Math.sin(u * TAU * 2 + ph * Math.PI); pts.push([256 + c * r + nx * w, 300 + s * r + ny * w]); }
    p.stroke(pts, 20, INK); p.stroke(pts, 9, "#fff6a8");
  }
});
/** a little bubble (128) */
const bubble = (p: Pen, a: number) => alpha(p, a, () => {
  p.ell(64, 64, 46, 46, rgba("#e8f6ff", 0.55), 7);
  p.arc(64, 64, 32, 32, 200, 280, 7, WHITE);
  p.dot(48, 46, 7, WHITE);
});
/** sound arcs (256): three ")" arcs opening to +x */
const soundArcs = (p: Pen, a: number) => alpha(p, a, () => {
  for (let i = 0; i < 3; i++) { const r = 40 + 34 * i; p.arc(60, 128, r, r, -40, 40, 18, INK); p.arc(60, 128, r, r, -40, 40, 8, "#fff6d8"); }
});
/** THE SPLICE FLASH (512 x 1024): a soft white wipe band + a crisp film-scratch line + a few dust specks (seed = which cut) */
const spliceFlash = (p: Pen, a: number, seed: number) => {
  glow(p, 256, 512, 300, WHITE, 0.4 * a, 0.4);   // (cam pass) soft: the new pose must read on the snap frame
  // (QA2 C24) a film-splice WIPE: a bright soft-edged band sweeps across him (left on the snap frame, right on the next), the face kept readable
  const bx = a > 0.7 ? 70 : a > 0.5 ? 440 : -999;
  if (bx > -900) {
    const g = p.g, gr = g.createLinearGradient(bx - 90, 0, bx + 90, 0), gv = g.createLinearGradient(0, 120, 0, 1024);
    gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, `rgba(255,255,255,${0.75 * a})`); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.save(); g.fillStyle = gr; g.fillRect(bx - 90, 120, 180, 904);
    gv.addColorStop(0, "rgba(0,0,0,1)"); gv.addColorStop(0.15, "rgba(0,0,0,0)"); g.globalCompositeOperation = "destination-out"; g.fillStyle = gv; g.fillRect(bx - 90, 120, 180, 904); g.restore();
  }
  alpha(p, a, () => {
    const x = 200 + 120 * rnd(seed, 1), pts: P2[] = [];
    for (let k = 0; k <= 12; k++) pts.push([x + 10 * (rnd(seed, k + 5) - 0.5) + 14 * Math.sin(k * 0.7), 40 + 944 * (k / 12)]);
    p.stroke(pts, 7, rgba(INK, 0.55)); p.stroke(pts.map(([u, v]) => [u + 5, v] as P2), 3, WHITE);
    for (let k = 0; k < 6; k++) p.dot(80 + 350 * rnd(seed, k + 40), 120 + 780 * rnd(seed, k + 50), 3 + 4 * rnd(seed, k + 60), rgba(INK, 0.45));
  });
};
/** THE SCRAP (256 x 320): one black film frame with sprocket holes down both edges; v = the flutter drawing (0 face-on, 1 foreshortened) */
const scrap = (p: Pen, v: number) => local(p, 128, 160, 0, () => {
  const w = 96, h = 120;
  p.poly([[-w, -h], [w, -h], [w, h], [-w, h]], MI_PAL.scrap, 9);
  p.poly([[-w + 40, -h + 22], [w - 40, -h + 22], [w - 40, h - 22], [-w + 40, h - 22]], "#24202c", 0);
  p.stroke([[-w + 46, -h + 30], [-w + 70, -h + 60]], 6, rgba(WHITE, 0.3));
  for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) { const x = sd * (w - 20), y = -h + 30 + k * 60; p.poly([[x - 9, y - 11], [x + 9, y - 11], [x + 9, y + 11], [x - 9, y + 11]], "#f4f0e8", 0); }
}, v ? 0.45 : 1, 1);
/** (QA2 B15) THE CUT scissors (512 x 256): big steel blades pointing screen-LEFT at the seam, red finger loops on the right; open 0..1 */
const bigScissors = (p: Pen, open: number) => local(p, 300, 128, 0, () => {
  const a = 0.05 + 0.32 * open;
  for (const sd of [-1, 1]) local(p, 0, 0, sd * a, () => {
    p.poly([[10, -14 * sd], [-250, -4 * sd], [-262, 4 * sd], [-10, 20 * sd]], "#dfe3ea", 9);
    p.stroke([[-20, 4 * sd], [-230, 1 * sd]], 6, rgba(WHITE, 0.8));
    p.poly([[0, -10], [70, -16 * sd + 0 * sd], [70, 16 * sd]].map(([x, y]) => [x, y] as P2), "#c8ccd6", 5);
    p.ell(118, 26 * sd, 40, 30, MI_PAL.grip, 7); p.ell(118, 26 * sd, 20, 14, "#ffffff", 0); p.ell(118, 26 * sd, 20, 14, null, 4);
  });
  p.dot(0, 0, 12, "#5a5a6a");
}, 1, 1);
/** a pant puff (256): a small white cloud */
const pantPuff = (p: Pen, a: number, seed: number) => alpha(p, a, () => { p.poly(puffPts(128, 128, 96, 70, 6, seed, 1.16), WHITE, 7); p.ell(110, 112, 40, 26, "#f4f0fa", 0); });
/** a contact star (512): ink burst lines + a cream star + white core */
const star = (p: Pen, seed: number, n: number) => { fxLines(p, seed, INK, 130); p.poly(starPts(256, 256, 120, n, 0.5, 0.2 * seed), "#fff6c0", 10); p.dot(256, 256, 30, WHITE); };

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  const rl = Math.hypot(cam.right.x, cam.right.y, cam.right.z) || 1, Rt: V3 = [cam.right.x / rl, cam.right.y / rl, cam.right.z / rl];
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  /** a point moved d metres toward the lens (an effect sits IN FRONT of the card it belongs to) */
  const fwd = (P: V3, d: number): V3 => { const v: V3 = [C[0] - P[0], C[1] - P[1], C[2] - P[2]], l = Math.hypot(v[0], v[1], v[2]) || 1; return [P[0] + (v[0] / l) * d, P[1] + (v[1] / l) * d, P[2] + (v[2] / l) * d]; };
  /** P moved dx metres SCREEN-right + dy up */
  const sr = (P: V3, dx: number, dy: number): V3 => [P[0] + Rt[0] * dx, P[1] + Rt[1] * dx + dy, P[2] + Rt[2] * dx];
  const ph2 = Math.floor(f / 2) % 2;
  const tw256 = (key: string, k: number, P: V3, w: number, col?: string) => { if (k > 0.04) card(`${key}|${q8(k)}`, (p) => tw(p, k, col), P, w, w, { cw: 256, ch: 256 }); };

  // ---------------- 1 THE HOOK + THE TEST ----------------
  if (id === 1) {
    const Hk = hookAt(id, t);
    if (f >= 34 && f < 42) { const k = popAt(f, 34, 42, 2, 3); card(`sqt|${q8(k)}|${ph2}`, (p) => throbs(p, ph2, k), fwd(at(headAt(id, t), 0, 0.02, 0), 0.06), 4.4 * HR, 2.2 * HR, { cw: 1024 }); }
    if (f >= 100 && f < 109) {
      const H = handAt(id, t, "R");
      for (let i = 0; i < 2; i++) tw256(`wtw${i}`, popAt(f, 100 + 3 * i, 106 + 3 * i, 2, 3), fwd(sr(H, i ? 0.1 : -0.08, i ? 0.1 : -0.04), 0.12), 0.09, WHITE);
    }
    if (f >= 103 && f < 117) { const u = sm((f - 103) / 14), a = 1 - u; card(`dust|${q8(a)}`, (p) => fxDustRing(p, a, 3), at(beanAt(id, t), 0, 0.03, 0.02), 0.55 + 0.3 * u, 0.55 + 0.3 * u, { flat: true, soft: true }); }
    if (Hk.tries > 0.04) { const ph = Math.floor(f / 4) % 2; card(`try|${q8(Hk.tries)}|${ph}`, (p) => throbs(p, ph, Hk.tries), fwd(at(headAt(id, t), 0, 0.06, 0), 0.06), 4.6 * HR, 2.3 * HR, { cw: 1024 }); }
    if (f >= 321 && f < 352) {
      const Hd = headAt(id, t);
      for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
        const u = (f - 321 - 6 * i) / 22; if (u <= 0 || u >= 1) continue;
        const a = Math.sin(Math.PI * u) * 0.95, s = 0.08 + 0.08 * u;
        if (a < 0.04) continue;
        card(`stm${sd}${i}|${q8(u)}`, (p) => fxPuff(p, a, 5 + i + (sd > 0 ? 2 : 0)), fwd(sr(Hd, sd * (HR * 1.08 + 0.1 * u), -0.02 + 0.2 * u), 0.04), s, s * 0.8, { soft: true });
      }
    }
  }

  // ---------------- 2 THE FRIEND ----------------
  if (id === 2) {
    const G = gazeAt(id, t), Fr = friendAt(id, t);
    let last = -1e9, prev = 0, x = 0;
    for (const [sf, tx] of SACC[2]) if (f >= sf) { prev = x; x = tx; last = sf; }
    const d = f - last, E = eyesAt(id, t), Hd = headAt(id, t);
    if (G.zip > 0.05) {
      const dir = Math.sign(x - prev) || 1;   // the pupils travel screen-right when x grows: the streaks trail on the other side
      card(`zip|${dir}|${q8(G.zip)}|${last}`, (p) => local(p, dir > 0 ? 0 : 512, 0, 0, () => dRlSpeed(p, 1 - G.zip, 3 + (last % 5)), dir > 0 ? 1 : -1, 1),
        fwd(sr(E, -dir * (HR * 0.9 + 0.07), 0.01), 0.05), 0.14, 0.07, { ch: 256 });   // short: they never reach the friend's face
    }
    // (QA B7) the boing: a quick 6-frame pop (scales from 0, springs, gone) lying sideways BESIDE the eyes on the side they jumped to: never
    // a coil parked on his head
    if (d >= 0 && d < 6) {
      const dir = Math.sign(x - prev) || 1, k = popAt(f, last, last + 6, 2, 2), s = 1 + 0.4 * Math.sin(d * 1.9) * Math.exp(-d / 3);
      if (k > 0.04) card(`boing|${dir}|${q8(s)}|${q8(k)}`, (p) => coil(p, s, 1), fwd(sr(E, dir * (HR * 1.02 + 0.06 * k), 0.01), 0.05), 0.08 * k, 0.16 * k, { cw: 256, rot: -dir * Math.PI / 2 });
    }
    if (f >= 412 && f < 424) {
      const u = (f - 412) / 12, Fh = crewHeadW(id, t, "friend", C), a = Math.min(1, Fr.snort + 0.2) * (1 - sm((u - 0.6) / 0.4));
      card(`snort|${q8(u)}`, (p) => fxPuff(p, a, 11), fwd(sr(Fh, -0.12 - 0.12 * u, -0.06 + 0.03 * u), 0.06), 0.12 + 0.08 * u, 0.1 + 0.05 * u, { soft: true });
    }
    if (Fr.laugh > 0.05) {
      const Fh = crewHeadW(id, t, "friend", C), a = Fr.laugh;
      card(`ha|${ph2}|${q8(a)}`, (p) => squiggles(p, ph2, a), fwd(at(Fh, 0, HR * 0.9, 0), 0.04), 0.34, 0.34);
      for (const sd of [-1, 1]) {
        const u = ((f - 428) % 8) / 8;
        card(`tear${sd}|${q8(u)}`, (p) => drop(p, sd * (0.6 + 0.4 * u)), fwd(sr(Fh, sd * (HR * 0.55 + 0.1 * u), 0.04 + 0.05 * Math.sin(Math.PI * u)), 0.05), 0.045, 0.045, { cw: 256, ch: 256 });
      }
    }
  }

  // ---------------- 3 THE BOOTH ----------------
  if (id === 3) {
    const Bt = boothAt(id, t), Pj = projectorAt(id, t), Fm = filmAt(id, t);
    for (const [a] of VISION_OFF) if (f >= a && f < a + 5) {
      const k = popAt(f, a - 1, a + 5, 1, 3), G = switchAt(id, t).grip;
      card(`clunk|${a % 3}|${q8(k)}`, (p) => star(p, 2 + (a % 3), 8), fwd(sr(G, 0.05, 0.08), 0.2), 0.22 * k, 0.22 * k);
    }
    if (f >= 554 && f < 593 && Bt.sweat > 0.05) {
      const Oh = crewHeadW(id, t, "operator", C);
      for (let i = 0; i < 3; i++) {
        const u = ((f - 554 + i * 4) % 12) / 12, sd = i % 2 ? 1 : -1;
        card(`osw${i}|${q8(u)}`, (p) => drop(p, sd * (0.5 + u)), fwd(sr(Oh, sd * (HR_OP + 0.16 * u), HR_OP * 0.5 + 0.08 * Math.sin(Math.PI * u) - 0.05 * u), 0.05), 0.045, 0.045, { cw: 256, ch: 256 });
      }
    }
    if (Bt.pant > 0.05 && f >= 604 && f < 662) {
      const Oh = crewHeadW(id, t, "operator", C), u = ((f - 604) % 10) / 10, a = Bt.pant * Math.sin(Math.PI * u);
      if (a > 0.05) card(`pant|${q8(u)}|${q8(a)}`, (p) => pantPuff(p, a, 3 + (Math.floor((f - 604) / 10) % 2)), fwd(sr(Oh, 0.08 + 0.08 * u, -HR_OP * 0.4 + 0.05 * u), 0.05), 0.06 + 0.04 * u, 0.06 + 0.04 * u, { cw: 256, ch: 256, soft: true });
    }
    if (f >= 644 && f < 651) { const k = popAt(f, 644, 651, 1, 4); card(`clack|${q8(k)}`, (p) => star(p, 9, 7), fwd(sr(Pj.lever, 0, 0.06), 0.15), 0.26 * k, 0.26 * k); }
    if (f >= 646 && f < 656) tw256("lamp", popAt(f, 646, 656, 2, 4), fwd(Pj.lens, 0.12), 0.16, "#fff2c0");
    if (f >= 700 && f < 709) { const v = (f - 700) / 9; card(`tap|${q8(v)}`, (p) => dRlPing(p, v, "#fff6c0"), fwd(Fm.frames[1], 0.06), 0.2, 0.2); }
    if (f >= 739 && f < 746) tw256("snip", 1.1 * popAt(f, 739, 746, 1, 3), fwd(at(Fm.frames[1], 0.02, 0.13, 0.06), 0.06), 0.14);
    if (f >= 759 && f < 771) { const u = sm((f - 759) / 12), a = 1 - u; card(`plonk|${q8(u)}`, (p) => fxPuff(p, a, 17), fwd(at(BOOTH, BIN_L[0], BIN_L[1] + 0.36 + 0.06 * u, BIN_L[2]), 0.08), 0.18 + 0.12 * u, 0.13 + 0.08 * u, { soft: true }); }
    if (f >= 772 && f < 781) {
      const u = (f - 772) / 9, F1 = Fm.frames[1], x = F1[0] - (FILM_FW / 2 + 0.02) + (FILM_FW + 0.04) * u;
      tw256("shine", Math.sin(Math.PI * u), fwd([x, F1[1], F1[2]], 0.05), 0.1, WHITE);
    }
    if (f >= 776 && f < 791) for (const sd of ["R", "L"] as const) {
      const H = crewHandW(id, t, "editor", sd, C), u = ((f - 776 + (sd === "R" ? 0 : 3)) % 6) / 6, k = Math.sin(Math.PI * u) * (1 - sm((f - 786) / 5));
      tw256(`dust${sd}`, k, fwd(sr(H, (sd === "R" ? -1 : 1) * 0.06, 0.07 + 0.04 * u), 0.08), 0.07, WHITE);
    }
    if (f >= 818 && f < 863) {
      const K = clockHandAt(id, t), a = sm((f - 818) / 4) * (1 - sm((f - 858) / 5)), s = K.wob >= 0 ? 1 : -1;
      if (a > 0.04) card(`cwob|${s}|${q8(a)}`, (p) => alpha(p, a, () => dRlWiggle(p, s)), fwd(K.C, 0.06), 5.2 * K.r, 2.6 * K.r, { ch: 256 });
    }
  }

  // ---------------- 4 LIFE ----------------
  if (id === 4) {
    const Lf = lifeAt(id, t);
    for (const c0 of [902, 914]) if (f >= c0 && f < c0 + 4) {
      const a = [0.8, 0.55, 0.3, 0.12][f - c0];
      card(`flash|${c0}|${f - c0}`, (p) => spliceFlash(p, a, c0), fwd(at(headAt(id, t), 0, -0.25, 0), 0.3), 0.9, 1.8, { ch: 1024, soft: true });
    }
    if (f >= 888 && f < 902) {
      const M = mouthAt(id, t);
      for (let i = 0; i < 3; i++) {
        const u = ((f - 888 + i * 5) % 14) / 14, a = Math.sin(Math.PI * u) * (1 - sm((f - 897) / 4)), s = 0.03 + 0.008 * i;
        if (a > 0.05) card(`foam${i}|${q8(u)}|${q8(a)}`, (p) => bubble(p, a), fwd(sr(M, -0.16 - 0.05 * i + 0.03 * Math.sin(u * 6 + i), 0.02 + 0.12 * u), 0.08), s, s, { cw: 128, ch: 128 });
      }
    }
    if (f >= 902 && f < 911) {
      const D = handAt(id, t, "L"), k = popAt(f, 903, 911, 2, 3);
      if (k > 0.04) card(`sqk|${q8(k)}`, (p) => soundArcs(p, Math.min(1, k)), fwd(sr(D, 0.12, 0.1), 0.06), 0.12, 0.12, { cw: 256, ch: 256 });
      tw256("dtw", k, fwd(sr(D, 0.04, 0.2), 0.06), 0.08);
    }
    if (f >= 914 && f < 930 && Lf.pose === 2) {
      const H = handAt(id, t, "R");
      for (let i = 0; i < 4; i++) {
        const u = ((f - 914 + i * 3) % 10) / 10, a = Math.sin(Math.PI * u), s = 0.025 + 0.01 * (i % 2);
        if (a > 0.05) card(`garg${i}|${q8(u)}|${q8(a)}`, (p) => bubble(p, a), fwd(sr(H, -0.1 - 0.03 * (i % 2) + 0.02 * Math.sin(u * 7 + i), 0.08 + 0.14 * u), 0.08), s, s, { cw: 128, ch: 128 });
      }
    }
  }

  // ---------------- 5 THE MEME ----------------
  if (id === 5) {
    const M = memeAt(id, t), S = seamAt(id, t), Hd = headAt(id, t);
    if (f >= 934) {
      // the fat sweat drop: beads at the TOP half's screen-right temple (rides the top half's shift), slides a little, then holds
      const k = sm((f - 934) / 5), u = sm((f - 940) / 30), dx = M.shift + 0.004 * M.tremble;
      card(`msw|${q8(k)}|${q8(u)}`, (p) => drop(p, 0.15), fwd(sr(Hd, HR * 0.86 + dx, HR * 0.42 - 0.06 * u), 0.08), 0.07 * k, 0.07 * k, { cw: 256, ch: 256 });
    }
    // (QA2 B15) THE CUT: big scissors slide in at the seam's screen-right end (953-958), gape, SNAP shut on "cut" (961), then pull away (964-970)
    if (S && f >= 952 && f < 971) {
      const inK = sm((f - 952) / 6), outK = sm((f - 964) / 6), open = f < 958 ? sm((f - 952) / 5) : f < 961 ? 1 : Math.max(0, 1 - (f - 960) / 1.5);
      // the blade tips AT the tape's screen-right end (blades down-left, the red loops up-right)
      const th = 0.6, W = 0.32, r = W * (256 - 38) / 512;
      const P = sr(S.C, 0.25 + S.shift + r * Math.cos(th) + 0.15 * (1 - inK) + 0.25 * outK, r * Math.sin(th) + 0.15 * (1 - inK) + 0.2 * outK);
      if (inK * (1 - outK) > 0.02) card(`bscis|${q8(open)}|${q8(inK * (1 - outK))}`, (p) => alpha(p, inK * (1 - outK), () => bigScissors(p, open)), fwd(P, 0.12), W, W / 2, { cw: 512, ch: 256, rot: th });
    }
    if (S && f >= 961 && f < 969) { const k = popAt(f, 961, 969, 1, 3); if (k > 0.04) card(`mstar|${q8(k)}`, (p) => alpha(p, Math.min(1, k), () => star(p, 3, 9)), fwd(sr(S.C, 0.2 + S.shift, 0.0), 0.11), 0.2 * k, 0.2 * k); }
    if (S && f >= 961 && f < 967) tw256("msnip", 1.1 * popAt(f, 961, 967, 1, 3), fwd(sr(S.C, 0.22 + S.shift, 0.01), 0.1), 0.11);
    if (S && M.scrap > 0.001 && f < 984) {
      // THE SCRAP: out of the seam's screen-right end, a little hop out, then it flutters down (two drawings, swaying)
      const u = (f - 961) / 22, sway = Math.sin(u * 3.2 * Math.PI);
      const P = sr(S.C, 0.19 + S.shift + 0.04 * sway + 0.03 * u, 0.03 * Math.sin(Math.PI * Math.min(1, u * 4)) - 0.95 * u * u);
      card(`scrap|${ph2}`, (p) => scrap(p, ph2), fwd(P, 0.1), 0.11, 0.138, { cw: 256, ch: 320, rot: 0.5 * sway });   // (QA2) bigger: reads at phone size
    }
  }

  // ---------------- 6 FOLLOW ----------------
  if (id === 6) {
    const E = endAt(id, t);
    if (f >= 984 && f < 996) {
      const sg = signAt(id, t), o: [number, number][] = [[0.2, 0.1], [-0.19, 0.09], [0.18, -0.09]];
      if (sg) for (let i = 0; i < 3; i++) tw256(`stw${i}`, popAt(f, 984 + 2 * i, 992 + 2 * i, 2, 3), fwd(sr(sg, o[i][0], o[i][1]), 0.06), 0.08, i === 1 ? WHITE : "#fff6c0");
    }
    if (f >= 1040 && f < 1057) {
      const sg = signAt(id, Math.min(t, 1043 / FPS));
      if (sg) {
        const u = (f - 1040) / 16, grow = sm(u * 2.5), a = (1 - sm((f - 1046) / 10)) * Math.min(1, E.poof * 2.5 + 0.2);
        if (a > 0.03) card(`poof|${q8(u)}|${q8(a)}`, (p) => fxPuff(p, a, 23), fwd(sr(sg, 0, 0.04 * u), 0.08), 0.2 + 0.24 * grow, 0.16 + 0.18 * grow, { soft: true });
        tw256("ptw", popAt(f, 1043, 1052, 2, 4), fwd(sr(sg, 0.2, 0.12), 0.1), 0.08, WHITE);
      }
    }
  }
  return out;
};
