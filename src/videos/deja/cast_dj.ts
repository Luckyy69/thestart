// OWNER: cast. "Deja Vu" drawings the kits lack (BEAN units: 1 unit = SU * BEAN_SC m, x 300 = centre line, y 975 = soles; folk /
// editor accessories are HEAD-LOCAL: head centre 0,0, half-width a):
//   djWalk     BEAN standing with WALKING legs (shot 1: the knee lifts on the stride phase; w = the walk amount, 0 = hStand's stance)
//   hMeme      THE PEAK: THE OVER-CONFIDENT MEME head: HUGE glossy sparkly eyes, brows sky-high (one cocked), chin up, a giant smug
//              toothy grin (cheeks pushed up, smile creases), a "ting" glint on a tooth (sparkle frame pairs), a forehead shine.
//   flatCap    GRANDPA's tweed flat cap (head-local; or held in the hand: capInHand)
//   goggles    the SCIENTIST's safety goggles pushed up on his forehead
//   halfMoon   the CLERK's half-moon reading glasses low on the nose + his pencil behind the ear
//   roundSpecs the FACT-CHECKER's round glasses (over the editor head)
//   nameTag    the NEW MOMENT's big "HELLO, I'M NEW" name tag (body units, centre c, width w)
//   magnifier  the FACT-CHECKER's magnifying glass: the lens ON his eye, his eye HUGE inside it (the gag), the handle down to his fist
//   clicker    the scientist's chunky clicker (a held prop: grip at 0,0)
//   indexCards the clerk's little stack of index cards (held)
//   walkStick  grandpa's walking stick (from the grip to the ground)
//   thumbUpAn  the hand angle that makes a "thumb" hand point UP (mirrored or not: shower QA-B A#1)
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, thru, SH_SKIN, glow, limb, starPts, letter, mixP, tapered } from "./cast_kit";
import { SKIN_B, B_A, UP_HEAD, leg, sneaker, torso, headset, hairCap, ear, JOG } from "./cast_bean";
import { EYE_PAL } from "./story";

// ---------------- BEAN walking ----------------
/** BEAN standing, walking: step = the stride phase 0..1 (two steps per cycle), w = the walk amount 0..1 */
export const djWalk = (p: Pen, light: number, step: number, w: number) => {
  const olS = p.ol; p.ol = 5; const H = UP_HEAD;
  for (const sd of [-1, 1]) {
    const lift = w * Math.max(0, Math.sin(step * Math.PI * 2 + (sd < 0 ? 0 : Math.PI)));
    const hip: P2 = [300 + sd * 38, 662], knee: P2 = [300 + sd * (46 + 8 * lift), 806 - 46 * lift], foot: P2 = [300 + sd * 44, 950 - 52 * lift];
    leg(p, [hip, knee, foot], 64);
    sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, -sd * 0.18 * lift);
  }
  p.ell(300, 650, 98, 46, JOG, 5);
  p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  torso(p, [300, 540], 100, 112, light, 0);
  headset(p, [H[0], H[1]], B_A);
  p.ol = olS;
};

