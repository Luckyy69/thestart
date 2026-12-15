// OWNER: cast (agent c). The NEW little characters of "Breathe It Out" (Canvas2D, ink outlines). ONE shared drawing per thing (cast.ts
// puts them on lit character cards; fx.ts reuses dTrio / dFatBlob for THE PARADE + the gym puffs on unlit cards):
//   dRunner     the "-0.5" RUNNER: a chunky dark LCD chip with glowing amber "-0.5" (the display's digit style), big googly eyes on top,
//               stick arms + legs, sneakers, a tiny red backpack; stand / salute / run (legs on frame pairs, leaning into the dash).
//   dDrop       a WATER DROPLET (clear blue teardrop bean, big eyes, tiny legs) or a SWEAT DROP (paler, sparkly, a little sweatband):
//               conga walk (arms forward onto the shoulders of the one in front, kicking in step), SLIDE (on its bottom down the drape,
//               arms up, "wheee" mouth), CLIMB (hands up on the rungs), HOP (tucked).
//   dTrio       a CO2 TRIO: a charcoal "C" bean in the middle holding hands with two red "O" buddies (white bellies, big eyes, tiny
//               legs), marching in step or WAVING bye (outer arms up, frame pairs); the WATER variant is a big droplet.
//   dFatBlob    THE FAT BLOB: a big, cute, butter-yellow jelly blob (glossy, wobbly outline, stubby arms, little feet, a happy face), its
//               "FAT" name tag on a string (flips up), sunglasses + sunbathing, the marshmallow on a stick, the huge inhale.
// Drawings take a centre + size so they work on any canvas. Pure functions of their state.
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, glow, letter, cl01, lerp, ellPts, limb, starPts } from "./cast_kit";
import { WT_PAL } from "./story";

const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
/** a big cute cartoon eye (white, ink rim, pupil looking (lx, ly) -1..1, a highlight); shut = a happy arc */
export const cuteEye = (p: Pen, x: number, y: number, r: number, look: P2 = [0, 0], shut = 0, ink = 4) => {
  if (shut > 0.5) { p.arc(x, y + r * 0.2, r * 0.85, r * 0.6, 200, 340, Math.max(3, r * 0.22)); return; }
  p.ell(x, y, r * 0.86, r, WHITE, ink);
  const px = x + look[0] * r * 0.3, py = y + look[1] * r * 0.32 + r * 0.08;
  p.ell(px, py, r * 0.5, r * 0.58, INK, 0);
  p.ell(px - r * 0.18, py - r * 0.22, r * 0.18, r * 0.2, WHITE, 0);
  p.dot(px + r * 0.16, py + r * 0.2, r * 0.07, WHITE);
};
const sneak = (p: Pen, x: number, y: number, s: number, sd: number, col = "#3a7aff") => local(p, x, y, 0, () => {
  p.poly([[-10 * sd, 0], [-11 * sd, -10], [6 * sd, -12], [18 * sd, -4], [18 * sd, 3], [-10 * sd, 3]], col, 3);
  p.poly([[-11 * sd, 1], [19 * sd, 1], [19 * sd, 5], [-11 * sd, 5]], WHITE, 2.4);
}, s);

