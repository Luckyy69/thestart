// OWNER: cast. THE BIRD (shots 6-8): a generic round cartoon SONGBIRD (not any existing mascot): a big round head on a round body,
// teal back + wings, a warm sunny-yellow belly, white cheeks, a little red crest, a short orange beak, big glossy eyes, a fan
// tail, thin orange legs. Faces the camera on the perch (turn 0) so every gulp shows on its throat; 3/4 (turn -1..1) in flight
// + on the stroll. Drawn in its card's design units (600 x 1000, its FEET at (300, 975); cast.ts BIRD_SC).
//   fly   two wing drawings on frame pairs (flap), legs tucked, the body tipped into the travel;
//   perch wings folded, toes round the branch; THE PLUCK: the neck STRETCHES so the beak lands exactly on the pepper's stem
//         (reach, in card units); the pepper hangs IN its beak (pepper.len, shrinking as it is slurped); THE GULP: a round
//         bulge rolling down its throat into its tummy (bulge 0..1); CHILL: blissful half-shut eyes + rosy cheeks; CANDY:
//         sparkly eyes;
//   walk  a 2-drawing waddle, whistling, unbothered.
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rgba, local, thru, glow, lerp, mixP, starPts, puffPts } from "./cast_kit";
import { drawChili } from "./fx_port";

const TEAL = "#22b2c8", TEAL_DK = "#127c92", BELLY = "#ffc23a", BELLY_HI = "#ffe68a", CREST = "#ff4a3a", BEAK = "#ff9a2a", BEAK_DK = "#d8641a", LEGC = "#ff8a3a";
/** the beak tip offset from the head centre (rest, front view; design units) */
export const BIRD_BEAK: P2 = [0, 64];
export type BirdS = {
  light: number; ph: number; flap: number; mode: "fly" | "perch" | "walk"; turn: number; land: number;
  /** (unused by the drawing: the rest head centre for callers) */ head: P2;
  /** 0..1 the pluck stretch toward reach (card units: where the beak tip must land) */ neck: number; reach?: P2; tilt: number;
  /** the pepper in the beak: its length (card units) + k (1 whole .. 0 slurped) */ pepper: { len: number; k: number } | null;
  /** the gulp bulge's position down the throat (0..1; < 0 none) */ bulge: number;
  chill: number; candy: number; step: number; /** 0..1 beak open */ open: number;
  /** 0..1 the wings spread (1 = flight wings; folding in after the landing, spreading before the take-off) */ wing: number;
};
const BODY: P2 = [300, 792], HEAD: P2 = [300, 640], HR = 94;