// ---------------- THE MEME head ----------------
export const MEME_K = 1.14;
/** the meme head's centre (body units): chin up, a touch higher than UP_HEAD */
export const MEME_HEAD: P2 = [300, 322];
export type MemeHeadS = { light: number; sparkle: number; jab: number };
const MOUTH_C = "#4a0c1c", TONGUE_C = "#ff6f86";
const ellP = (cx: number, cy: number, rx: number, ry: number, n = 40): P2[] => { const o: P2[] = []; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; o.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); } return o; };
export const hMeme = (p: Pen, s: MemeHeadS) => {
  const olS = p.ol; p.ol = 5.5;
  const a = B_A, lt = s.light, sp = s.sparkle, g = p.g;
  local(p, MEME_HEAD[0], MEME_HEAD[1], -0.04, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, SKIN_B);
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * 1.03, y * 1.02] as P2);
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      glow(p, -0.2 * a, -0.6 * a, 0.7 * a, "#fff6d8", 0.4);
      for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.34 * a, 0.3 * a, "#ff6a8a", 0.55);   // smug flushed cheeks
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    const T = -0.05 * a;   // chin up: the features ride a touch higher
    // ---- HUGE glossy sparkly eyes (looking straight down the lens) ----
    for (const sd of [-1, 1]) {
      const cx = sd * 0.4 * a, cy = -0.14 * a + T, rx = 0.31 * a, ry = 0.37 * a;
      p.ell(cx, cy + 0.03 * a, rx * 1.02, ry * 1.0, mul(SKIN_B, [0.86, 0.74, 0.76]), 0);   // a soft socket shade
      p.ell(cx, cy, rx, ry, WHITE, 6);
      p.clip(ellP(cx, cy, rx, ry), () => {
        const R = 0.25 * a, ix = cx - sd * 0.02 * a, iy = cy + 0.03 * a;
        const gr = g.createRadialGradient(ix, iy + R * 0.35, R * 0.1, ix, iy, R);
        gr.addColorStop(0, EYE_PAL.fleck); gr.addColorStop(0.45, EYE_PAL.iris); gr.addColorStop(1, EYE_PAL.rim);
        g.fillStyle = gr; g.beginPath(); g.arc(ix, iy, R, 0, Math.PI * 2); g.fill();
        g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
        p.ell(ix, iy + 0.01 * a, 0.12 * a, 0.13 * a, EYE_PAL.pupil, 0);
        // big anime highlights + a twinkling 4-point star (two drawings on frame pairs: only the star changes)
        p.ell(ix - 0.1 * a, iy - 0.1 * a, 0.085 * a, 0.07 * a, WHITE, 0, 0, 360, -30);
        p.ell(ix + 0.1 * a, iy + 0.11 * a, 0.04 * a, 0.035 * a, rgba(WHITE, 0.95), 0);
        const st = sp ? 0.15 * a : 0.11 * a;
        p.poly(starPts(ix + 0.07 * a, iy - 0.1 * a, st, 4, 0.22, sp ? -Math.PI / 2 : -Math.PI / 4), WHITE, 0);
        // the upper rim shade (a glossy ball)
        p.arc(cx, cy, rx * 0.92, ry * 0.92, 200, 340, 7, rgba("#9aa8c8", 0.35));
      });
      p.ell(cx, cy, rx, ry, null, 6);
      // three proud lashes on the outer top
      for (let i = 0; i < 3; i++) { const an = (sd < 0 ? 215 : 325) * Math.PI / 180 + sd * (i * 0.2 - 0.2), r0x = rx * 0.98, r0y = ry * 0.98; p.stroke([[cx + Math.cos(an) * r0x, cy + Math.sin(an) * r0y], [cx + Math.cos(an) * (r0x + 0.11 * a) + sd * 4, cy + Math.sin(an) * (r0y + 0.1 * a) - 4]], 6, INK); }
      // brows SKY-HIGH (the screen-left one cocked even higher): thick arches
      const lift = sd < 0 ? 0.1 * a : 0;
      const b0: P2 = [cx - sd * 0.24 * a, cy - ry - 0.18 * a - lift], bm: P2 = [cx + sd * 0.02 * a, cy - ry - 0.34 * a - lift], b1: P2 = [cx + sd * 0.3 * a, cy - ry - 0.2 * a - lift * 0.6];
      const arch = thru(b0, bm, b1, 10);
      p.stroke(arch, 22, INK);
      tapered(p, arch[0], arch[5], 18, 22, INK); tapered(p, arch[5], arch[10], 22, 12, INK);
    }
    // the little red nose
    p.ell(0, 0.17 * a + T, 16, 13, "#ff5a4a", 4.5); p.ell(-4.5, 0.13 * a + T, 5, 3.4, rgba(WHITE, 0.9), 0);
    // ---- THE GIANT SMUG GRIN: a wide crescent, top teeth, a peek of tongue, the corners curled into the cheeks ----
    const mx = 0, my = 0.42 * a + T, w = 0.64 * a;
    const m: P2[] = [...thru([mx - w, my - 0.06 * a], [mx, my + 0.08 * a], [mx + w, my - 0.06 * a], 16), ...thru([mx + w, my - 0.06 * a], [mx, my + 0.5 * a], [mx - w, my - 0.06 * a], 18).slice(1)];
    p.poly(m, MOUTH_C, 6);
    p.clip(m, () => {
      p.ell(mx + 0.06 * a, my + 0.44 * a, 0.3 * a, 0.16 * a, TONGUE_C, 0);
      const tb: P2[] = [...thru([mx - w, my - 0.1 * a], [mx, my + 0.04 * a], [mx + w, my - 0.1 * a], 16), ...thru([mx + w, my + 0.06 * a], [mx, my + 0.2 * a], [mx - w, my + 0.06 * a], 16).slice(1)];
      p.poly(tb, WHITE, 0);
      for (let i = -4; i <= 4; i++) { const x = mx + i * w * 0.2, yy = my + 0.04 * a - 0.11 * a * (i / 5) * (i / 5); p.stroke([[x, yy - 0.08 * a], [x, yy + 0.12 * a]], 3, rgba(INK, 0.75)); }
      p.stroke(thru([mx - w, my + 0.06 * a], [mx, my + 0.2 * a], [mx + w, my + 0.06 * a], 16), 4, rgba(INK, 0.8));
    });
    p.poly(m, null, 6);
    // the corners curled up + smile creases + dimples
    for (const sd of [-1, 1]) {
      p.stroke(thru([sd * (w - 0.02 * a), my - 0.06 * a], [sd * (w + 0.06 * a), my - 0.12 * a], [sd * (w + 0.06 * a), my - 0.22 * a], 6), 6);
      p.stroke(thru([sd * (w + 0.1 * a), my - 0.02 * a], [sd * (w + 0.13 * a), my + 0.1 * a], [sd * (w + 0.05 * a), my + 0.2 * a], 6), 4, rgba(INK, 0.55));
    }
    // a "ting!" glint on a front tooth (only on the sparkle frames: one small part)
    if (sp) { p.poly(starPts(mx + 0.2 * a, my + 0.05 * a, 0.12 * a, 4, 0.2), WHITE, 3); }
    // the chin dimple (chin up, cocky)
    p.arc(0, 0.98 * a, 0.08 * a, 0.04 * a, 20, 160, 3.5, rgba(INK, 0.5));
    hairCap(p, a, lt);
    // a forehead shine
    p.poly(starPts(-0.5 * a, -0.62 * a, sp ? 0.1 * a : 0.075 * a, 4, 0.25), rgba(WHITE, 0.9), 0);
  }, MEME_K);
  p.ol = olS;
};
/** the meme head's world-relevant points (body units): its top, its chin */
export const MEME_TOP = MEME_HEAD[1] - 1.45 * B_A * MEME_K, MEME_CHIN = MEME_HEAD[1] + 1.1 * B_A * MEME_K;