// ======================================================================================================================
// THE "-0.5" RUNNER (600 x 1000 card units: soles y 975, centre x 300; the chip centre RUNNER_C)
// ======================================================================================================================
export const RUNNER_C: P2 = [300, 560];
export type RunnerS = { light: number; salute: number; run: number; leg: number; pop: number };
export const dRunner = (p: Pen, s: RunnerS) => {
  const olS = p.ol; p.ol = 6;
  const lean = 0.16 * sm(s.run * 4), lg = s.leg, running = s.run > 0.001;
  local(p, 300, 975, lean, () => local(p, -300, -975, 0, () => {
    // legs (stick legs, sneakers): standing apart, or a running scissor on frame pairs
    for (const sd of [-1, 1]) {
      const hip: P2 = [300 + sd * 70, 700];
      const fw = running ? (lg ? sd : -sd) : 0;
      const knee: P2 = [300 + sd * 66 + fw * 50, 820 - (running && fw > 0 ? 40 : 0)], foot: P2 = [300 + sd * 62 + fw * 110, 948 - (running && fw > 0 ? 60 : 0)];
      limb(p, [hip, knee, foot], "#ffb83a", 22, 5);
      sneak(p, foot[0], foot[1] + 4, 3.4, running ? 1 : sd, "#ff4a5a");
    }
    // the tiny backpack (behind the chip, screen-right)
    p.poly(rrect(430, 430, 540, 640, 26), "#e0403a", 6); p.poly(rrect(450, 520, 524, 600, 14), "#c8302a", 4);
    // arms: R (screen-left) salutes up to its brow, L on the hip; running = pumping on frame pairs
    const sal = sm(s.salute);
    const armR: P2[] = running ? [[90, 560], [40, lg ? 520 : 620], [10, lg ? 470 : 660]] : [[90, 560], [lerp(40, 60, sal), lerp(640, 470, sal)], [lerp(60, 150, sal), lerp(720, 380, sal)]];
    const armL: P2[] = running ? [[510, 560], [570, lg ? 620 : 520], [600 - 18, lg ? 660 : 470]] : [[510, 560], [560, 640], [530, 720]];
    for (const A of [armR, armL]) { limb(p, A, "#ffb83a", 22, 5); p.ell(A[2][0], A[2][1], 24, 22, WHITE, 5); }
    // the chip: a dark LCD tile, the glowing amber "-0.5"
    const chip = rrect(70, 420, 530, 700, 46);
    p.poly(chip, WT_PAL.lcd, 8);
    p.clip(chip, () => { glow(p, 300, 570, 240, WT_PAL.digitGlow, 0.35); p.poly(rrect(70, 420, 530, 460, 30), rgba(WHITE, 0.12), 0); });
    letter(p, "-0.5", 300, 572, 200, WT_PAL.digit, 16, 0, 430);
    p.poly(chip, null, 8);
    // big googly eyes perched on the chip's top edge + a cheeky grin above the digits' line (on the bezel)
    cuteEye(p, 220, 410, 52, running ? [0.9, 0] : [0, 0.1], 0, 6);
    cuteEye(p, 380, 410, 52, running ? [0.9, 0] : [0, 0.1], 0, 6);
    p.arc(300, 672, 40, 16, 20, 160, 7, WT_PAL.digitGlow);
    if (s.pop < 1) void 0;
  }));
  p.ol = olS;
};