export const drawBird = (p: Pen, s: BirdS) => {
  const olS = p.ol; p.ol = 4.5;
  const lt = s.light, tn = s.turn, fly = s.mode === "fly", walk = s.mode === "walk", dirX = tn >= 0 ? 1 : -1, at = Math.abs(tn);
  const wob = walk ? (s.step ? 0.08 : -0.08) : 0, bob = walk ? (s.step ? -8 : 0) : 0;
  // the pluck: where the head goes (the beak tip on the reach point), how the body leans toward it
  let hc: P2 = [HEAD[0] + 46 * tn, HEAD[1]], hrot = 0, lean = 0;
  const flyTilt = fly ? 0.18 * dirX : 0;
  if (s.neck > 0.001 && s.reach) {
    // the body leans toward the pepper (about the feet): the reach point is taken into that leaned frame so the beak lands ON it
    lean = 0.32 * s.neck * Math.sign(s.reach[0] - 300);
    const th = -(wob + flyTilt + lean * 0.5), c = Math.cos(th), sn = Math.sin(th), rx = s.reach[0] - 300, ry = s.reach[1] - (975 + bob);
    const R: P2 = [300 + rx * c - ry * sn, 975 + bob + rx * sn + ry * c];
    const nb: P2 = [300, 712], d: P2 = [R[0] - nb[0], R[1] - nb[1]], l = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / l, d[1] / l];
    const hc2: P2 = [R[0] - u[0] * BIRD_BEAK[1], R[1] - u[1] * BIRD_BEAK[1]];
    const rot2 = Math.atan2(u[1], u[0]) - Math.PI / 2;
    hc = mixP(hc, hc2, s.neck); hrot = rot2 * s.neck;
  }
  const g = p.g;
  g.save(); g.translate(300, 975 + bob); g.rotate(wob + flyTilt + lean * 0.5); g.translate(-300, -975);
  // ---- legs (perch / walk: toes round the branch; fly: tucked; landing: reaching down) ----
  const legOut = fly ? s.land : 1;
  for (const sd of [-1, 1]) {
    const up = walk && ((s.step ? 1 : 0) === (sd > 0 ? 1 : 0)) ? 22 : 0;
    const top: P2 = [300 + sd * 40, 900], foot: P2 = [300 + sd * 42 + (walk ? 10 * dirX : 0), lerp(918, 975, legOut) - up];
    p.stroke([top, foot], 13, INK); p.stroke([top, foot], 6, LEGC);
    if (legOut > 0.3) for (const a of [-0.7, 0, 0.7]) p.stroke([foot, [foot[0] + Math.sin(a) * 20 + (walk ? 6 * dirX : 0), foot[1] + Math.cos(a) * 5 - 2]], 6, LEGC);
  }
  // ---- tail fan (behind) ----
  for (let i = -2; i <= 2; i++) local(p, 300 - 40 * tn, 860, i * 0.28 + (fly ? 0.9 * -dirX : 0) + Math.PI, () => p.poly([[-14, 0], [-12, 120], [0, 136], [12, 120], [14, 0]], i % 2 ? TEAL_DK : TEAL, 4), 1);
  // ---- wings behind the body in flight (two drawings) ----
  const wk = Math.max(0, Math.min(1, s.wing));
  const wing = (sd: number, up: boolean) => local(p, 300 + sd * 96, 752, sd * lerp(2.3, up ? -1.0 : 0.5, wk), () => {
    const w: P2[] = [[0, 20], ...thru([0, 20], [sd * 140, -40], [sd * 188, -140], 10).slice(1), [sd * 176, -120], [sd * 160, -96], [sd * 150, -110], [sd * 128, -72], [sd * 112, -84], [sd * 90, -46], [sd * 70, -54], [sd * 40, -10]];
    p.gradFill(w, TEAL, TEAL_DK, lt, 0.4); p.poly(w, null, 4.5);
    for (let k = 0; k < 3; k++) p.stroke(thru([sd * (30 + 30 * k), -6 - 10 * k], [sd * (70 + 30 * k), -40 - 20 * k], [sd * (120 + 20 * k), -70 - 20 * k], 6), 3, rgba(WHITE, 0.4));
  }, lerp(0.5, 1, wk));
  if (wk > 0.3) for (const sd of [-1, 1]) wing(sd, s.flap === 1);
  // ---- the body ----
  const bp = puffPts(BODY[0], BODY[1], 128, 120, 22, 5, 1.03);
  p.shadedFill(bp, TEAL, TEAL_DK, lt, 128, 0.4);
  p.clip(bp, () => {
    p.ell(BODY[0] + 34 * tn, BODY[1] + 18, 96 - 20 * at, 98, BELLY, 0);
    glow(p, BODY[0] + 30 * tn - 20, BODY[1] - 6, 70, BELLY_HI, 0.8);
    for (let i = 0; i < 9; i++) p.arc(BODY[0] + 34 * tn + ((i % 3) - 1) * 32, BODY[1] + 4 + Math.floor(i / 3) * 30, 12, 7, 20, 160, 3, rgba("#e8962a", 0.7));
  });
  p.poly(bp, null, 5);
  // folded wings on the sides (perch / walk)
  if (wk <= 0.3) for (const sd of [-1, 1]) {
    if (sd === -dirX && at > 0.5) continue;
    local(p, BODY[0] + sd * (108 - 20 * (sd === dirX ? at : 0)), BODY[1] - 8, sd * 0.18, () => {
      const w: P2[] = [[0, -70], ...thru([0, -70], [sd * 46, 0], [sd * 8, 86], 10).slice(1), [sd * -8, 72], [sd * -18, 30]];
      p.gradFill(w, TEAL, TEAL_DK, lt, 0.4); p.poly(w, null, 4.5);
      p.stroke(thru([sd * 6, -40], [sd * 26, 10], [sd * 6, 60], 6), 3, rgba(WHITE, 0.35));
    });
  }
  // ---- the neck (only while stretching) ----
  if (s.neck > 0.02) {
    const nb: P2 = [300, 712], hb: P2 = [hc[0], hc[1] + 30];
    p.stroke([nb, mixP(nb, hb, 0.5), hb], 92, INK); p.stroke([nb, mixP(nb, hb, 0.5), hb], 82, TEAL);
    p.stroke([[nb[0], nb[1] + 10], mixP(nb, hb, 0.5), [hb[0], hb[1] + 6]], 46, BELLY);
  }
  // ---- the gulp bulge rolling down the throat into the tummy ----
  if (s.bulge >= 0) {
    const b0: P2 = [hc[0], hc[1] + 74], b1: P2 = [BODY[0] + 20 * tn, BODY[1] + 10], bc = mixP(b0, b1, s.bulge), r = 50 * (1 - 0.3 * s.bulge);   // (qa B7) a BIG round gulp lump
    p.ell(bc[0], bc[1], r, r * 0.92, mul(BELLY, [1.02, 0.95, 0.9]), 4.5);
    p.ell(bc[0] - r * 0.3, bc[1] - r * 0.35, r * 0.32, r * 0.2, rgba(WHITE, 0.8), 0);
    for (const sd of [-1, 1]) p.arc(bc[0], bc[1], r * 1.5, r * 1.3, sd < 0 ? 140 : -40, sd < 0 ? 220 : 40, 5, INK);   // stretch marks: it reads as a lump going DOWN
  }
  // ---- the head ----
  local(p, hc[0], hc[1], hrot, () => {
    // the crest
    for (const [x, a, L] of [[-14, -0.45, 54], [0, -0.1, 70], [14, 0.3, 50]] as const) local(p, x + 26 * tn, -HR + 10, a + 0.2 * tn, () => p.poly([[-10, 6], [-6, -L * 0.6], [0, -L], [6, -L * 0.5], [10, 6]], CREST, 4));
    const hp = puffPts(0, 0, HR, HR * 0.95, 18, 9, 1.03);
    p.shadedFill(hp, TEAL, TEAL_DK, lt, HR, 0.4);
    p.clip(hp, () => {
      // white cheeks + the yellow throat, the rosy chill blush
      for (const sd of [-1, 1]) p.ell(sd * 52 + 30 * tn, 22, 40 - 14 * (sd === -dirX ? at : 0), 34, "#fffaf0", 0);
      p.ell(30 * tn, 74, 58, 34, BELLY, 0);
      const bl = Math.max(s.chill, s.candy);
      if (bl > 0.02) for (const sd of [-1, 1]) glow(p, sd * 56 + 30 * tn, 40, 30, "#ff6a8a", 0.7 * bl);
    });
    p.poly(hp, null, 5);
    // the eyes: big + glossy | chill: blissful closed arcs | candy: sparkly stars | gulping: squeezed happy
    const gul = s.bulge >= 0 && s.bulge < 0.6;
    for (const sd of [-1, 1]) {
      if (sd === -dirX && at > 0.7) continue;
      const ex = sd * 34 + 40 * tn, ey = -6, sc = 1 - 0.25 * (sd === -dirX ? at : 0);
      if (s.chill > 0.5 || gul) { p.arc(ex, ey + 4, 15 * sc, 11, 200, 340, 5.5); p.arc(ex, ey + 14, 10, 4, 20, 160, 2.5, rgba(INK, 0.5)); }
      else if (s.candy > 0.5) { p.poly(starPts(ex, ey, 18 * sc, 5, 0.5), "#fff27a", 3.5); p.dot(ex, ey, 4, INK); }
      else { p.ell(ex, ey, 15 * sc, 18, INK, 0); p.dot(ex - 5, ey - 7, 5.5, WHITE); p.dot(ex + 4, ey + 6, 2.2, WHITE); }
    }
    // the beak (front: a little diamond pointing down; 3/4: pointing to the side); open on the pluck
    const bx = 42 * tn, by = 34 - 12 * at, op = s.open * 10;
    local(p, bx, by, -1.35 * tn, () => {
      p.poly([[-17, -4], [17, -4], [0, BIRD_BEAK[1] - by - 10 + 4]], BEAK, 4);
      p.poly([[-12, 2 + op], [12, 2 + op], [0, BIRD_BEAK[1] - by - 10 + 6 + op]], BEAK_DK, 3.5);
      p.stroke([[-8, -1], [-2, 10]], 2.5, rgba(WHITE, 0.6));
    });
    // the pepper in the beak (hangs from its stem at the beak tip)
    if (s.pepper && s.pepper.k > 0.02) {
      const L = s.pepper.len * s.pepper.k, sw = (s.ph ? 0.08 : -0.08);
      local(p, bx * 0.3, BIRD_BEAK[1] - 4, -hrot + sw, () => drawChili(p.g, 0, -L * 0.04, L, 0, {}));
    }
  });
  g.restore();
  p.ol = olS;
};
void WHITE;