// ---------------- folk accessories (head-local) ----------------
const TWEED = "#8a7458", TWEED_DK = "#5e4c3a";
/** grandpa's tweed FLAT CAP sitting on the head (or, with at, held anywhere: the cap's band centre at 0,0) */
export const flatCap = (p: Pen, a: number, lt: number) => {
  const crown: P2[] = [...thru([-1.06 * a, -0.4 * a], [-0.98 * a, -1.06 * a], [-0.1 * a, -1.16 * a], 10), ...thru([-0.1 * a, -1.16 * a], [0.8 * a, -1.06 * a], [1.08 * a, -0.5 * a], 10).slice(1), [1.06 * a, -0.36 * a], [-1.04 * a, -0.3 * a]];
  p.gradFill(crown, TWEED, TWEED_DK, lt, 0.3); p.poly(crown, null, 5);
  p.clip(crown, () => { for (let i = -6; i <= 6; i++) { p.stroke([[i * 0.18 * a, -1.3 * a], [i * 0.18 * a + 0.3 * a, -0.2 * a]], 3, rgba("#c8b08a", 0.35)); p.stroke([[-1.2 * a, -0.5 * a - i * 0.12 * a], [1.2 * a, -0.62 * a - i * 0.12 * a]], 2.5, rgba(TWEED_DK, 0.35)); } });
  p.dot(-0.08 * a, -1.12 * a, 0.06 * a, TWEED_DK);
  // the short brim over the brow
  const brim: P2[] = [...thru([-0.96 * a, -0.34 * a], [-0.05 * a, -0.2 * a], [0.98 * a, -0.4 * a], 10), ...thru([0.98 * a, -0.4 * a], [0, -0.04 * a], [-0.96 * a, -0.34 * a], 12).slice(1)];
  p.poly(brim, mul(TWEED, [0.8, 0.8, 0.82]), 4.5);
};
/** the cap held in a hand (body/folk units): its centre at c, tilted rot */
export const capHeld = (p: Pen, c: P2, a: number, lt: number, rot: number) => local(p, c[0], c[1] + 0.7 * a, rot, () => flatCap(p, a, lt));
/** the scientist's safety GOGGLES pushed up on his forehead */
export const goggles = (p: Pen, a: number) => {
  p.stroke(thru([-1.02 * a, -0.46 * a], [0, -0.7 * a], [1.02 * a, -0.46 * a], 12), 13, INK);
  p.stroke(thru([-1.02 * a, -0.46 * a], [0, -0.7 * a], [1.02 * a, -0.46 * a], 12), 7, "#3a8ad8");
  for (const sd of [-1, 1]) {
    p.poly(rrect(sd * 0.38 * a - 0.27 * a, -0.86 * a, sd * 0.38 * a + 0.27 * a, -0.5 * a, 0.12 * a), "#5ab8f0", 4.5);
    p.poly(rrect(sd * 0.38 * a - 0.2 * a, -0.8 * a, sd * 0.38 * a + 0.2 * a, -0.56 * a, 0.08 * a), rgba("#dff6ff", 0.85), 3);
    p.stroke([[sd * 0.38 * a - 0.12 * a, -0.76 * a], [sd * 0.38 * a - 0.02 * a, -0.62 * a]], 4, rgba(WHITE, 0.9));
  }
  p.poly(rrect(-0.12 * a, -0.74 * a, 0.12 * a, -0.62 * a, 0.04 * a), "#3a8ad8", 3);
};
/** the clerk's half-moon reading glasses low on the nose + a pencil behind his screen-right ear */
export const halfMoon = (p: Pen, a: number) => {
  for (const sd of [-1, 1]) {
    const cx = sd * 0.37 * a, cy = 0.02 * a, r = 0.22 * a;
    p.poly([[cx - r, cy], ...thru([cx - r, cy], [cx, cy + r * 0.85], [cx + r, cy], 10).slice(1)], rgba("#dff0ff", 0.3), 4);
    p.stroke([[cx - r, cy], [cx + r, cy]], 4.5);
  }
  p.stroke(thru([-0.15 * a, 0.02 * a], [0, -0.04 * a], [0.15 * a, 0.02 * a], 6), 4);
  local(p, 0.98 * a, -0.42 * a, 0.5, () => {
    p.poly([[-6, -46], [6, -46], [6, 36], [-6, 36]], "#ffcc33", 3.5);
    p.poly([[-6, -46], [6, -46], [6, -56], [-6, -56]], "#ff8aa0", 3);
    p.poly([[-6, 36], [6, 36], [0, 52]], "#f2d2a0", 3); p.poly([[-2.5, 46], [2.5, 46], [0, 52]], INK, 0);
  });
};
/** round glasses (the fact-checker; head-local) */
export const roundSpecs = (p: Pen, a: number, skipR = false) => {
  const gy = -0.05 * a, r = 0.25 * a;
  for (const sd of [-1, 1]) { if (skipR && sd > 0) continue; p.ell(sd * 0.37 * a, gy, r, r, rgba("#e8f6ff", 0.16), 4.5); p.arc(sd * 0.37 * a - 0.08 * a, gy - 0.08 * a, r * 0.6, r * 0.6, 200, 250, 3, rgba(WHITE, 0.8)); }
  p.stroke([[-0.37 * a + r, gy], [0.37 * a - r, gy]], 4.5);
};

