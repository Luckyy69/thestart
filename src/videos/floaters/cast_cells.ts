// OWNER: cast. THE RED-CELL GUYS of "Blood Falls Down": round red biconcave-disc blood cells with a dimpled middle, a
// painted highlight, big eyes, stubby limbs + little white sneakers. ~0.3 m tall at CELL_SC (design: disc centre (300, 640),
// soles y 975). Seeded variety per cell index i: a baseball cap, a snorkel mask, sunglasses, a tiny one (cast.ts scales it).
// Poses (one feeling each): slide (arms up, WHEEE) | swim (floating in a rubber ring, sunglasses, a cocktail / snorkel) |
// queue (waiting, looking up at the heart) | ride (squashed in the tube, arms up, wind) | cheer (jumping, arms in a V) |
// belt (a lonely one on the empty RETURNS belt, slumped, a weak wave).
import { Pen, INK, mul, thickAngle } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, ellPts, FaceS, face, rnd, puffPts, glow, tapered } from "./cast_kit";

export type CellPose = "slide" | "swim" | "queue" | "ride" | "cheer" | "belt" | "fold" | "honk" | "watch" | "squish";
export type CellDraw = { pose: CellPose; i: number; ph: number; light: number; lid: number };
const RED = "#ee3a44", RED_DK = "#a8182a", LIMB = "#d22a3a";
const SHADES = (p: Pen, c: P2, a: number) => {
  for (const sd of [-1, 1]) p.ell(c[0] + sd * 0.4 * a, c[1] - 6, 0.34 * a, 0.26 * a, "#1a1626", 4);
  p.stroke([[c[0] - 0.1 * a, c[1] - 12], [c[0] + 0.1 * a, c[1] - 12]], 6);
  p.ell(c[0] - 0.5 * a, c[1] - 16, 0.12 * a, 0.06 * a, "rgba(255,255,255,0.6)", 0, 0, 360, -25);
};
const cap = (p: Pen, i: number, tilt: number) => local(p, 300, 502, tilt, () => {
  const col = i % 2 ? "#2a6ae8" : "#f0a020";
  p.poly([...thru([-130, 14], [0, -112], [130, 14], 14)], col, 5);
  p.poly([[-130, 14], [-20, 4], [150, 34], [140, 52], [-130, 30]], mul(col, [0.8, 0.8, 0.85]), 5);
  p.dot(0, -104, 11, "#ffffff");
});
const snorkel = (p: Pen) => {
  p.stroke(thru([440, 560], [470, 470], [430, 380], 8), 22, INK); p.stroke(thru([440, 560], [470, 470], [430, 380], 8), 12, "#ffd23a");
  local(p, 300, 520, 0, () => { p.poly(rrect(-96, -36, 96, 22, 18), "#7ad8ff", 5); p.stroke([[-96, -8], [-150, 6]], 9, INK); p.stroke([[96, -8], [150, 6]], 9, INK); p.ell(-40, -20, 24, 9, "rgba(255,255,255,0.8)", 0, 0, 360, -20); });
};
const hand = (p: Pen, c: P2, up: boolean, ph: number) => {
  p.ell(c[0], c[1], 24, 24, LIMB, 5);
  for (let k = -1; k <= 1; k++) p.ell(c[0] + k * 17, c[1] + (up ? -22 : 22) + (up ? 0 : 0) + (Math.abs(k) ? 4 : 0) + (ph ? k * 3 : 0), 8, 12, LIMB, 4);
};
const stubArm = (p: Pen, sh: P2, el: P2, wr: P2, up: boolean, ph: number) => { limb(p, [sh, el, wr], LIMB, 34, 5); hand(p, wr, up, ph); };
const sneaker = (p: Pen, x: number, y: number, sd: number) => { p.poly(rrect(x - 40, y - 16, x + 40, y + 16, 14), WHITE, 5); p.stroke([[x - 30 * sd, y + 6], [x + 34 * sd, y + 6]], 5, "#e83a4a"); };