// ======================================================================================================================
// THE DROPLETS (local at the soles (x, y) on any canvas; size = the whole height in px)
// ======================================================================================================================
export type DropPose = "walk" | "slide" | "climb" | "hop";
export type DropS = { kind: "water" | "sweat"; pose: DropPose; step: number; face: number; band: boolean; dir: 1 | -1 };
/** draws the droplet with its SOLES at (x, y), total height h px, facing dir (+1 screen-right, -1 screen-left) */
export const dDrop = (p: Pen, x: number, y: number, h: number, s: DropS) => {
  const k = h / 600, water = s.kind === "water";
  const col = water ? WT_PAL.water : WT_PAL.sweat, dk = water ? WT_PAL.waterDk : "#7ab8e0";
  local(p, x, y, 0, () => {
    const g = p.g; g.save(); g.scale(s.dir * k, k);
    const olS = p.ol; p.ol = 7;
    const sl = s.pose === "slide", cl = s.pose === "climb", hp = s.pose === "hop", st = s.step;
    // the body: a fat teardrop (tip up), bottom centre at (0, -90) (slide: sitting on the ground, bottom at 0)
    const by = sl ? -20 : -90, H = 440, R = 150;
    // legs (behind the body)
    if (!sl) for (const sd of [-1, 1]) {
      const up = (cl ? (st ? sd > 0 : sd < 0) : hp ? true : (st ? sd > 0 : sd < 0)) ? 1 : 0;
      const hip: P2 = [sd * 50, by - 10], foot: P2 = [sd * 56 + (hp ? 0 : up * 30), -6 - up * (hp ? 50 : 40)];
      limb(p, [hip, foot], col, 26, 6); p.ell(foot[0] + 10, foot[1], 34, 18, mul(col, [0.8, 0.86, 0.95]), 6);
    } else for (const sd of [-1, 1]) { limb(p, [[-60 + sd * 30, by - 40], [-170, by - 60 + sd * 22]], col, 26, 6); p.ell(-180, by - 60 + sd * 22, 18, 30, mul(col, [0.8, 0.86, 0.95]), 6); }
    // back arm
    const armA: P2[] = sl ? [[40, by - 190], [90, by - 300], [70, by - 380]] : cl ? [[60, by - 200], [70, by - 300], [50, by - 380 + (st ? 30 : 0)]] : [[70, by - 200], [-60, by - 250], [-170, by - 260 + (st ? 8 : -8)]];
    limb(p, armA, col, 30, 6);
    const body: P2[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t);
      // a round bottom + a curled tip leaning back (away from the walk)
      const yy = sn > 0 ? sn * R * 0.92 : sn * (H - R) * (0.6 + 0.4 * Math.pow(Math.abs(c), 0.0001));
      const xx = c * R * (sn > 0 ? 1 : Math.pow(1 - Math.abs(sn), 0.85) * 1.02) + (sn < 0 ? 26 * Math.pow(-sn, 3) : 0);
      body.push([xx, by - R * 0.92 + yy]);
    }
    p.poly(body, rgba(col, 0.97), 7);
    p.clip(body, () => {
      p.ell(40, by - 60, 170, 120, rgba(dk, 0.35), 0);
      p.ell(-55, by - 250, 34, 70, rgba(WHITE, 0.75), 0, 0, 360, 0.25);
      p.dot(-30, by - 150, 14, rgba(WHITE, 0.8));
      if (!water) for (let i = 0; i < 3; i++) local(p, -50 + 50 * i, by - 90 - 60 * (i % 2), 0, () => p.poly(starPts(0, 0, 18, 4, 0.3), rgba(WHITE, 0.9), 0));
    });
    p.poly(body, null, 7);
    if (s.band) { const bb: P2[] = [[-120, by - 215], [130, by - 225], [134, by - 186], [-116, by - 176]]; p.poly(bb, "#ff4a5a", 5); p.stroke([[-118, by - 197], [132, by - 206]], 6, WHITE); }
    // the face (looking along the walk)
    const ey = by - 150, lk: P2 = [0.5, sl ? -0.4 : 0];
    cuteEye(p, -10, ey, 46, lk, 0, 6); cuteEye(p, 90, ey, 46, lk, 0, 6);
    if (sl || hp) { p.ell(50, ey + 86, 28, 34, "#3a0a16", 5); p.ell(50, ey + 104, 16, 10, "#ff6f86", 0); }
    else p.stroke(thru([10, ey + 70], [50, ey + 100], [96, ey + 70], 8), 8);
    p.ell(-36, ey + 60, 24, 12, rgba("#ff7a9a", 0.5), 0); p.ell(126, ey + 60, 20, 12, rgba("#ff7a9a", 0.5), 0);
    // front arm (conga: forward onto the shoulder in front; slide: up "wheee"; climb: up on the rung)
    const armB: P2[] = sl ? [[-40, by - 190], [-110, by - 300], [-90, by - 390]] : cl ? [[-60, by - 200], [-40, by - 310], [-20, by - 400 + (st ? 0 : 30)]] : [[-40, by - 190], [-150, by - 210], [-230, by - 230 + (st ? -8 : 8)]];
    limb(p, armB, col, 30, 6);
    for (const A of [armA, armB]) p.ell(A[2][0], A[2][1], 26, 24, mul(col, [0.9, 0.95, 1]), 6);
    p.ol = olS;
    g.restore();
  });
};

