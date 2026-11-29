// OWNER: cast. The supporting cast for "Secret Tunnel" (NEW drawings, 600 x 1000 design space, soles y 975 unless noted):
//   drawPax      the background PASSENGERS, seen over the seat backs (only head + shoulders read; seated adults' head
//                centre design y 128 at PAX_SC): 0 a BABY standing on its seat (bawling, hands clamped on its ears ->
//                grinning + waving), 1 a guy in HUGE headphones (eyes shut, bobbing), 2 a lady reading the in-flight
//                magazine "SKY HIGH" (peeks over it), 3 a SNOOZER in an eye mask (sleepy eyes painted on it) + neck pillow
//                + zzz; 4/5 = colour variants of 2/3.
//   drawAtt      the FLIGHT ATTENDANT (standing, inner units): navy uniform, red scarf, wings pin, a tight bun, hands
//                folded, a FROZEN professional smile; leans in (lean 0..1 toward screen left) and talks (flap).
//   drawGuard    the GUARD (inner units): a beefy pink STRIPED-MUSCLE bouncer, tight black tee "SECURITY", sunglasses,
//                an earpiece: cross | hug (bear-hugs the tunnel mouth: leans + reaches screen-left) | yawn | jolt |
//                startle | shrug | thumbs.
//   drawPatient  the 1704 PATIENT seated on the stool: nightshirt, a floppy nightcap, a toothache BANDAGE tied in a bow on
//                top, a red swollen SORE EAR (screen left, on PATIENT_EAR): sad | puff (nose pinched by the doctor's hand,
//                drawn here so it sits in front of his face) | bliss (the ear back to normal).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rad, thru, ellPts, rgba, rrect, limb, glow, local, puffPts, starPts, SH_SKIN, SH_HAIR, SH_CLOTH, HandK, HAND_WRIST, drawHand, FaceS, face, mixP, letter } from "./cast_kit";

const armTo = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, skin: string, sleeve: string | null, w: number, mirror: boolean, hk = 0.3, extra = 0, sw = 18) => {
  limb(p, [sh, el, wr], skin, w, 5);
  if (sleeve) limb(p, [sh, el, mixP(el, wr, 0.3)], sleeve, w + sw, 5);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), hk);
};
const headShape = (p: Pen, seed: number, a: number, skin: string, light: number, ears = true, earCol?: string) => {
  if (ears) for (const sd of [-1, 1]) p.ell(sd * 0.98 * a, 0.08 * a, 0.15 * a, 0.2 * a, earCol ?? skin, 4.5);
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, a, 0.4); p.inkRing(hp, 5.5, thickAngle(light), 0.4);
  return hp;
};
const bodyBlob = (p: Pen, c: P2, rx: number, ry: number, col: string, light: number, seed = 31) => {
  const pts = blobPts(c[0], c[1], { a: rx, b: ry, nTop: 2.1, nBot: 2.6, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed }, 56);
  p.shadedFill(pts, col, mul(col, SH_CLOTH), light, rx, 0.4); p.inkRing(pts, 5, thickAngle(light), 0.4);
  return pts;
};
const capHair = (p: Pen, a: number, col: string, light: number, low = 0.0, fringe = -0.55) => {
  const hf: P2[] = [...thru([-1.0 * a, low * a], [-0.9 * a, -0.92 * a], [0, -1.04 * a], 10), ...thru([0, -1.04 * a], [0.9 * a, -0.92 * a], [1.0 * a, low * a], 10).slice(1),
    ...thru([1.0 * a, low * a], [0.75 * a, (fringe - 0.05) * a], [0.05 * a, fringe * a], 8).slice(1), ...thru([0.05 * a, fringe * a], [-0.7 * a, (fringe - 0.02) * a], [-1.0 * a, low * a], 8).slice(1)];
  p.gradFill(hf, col, mul(col, SH_HAIR), light, 0.3); p.poly(hf, null, 5);
  p.stroke(thru([-0.5 * a, -0.85 * a], [-0.1 * a, -0.98 * a], [0.4 * a, -0.86 * a], 6), 0.05 * a, rgba(WHITE, 0.35));
};

