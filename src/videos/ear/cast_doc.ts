// OWNER: cast. The 1704 DOCTOR for "Secret Tunnel" (NEW drawing: a GENERIC cartoon 1700s physician, NO likeness of any
// real person, NO name): a big white POWDERED WIG (rows of curls; drawn as its own part with its own transform so it
// can pop up off his shiny bald head, tilt, and land crooked), a long burgundy coat with gold buttons, a lace cravat,
// round spectacles, white stockings, buckled shoes, rosy cheeks. Inner units (soles y 975, head centre (300, 20)).
//   modes: idle (reading his notes, aside) | ahem (faces us, hands clasped, proud) | pinch (pinches his own nose, eyes
//   squeezed) | blow (cheeks BALLOON, face red, eyes bulging, wig up) | bow (a deep flourish bow) | point (up at the
//   date stone) | eureka (finger up) | reach (pinches the PATIENT's nose: the arm reaches to `reach`, the hand itself
//   is drawn on the patient's card, in front of his face) | duck (crouched, hands over his wig) | look (deadpan at the
//   splatted page) | deadpan (deadpan at us).
import { Pen, INK, blobPts, headBlob, thickAngle, mul, mix } from "../bridge/toon";
import { P2, WHITE, thru, rgba, rrect, limb, glow, local, puffPts, starPts, SH_SKIN, SH_CLOTH, HandK, HAND_WRIST, drawHand, FaceS, face, mixP } from "./cast_kit";

export const SKIN_D = "#f6caa6";
const COAT = "#8a1f3a", COAT_LT = "#b03050", GOLD = "#f0c44a", WIG = "#fbf8f2", WIG_DK = "#d8d0e0";
export type DocMode = "idle" | "ahem" | "pinch" | "blow" | "bow" | "point" | "eureka" | "reach" | "duck" | "look" | "deadpan";
export type DocS = {
  mode: DocMode; lid: number; light: number;
  /** wig lift 0..1 (up off the head) + crooked 0..1 (after it lands) */ wig: number; crook: number;
  /** blow 0..1 (cheeks + red) */ blow: number;
  /** reach target (inner units) */ reach?: P2;
};
export const DOC_HEAD: P2 = [300, 20];
const A = 92;

const armTo = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK | null, mirror: boolean, extra = 0, hk = 0.32) => {
  limb(p, [sh, el, wr], SKIN_D, 36, 5);
  limb(p, [sh, el, mixP(el, wr, 0.62)], COAT, 64, 5);
  const cf = mixP(el, wr, 0.66);
  p.ell(cf[0], cf[1], 40, 30, "#fffaf0", 4); p.ell(cf[0], cf[1] + 8, 30, 18, "#fffaf0", 3); // lace cuff
  if (!hand) return;
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, SKIN_D, mirror)), hk);
};
/** the powdered wig (local: head centre 0,0): the crown + 3 rows of side curls + a little tail ribbon */
const wig = (p: Pen, a: number, light: number) => {
  const curl = (x: number, y: number, r: number) => { p.ell(x, y, r, r * 0.92, WIG, 4.5); p.arc(x, y, r * 0.55, r * 0.5, 200, 520, 3, rgba(WIG_DK, 0.9)); };
  for (const sd of [-1, 1]) for (let row = 0; row < 3; row++) for (let k = 0; k < 2; k++) curl(sd * (1.02 + k * 0.32) * a, (-0.25 + row * 0.42) * a + k * 0.12 * a, 0.24 * a);
  const crown = puffPts(0, -0.62 * a, 1.12 * a, 0.62 * a, 13, 4, 1.18);
  p.gradFill(crown, WIG, WIG_DK, light, 0.35); p.poly(crown, null, 5);
  for (let i = 0; i < 5; i++) p.arc((-0.7 + i * 0.35) * a, -0.55 * a, 0.16 * a, 0.12 * a, 200, 520, 3, rgba(WIG_DK, 0.9));
  p.stroke(thru([-0.6 * a, -0.95 * a], [0, -1.12 * a], [0.6 * a, -0.95 * a], 8), 0.05 * a, rgba(WHITE, 0.9));
  // the fringe of curls along the forehead
  for (let i = 0; i < 5; i++) curl((-0.64 + i * 0.32) * a, -0.36 * a, 0.17 * a);
};
const docHead = (p: Pen, s: DocS, fe: FaceS) => {
  const a = A, red = s.blow, skin = mix(SKIN_D, "#ff6a5a", 0.65 * red);
  for (const sd of [-1, 1]) p.ell(sd * 0.98 * a, 0.1 * a, 0.15 * a, 0.2 * a, skin, 4.5);
  if (red > 0.05) for (const sd of [-1, 1]) p.ell(sd * 0.66 * a, 0.38 * a, (0.3 + 0.2 * red) * a, (0.26 + 0.16 * red) * a, skin, 5); // BALLOONING cheeks
  const hp = blobPts(0, 0, headBlob(19, a, 0));
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), s.light, a, 0.4);
  p.clip(hp, () => { p.ell(0, -0.6 * a, 0.5 * a, 0.3 * a, rgba(WHITE, 0.35), 0); p.dot(-0.3 * a, -0.72 * a, 0.08 * a, rgba(WHITE, 0.9)); }); // the shiny bald dome
  p.inkRing(hp, 5.5, thickAngle(s.light), 0.4);
  if (red > 0.05) for (const sd of [-1, 1]) { p.ell(sd * 0.66 * a, 0.38 * a, (0.28 + 0.2 * red) * a, (0.24 + 0.16 * red) * a, skin, 0); p.dot(sd * 0.6 * a - 0.1 * a, 0.28 * a, 0.07 * a, rgba(WHITE, 0.75)); }
  else for (const sd of [-1, 1]) glow(p, sd * 0.6 * a, 0.3 * a, 0.25 * a, "#ff5a6a", 0.45);
  face(p, fe, a, skin, s.lid, { nose: mul(skin, [0.98, 0.76, 0.74]) });
  // round spectacles on the nose
  for (const sd of [-1, 1]) { p.arc(sd * 0.37 * a, -0.04 * a, 0.24 * a, 0.24 * a, 0, 360, 0.05 * a, "#a8842a"); p.arc(sd * 0.37 * a - 0.08 * a, -0.12 * a, 0.11 * a, 0.11 * a, 200, 260, 0.03 * a, rgba(WHITE, 0.85)); }
  p.stroke(thru([-0.13 * a, -0.06 * a], [0, -0.12 * a], [0.13 * a, -0.06 * a], 5), 0.04 * a, "#a8842a");
};

