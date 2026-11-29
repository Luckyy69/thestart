// OWNER: cast. BEAN for "Secret Tunnel" (NEW drawing, the channel's BEAN: bean head, messy brown hair + cowlick, red
// nose, royal-blue STRIPED tee, orange shorts) SEATED in the cabin's left window seat, a fat yellow polka-dot NECK PILLOW
// round his neck (gag). His LEFT ear (screen right) is drawn exactly on story EAR_L (cast.ts solves the head position
// from it): the x-ray cutaway + the dive open there, so nothing ever covers it in shot 1.
//   arms: rest | wince (screen-left hand CLAMPED over his right ear, the other fist on the armrest) | whisper (a hand
//   cupped by his mouth: sly) | chin (curious) | fling (THE MEME: both arms flung out, fingers splayed) | spoon (shot 6:
//   a tiny spoon held up, deadpan) | slide (one finger pushing the pudding cup away: the tip lands on `tip`).
//   THE MEME (peak only): two GIANT bulging eyeballs, a perfect round "O" fish mouth, cheeks SUCKED IN, hair blown
//   STRAIGHT UP (stiff spikes), his neck pillow LAUNCHED off his neck and spinning up over his head, sweat flying. Two
//   drawings (buzz) that jitter, never strobe.
// Coordinates: "bean units" (1 unit = SU * BEAN_SC m), soles y 975, body centre x 300; cast.ts sets the transform.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, limb, glow, local, SH_SKIN, SH_HAIR, HAND_WRIST, drawHand, HandK, FaceS, face, mixP, tapered } from "./cast_kit";

export const SKIN_B = "#ffdcc0";
const HAIR = "#6a3b22", TEE = "#2f6dff", TEE_DK = "#1f45b0", STRIPE = "#bfe0ff", SHORTS = "#ffa53a", SHORTS_DK = "#d0782a";
const PILLOW = "#ffc83a", PILLOW_DK = "#d88a1a";
/** head half-width + the head centre's offset from the ear (cast.ts puts the LEFT ear on EAR_L) */
export const B_A = 108;
export const EAR_DX = 0.98 * B_A;
const B_BODY: P2 = [300, 482], RX = 112, RY = 150;
export const SH_R: P2 = [206, 380], SH_L: P2 = [394, 380];

export type BeanPose = "rest" | "wince" | "whisper" | "chin" | "fling" | "spoon" | "slide";
export type BeanS = {
  face: FaceS; lid: number; tilt: number; light: number; pose: BeanPose;
  /** head centre (bean units: solved from EAR_L) */ head: P2;
  /** head offset (lean) in bean units */ lean?: P2;
  meme?: boolean; buzz?: number;
  /** 3/4 turn of the face (-1..1; negative = toward screen left: keeps his eyes clear of the x-ray cutaway) */ shift?: number;
  /** slide: the fingertip target (bean units) */ tip?: P2;
};