// ======================================================================================================================
// PASSENGERS (head centre design (300, 128); the baby's (300, 170))
// ======================================================================================================================
export type PaxS = { kind: 0 | 1 | 2 | 3 | 4 | 5; mood: "a" | "b"; lid: number; light: number; ph: number };
export const PAX_HEAD: P2 = [300, 128];
const PAXC = [
  { skin: "#ffd8bc", top: "#ffe47a", hair: "#c88a3a" },   // baby (yellow onesie)
  { skin: "#c98e62", top: "#3ab08a", hair: "#1a120c" },   // headphones guy
  { skin: "#f6cfb0", top: "#d84a7a", hair: "#9a9aa8" },   // reading lady
  { skin: "#f0c8a0", top: "#6a7ad8", hair: "#5a3a22" },   // snoozer
  { skin: "#e8b890", top: "#e8913a", hair: "#2a2a30" },   // reader variant
  { skin: "#ffe0c8", top: "#4ab0d8", hair: "#d8a84a" },   // snoozer variant
];
export const drawPax = (p: Pen, s: PaxS) => {
  const olS = p.ol; p.ol = 5;
  const C = PAXC[s.kind], lt = s.light, kind = s.kind === 4 ? 2 : s.kind === 5 ? 3 : s.kind;
  if (kind === 0) { // THE BABY, standing on its seat, peeking over the back
    const a = 82, H: P2 = [300, 170];
    bodyBlob(p, [300, 330], 92, 110, C.top, lt, 12);
    p.clip(ellPts(300, 330, 92, 110, 40), () => { p.ell(300, 300, 30, 26, "#ffffff", 3); p.dot(300, 300, 8, "#ff8ab0"); });
    const cry = s.mood === "a";
    local(p, H[0], H[1] + (cry ? (s.ph ? 3 : -3) : 0), cry ? (s.ph ? 0.04 : -0.04) : 0.05, () => {
      headShape(p, 7, a, C.skin, lt, !cry);
      const fe: FaceS = cry ? { e: "bawl", shake: s.ph } : { e: "beam" };
      face(p, fe, a, C.skin, cry ? 0 : s.lid, { nose: mul(C.skin, [0.96, 0.8, 0.8]) });
      if (cry) for (const sd of [-1, 1]) { const x = sd * 0.42 * a; p.poly([[x - 8, 0.05 * a], [x + 8, 0.05 * a], [x + sd * 14 + 10, 0.75 * a + (s.ph ? 8 : 0)], [x + sd * 14 - 10, 0.75 * a + (s.ph ? 8 : 0)]], rgba("#9ad8ff", 0.85), 3); }
      // the single curl on top
      p.stroke(thru([-6, -a + 4], [22, -a - 40], [2, -a - 30], 8), 12, INK); p.stroke(thru([-6, -a + 4], [22, -a - 40], [2, -a - 30], 8), 6, C.hair);
    });
    if (cry) { // both little hands clamped on its ears (palms flat over them)
      const y = H[1] + (s.ph ? 3 : -3);
      armTo(p, [222, 290], [150, 300], [H[0] - 0.96 * a, y + 0.55 * a], "open", C.skin, null, 30, false, 0.22, -0.15);
      armTo(p, [378, 290], [450, 300], [H[0] + 0.96 * a, y + 0.55 * a], "open", C.skin, null, 30, true, 0.22, 0.15);
    }
    if (!cry) armTo(p, [378, 290], [450, 230], [440, 120 + (s.ph ? 0 : 14)], "open", C.skin, null, 30, true, 0.26, s.ph ? 0.3 : -0.1);
    p.ol = olS; return;
  }
  const a = 100, H = PAX_HEAD;
  bodyBlob(p, [300, 400], 150, 190, C.top, lt, 20 + kind);
  p.poly(rrect(300 - 30, H[1] + 70, 300 + 30, 230, 10), C.skin, 0);
  if (kind === 3) { // the snoozer's neck pillow
    const pts: P2[] = []; for (let i = 0; i <= 30; i++) { const an = rad(110 + (320 * i) / 30); pts.push([300 + Math.cos(an) * 112, 228 + Math.sin(an) * 34]); }
    p.stroke(pts, 60, INK); p.stroke(pts, 50, s.kind === 5 ? "#ff8ab0" : "#7ad0e8");
  }
  const bob = kind === 1 ? (s.ph ? 0.08 : -0.05) : kind === 3 ? 0.16 : 0;
  local(p, H[0], H[1] + (kind === 3 ? 10 : 0), bob, () => {
    headShape(p, 30 + s.kind * 3, a, C.skin, lt, kind !== 1);
    if (kind === 1) { // HUGE headphones: eyes shut, grooving
      face(p, { e: "hum" }, a, C.skin, 0, { nose: mul(C.skin, [0.95, 0.8, 0.8]) });
      capHair(p, a, C.hair, lt, -0.2, -0.6);
      p.arc(0, -0.15 * a, 1.08 * a, 1.0 * a, 190, 350, 26, INK); p.arc(0, -0.15 * a, 1.08 * a, 1.0 * a, 190, 350, 16, "#e8303a");
      for (const sd of [-1, 1]) { p.poly(rrect(sd * 1.02 * a - 0.28 * a, -0.28 * a, sd * 1.02 * a + 0.28 * a, 0.42 * a, 0.2 * a), "#e8303a", 5); p.ell(sd * 1.02 * a, 0.07 * a, 0.14 * a, 0.2 * a, "#2a2a3a", 3); }
      // music notes
      for (const [x, y, r] of [[1.5, -0.9, 0.2], [-1.55, -0.7, -0.2]] as const) local(p, x * a, y * a + (s.ph ? -8 : 0), r, () => { p.ell(0, 0, 14, 11, INK, 0); p.stroke([[12, 0], [12, -48], [30, -40]], 5); });
    } else if (kind === 2) { // the reader: cat-eye glasses, a bun; the magazine held up to her chin
      const peek = s.mood === "b";
      face(p, peek ? { e: "startle", look: [0.2, -0.2] } : { e: "read", look: [0, 1] }, a, C.skin, peek ? s.lid : 0, { nose: mul(C.skin, [0.95, 0.8, 0.8]) });
      p.ell(0, -1.02 * a, 0.38 * a, 0.3 * a, C.hair, 5);
      capHair(p, a, C.hair, lt, 0.05, -0.62);
      for (const sd of [-1, 1]) p.poly([[sd * 0.12 * a, -0.18 * a], [sd * 0.66 * a, -0.26 * a], [sd * 0.7 * a, 0.08 * a], [sd * 0.16 * a, 0.12 * a]], rgba(WHITE, 0.25), 4.5);
    } else { // the snoozer: eye mask with sleepy eyes painted on, mouth open, drool
      face(p, { e: "sleep" }, a, C.skin, 1, { nose: mul(C.skin, [0.95, 0.8, 0.8]), skipMouth: true, noBrow: true });
      p.ell(0.05 * a, 0.5 * a, 0.12 * a, 0.14 * a, "#4a0c1c", 3);
      capHair(p, a, C.hair, lt, -0.1, -0.7);
      const mk = rrect(-0.92 * a, -0.32 * a, 0.92 * a, 0.12 * a, 0.18 * a);
      p.poly(mk, s.kind === 5 ? "#3a3a7a" : "#8a4ac8", 5);
      for (const sd of [-1, 1]) { p.arc(sd * 0.38 * a, -0.12 * a, 0.2 * a, 0.12 * a, 20, 160, 5, WHITE); for (let i = 0; i < 3; i++) p.stroke([[sd * 0.38 * a + (i - 1) * 0.12 * a, 0.0 * a], [sd * 0.38 * a + (i - 1) * 0.16 * a, 0.07 * a]], 3, WHITE); }
      p.stroke([[-1.0 * a, -0.12 * a], [-0.92 * a, -0.12 * a]], 8); p.stroke([[0.92 * a, -0.12 * a], [1.0 * a, -0.12 * a]], 8);
    }
  });
  if (kind === 2) { // the magazine, top edge at chin level
    local(p, 300, H[1] + 1.25 * a, s.mood === "b" ? 0 : 0.02, () => {
      p.poly(rrect(-0.95 * a, -0.25 * a, 0.95 * a, 1.1 * a, 6), s.kind === 4 ? "#3a8ad8" : "#4ac0e8", 5);
      letter(p, "SKY HIGH", 0, 0.06 * a, 0.3 * a, "#ffffff", 5, 0, 1.6 * a);
      p.ell(0.4 * a, 0.6 * a, 0.3 * a, 0.18 * a, "#ffffff", 3); p.ell(-0.4 * a, 0.75 * a, 0.22 * a, 0.12 * a, "#ffffff", 3);
    });
    for (const sd of [-1, 1]) local(p, 300 + sd * 0.95 * a, H[1] + 1.55 * a, sd * 0.3, () => drawHand(p, "grip", C.skin, sd > 0), 0.28);
  }
  if (kind === 3) for (let i = 0; i < 3; i++) letter(p, "z", 300 + 0.9 * a + i * 0.34 * a, H[1] - 0.7 * a - i * 0.38 * a - (s.ph ? 6 : 0), (0.32 + i * 0.1) * a, "#ffffff", 6);
  p.ol = olS;
};