// ======================================================================================================================
// THE CO2 TRIO (local: the soles' centre at (x, y), total width w px; height ~0.68 w)
// ======================================================================================================================
export type TrioS = { step: number; wave: number; water: boolean; ph: number; face?: "happy" | "wow" };
const ball = (p: Pen, x: number, y: number, r: number, col: string, dk: string, belly: string, txt: string, txtCol: string, look: P2, wow: boolean) => {
  const pts = ellPts(x, y, r, r * 0.96, 44);
  p.poly(pts, col, 6);
  p.clip(pts, () => { p.ell(x + r * 0.35, y + r * 0.45, r * 1.1, r * 0.7, rgba(dk, 0.45), 0); p.ell(x - r * 0.42, y - r * 0.5, r * 0.3, r * 0.18, rgba(WHITE, 0.6), 0, 0, 360, -0.6); });
  p.poly(pts, null, 6);
  p.ell(x, y + r * 0.5, r * 0.5, r * 0.32, belly, 4);
  letter(p, txt, x, y + r * 0.52, r * 0.5, txtCol, r * 0.06, 0);
  cuteEye(p, x - r * 0.34, y - r * 0.16, r * 0.3, look, 0, 4); cuteEye(p, x + r * 0.34, y - r * 0.16, r * 0.3, look, 0, 4);
  if (wow) p.ell(x, y + r * 0.18, r * 0.1, r * 0.13, "#3a0a16", 3); else p.arc(x, y + r * 0.12, r * 0.2, r * 0.12, 20, 160, Math.max(3, r * 0.06), INK);
};
export const dTrio = (p: Pen, x: number, y: number, w: number, s: TrioS) => {
  const k = w / 600;
  local(p, x, y, 0, () => {
    const g = p.g; g.save(); g.scale(k, k);
    const olS = p.ol; p.ol = 6;
    if (s.water) {
      dDrop(p, 0, 0, 380, { kind: "water", pose: "walk", step: s.step, face: 0, band: false, dir: -1 });
      if (s.wave) { limb(p, [[90, -230], [170, -330], [s.ph ? 210 : 150, -420]], WT_PAL.water, 30, 6); p.ell(s.ph ? 210 : 150, -420, 30, 28, WT_PAL.water, 6); }
    } else {
      const rC = 120, rO = 96, yC = -200, yO = -165, xO = 205;
      // legs (tiny, stepping in step on frame pairs)
      for (const [cx, cy, r] of [[-xO, yO, rO], [0, yC, rC], [xO, yO, rO]] as [number, number, number][])
        for (const sd of [-1, 1]) { const up = (s.step ? sd > 0 : sd < 0) ? 1 : 0; limb(p, [[cx + sd * r * 0.35, cy + r * 0.7], [cx + sd * r * 0.4 + up * 10, -10 - up * 26]], INK, 14, 0); p.ell(cx + sd * r * 0.4 + up * 10 + 8, -8 - up * 26, 22, 12, cx === 0 ? "#5a5a6a" : "#e0403a", 4); }
      // the hands held between them (arms from the C to each O)
      for (const sd of [-1, 1]) { limb(p, [[sd * rC * 0.8, yC + 30], [sd * (xO - rO * 0.85), yO + 26]], "#5a5a6a", 22, 5); p.ell(sd * (xO - rO * 0.9 - 10), yO + 28, 22, 20, WHITE, 4); }
      // the outer arms: down, or WAVING bye (up, frame pairs)
      for (const sd of [-1, 1]) {
        const sh: P2 = [sd * (xO + rO * 0.8), yO + 10];
        const hd: P2 = s.wave ? [sd * (xO + rO * 1.25 + (s.ph ? 20 : -16)), yO - rO * 1.35] : [sd * (xO + rO * 1.1), yO + rO * 0.95];
        limb(p, [sh, [sd * (xO + rO * 1.2), s.wave ? yO - rO * 0.4 : yO + rO * 0.5], hd], "#e0403a", 20, 5);
        p.ell(hd[0], hd[1], 22, 20, WHITE, 4);
      }
      const lk: P2 = [0.2, 0], wow = s.face === "wow";
      ball(p, -xO, yO, rO, WT_PAL.oxy, "#a8182a", WT_PAL.oxyHi, "O", WT_PAL.oxy, lk, wow);
      ball(p, xO, yO, rO, WT_PAL.oxy, "#a8182a", WT_PAL.oxyHi, "O", WT_PAL.oxy, lk, wow);
      ball(p, 0, yC, rC, WT_PAL.carbon, "#14141e", "#d8d8e8", "C", WT_PAL.carbon, lk, wow);
    }
    p.ol = olS;
    g.restore();
  });
};

