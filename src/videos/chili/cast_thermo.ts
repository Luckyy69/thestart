// OWNER: cast. THE THERMOMETER (shots 1, 4, 5): a big CALM cartoon thermometer character, the film's straight man. Drawn in its
// card's design units (600 x 1000, base y 975, centre x 300; cast.ts THERMO_SC: 1 unit = SU * THERMO_SC m, 1.6 m tall):
// two little shoes, a round red BULB with a deadpan face (half-lidded eyes, a tiny flat mouth), two stubby arms (rest / the
// slow palms-up SHRUG / a tiny TEACUP + saucer in the meme), a tall glass TUBE on a cream enamel scale plate with a BIG black
// scale (0-50, numbers 10..50), the red column at story thermoLevel(c) (it bobs + settles), and THE "21°C" BADGE (fx_port
// drawThermoBadge) clipped onto the tube, centred EXACTLY on story READ_L (cast.ts passes its card position), a pointer to the
// column top. Pure function of its state.
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, thru, limb, glow, lerp, cl01 } from "./cast_kit";
import { drawThermoBadge } from "./fx_port";
import { thermoLevel, CHILI_PAL } from "./story";

const GLASS = "#e8f6ff", PLATE = "#fff6e4", PLATE_DK = "#e6d2b0", RED = CHILI_PAL.red, RED_DK = "#a8101a", ARM = "#d8202a", SHOE = "#4a3a6a";
/** the bulb centre + radius, the tube (centre x, 0 C at Y0, 50 C at Y50), design units */
export const T_BULB: P2 = [300, 722];
export const T_BR = 80;
const Y0 = 628, Y50 = 112, TW = 30;
export type ThermoS = {
  light: number; ph: number;
  /** the reading (C) the red column shows (bobs, settles on TEMP_C) */ c: number;
  /** the badge: its centre (design units), radius, the temperature it shows, ping 0..1 (a pop) */ badge: P2; badgeR: number; shows: number; ping: number;
  /** 0..1 the slow palms-up shrug; lids 0..1 (half-lidded deadpan ~0.45, the slow blink -> 1) */ shrug: number; lid: number;
  /** 0..1 the teacup (the meme: sipping tea, unbothered) */ tea: number;
};
const yOf = (c: number) => Y0 - thermoLevel(c) * (Y0 - Y50);