// ======================================================================================================================
// FLIGHT ATTENDANT (inner units at ATT_SC; head centre (300, 92))
// ======================================================================================================================
export type AttS = { lean: number; talk: number; flap: number; lid: number; light: number };
export const ATT_HEAD: P2 = [300, 92];
export const drawAtt = (p: Pen, s: AttS) => {
  const olS = p.ol; p.ol = 5;
  const a = 90, skin = "#f8d0b0", NAVY = "#1f2f6a", lt = s.light, hip: P2 = [300, 560];
  // legs (navy tights) + heels, the pencil skirt
  for (const sd of [-1, 1]) { limb(p, [[300 + sd * 36, 700], [300 + sd * 38, 948]], "#3a3248", 34, 5); p.poly([[300 + sd * 38 - 26, 936], [300 + sd * 38 + 26, 936], [300 + sd * 38 + 30, 966], [300 + sd * 38 - 30, 966]], NAVY, 4); }
  p.gradFill([[214, 540], [386, 540], [372, 760], [228, 760]], NAVY, mul(NAVY, SH_CLOTH), lt, 0.3); p.poly([[214, 540], [386, 540], [372, 760], [228, 760]], null, 5);
  // the upper body leans in about the hips (toward BEAN, screen left)
  local(p, hip[0], hip[1], -0.3 * s.lean, () => local(p, -hip[0], -hip[1], 0, () => {
    const bd = bodyBlob(p, [300, 400], 112, 170, NAVY, lt, 61);
    p.clip(bd, () => {
      p.poly([[262, 236], [338, 236], [312, 420], [288, 420]], "#f4f6ff", 4);
      for (const sd of [-1, 1]) p.poly([[300 + sd * 34, 236], [300 + sd * 96, 262], [300 + sd * 40, 450], [300 + sd * 10, 360]], mul(NAVY, [1.15, 1.15, 1.2]), 4);
      for (let k = 0; k < 3; k++) for (const sd of [-1, 1]) p.dot(300 + sd * 26, 450 + k * 46, 8, "#e8c45a");
      p.poly([[352, 300], [400, 296], [404, 306], [356, 310]], "#e8c45a", 2.5); p.ell(378, 303, 9, 8, "#e8c45a", 2.5); // the wings pin
    });
    p.poly(rrect(300 - 22, ATT_HEAD[1] + 62, 300 + 22, 240, 10), skin, 0);
    // the red scarf knotted at the side of the neck
    p.poly([[250, 228], [350, 228], [344, 256], [256, 256]], "#e8303a", 4);
    p.poly([[330, 246], [380, 290], [356, 304], [322, 262]], "#e8303a", 4); p.poly([[330, 246], [304, 300], [326, 308], [344, 262]], "#c81a2a", 4);
    p.ell(334, 250, 16, 13, "#e8303a", 4);
    // hands folded neatly at the waist
    armTo(p, [206, 300], [178, 440], [282, 528], "fist", skin, NAVY, 34, false, 0.26, 0.9);
    armTo(p, [394, 300], [422, 440], [318, 520], "fist", skin, NAVY, 34, true, 0.26, -0.9);
    // head: the frozen smile; a tight bun
    local(p, ATT_HEAD[0], ATT_HEAD[1], -0.06 * s.lean, () => {
      p.ell(0, -1.02 * a, 0.34 * a, 0.28 * a, "#3a2014", 5); p.arc(0, -1.02 * a, 0.18 * a, 0.14 * a, 0, 300, 4, rgba(INK, 0.4));
      for (const sd of [-1, 1]) p.dot(sd * 0.98 * a, 0.3 * a, 0.06 * a, "#ffffff");
      headShape(p, 52, a, skin, lt);
      const fe: FaceS = s.talk > 0.5 && s.flap ? { e: "talk" } : { e: "frozen" };
      face(p, fe, a, skin, s.lid, { nose: mul(skin, [0.95, 0.8, 0.8]) });
      capHair(p, a, "#3a2014", lt, -0.05, -0.58);
      p.poly(rrect(-0.5 * a, -1.02 * a, 0.5 * a, -0.86 * a, 6), "#1f2f6a", 4); // a little navy cap band
    });
  }));
  p.ol = olS;
};