// ---------------- the NEW MOMENT's name tag ----------------
const TAG_RED = "#e83a4a";
export const nameTag = (p: Pen, c: P2, w: number, rot = -0.05) => local(p, c[0], c[1], rot, () => {
  const h = w * 0.74, W = w / 2, H = h / 2;
  p.poly(rrect(-W, -H, W, H, 10), TAG_RED, 5);
  p.poly(rrect(-W + 9, -H + h * 0.38, W - 9, H - 12, 5), WHITE, 3);
  letter(p, "HELLO,", 0, -H + h * 0.2, h * 0.22, WHITE, 0, 0, w - 24);
  const g = p.g;
  g.save(); g.font = `900 ${Math.round(h * 0.34)}px 'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.lineWidth = h * 0.035; g.strokeStyle = "#1a1a2a"; g.fillStyle = "#1a1a2a";
  const s = "I'M NEW", mw = g.measureText(s).width, k = Math.min(1, (w - 48) / mw);   // QA fix: a clear margin inside the white panel
  g.translate(0, H - h * 0.31); g.rotate(0.03); g.scale(k, 1); g.strokeText(s, 0, 0); g.fillText(s, 0, 0);
  g.restore();
  p.poly(rrect(-W + 6, -H + 6, -W + 30, -H + 14, 3), rgba(WHITE, 0.45), 0);
});

// ---------------- held props (drawn IN the hand) ----------------
/** the scientist's chunky CLICKER (grip centre at 0,0, top toward -y): a grey body, a big red button (press 0..1) */
export const clicker = (p: Pen, press: number) => {
  p.poly(rrect(-24, -70, 24, 30, 14), "#5a6070", 4.5);
  p.poly(rrect(-16, -62, 16, -36, 6), "#8a94a8", 3);
  p.ell(0, -48, 13, 13 * (1 - 0.3 * press), press > 0.5 ? "#ff6a4a" : "#e8302a", 3.5);
  p.dot(-4, -52, 3.5, rgba(WHITE, 0.7));
  p.stroke([[0, -70], [0, -96]], 6); p.dot(0, -98, 6, "#e8302a");
};
/** the clerk's stack of index cards (grip at 0,0) */
export const indexCards = (p: Pen, rot: number) => local(p, 0, -40, rot, () => {
  for (let i = 2; i >= 0; i--) local(p, i * 6, -i * 5, i * 0.06, () => {
    p.poly(rrect(-58, -40, 58, 40, 4), i === 0 ? "#fffaf0" : "#f4ead8", 3.5);
    if (i === 0) { p.stroke([[-48, -24], [48, -24]], 3, rgba("#e8402a", 0.7)); for (let k = 0; k < 3; k++) p.stroke([[-44, -6 + k * 14], [36 - k * 12, -6 + k * 14]], 2.5, rgba(INK, 0.4)); }
  });
});
/** grandpa's walking stick: the crook at the grip g, the tip at t */
export const walkStick = (p: Pen, gp: P2, tip: P2) => {
  limb(p, [gp, tip], "#7a4a2a", 14, 4);
  p.stroke(thru([gp[0] - 2, gp[1] + 4], [gp[0] - 30, gp[1] - 30], [gp[0] - 50, gp[1] + 4], 8), 24, INK);
  p.stroke(thru([gp[0] - 2, gp[1] + 4], [gp[0] - 30, gp[1] - 30], [gp[0] - 50, gp[1] + 4], 8), 14, "#7a4a2a");
  p.poly(rrect(tip[0] - 9, tip[1] - 14, tip[0] + 9, tip[1], 3), "#2a2a2a", 3);
};
/** the MAGNIFIER: the lens centre c (radius r) ON the eye; inside it the eye drawn HUGE (k x) looking at look; the handle runs
 *  from the rim toward the grip (angle hAn: 0 = straight down) */
export const MAG_HANDLE = 2.1;
export const magnifier = (p: Pen, c: P2, r: number, eye: { at: P2; R: number; look: P2; lid: number; bulge: number }, hAn: number, glint: number) => {
  const g = p.g;
  // the handle (behind the rim, toward the hand)
  local(p, c[0], c[1], hAn, () => { p.poly(rrect(-0.13 * r, r * 0.92, 0.13 * r, r * MAG_HANDLE, 0.08 * r), "#5a3a22", 4.5); p.poly(rrect(-0.16 * r, r * 0.9, 0.16 * r, r * 1.12, 0.05 * r), "#c8ccd8", 4); });
  // the lens: a pale glass disc with THE GIANT EYE inside (clipped)
  const lens = ellP(c[0], c[1], r, r, 48);
  p.poly(lens, "#f2f8ff", 0);
  p.clip(lens, () => {
    const E = eye.at, R = eye.R * (1 + 0.15 * eye.bulge);
    if (R < 2) { p.poly([[c[0] - 0.8 * r, c[1] - 0.25 * r], [c[0] - 0.25 * r, c[1] - 0.8 * r], [c[0] - 0.05 * r, c[1] - 0.72 * r], [c[0] - 0.72 * r, c[1] - 0.05 * r]], rgba(WHITE, 0.6), 0); return; }
    p.ell(E[0], E[1], R * 1.12, R * 1.28, WHITE, 6);
    const ix = E[0] + eye.look[0] * R * 0.38, iy = E[1] + eye.look[1] * R * 0.38, IR = R * 0.62 * (1 - 0.15 * eye.bulge);
    const gr = g.createRadialGradient(ix, iy + IR * 0.3, IR * 0.1, ix, iy, IR);
    gr.addColorStop(0, "#9ad86a"); gr.addColorStop(0.5, "#3a8a4a"); gr.addColorStop(1, "#1a4a2a");
    g.fillStyle = gr; g.beginPath(); g.arc(ix, iy, IR, 0, Math.PI * 2); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    p.ell(ix, iy, IR * 0.48 * (1 - 0.3 * eye.bulge), IR * 0.5 * (1 - 0.3 * eye.bulge), "#120c10", 0);
    p.ell(ix - IR * 0.35, iy - IR * 0.38, IR * 0.24, IR * 0.2, WHITE, 0);
    // the upper lid (a squint while he reads: lid 0..1)
    if (eye.lid > 0.01) p.clip(ellP(E[0], E[1], R * 1.12, R * 1.28), () => { const ly = E[1] - R * 1.28 + 2 * R * 1.28 * 0.45 * eye.lid; p.poly([[E[0] - R * 2, E[1] - R * 2], [E[0] + R * 2, E[1] - R * 2], [E[0] + R * 2, ly], [E[0] - R * 2, ly]], "#e8b48a", 0); p.stroke([[E[0] - R * 1.2, ly], [E[0] + R * 1.2, ly]], 6); });
    p.ell(E[0], E[1], R * 1.12, R * 1.28, null, 6);
    // a giant brow (shoots up on the catch)
    tapered(p, [E[0] - R * 0.9, E[1] - R * (1.55 + 0.45 * eye.bulge)], [E[0] + R * 0.9, E[1] - R * (1.75 + 0.5 * eye.bulge)], 20, 12, INK);
    // the glass sheen
    p.poly([[c[0] - 0.8 * r, c[1] - 0.25 * r], [c[0] - 0.25 * r, c[1] - 0.8 * r], [c[0] - 0.05 * r, c[1] - 0.72 * r], [c[0] - 0.72 * r, c[1] - 0.05 * r]], rgba(WHITE, 0.45), 0);
  });
  // the chunky brass-and-black rim
  p.ell(c[0], c[1], r, r, null, 0);
  g.save(); g.beginPath(); g.arc(c[0], c[1], r + 4, 0, Math.PI * 2); g.lineWidth = 15; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = "#b8904a"; g.stroke(); g.lineWidth = 3; g.strokeStyle = "#ffe0a0"; g.beginPath(); g.arc(c[0], c[1], r + 4, 3.6, 4.6); g.stroke(); g.restore();
  if (glint > 0.01) p.poly(starPts(c[0] - 0.62 * r, c[1] - 0.62 * r, 0.42 * r * glint, 4, 0.18), WHITE, 3);
};
/** the hand angle for a "thumb" hand so the thumb points UP the screen (mirrored hands turn the other way) */
export const thumbUpAn = (mirror: boolean) => (mirror ? -Math.PI / 2 : Math.PI / 2);
void mixP;