export const drawCell = (p: Pen, s: CellDraw) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, ph = s.ph, i = s.i, lt = s.light, j = ph ? 1 : -1;
  const sq = P === "ride" ? { rx: 130, ry: 190 } : P === "belt" ? { rx: 172, ry: 150 } : P === "squish" ? { rx: 128 + (ph ? 6 : 0), ry: 178 } : { rx: 172, ry: 160 };
  const cx = 300, cy = P === "swim" ? 640 : P === "ride" ? 700 : 640;
  const jam = P === "fold" || P === "honk" || P === "watch" || P === "squish";
  const hat = i % 5 === 0 && P !== "ride" && P !== "squish", mask = i % 7 === 1 && P !== "ride" && !jam, shades = (P === "swim" || i % 4 === 2) && !mask && !jam;
  // ---- the wheee speed lines (behind) ----
  if (P === "ride") for (let k = 0; k < 4; k++) { const x = 190 + k * 70; p.stroke([[x, 900 + 30 * (k % 2)], [x + (ph ? 6 : -6), 1000]], 9, INK); }
  // ---- legs (stubs + sneakers) ----
  if (P !== "swim" && P !== "ride") {
    const kick = P === "cheer" ? (ph ? 22 : -22) : P === "slide" ? 26 : 0;
    for (const sd of [-1, 1]) {
      const fy = P === "cheer" ? 940 - (sd * kick > 0 ? 18 : 0) : 954, fx = 300 + sd * (62 + (P === "slide" ? 24 : 0)) + (P === "slide" ? sd * kick * 0.4 : 0);
      limb(p, [[300 + sd * 54, cy + sq.ry * 0.8], [fx, fy - 18]], LIMB, 36, 5); sneaker(p, fx, fy + 4, sd);
    }
  }
  if (P === "ride") for (const sd of [-1, 1]) { limb(p, [[300 + sd * 40, cy + sq.ry * 0.8], [300 + sd * 70 + (ph ? 8 : -8), 960]], LIMB, 32, 5); sneaker(p, 300 + sd * 70 + (ph ? 8 : -8), 966, sd); }
  // ---- arms (behind the disc where they raise) ----
  const L: P2 = [cx - sq.rx + 12, cy + 4], R: P2 = [cx + sq.rx - 12, cy + 4];
  switch (P) {
    case "slide": stubArm(p, L, [96, cy - 100 + 12 * j], [76, cy - 230 - 8 * j], true, ph); stubArm(p, R, [504, cy - 100 - 12 * j], [524, cy - 230 + 8 * j], true, ph); break;
    case "cheer": stubArm(p, L, [100, cy - 70], [96 - 12 * j, cy - 200], true, ph); stubArm(p, R, [500, cy - 70], [504 + 12 * j, cy - 200], true, ph); break;
    case "ride": stubArm(p, L, [150, cy - 120], [160, cy - 250], true, ph); stubArm(p, R, [450, cy - 120], [440, cy - 250], true, ph); break;
    case "swim": stubArm(p, L, [120, 790], [196, 832 + 6 * j], false, ph); stubArm(p, R, [480, 790], [404, 832 - 6 * j], false, ph); break;
    case "belt": stubArm(p, L, [120, cy + 100], [150, cy + 200], false, 0); stubArm(p, R, [480, cy + 40], [540, cy - 70 + 36 * j], true, ph); break;
    case "fold": case "watch": case "honk": case "squish": break;   // (drawn in FRONT of the disc below)
    default: stubArm(p, L, [118, cy + 90], [138, cy + 170], false, 0); stubArm(p, R, [482, cy + 60], [530, cy - 20 + 20 * j], true, ph); break;
  }
  // ---- the disc ----
  const pts = ellPts(cx, cy, sq.rx, sq.ry, 56);
  p.shadedFill(pts, RED, RED_DK, lt, sq.rx, 0.4);
  p.clip(pts, () => {
    p.ell(cx, cy + 14, sq.rx * 0.62, sq.ry * 0.58, rgba(RED_DK, 0.33), 0); // the biconcave dimple
    p.arc(cx, cy + 14, sq.rx * 0.62, sq.ry * 0.58, 20, 150, 4, rgba("#ff9aa6", 0.55));
    p.ell(cx - sq.rx * 0.5, cy - sq.ry * 0.58, sq.rx * 0.3, sq.ry * 0.13, rgba(WHITE, 0.45), 0, 0, 360, -35);
  });
  p.inkRing(pts, 5, thickAngle(lt), 0.4);
  // ---- the face ----
  const fe: FaceS = P === "fold" ? { e: i % 2 ? "tsk" : "sulk", look: [-0.6, 0] } : P === "honk" ? { e: "honk", shake: ph } : P === "watch" ? { e: "suspect", look: [0.3, 0.8] } : P === "squish" ? { e: "smushed", shake: ph } : P === "slide" ? { e: "wheee" } : P === "cheer" ? { e: i % 2 ? "laugh" : "beam" } : P === "ride" ? { e: i % 2 ? "scream" : "wheee", shake: ph } : P === "belt" ? { e: "worry", look: [1, 0.2], shake: ph } : P === "swim" ? { e: "bliss" } : { e: i % 3 ? "hi" : "calm", look: [0, -0.6] };
  const a = sq.rx * 0.78;
  local(p, cx, cy - 4, 0, () => face(p, fe, a, RED, s.lid, { noNose: true, browW: 0.9 }), 1, P === "ride" ? 1.15 : 1);
  if (shades) SHADES(p, [cx, cy - 14], a);
  if (mask) snorkel(p);
  if (hat) cap(p, i, P === "slide" ? -0.2 : ph ? 0.08 : -0.04);
  // ---- the rubber ring (swim): a pink-white striped donut round the belly + a little drink ----
  if (P === "swim") {
    p.ell(300, 806, 238, 62, "#ff6a9a", 6); p.ell(300, 806, 142, 24, "#2a0a24", 5);
    p.clip(ellPts(300, 806, 238, 62, 40), () => { for (let k = -4; k <= 4; k++) p.poly([[300 + k * 56 - 14, 740], [300 + k * 56 + 14, 740], [300 + k * 56 + 30, 876], [300 + k * 56, 876]], WHITE, 0); });
    p.ell(300, 806, 238, 62, null, 6); p.ell(300, 806, 142, 24, null, 5);
    p.ell(220, 778, 54, 14, "rgba(255,255,255,0.55)", 0, 0, 360, -4);
    if (i % 3 === 0) local(p, 504, 770 + j * 3, 0.1, () => { p.poly([[-20, -50], [20, -50], [14, 40], [-14, 40]], "#7aeaff", 4.5); p.stroke([[6, -50], [24, -96]], 5); p.dot(-24, -48, 9, "#ffe03a"); });
  }
  // ---- the commuters' arms (in front of the disc): folded / honking an imaginary horn / tapping a plain watch / squished ----
  if (P === "fold") { stubArm(p, L, [cx - 60, cy + 100], [cx + 70, cy + 70], false, 0); stubArm(p, R, [cx + 60, cy + 120], [cx - 70, cy + 92], false, 0); }
  if (P === "honk") {
    stubArm(p, L, [cx - 150, cy + 110], [cx - 110, cy + 170], false, 0);
    stubArm(p, R, [cx + 170, cy + 40], [cx + 120, cy + 70 + (ph ? 22 : 0)], false, ph);   // pumping an imaginary horn
    for (let k = 0; k < 3; k++) { const an = -0.9 + k * 0.45; p.stroke([[cx + 168 + Math.cos(an) * 40, cy + 40 + Math.sin(an) * 40], [cx + 168 + Math.cos(an) * 70, cy + 40 + Math.sin(an) * 70]], 7, INK); }
  }
  if (P === "watch") {
    stubArm(p, L, [cx - 120, cy + 80], [cx - 10, cy + 40], false, 0);
    p.poly(rrect(cx - 40, cy + 14, cx + 10, cy + 60, 6), "#2a2a3a", 4); p.ell(cx - 15, cy + 37, 20, 20, WHITE, 4); p.stroke([[cx - 15, cy + 37], [cx - 15, cy + 24]], 3); p.stroke([[cx - 15, cy + 37], [cx - 5, cy + 42]], 3);
    stubArm(p, R, [cx + 120, cy + 120], [cx + 20 + (ph ? 0 : 12), cy + 10], true, ph);   // tap tap
  }
  // (fixB #9) shoved commuters keep their arms FOLDED (grumpy, squished), never raised (that read as cheering)
  if (P === "squish") { stubArm(p, L, [cx - 50, cy + 96], [cx + 60, cy + 66 + (ph ? 4 : 0)], false, 0); stubArm(p, R, [cx + 50, cy + 116], [cx - 60, cy + 88], false, 0); }
  if (P === "slide") for (let k = 0; k < 3; k++) { const y = cy - 80 + k * 70; p.stroke([[520 + 30 * k, y], [590, y - 14]], 8, INK); }
  void rnd;
  p.ol = olS;
};