export const drawThermo = (p: Pen, s: ThermoS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, g = p.g, sh = s.shrug, tilt = 0.035 * sh;
  // ---- the little stilt LEGS + shoes (the bulb stands at hip height: its face clear of the caption band) ----
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 30, T_BULB[1] + 60], knee: P2 = [300 + sd * 38, 870], foot: P2 = [300 + sd * 40, 946];
    limb(p, [hip, knee, foot], ARM, 18, 4.5);
    local(p, 300 + sd * 44, 958, 0, () => { p.poly([[-30 * sd, 14], [-28 * sd, -10], [6 * sd, -16], [36 * sd, -4], [40 * sd, 14]], SHOE, 4.5); p.stroke([[-20 * sd, 8], [30 * sd, 8]], 3, rgba(WHITE, 0.3)); });
  }
  local(p, 300, 800, tilt, () => local(p, -300, -800, 0, () => {
    // ---- the scale PLATE (behind the tube): cream enamel, rounded, screws ----
    const pl = rrect(300 - TW - 14, Y50 - 66, 422, Y0 + 26, 34);
    p.gradFill(pl, PLATE, PLATE_DK, lt, 0.3); p.poly(pl, null, 5);
    for (const [x, y] of [[300 + TW + 20, Y50 - 44], [398, Y50 - 44]] as const) { p.dot(x, y, 7, "#c8b48a"); p.stroke([[x - 4, y], [x + 4, y]], 2, INK); }
    // ticks: every 2 C small, every 10 big; numbers 10..50 (big, left of the tube)
    g.save(); g.font = "900 46px 'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif"; g.textAlign = "left"; g.textBaseline = "middle";
    for (let c = 0; c <= 50; c += 2) {
      const y = yOf(c), big = c % 10 === 0;
      p.stroke([[300 + TW + 4, y], [300 + TW + (big ? 30 : 16), y]], big ? 5 : 3, INK);
      if (big && c > 0) { g.fillStyle = INK; g.fillText(`${c}`, 300 + TW + 34, y + 2); }
    }
    g.restore();
    // a little "°C" at the scale's top + a red danger band at 43 (the alarm number, a nod)
    p.poly(rrect(300 + TW + 2, yOf(45), 300 + TW + 30, yOf(41), 4), rgba("#ff3a2a", 0.55), 0);
    // ---- the glass TUBE + the red column ----
    const tube = rrect(300 - TW, Y50 - 52, 300 + TW, Y0 + 30, TW);
    p.poly(tube, rgba(GLASS, 0.95), 5);
    const top = yOf(cl01(s.c / 50) * 50);
    p.poly(rrect(300 - 15, top, 300 + 15, Y0 + 40, 12), RED, 0);
    p.stroke([[300 - 7, top + 10], [300 - 7, Y0 + 30]], 5, rgba("#ff9a90", 0.8));
    p.ell(300, top, 15, 6, mul(RED, [1.1, 1.05, 1.05]), 0);
    p.stroke([[300 - TW + 10, Y50 - 30], [300 - TW + 10, Y0]], 7, rgba(WHITE, 0.85));
    p.stroke([[300 + TW - 9, Y50 - 20], [300 + TW - 9, Y50 + 60]], 4, rgba(WHITE, 0.6));
    p.poly(tube, null, 5);
    // ---- the BULB: a glossy red ball with the deadpan face ----
    const B = T_BULB, R = T_BR;
    p.poly(rrect(300 - 22, Y0 + 10, 300 + 22, B[1] - R + 20, 8), RED, 4);   // the neck into the bulb
    const bp: P2[] = []; for (let i = 0; i < 64; i++) { const t = (i / 64) * Math.PI * 2; bp.push([B[0] + Math.cos(t) * R, B[1] + Math.sin(t) * R * 0.96]); }
    p.shadedFill(bp, RED, RED_DK, lt, R, 0.35);
    p.clip(bp, () => { glow(p, B[0] - 30, B[1] - 36, 46, "#ffb0a0", 0.5); });
    p.poly(bp, null, 5.5);
    p.ell(B[0] - 34, B[1] - 44, 16, 9, rgba(WHITE, 0.85), 0, 0, 360, -0.6);
    // the deadpan face: half-lidded eyes (cream whites, small pupils looking straight out), a tiny flat mouth
    const ey = B[1] - 8, lid = s.lid;
    for (const sd of [-1, 1]) {
      const ex = B[0] + sd * 30;
      p.ell(ex, ey, 17, 19, WHITE, 4);
      p.dot(ex + 1, ey + 5, 7.5, INK); p.dot(ex - 1.5, ey + 2, 2.4, WHITE);
      // the heavy upper lid (skin = bulb red), its line
      const ly = ey - 19 + 38 * lid;
      p.clip([[ex - 18, ey - 20], [ex + 18, ey - 20], [ex + 18, ly], [ex - 18, ly]], () => p.ell(ex, ey, 17, 19, mul(RED, [0.92, 0.88, 0.88]), 0));
      p.ell(ex, ey, 17, 19, null, 4);
      p.stroke(thru([ex - 18, ly], [ex, ly + 2], [ex + 18, ly], 6), 5);
      // flat, unimpressed brows
      p.stroke([[ex - 14, ey - 30 + 4 * sh], [ex + 14, ey - 30 + 4 * sh]], 6);
    }
    p.stroke([[B[0] - 11, B[1] + 36], [B[0] + 11, B[1] + 36]], 5.5);
    // ---- the stubby arms: rest at the sides | the slow SHRUG (palms up, out) | the TEACUP + saucer ----
    for (const sd of [-1, 1]) {
      const S0: P2 = [B[0] + sd * (R - 8), B[1] - 16];
      const rest: P2 = [B[0] + sd * (R + 30), B[1] + 44], up: P2 = [B[0] + sd * (R + 70), B[1] - 52];
      let H: P2 = [lerp(rest[0], up[0], sh), lerp(rest[1], up[1], sh)], E: P2 = [S0[0] + sd * (26 + 16 * sh), S0[1] + 32 - 20 * sh];
      const teaHand = s.tea > 0.01;
      if (teaHand) { const cupH: P2 = sd < 0 ? [B[0] - R - 62, B[1] - 18] : [B[0] + R + 40, B[1] + 16]; H = [lerp(H[0], cupH[0], s.tea), lerp(H[1], cupH[1], s.tea)]; E = [lerp(E[0], S0[0] + sd * 34, s.tea), lerp(E[1], S0[1] + 24, s.tea)]; }
      limb(p, [S0, E, H], ARM, 20, 4.5);
      // a little white-gloved mitten hand (palm up on the shrug)
      local(p, H[0], H[1], sd * (0.4 + 1.1 * sh) * (1 - s.tea), () => {
        p.ell(0, 0, 19, 15, WHITE, 4);
        p.ell(sd * 13, -9, 8, 6, WHITE, 3.5);
        p.stroke([[-6, 4], [6, 4]], 2, rgba(INK, 0.35));
      });
    }
    if (s.tea > 0.01) {
      // the saucer (screen-left hand) + the cup (screen-right hand), a wisp of steam off the tea
      // (qa) the CUP 2.3x in the screen-LEFT hand (inside the meme's push-in framing, in the gap beside BEAN's leg), the saucer
      // 1.6x in the other: they read at phone size, off the bulb's face
      local(p, B[0] + R + 40, B[1] + 8, 0, () => { p.ell(0, 0, 30, 8, "#f8f4ff", 3.5); p.ell(0, -2, 14, 3, rgba("#c8c0e0", 0.6), 0); }, 1.6 * s.tea);
      local(p, B[0] - R - 62, B[1] - 60, 0, () => {
        p.poly([[-20, -16], [20, -16], [15, 14], [-15, 14]], "#f8f4ff", 4);
        p.ell(0, -16, 20, 5, "#c88a4a", 3);
        p.arc(24, -2, 9, 10, -80, 80, 5);
        p.poly([[-12, -4], [12, -4], [10, 4], [-10, 4]], rgba("#ff8aa0", 0.6), 0);
        for (let k = 0; k < 2; k++) p.stroke(thru([-6 + k * 10, -26], [-1 + k * 10 + (s.ph ? 4 : -4), -44], [-6 + k * 10, -62], 8), 4, rgba(WHITE, 0.85));
      }, 2.3 * s.tea);
    }
    // ---- THE "21°C" BADGE: clipped onto the tube (a brass clip), a pointer down to the column top ----
    const bc = s.badge, br = s.badgeR * (1 + 0.18 * s.ping);
    p.poly([[bc[0] - 12, bc[1] + br * 0.8], [bc[0] + 12, bc[1] + br * 0.8], [bc[0], top - 4]], "#e0a83a", 4);
    p.poly(rrect(bc[0] - TW - 8, bc[1] - 12, bc[0] + TW + 8, bc[1] + 12, 6), "#c8902a", 4);
    if (s.ping > 0.02) glow(p, bc[0], bc[1], br * 1.6, "#fff6b0", 0.7 * s.ping);
    drawThermoBadge(g, bc[0], bc[1], br, s.shows);
  }));
  p.ol = olS;
};
void glow;