export const drawDoc = (p: Pen, s: DocS) => {
  const olS = p.ol; p.ol = 5;
  const m = s.mode, lt = s.light, a = A;
  const duck = m === "duck", bow = m === "bow";
  const drop = duck ? 230 : bow ? 120 : 0;
  // stockings + buckled shoes
  for (const sd of [-1, 1]) {
    const knee: P2 = [300 + sd * (duck ? 110 : 54), duck ? 780 : 760];
    limb(p, [[300 + sd * 48, duck ? 760 : 640], knee, [300 + sd * 56, 935]], "#f6f4ee", 44, 5);
    p.poly(rrect(300 + sd * 58 - 50, 925, 300 + sd * 58 + 50, 970, 16), "#2a1a1a", 5); p.poly(rrect(300 + sd * 58 - 16, 928, 300 + sd * 58 + 16, 948, 4), GOLD, 3);
  }
  local(p, 300, 640, bow ? 0.0 : 0, () => local(p, -300, -640 + drop, 0, () => {
    // the long burgundy coat: skirts flaring, gold buttons, pockets
    const coat: P2[] = [[190, 150], [410, 150], [440, 400], [480, 760], [330, 780], [300, 740], [270, 780], [120, 760], [160, 400]];
    p.gradFill(coat, COAT_LT, COAT, lt, 0.25); p.poly(coat, null, 5.5);
    p.clip(coat, () => {
      p.poly([[270, 150], [330, 150], [320, 560], [280, 560]], "#f4e6c8", 4); // waistcoat
      for (let k = 0; k < 6; k++) p.dot(300, 220 + k * 58, 9, GOLD);
      for (const sd of [-1, 1]) { p.poly(rrect(300 + sd * 120 - 50, 480, 300 + sd * 120 + 50, 520, 8), COAT, 4); for (let k = 0; k < 3; k++) p.dot(300 + sd * 120 - 30 + k * 30, 500, 6, GOLD); }
      p.stroke([[300, 560], [300, 780]], 4, rgba(INK, 0.5));
    });
    // the lace cravat (jabot): a cascade of frills
    for (let i = 0; i < 4; i++) p.poly(puffPts(300, 150 + i * 34, 52 - i * 6, 22, 8, 7 + i, 1.15), "#fffaf0", 4);
    p.poly(rrect(300 - 30, DOC_HEAD[1] + 68, 300 + 30, 140, 12), SKIN_D, 0);
    // arms
    const L: P2 = [200, 190], R: P2 = [400, 190], H: P2 = [DOC_HEAD[0], DOC_HEAD[1] + (bow ? 40 : 0)];
    const nose: P2 = [H[0], H[1] + 0.2 * a];
    const behind = () => { armTo(p, L, [150, 380], [230, 470], null, false); armTo(p, R, [450, 380], [370, 470], null, true); };
    switch (m) {
      case "idle": armTo(p, L, [150, 360], [230, 470], "grip", false, 1.2); armTo(p, R, [450, 360], [410, 300], "grip", true, -0.4);
        local(p, 430, 300, -0.3, () => { p.poly(rrect(-60, -80, 60, 70, 6), "#f4ead0", 4.5); for (let i = 0; i < 5; i++) p.stroke([[-40, -50 + i * 26], [40, -50 + i * 26]], 3, rgba(INK, 0.35)); }); break;
      case "ahem": armTo(p, L, [150, 380], [270, 450], "rest", false, 1.4); armTo(p, R, [450, 380], [330, 450], "rest", true, -1.4); break;
      case "pinch": case "blow": armTo(p, L, [150, 380], [230, 480], "rest", false, 1.2); armTo(p, R, [470, 300], [nose[0] + 22, nose[1] + 38], null, true); break;
      case "bow": // a deep flourish bow: one arm sweeps wide with a lace hanky, the other on his chest
        armTo(p, L, [80, 330], [-40, 420], "open", false, -0.4);
        local(p, -70, 330, -0.4, () => { p.poly(puffPts(0, 0, 50, 34, 9, 5, 1.2), "#fffaf0", 4); });
        armTo(p, R, [440, 360], [320, 300], "rest", true, -1.2); break;
      case "point": armTo(p, L, [150, 380], [250, 470], "rest", false, 1.2); armTo(p, R, [480, 120], [520, -120], "point", true, 0.1); break;
      case "eureka": armTo(p, L, [150, 380], [250, 470], "rest", false, 1.2); armTo(p, R, [470, 160], [470, -110], "point", true, 0); break;
      case "reach": { const T = s.reach ?? [620, 300]; armTo(p, L, [150, 380], [250, 470], "rest", false, 1.2); armTo(p, R, [520, 230], [T[0] - 40, T[1] + 30], null, true); break; }
      case "duck": armTo(p, L, [120, 120], [230, H[1] - 0.9 * a], "open", false, 2.4); armTo(p, R, [480, 120], [370, H[1] - 0.9 * a], "open", true, -2.4); break;
      default: behind();
    }
    // head + face (one feeling per line)
    const fe: FaceS = m === "idle" ? { e: "read", look: [0.6, 1] } : m === "ahem" ? { e: "proud" } : m === "pinch" ? { e: "pinch" } : m === "blow" ? { e: "puff", k: 1 }
      : bow ? { e: "happy" } : m === "point" ? { e: "smug" } : m === "eureka" ? { e: "eureka" } : m === "reach" ? { e: "intent", look: [1, 0.2] } : duck ? { e: "duck", k: 1 }
      : m === "look" ? { e: "downDead", look: [0.6, 1] } : { e: "deadpan" };
    const tilt = bow ? 0.25 : m === "idle" ? 0.1 : m === "eureka" ? -0.08 : duck ? 0 : 0;
    local(p, H[0], H[1], tilt, () => {
      docHead(p, s, fe);
      // THE WIG: its own part, lifted + tilted off the head, landing crooked
      const lift = s.wig * 170, tl = s.wig * 0.35 - 0.32 * s.crook, dx = s.wig * 30 + 34 * s.crook;
      if (s.wig > 0.02) { for (let i = 0; i < 4; i++) p.stroke([[(-0.6 + i * 0.4) * a, -1.15 * a - lift * 0.15], [(-0.6 + i * 0.4) * a, -1.1 * a - lift * 0.7]], 5, rgba(WHITE, 0.8)); }
      local(p, dx, -lift + (duck ? 20 : 0), tl, () => wig(p, a, lt));
      if (s.wig > 0.3) p.poly(starPts(-0.35 * a, -0.82 * a, 0.16 * a, 4, 0.3), WHITE, 3); // the bald dome's glint
    });
    // the pinching hand on his own nose (on top of the face): fingers up-left, wrist down-right
    if (m === "pinch" || m === "blow") local(p, nose[0] + 22, nose[1] + 38, -0.53, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, "grip", SKIN_D, true)), 0.3);
  }));
  p.ol = olS;
};
void SH_CLOTH;