// ======================================================================================================================
// THE WHITE CELL (Jelly Ghosts, shot 5: the hero squeezing through the capillary) + THE BUDDY (shot 6: the same guy, tiny and
// glowing, waving back from the sky). A fluffy, lumpy, cloud-white blob (bigger than the red cells), a faint lilac lobed
// nucleus inside, huge googly determined eyes, a goofy tongue-out grin, stubby arms. Design: blob centre (300, 600), radius
// ~200 units; squeeze (0..1: squashed tall-thin against the tube walls -> stretched long, pushing forward to screen-right).
// ======================================================================================================================
export type WbcS = { mode: "cap" | "buddy"; sq: number; ph: number; light: number; wave?: number; lid?: number };
export const WBC_C: P2 = [300, 600];
// (fixB #9) in the tube it is SQUASHED to the tube's height (never through the walls) and stretches long as it squeezes
export const drawWbc = (p: Pen, s: WbcS) => {
  const cap = s.mode === "cap", kx = cap ? 0.7 * (1 + 0.22 * s.sq) : 0.7, ky = cap ? 0.7 * (0.8 - 0.1 * s.sq) : 0.7;
  local(p, 300, 600, 0, () => local(p, -300, -600, 0, () => drawWbc0(p, s)), kx, ky);
};
const drawWbc0 = (p: Pen, s: WbcS) => {
  const olS = p.ol; p.ol = 6;
  const cap = s.mode === "cap", sq = cap ? s.sq : 0, ph = s.ph, j = ph ? 1 : -1;
  const rx = 200 * (1 + 0.2 * sq), ry = 186 * (1 - 0.1 * sq), cx = 300 + (cap ? 10 : 0), cy = 600;
  if (!cap) glow(p, cx, cy, 300, "#bff0ff", 0.85);
  // arms: cap = both pushing forward (screen-right) against the squeeze; buddy = waving (screen-right arm up)
  const LW = "#f4f6ff";
  const arm = (sh: P2, el: P2, wr: P2) => { limb(p, [sh, el, wr], LW, 40, 6); p.ell(wr[0], wr[1], cap ? 28 : 38, cap ? 28 : 38, LW, 6); };
  if (cap) { arm([cx + rx * 0.6, cy - 60], [cx + rx + 40, cy - 80 + 10 * j], [cx + rx + 80, cy - 40]); arm([cx + rx * 0.6, cy + 60], [cx + rx + 40, cy + 70 - 10 * j], [cx + rx + 80, cy + 40]); }
  else {
    const w = s.wave ?? 0, wa = w > 0.3 ? (ph ? 0.7 : -0.7) : 0;   // (fixB #12) a big, readable wave
    arm([cx - rx * 0.7, cy + 40], [cx - rx - 40, cy + 110], [cx - rx - 30, cy + 180]);
    const sh: P2 = [cx + rx * 0.7, cy - 20], up = 0.3 + 0.7 * w;
    arm(sh, [cx + rx + 50, cy - 70 * up], [cx + rx + 70 + 110 * Math.sin(wa), cy - 250 * up + 40 * (1 - Math.cos(wa))]);
  }
  // the fluffy lumpy body
  const body = puffPts(cx, cy, rx, ry, 11, cap ? 5 : 9, 1.1).map(([x, y], i) => [x + (ph ? 3 : -3) * Math.sin(i * 1.7), y] as P2);
  p.poly(body, "#ffffff", 0);
  p.clip(body, () => {
    p.ell(cx + 40, cy + 70, rx * 0.95, ry * 0.7, rgba("#c8d4f0", 0.45), 0);   // a cool shade below
    // the lobed nucleus (faint lilac, three lobes) + granules
    for (const [x, y, r] of [[-60, 10, 62], [10, -30, 58], [70, 30, 54]] as const) p.ell(cx + x * (1 + 0.15 * sq), cy + y, r, r * 0.86, rgba("#b79ae8", 0.35), 0);
    for (let k = 0; k < 9; k++) p.dot(cx - 150 + (k * 37) % 300, cy - 110 + ((k * 61) % 220), 7, rgba("#d8c8ff", 0.6));
    glow(p, cx - 60, cy - 90, 150, "#ffffff", 0.8);
  });
  p.poly(body, null, 6.5);
  // the face: huge googly eyes (determined brows), a goofy grin with the tongue poking out of the corner
  const fx = cx + (cap ? 40 : 0), fy = cy - 30;
  for (const sd of [-1, 1]) {
    const ex = fx + sd * 62, ey = fy - 10, er = 46;
    p.ell(ex, ey, er, er * 1.08, WHITE, 6);
    const px = ex + (cap ? 14 : 0) + (sd < 0 ? 6 : -4), py = ey + (cap ? 0 : -8);
    p.ell(px, py, 22, 24, INK, 0); p.dot(px - 8, py - 9, 8, WHITE);
    if (cap) tapered(p, [ex - sd * 46, ey - 52 - (sd > 0 ? 0 : 6)], [ex + sd * 34, ey - 70], 13, 8);   // determined (inner ends low)
    else tapered(p, [ex - sd * 34, ey - 66], [ex + sd * 40, ey - 70], 11, 7);
  }
  const my = fy + 76;
  p.ell(fx, my, 64, 40, MOUTH_C, 0, 0, 180);
  p.clip(ellPts(fx, my, 64, 40, 40).filter(([, y]) => y >= my - 0.01), () => p.poly(rrect(fx - 66, my - 2, fx + 66, my + 12, 3), WHITE, 0));
  p.ell(fx, my, 64, 40, null, 6, 0, 180); p.stroke([[fx - 64, my], [fx + 64, my]], 6);
  local(p, fx + 50, my + 20, 0.5 + (ph ? 0.1 : -0.1), () => p.ell(0, 0, 20, 28, "#ff6f86", 5));   // the tongue out of the corner (concentrating!)
  for (const sd of [-1, 1]) glow(p, fx + sd * 110, fy + 50, 40, "#ff8ab0", 0.6);
  // effort: little sweat drop (cap)
  if (cap) local(p, cx - rx * 0.6, cy - ry * 0.75, -0.3, () => p.poly([[0, -26], [14, 4], [0, 18], [-14, 4]], "#bfe8ff", 4));
  p.ol = olS;
};
const MOUTH_C = "#5a1424";