// ======================================================================================================================
// THE GUARD (inner units; head centre (300, 70), a beefy V torso)
// ======================================================================================================================
export type GuardMode = "cross" | "hug" | "yawn" | "jolt" | "startle" | "shrug" | "thumbs";
export type GuardS = { mode: GuardMode; lid: number; light: number; ph: number };
export const GUARD_HEAD: P2 = [300, 70];
const MUS = "#ff8a9a", MUS_DK = "#e0607a";
/** a striped-muscle limb: pink with fibre stripes */
const muscle = (p: Pen, pts: P2[], w: number) => { limb(p, pts, MUS, w, 5); p.stroke(pts, w * 0.5, rgba(MUS_DK, 0.35)); p.stroke(pts, w * 0.14, rgba(WHITE, 0.35)); };
const garm = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.42) => {
  muscle(p, [sh, el, wr], 74);
  p.ell(sh[0], sh[1], 62, 52, MUS, 5); // deltoid
  p.arc(mixP(sh, el, 0.5)[0], mixP(sh, el, 0.5)[1], 30, 20, 200, 340, 4, rgba(INK, 0.45)); // bicep line
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, MUS, mirror)), hk);
};
export const drawGuard = (p: Pen, s: GuardS) => {
  const olS = p.ol; p.ol = 5;
  const a = 78, lt = s.light, m = s.mode;
  const hug = m === "hug", lean = hug ? -0.16 : m === "yawn" ? 0.05 : m === "thumbs" ? -0.06 : 0;
  const lift = m === "jolt" ? -40 : 0;
  // legs: black cargo trousers, boots
  for (const sd of [-1, 1]) { limb(p, [[300 + sd * 62, 640 + lift], [300 + sd * 74 + (hug ? -30 : 0), 930 + lift * 0.5]], "#2a2a34", 92, 5); p.poly(rrect(300 + sd * 74 - 58 + (hug ? -30 : 0), 910 + lift * 0.5, 300 + sd * 74 + 58 + (hug ? -30 : 0), 972, 18), "#1a1a22", 5); }
  local(p, 300, 640 + lift, lean, () => local(p, -300, -640, 0, () => {
    // the V torso in the tight black SECURITY tee
    const tor: P2[] = [[96, 210], [504, 210], [430, 520], [400, 650], [200, 650], [170, 520]];
    const tp = [...thru(tor[0], [300, 180], tor[1], 10), ...thru(tor[1], [500, 400], tor[3], 10).slice(1), ...thru(tor[3], [300, 664], tor[4], 8).slice(1), ...thru(tor[4], [100, 400], tor[0], 10).slice(1)];
    p.shadedFill(tp, "#22222c", "#0e0e14", lt, 220, 0.4);
    p.clip(tp, () => {
      p.arc(300, 330, 150, 60, 20, 160, 4, rgba(WHITE, 0.18)); // pec lines
      p.stroke([[300, 300], [300, 420]], 4, rgba(WHITE, 0.15));
      for (let i = 0; i < 3; i++) p.stroke([[250, 470 + i * 50], [350, 470 + i * 50]], 3, rgba(WHITE, 0.12));
    });
    p.inkRing(tp, 5.5, thickAngle(lt), 0.4);
    if (!hug && m !== "cross") letter(p, "SECURITY", 300, 300, 56, "#ffe14a", 8, 0, 300);
    // the thick neck + head
    p.poly(rrect(300 - 52, GUARD_HEAD[1] + 40, 300 + 52, 230, 26), MUS, 5);
    for (let i = 0; i < 3; i++) p.stroke([[262 + i * 38, 140], [256 + i * 38, 220]], 4, rgba(MUS_DK, 0.6));
    const hx = hug ? -10 : 0, tilt = m === "yawn" ? -0.22 : m === "startle" || m === "jolt" ? -0.06 : hug ? 0.18 : 0;
    local(p, GUARD_HEAD[0] + hx, GUARD_HEAD[1], tilt, () => {
      for (const sd of [-1, 1]) p.ell(sd * 1.02 * a, 0.12 * a, 0.16 * a, 0.2 * a, MUS, 4.5);
      const hp = blobPts(0, 0, { ...headBlob(5, a, 0), b: a * 1.08 });
      p.shadedFill(hp, MUS, mul(MUS, SH_SKIN), lt, a, 0.4);
      p.clip(hp, () => { for (let i = 0; i < 4; i++) p.arc(0, -0.9 * a + i * 0.12 * a, 0.7 * a, 0.3 * a, 200, 340, 3, rgba(MUS_DK, 0.5)); });
      p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
      const fe: FaceS = m === "hug" ? { e: "hug" } : m === "yawn" ? { e: "yawn", k: 1 } : m === "jolt" ? { e: "gasp", k: 1, shake: s.ph } : m === "startle" ? { e: "startle" } : m === "shrug" ? { e: "shrug" } : m === "thumbs" ? { e: "grin" } : { e: "stern" };
      const shades = m === "cross" || m === "hug" || m === "thumbs" || m === "shrug";
      face(p, fe, a * 1.05, MUS, shades ? 0 : s.lid, { nose: mul(MUS, [0.92, 0.82, 0.86]), noBrow: shades });
      if (shades) { // the sunglasses (pushed up on his head when he yawns / startles)
        const gy = -0.06 * a;
        p.poly([[-0.92 * a, gy - 0.16 * a], [0.92 * a, gy - 0.16 * a], [0.86 * a, gy + 0.08 * a], [0.12 * a, gy + 0.12 * a], [0, gy], [-0.12 * a, gy + 0.12 * a], [-0.86 * a, gy + 0.08 * a]], "#14141c", 4.5);
        p.stroke([[-0.62 * a, gy - 0.08 * a], [-0.36 * a, gy - 0.12 * a]], 0.06 * a, rgba("#9ae0ff", 0.7));
        p.stroke([[0.3 * a, gy - 0.08 * a], [0.56 * a, gy - 0.12 * a]], 0.06 * a, rgba("#9ae0ff", 0.7));
      } else p.poly([[-0.8 * a, -0.86 * a], [0.8 * a, -0.86 * a], [0.74 * a, -0.68 * a], [-0.74 * a, -0.68 * a]], "#14141c", 4);
      // the earpiece + its curly wire
      p.ell(1.04 * a, 0.12 * a, 0.08 * a, 0.08 * a, "#e8e8f0", 3);
      const cw: P2[] = []; for (let i = 0; i <= 24; i++) cw.push([1.04 * a + 0.06 * a * Math.sin(i * 1.6), 0.2 * a + i * 0.045 * a]);
      p.stroke(cw, 3.5, "#e8e8f0");
      // flat-top buzz cut
      p.poly(rrect(-0.84 * a, -1.16 * a, 0.84 * a, -0.82 * a, 0.18 * a), "#3a2a22", 4.5);
    });
    // arms
    const L: P2 = [118, 230], R: P2 = [482, 230];
    switch (m) {
      case "cross": // arms crossed over the chest (forearms stacked)
        garm(p, L, [70, 440], [380, 400], "fist", false, 1.3); garm(p, R, [530, 440], [222, 430], "fist", true, -1.3); break;
      case "hug": // a BEAR HUG reaching screen-left round the tunnel mouth
        garm(p, L, [-40, 300], [-150, 470], "open", false, -0.6); garm(p, R, [250, 520], [-120, 600], "open", true, -0.9); break;
      case "yawn": // arms stretched straight up
        garm(p, L, [60, 60], [80, -170], "splay", false, 0); garm(p, R, [540, 60], [520, -170], "splay", true, 0); break;
      case "jolt": garm(p, L, [30, 300], [0, 170], "splay", false, -0.4); garm(p, R, [570, 300], [600, 170], "splay", true, 0.4); break;
      case "startle": garm(p, L, [60, 360], [120, 170], "open", false, -0.3); garm(p, R, [540, 360], [480, 170], "open", true, 0.3); break;
      case "shrug": garm(p, L, [40, 420], [-30, 330], "open", false, -1.4); garm(p, R, [560, 420], [630, 330], "open", true, 1.4); break;
      case "thumbs": // leaning back on the wall, thumbs up
        garm(p, L, [70, 440], [220, 470], "fist", false, 1.5);
        garm(p, R, [560, 360], [520, 190], "fist", true, 0.1);
        local(p, 520, 70, 0, () => { p.poly(rrect(-22, -70, 22, 20, 18), MUS, 5); p.ell(0, -62, 14, 9, "#ffe8ee", 2); });
        break;
    }
  }));
  p.ol = olS;
};