// ---------------- pieces ----------------
const legsSeated = (p: Pen, s: BeanS) => {
  const a = B_A;
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 52, 640], knee: P2 = [300 + sd * 74, 712], foot: P2 = [300 + sd * 78, 938];
    limb(p, [hip, knee, foot], SKIN_B, 0.42 * a, 5);
    p.ell(foot[0] + sd * 10, 950, 0.44 * a, 0.19 * a, "#f4f4f8", 5);
    p.ell(foot[0] + sd * 10, 942, 0.44 * a, 0.07 * a, "#e84a4a", 0);
  }
  const sp: P2[] = [[300 - 1.04 * a, 586], [300 + 1.04 * a, 586], [300 + 1.14 * a, 712], [300 + 0.14 * a, 724], [300, 688], [300 - 0.14 * a, 724], [300 - 1.14 * a, 712]];
  p.gradFill(sp, SHORTS, SHORTS_DK, s.light, 0.3); p.poly(sp, null, 5);
};
const torso = (p: Pen, s: BeanS) => {
  const c = B_BODY, pts = blobPts(c[0], c[1], { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 26 }, 60);
  p.shadedFill(pts, TEE, TEE_DK, s.light, RX, 0.4);
  p.clip(pts, () => {
    for (let i = 0; i < 5; i++) { const y = c[1] - 0.62 * RY + i * 0.34 * RY; p.poly(rrect(c[0] - 2 * RX, y, c[0] + 2 * RX, y + 0.13 * RY, 2), rgba(STRIPE, 0.85), 0); }
    p.poly([[c[0] - 2 * RX, c[1] + 0.86 * RY], [c[0] + 2 * RX, c[1] + 0.86 * RY], [c[0] + 2 * RX, c[1] + 2 * RY], [c[0] - 2 * RX, c[1] + 2 * RY]], rgba(INK, 0.12), 0);
  });
  p.inkRing(pts, 5, thickAngle(s.light), 0.4);
};
/** the fat neck pillow: a ring round his neck, its open ends meeting under the chin (front) */
const neckPillow = (p: Pen, cx: number, cy: number, light: number, open = true) => {
  const rx = 122, ry = 38, w = 58, a0 = open ? 112 : 0, a1 = open ? 428 : 360, pts: P2[] = [];
  for (let i = 0; i <= 40; i++) { const an = rad(a0 + ((a1 - a0) * i) / 40); pts.push([cx + Math.cos(an) * rx, cy + Math.sin(an) * ry]); }
  p.stroke(pts, w + 11, INK); p.stroke(pts, w, PILLOW);
  p.stroke(pts.slice(4, 37).map(([x, y]) => [x, y - 12] as P2), 12, rgba(WHITE, 0.45));
  p.stroke(pts.slice(10, 31).map(([x, y]) => [x, y + 14] as P2), 14, rgba(PILLOW_DK, 0.5));
  for (let i = 2; i < 40; i += 5) p.dot(pts[i][0] + 6 * Math.sin(i), pts[i][1] + 5 * Math.cos(i * 1.7), 6, WHITE);
  if (open) for (const e of [pts[0], pts[40]]) { p.ell(e[0], e[1], w / 2 + 2, w / 2, PILLOW, 5); p.dot(e[0] - 6, e[1] - 8, 5, rgba(WHITE, 0.6)); }
  void light;
};
/** messy bean hair: the cap + stray tufts + the cowlick */
const hairFront = (p: Pen, a: number, light: number) => {
  const col = HAIR, hd = mul(col, SH_HAIR);
  const cap: P2[] = [...thru([-0.99 * a, -0.05 * a], [-0.78 * a, -0.86 * a], [0.02 * a, -1.02 * a], 10), ...thru([0.02 * a, -1.02 * a], [0.78 * a, -0.86 * a], [0.99 * a, -0.1 * a], 10).slice(1),
    ...thru([0.99 * a, -0.1 * a], [0.85 * a, -0.45 * a], [0.55 * a, -0.5 * a], 6).slice(1), [0.38 * a, -0.36 * a], [0.3 * a, -0.46 * a],
    ...thru([0.3 * a, -0.46 * a], [0.05 * a, -0.3 * a], [-0.2 * a, -0.42 * a], 8).slice(1), [-0.3 * a, -0.3 * a], [-0.45 * a, -0.44 * a],
    ...thru([-0.45 * a, -0.44 * a], [-0.8 * a, -0.3 * a], [-0.99 * a, -0.05 * a], 6).slice(1)];
  p.gradFill(cap, col, hd, light, 0.3); p.poly(cap, null, 5);
  p.stroke(thru([0.12 * a, -0.9 * a], [0.42 * a, -0.82 * a], [0.66 * a, -0.6 * a], 6), 0.05 * a, rgba(WHITE, 0.5));
  for (const [x0, y0, x1, y1] of [[-0.62, -0.84, -0.86, -1.02], [0.58, -0.86, 0.86, -0.98]] as const) { const tf = thru([x0 * a, y0 * a], [(x0 + x1) / 2 * a, (y0 + y1) / 2 * a - 0.08 * a], [x1 * a, y1 * a], 6); p.stroke(tf, 0.1 * a + 10, INK); p.stroke(tf, 0.1 * a, col); }
  const cw = thru([-0.08 * a, -0.98 * a], [-0.22 * a, -1.28 * a], [0.22 * a, -1.36 * a], 8); p.stroke(cw, 0.13 * a + 10, INK); p.stroke(cw, 0.13 * a, col);
};
/** THE MEME hair: blasted STRAIGHT UP into stiff spikes (a toilet-brush of shock), quivering on the buzz */
const upHair = (p: Pen, a: number, buzz: number) => {
  const n = 9;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), bx = (u - 0.5) * 1.75 * a, by = -0.42 * a - 0.5 * a * Math.sin(u * Math.PI);
    const L = a * (0.95 + 0.55 * Math.sin(u * Math.PI) + 0.2 * rnd(7, i)), lean = (u - 0.5) * 0.55 + (buzz ? 0.04 : -0.04) * ((i % 2) * 2 - 1);
    const d: P2 = [Math.sin(lean), -Math.cos(lean)], nr: P2 = [-d[1], d[0]], w = 0.17 * a;
    const tip: P2 = [bx + d[0] * L, by + d[1] * L];
    const pts: P2[] = [[bx + nr[0] * w, by + nr[1] * w], [bx + d[0] * L * 0.5 + nr[0] * w * 0.75, by + d[1] * L * 0.5 + nr[1] * w * 0.75], tip, [bx + d[0] * L * 0.5 - nr[0] * w * 0.75, by + d[1] * L * 0.5 - nr[1] * w * 0.75], [bx - nr[0] * w, by - nr[1] * w]];
    p.poly(pts, i % 2 ? HAIR : mul(HAIR, [1.2, 1.12, 1.05]), 5);
    p.stroke([[bx + d[0] * L * 0.15, by + d[1] * L * 0.15], [bx + d[0] * L * 0.6, by + d[1] * L * 0.6]], 0.04 * a, rgba(WHITE, 0.45));
  }
  // shock lines bursting up round the spikes
  for (let i = 0; i < 7; i++) { const an = rad(-90 + (i - 3) * 24 + (buzz ? 4 : -4)), r0 = 1.75 * a, r1 = 2.15 * a + (i % 2) * 0.2 * a; p.stroke([[Math.cos(an) * r0, -0.45 * a + Math.sin(an) * r0], [Math.cos(an) * r1, -0.45 * a + Math.sin(an) * r1]], 7, WHITE); p.stroke([[Math.cos(an) * r0, -0.45 * a + Math.sin(an) * r0], [Math.cos(an) * r1, -0.45 * a + Math.sin(an) * r1]], 2.5, rgba(INK, 0.5)); }
};
const ear = (p: Pen, sd: number, a: number, skin: string, big = 1) => {
  p.ell(sd * 0.98 * a, 0.08 * a, 0.17 * a * big, 0.23 * a * big, skin, 4.5);
  p.arc(sd * 0.98 * a, 0.08 * a, 0.08 * a * big, 0.12 * a * big, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55));
  p.ell(sd * 0.96 * a, 0.12 * a, 0.035 * a, 0.045 * a, rgba("#7a2a3a", 0.5), 0);
};
const head = (p: Pen, s: BeanS, skin: string) => {
  const a = B_A, ln = s.lean ?? [0, 0], lt = s.light - s.tilt, bz = s.buzz ?? 0;
  local(p, s.head[0] + ln[0], s.head[1] + ln[1], s.tilt, () => {
    if (s.meme) upHair(p, a, bz);
    for (const sd of [-1, 1]) ear(p, sd, a, skin, s.meme ? 1.15 : 1);
    const hp = blobPts(0, 0, s.meme ? { ...headBlob(23, a, 0), b: a * 1.1 } : headBlob(23, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (s.meme) p.clip(hp, () => {
      glow(p, 0, -0.1 * a, 1.3 * a, "#8af4ff", 0.28);
      // cheeks SUCKED IN: two hollow crescents carved under the cheekbones
      for (const sd of [-1, 1]) { p.ell(sd * 0.66 * a, 0.5 * a, 0.2 * a, 0.3 * a, rgba("#b86a7a", 0.35), 0); p.arc(sd * 0.56 * a, 0.48 * a, 0.16 * a, 0.3 * a, sd > 0 ? 100 : -80, sd > 0 ? 260 : 80, 4.5, rgba(INK, 0.7)); }
      // pressure veins at the temples
      for (const sd of [-1, 1]) p.stroke([[sd * 0.8 * a, -0.55 * a], [sd * 0.72 * a, -0.45 * a], [sd * 0.8 * a, -0.36 * a], [sd * 0.72 * a, -0.26 * a]], 4, rgba("#7a6aff", 0.6));
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, a, skin, s.lid, { nose: "#ff4a4a", shift: s.shift ?? 0 });
    if (!s.meme) hairFront(p, a, lt);
    else { // the forehead hairline band the spikes grow out of
      const band = [...thru([-0.92 * a, -0.4 * a], [0, -1.0 * a], [0.92 * a, -0.4 * a], 12), ...thru([0.92 * a, -0.4 * a], [0, -0.8 * a], [-0.92 * a, -0.4 * a], 12).slice(1)];
      p.poly(band, HAIR, 4.5);
      // sweat drops flying off
      for (const [x, y, r] of [[-1.25, -0.55, -0.6], [1.3, -0.2, 0.7], [-1.35, 0.25, -1.1]] as const) local(p, x * a + (bz ? 4 : -4), y * a, r, () => p.poly([[0, -0.16 * a], [0.08 * a, 0.02 * a], [0, 0.09 * a], [-0.08 * a, 0.02 * a]], "#bfe8ff", 3.5));
    }
  });
};
// ---------------- arms ----------------
const sleeve = (p: Pen, sh: P2, el: P2) => limb(p, [sh, mixP(sh, el, 0.4)], TEE, 62, 5);
const arm = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, skin: string, mirror: boolean, hk = 0.34, extra = 0) => {
  limb(p, [sh, el, wr], skin, 42, 5); sleeve(p, sh, el);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), hk);
};
const spoon = (p: Pen, at: P2) => local(p, at[0], at[1], -0.15, () => {
  p.poly(rrect(-6, -110, 6, 30, 5), "#d8dce8", 4);
  p.ell(0, -128, 20, 28, "#e8ecf4", 4.5); p.ell(-5, -134, 6, 10, rgba(WHITE, 0.9), 0);
  p.ell(0, -124, 12, 14, "#7ad84a", 0); // a dab of green pudding still on it
});
const arms = (p: Pen, s: BeanS, skin: string) => {
  const h = s.head, ln = s.lean ?? [0, 0], H: P2 = [h[0] + ln[0], h[1] + ln[1]], a = B_A, bz = s.buzz ?? 0;
  switch (s.pose) {
    case "rest":
      arm(p, SH_R, [178, 520], [228, 600], "rest", skin, false, 0.34, 1.9); arm(p, SH_L, [422, 520], [372, 600], "rest", skin, true, 0.34, -1.9); break;
    case "wince": { // screen-left hand CLAMPED over his right ear (palm flat on it), the other fist white-knuckled on the armrest
      const E: P2 = [H[0] - 0.98 * a, H[1] + 0.08 * a];
      arm(p, SH_R, [112, 360], [E[0] - 18, E[1] + 70], "open", skin, false, 0.36, 0.25);
      arm(p, SH_L, [446, 520], [452, 610], "fist", skin, true, 0.34, 0.2);
      break;
    }
    case "whisper": // sly: a hand cupped beside his mouth (screen left), the other relaxed
      arm(p, SH_R, [170, 500], [H[0] - 0.42 * a, H[1] + 0.95 * a], "cup", skin, false, 0.3, 0.35);
      arm(p, SH_L, [422, 520], [372, 600], "rest", skin, true, 0.34, -1.9); break;
    case "chin": // curious: knuckles under the chin
      arm(p, SH_R, [176, 520], [H[0] - 0.12 * a, H[1] + 1.32 * a], "fist", skin, false, 0.3, 0);
      arm(p, SH_L, [422, 520], [372, 600], "rest", skin, true, 0.34, -1.9); break;
    case "fling": { // THE MEME: both arms flung out wide, fingers splayed (jitter on the buzz)
      const j = bz ? 7 : -7;
      arm(p, SH_R, [110, 330 + j], [86, 150 - j], "splay", skin, false, 0.4, -0.35);
      arm(p, SH_L, [500, 420 - j], [548, 330 + j], "splay", skin, true, 0.4, 0.5);
      break;
    }
    case "spoon": // a tiny spoon held up (screen left), the other hand on the tray edge
      arm(p, SH_R, [170, 540], [226, 470], "grip", skin, false, 0.3, 0.2); spoon(p, [226, 440]);
      arm(p, SH_L, [432, 530], [400, 590], "rest", skin, true, 0.32, -1.4); break;
    case "slide": { // the forefinger reaches down to the pudding cup and pushes it away
      const T = s.tip ?? [380, 560], el: P2 = [462, 462], d = Math.hypot(T[0] - el[0], T[1] - el[1]) || 1, ux = (T[0] - el[0]) / d, uy = (T[1] - el[1]) / d;
      const wr: P2 = [T[0] - ux * 100, T[1] - uy * 100 - 10];
      arm(p, SH_R, [170, 540], [226, 470], "grip", skin, false, 0.3, 0.2); spoon(p, [226, 440]);
      arm(p, SH_L, el, wr, "point", skin, true, 0.32, 0);
      break;
    }
  }
};