// ======================================================================================================================
// THE FAT BLOB (local: its base centre at (x, y), height h px of the BODY (BLOB_H); the tag + arms + the stick reach past it)
// ======================================================================================================================
export type BlobS = {
  light: number; ph: number;
  /** waving hello 0..1 + the wave frame pair */ hello: number;
  /** the "FAT" tag flip 0 (face-down) .. 1 (reads) */ tag: number;
  /** sunglasses + sunbathing (the dryer) 0..1, the jelly ripple phase 0..1 */ sun: number; ripple: number;
  /** the marshmallow on a stick held out to screen-right 0..1; how toasted 0..1 */ marsh: number; toast: number;
  /** the HUGE inhale 0..1 */ inhale: number;
  /** look direction */ look: P2;
};
/** the stick's marshmallow centre relative to the base (in body-height units h = 1) */
export const BLOB_MARSH: P2 = [0.64, -0.46];
export const dFatBlob = (p: Pen, x: number, y: number, h: number, s: BlobS) => {
  const k = h / 600;
  local(p, x, y, 0, () => {
    const g = p.g; g.save(); g.scale(k, k);
    const olS = p.ol; p.ol = 7;
    const inh = sm(s.inhale), sun = sm(s.sun), rip = s.ripple, sw = 1 + 0.16 * inh + 0.08 * sun, sh = 1 + 0.12 * inh - 0.08 * sun;
    const W = 250 * sw, H = 600 * sh;
    // feet
    for (const sd of [-1, 1]) p.ell(sd * 110, -10, 64, 30, mul(WT_PAL.fat, [0.92, 0.85, 0.7]), 6);
    // the body: a soft jelly dome, its outline wobbling (the ripple)
    const body: P2[] = [];
    for (let i = 0; i <= 64; i++) {
      const t = Math.PI + (i / 64) * Math.PI, c = Math.cos(t), sn = Math.sin(t);
      const wob = 1 + 0.035 * sun * Math.sin(t * 7 + rip * Math.PI * 2) + 0.012 * Math.sin(t * 5);
      const xx = c * W * wob * (1 + 0.1 * Math.pow(1 + sn, 2)), yy = -(-sn) * H * wob * (0.98 + 0.02 * c);
      body.push([xx, Math.min(-4, yy)]);
    }
    body.push([W * 1.1, -4], [-W * 1.1, -4]);
    // the back (raised) arm: hello wave / behind the head (sunbathing)
    const hello = sm(s.hello), waveX = s.ph ? 30 : -30;
    if (hello > 0.02 && sun < 0.5) {
      // (QA-B fix B10) a rounded stubby arm ending in a MITTEN hand (a thumb), waving on frame pairs with little motion ticks
      const sh2: P2 = [-W * 0.78, -H * 0.42], e: P2 = [-W * 1.18 + waveX * hello, -H * (0.42 + 0.62 * hello)];
      limb(p, [sh2, [-W * 1.1, -H * (0.42 + 0.3 * hello)], e], WT_PAL.fat, 74, 7);
      local(p, e[0], e[1], (s.ph ? 0.25 : -0.15) * hello, () => {
        p.ell(30, -16, 22, 18, WT_PAL.fat, 6);
        p.ell(0, -30, 54, 58, WT_PAL.fat, 7);
        p.stroke([[-22, -70], [-20, -40]], 5, rgba(INK, 0.6)); p.stroke([[2, -76], [2, -44]], 5, rgba(INK, 0.6));
      });
      if (hello > 0.5) for (let i = 0; i < 2; i++) { const sd = s.ph ? -1 : 1; p.stroke([[e[0] + sd * (84 + 22 * i), e[1] - 70 + 50 * i], [e[0] + sd * (104 + 22 * i), e[1] - 50 + 50 * i]], 9, INK); }
    }
    if (sun > 0.02) for (const sd of [-1, 1]) alpha(p, sun, () => limb(p, [[sd * W * 0.7, -H * 0.55], [sd * W * 0.95, -H * 0.85], [sd * W * 0.5, -H * 1.0]], WT_PAL.fat, 66, 7));
    p.poly(body, WT_PAL.fat, 7);
    p.clip(body, () => {
      p.ell(W * 0.35, -H * 0.12, W * 1.1, H * 0.5, rgba(WT_PAL.fatDk, 0.45), 0);
      glow(p, -W * 0.3, -H * 0.66, W * 0.7, "#fff6c0", 0.6);
      p.ell(-W * 0.48, -H * 0.72, W * 0.16, H * 0.08, rgba(WHITE, 0.85), 0, 0, 360, -0.7);
      // (QA fix C24) the small second highlight at the mouth corner read as drool: removed
      for (let i = 0; i < 5; i++) p.dot(-W * 0.4 + i * W * 0.22, -H * (0.12 + 0.1 * (i % 2)), 9, rgba("#fff8d0", 0.7));
    });
    p.poly(body, null, 7);
    // the face
    const ey = -H * 0.72, ex = W * 0.36;
    if (sun > 0.5) {
      // sunglasses + a blissful grin (sunbathing, NOT melting)
      for (const sd of [-1, 1]) p.poly(rrect(sd * ex - 74, ey - 46, sd * ex + 74, ey + 46, 34), "#20202e", 6);
      p.stroke([[-ex + 74, ey - 20], [ex - 74, ey - 20]], 8, INK);
      for (const sd of [-1, 1]) p.stroke([[sd * ex - 40, ey - 24], [sd * ex - 6, ey - 24]], 7, rgba(WHITE, 0.6));
    } else {
      const big = 1 + 0.25 * inh;
      // (QA-B fix B8) DELIGHTED while it roasts its marshmallow: happy "^ ^" eyes
      if (s.marsh > 0.5 && inh < 0.05) for (const sd of [-1, 1]) p.stroke(thru([sd * ex - 52, ey + 14], [sd * ex, ey - 40], [sd * ex + 52, ey + 14], 10), 16, INK);
      else { cuteEye(p, -ex, ey, 64 * big, s.look, 0, 7); cuteEye(p, ex, ey, 64 * big, s.look, 0, 7); }
    }
    for (const sd of [-1, 1]) p.ell(sd * W * 0.62, ey + 90, 46 * (1 + 0.6 * inh), 26 * (1 + 0.6 * inh), rgba("#ff8a6a", 0.55), 0);
    const my = ey + 96;
    if (inh > 0.3) { p.ell(0, my, 22 * (1 - 0.4 * inh) + 6, 26, "#5a1424", 6); for (const sd of [-1, 1]) p.ell(sd * W * 0.55, my - 10, 60 * inh, 52 * inh, WT_PAL.fat, 6); }
    else {
      const m: P2[] = [...thru([-70, my - 10], [0, my + 60], [70, my - 10], 12)];
      p.poly([...m, ...thru([70, my - 10], [0, my + 6], [-70, my - 10], 12).slice(1)], "#5a1424", 6);
      p.ell(0, my + 30, 30, 14, "#ff6f86", 0);
    }
    // the front arm: down at its side, or holding the MARSHMALLOW STICK out to screen-right (BLOB_MARSH)
    const mk = sm(s.marsh), ar0: P2 = [W * 0.8, -H * 0.36];
    if (mk > 0.02) {
      const hand: P2 = [lerp(W * 1.05, W * 1.2, mk), lerp(-H * 0.18, -H * 0.4, mk)];
      limb(p, [ar0, hand], WT_PAL.fat, 66, 7);
      const tip: P2 = [BLOB_MARSH[0] * 600, BLOB_MARSH[1] * 600];
      alpha(p, mk, () => {
        // (QA-B fix B8) a fat stick + a BIG marshmallow puck (ink outline) held up over the fire, browning with toast
        p.stroke([hand, tip], 32, INK); p.stroke([hand, tip], 20, "#c8965a");
        local(p, tip[0], tip[1], 0.3, () => {
          const tt = cl01(s.toast);
          p.poly(rrect(-62, -50, 62, 50, 26), tt > 0.5 ? "#f6d8a8" : "#fffaf0", 8);
          p.clip(rrect(-62, -50, 62, 50, 26), () => { p.poly(rrect(-62, 0, 62, 50, 20), rgba("#c8823a", 0.75 * tt), 0); p.poly(rrect(-62, 30, 62, 50, 12), rgba("#8a4a1a", 0.6 * tt), 0); p.ell(-24, -26, 24, 10, rgba(WHITE, 0.8), 0); });
          p.poly(rrect(-62, -50, 62, 50, 26), null, 8);
        });
      });
      p.ell(hand[0], hand[1], 40, 36, WT_PAL.fat, 7);
    } else if (sun < 0.02) limb(p, [ar0, [W * 1.08, -H * 0.18], [W * 1.02, -H * 0.06]], WT_PAL.fat, 66, 7);
    // THE "FAT" NAME TAG on a string round its "neck" (flips: the blank back, then the word): letters >= 6 % of the frame
    const tg = cl01(s.tag), flipX = Math.abs(Math.cos(tg * Math.PI)), front = tg > 0.5, ty = -H * 0.25;
    p.stroke(thru([-W * 0.56, -H * 0.5], [0, ty - 140], [W * 0.56, -H * 0.5], 12), 5, rgba(INK, 0.8));
    p.stroke([[-110, ty - 96], [0, ty - 150], [110, ty - 96]], 5, INK);
    local(p, 0, ty, 0.04, () => {
      g.save(); g.scale(Math.max(0.05, flipX), 1);
      const T = rrect(-215, -100, 215, 100, 30);
      p.poly(T, front ? "#fffaf0" : "#e8dcc0", 8);
      if (front) { p.poly(rrect(-195, -84, 195, -62, 8), "#e0403a", 0); letter(p, "FAT", 0, 22, 176, "#e0403a", 14, 0, 390); }
      else for (let i = 0; i < 3; i++) p.stroke([[-140, -30 + i * 34], [140, -30 + i * 34]], 5, rgba("#a89878", 0.5));
      p.dot(0, -80, 11, "#a89878");
      g.restore();
    });
    p.ol = olS;
    g.restore();
  });
};
void alpha;