// ======================================================================================================================
// THE PATIENT (seated on the stool; head centre (300, 235), a 86: his screen-left ear lands on PATIENT_EAR)
// ======================================================================================================================
export type PatS = { mode: "sad" | "puff" | "shock" | "bliss"; lid: number; light: number; pinch: number; throb: number; swell: number };
export const PAT_HEAD: P2 = [300, 229];
export const PAT_A = 86;
export const drawPatient = (p: Pen, s: PatS) => {
  const olS = p.ol; p.ol = 5;
  const a = PAT_A, H = PAT_HEAD, lt = s.light, puff = s.mode === "puff";
  const skin = puff ? "#ff9a8a" : "#f0c4a0", SHIRT = "#f4ecd8";
  // bare legs + feet hanging off the stool, the long nightshirt
  for (const sd of [-1, 1]) { limb(p, [[300 + sd * 50, 640], [300 + sd * 70, 700], [300 + sd * 66, 940]], "#f0c4a0", 40, 5); p.ell(300 + sd * 76, 952, 40, 16, "#f0c4a0", 4.5); }
  const gown: P2[] = [[200, 330], [400, 330], [450, 720], [360, 740], [300, 720], [240, 740], [150, 720]];
  p.gradFill(gown, SHIRT, mul(SHIRT, SH_CLOTH), lt, 0.3); p.poly(gown, null, 5);
  p.clip(gown, () => { for (let i = 0; i < 5; i++) p.stroke([[170 + i * 60, 380], [160 + i * 66, 720]], 3, rgba("#b8a888", 0.6)); p.poly(rrect(285, 320, 315, 460, 6), mul(SHIRT, [0.9, 0.9, 0.88]), 3); });
  p.poly(rrect(H[0] - 24, H[1] + 60, H[0] + 24, 340, 10), skin, 0);
  // arms: hands on knees (sad), gripping the stool (puff), flopped happy (bliss)
  if (s.mode === "bliss") { armTo(p, [214, 360], [150, 480], [190, 600], "rest", "#f0c4a0", SHIRT, 34, false, 0.28, 1.2); armTo(p, [386, 360], [450, 480], [410, 600], "rest", "#f0c4a0", SHIRT, 34, true, 0.28, -1.2); }
  else if (puff) { armTo(p, [214, 360], [150, 470], [170, 640], "fist", "#f0c4a0", SHIRT, 34, false, 0.28, 0.3); armTo(p, [386, 360], [450, 470], [430, 640], "fist", "#f0c4a0", SHIRT, 34, true, 0.28, -0.3); }
  else { armTo(p, [214, 360], [176, 500], [240, 620], "rest", "#f0c4a0", SHIRT, 34, false, 0.28, 1.6); armTo(p, [386, 360], [424, 500], [360, 620], "rest", "#f0c4a0", SHIRT, 34, true, 0.28, -1.6); }
  local(p, H[0], H[1], s.mode === "bliss" ? -0.1 : s.mode === "sad" ? 0.08 : 0, () => {
    // the SORE EAR (screen left): red, swollen, throbbing (normal again in bliss)
    const sw = s.swell, er = 0.17 * a * (1 + 0.9 * sw) * (1 + 0.06 * s.throb);
    if (sw > 0.05) glow(p, -0.98 * a, 0.08 * a, er * 2.2, "#ff4a3a", 0.45 * sw);
    p.ell(-0.98 * a - 0.08 * a * sw, 0.08 * a, er, er * 1.25, sw > 0.05 ? "#ff6a5a" : skin, 4.5);
    if (sw > 0.05) { p.dot(-0.98 * a - 0.12 * a * sw, 0.0, er * 0.22, rgba(WHITE, 0.7)); for (let i = 0; i < 3; i++) { const an = rad(150 + i * 30); p.stroke([[-0.98 * a + Math.cos(an) * er * 1.4, 0.08 * a + Math.sin(an) * er * 1.6], [-0.98 * a + Math.cos(an) * er * 1.85, 0.08 * a + Math.sin(an) * er * 2.1]], 4, "#ff3a3a"); } }
    p.ell(0.98 * a, 0.08 * a, 0.15 * a, 0.2 * a, skin, 4.5);
    if (puff) for (const sd of [-1, 1]) p.ell(sd * 0.62 * a, 0.36 * a, 0.42 * a, 0.36 * a, skin, 5); // ballooned cheeks
    const hp = blobPts(0, 0, headBlob(13, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (puff) for (const sd of [-1, 1]) { p.ell(sd * 0.62 * a, 0.36 * a, 0.4 * a, 0.34 * a, skin, 0); p.dot(sd * 0.62 * a - 0.12 * a, 0.24 * a, 0.07 * a, rgba(WHITE, 0.7)); }
    const fe: FaceS = s.mode === "bliss" ? { e: "bliss" } : puff ? { e: "puff", k: 1 } : s.mode === "shock" ? { e: "gasp", k: 1 } : { e: "worry" };
    face(p, fe, a, skin, s.mode === "sad" ? s.lid : 0, { nose: mul(skin, [0.95, 0.78, 0.78]) });
    if (s.mode === "sad") p.ell(-0.42 * a, 0.22 * a, 0.05 * a, 0.08 * a, "#9ad8ff", 2.5); // a single tear
    // the toothache BANDAGE: round the head, under the chin, tied in a bow ON TOP
    p.stroke(thru([-0.78 * a, -0.62 * a], [0, 1.45 * a], [0.78 * a, -0.62 * a], 14), 0.22 * a + 9, INK);
    p.stroke(thru([-0.78 * a, -0.62 * a], [0, 1.45 * a], [0.78 * a, -0.62 * a], 14), 0.22 * a, "#fff8ee");
    // the nightcap (floppy, striped, a pom-pom) over the crown
    const cap: P2[] = [[-0.98 * a, -0.38 * a], ...thru([-0.98 * a, -0.38 * a], [-0.6 * a, -1.5 * a], [0.9 * a, -1.15 * a], 12).slice(1), ...thru([0.9 * a, -1.15 * a], [0.4 * a, -0.85 * a], [0.98 * a, -0.4 * a], 8).slice(1)];
    p.poly(cap, "#5a8ad8", 5); p.clip(cap, () => { for (let i = 0; i < 6; i++) p.stroke([[-a + i * 0.4 * a, -1.6 * a], [-a + i * 0.4 * a + 0.6 * a, -0.2 * a]], 0.1 * a, rgba(WHITE, 0.55)); }); p.poly(cap, null, 5);
    p.poly(puffPts(0, -0.4 * a, 1.0 * a, 0.14 * a, 12, 3, 1.1), "#f4f4ff", 4.5);
    p.ell(0.98 * a, -1.12 * a, 0.16 * a, 0.16 * a, "#f4f4ff", 4.5);
    // the bow on top of the cap
    for (const sd of [-1, 1]) p.poly([[0, -1.18 * a], [sd * 0.42 * a, -1.42 * a], [sd * 0.46 * a, -1.0 * a]], "#fff8ee", 4.5);
    p.ell(0, -1.18 * a, 0.1 * a, 0.09 * a, "#fff8ee", 4.5);
    p.stroke(thru([-0.05 * a, -1.12 * a], [-0.18 * a, -0.95 * a], [-0.12 * a, -0.82 * a], 5), 0.08 * a, "#fff8ee");
    if (s.pinch > 0.5) { // the doctor's lace-cuffed hand pinching his nose (from screen left)
      local(p, -0.18 * a, 0.2 * a, -1.75, () => {
        p.poly(rrect(-60, 120, 60, 200, 20), "#f8f4ec", 4.5); for (let i = 0; i < 4; i++) p.ell(-48 + i * 32, 205, 18, 14, "#f8f4ec", 3);
        drawHand(p, "grip", "#f6caa6", false);
      }, 0.3);
    }
  });
  if (s.mode === "bliss") for (let i = 0; i < 3; i++) p.poly(starPts(170 + i * 130, 60 + (i % 2) * 30, 18, 4, 0.35), "#fff4a0", 3);
  p.ol = olS;
};
void rad; void glow;