/** draw BEAN (bean units; soles y 975, centre x 300) */
export const drawBean = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  const skin = SKIN_B, h = s.head, ln = s.lean ?? [0, 0];
  legsSeated(p, s);
  torso(p, s);
  p.poly(rrect(h[0] + ln[0] * 0.5 - 0.24 * B_A, h[1] + 0.5 * B_A, h[0] + ln[0] * 0.5 + 0.24 * B_A, B_BODY[1] - RY + 24, 12), skin, 0);
  if (!s.meme) neckPillow(p, 297, 352, s.light);
  head(p, s, skin);
  arms(p, s, skin);
  if (s.meme) { // the neck pillow LAUNCHED: spinning up over his head with whoosh lines
    const bz = s.buzz ?? 0;
    local(p, 300 + (bz ? 6 : -6), h[1] - 2.55 * B_A, bz ? 0.16 : 0.08, () => {
      local(p, 0, 0, 0, () => neckPillow(p, 0, 0, s.light, true), 0.82, 0.82);
      for (let i = 0; i < 3; i++) p.stroke([[-80 + i * 80, 70], [-90 + i * 80 + (bz ? 6 : -6), 150]], 6, rgba(WHITE, 0.9));
    });
    void tapered;
  }
  p.ol = olS;
};
export { HAND_WRIST };
