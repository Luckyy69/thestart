// OWNER: cast. BEAN for "Bubble Pop" (NEW drawing, the channel's BEAN: bean head, messy brown hair + cowlick, red nose,
// royal-blue STRIPED tee). Library (shots 1 + 3): SEATED on a wooden school chair behind the reading table, his
// INTERLACED hands pushed toward the lens (the clasp is drawn so the knuckle row lands on story KNUCKLE_L: cast.ts
// passes the bean-unit target). Clasp views: "palms" (windup / crack: palms out, fingertips curling over the top) and
// "knuckles" (backs to the lens: a row of 8 knuckle bumps, the lens target). THE MEME (peak only): two HUGE glassy
// BUBBLE eyes bulging out of his head, a perfect round "O" mouth, cheeks puffed, hair BLOWN STRAIGHT BACK by his own
// pop (swept streaks + wind lines), the clasp mid-POP (burst bubbles + pop lines). Two drawings (buzz). Shot 6: the
// front row of the theatre, seen from BEHIND (back of the head, clapping overhead), then turns round (3/4 -> front) for
// the tag crack with the same smug face.
// Coordinates: "bean units" (1 unit = SU * BEAN_SC m), soles y 975, body centre x 300; cast.ts sets the transform.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, ellPts, rgba, rrect, limb, glow, local, starPts, SH_SKIN, SH_HAIR, HAND_WRIST, drawHand, HandK, FaceS, face, mixP, lerp, tapered } from "./cast_kit";

export const SKIN_B = "#ffdcc0";
const HAIR = "#6a3b22", TEE = "#2f6dff", TEE_DK = "#1f45b0", STRIPE = "#bfe0ff", SHORTS = "#ffa53a", SHORTS_DK = "#d0782a";
const WOOD = "#b8763a", WOOD_DK = "#7a4a22";
/** body landmarks (bean units) */
export const B_HEAD: P2 = [300, 139];
export const B_A = 118;
const B_BODY: P2 = [300, 428], RX = 116, RY = 148;
export const SH_R: P2 = [208, 302], SH_L: P2 = [392, 302];

export type ClaspV = "palms" | "knuckles";
/** arms: either two free hands (rest / reaching) or the interlaced clasp at `k` */
export type BeanArms =
  | { kind: "free"; el: [P2, P2]; wr: [P2, P2]; hand: [HandK, HandK]; ang: [number, number] }
  | { kind: "clasp"; k: P2; view: ClaspV; el: [P2, P2]; size: number; pop?: number }
  | { kind: "clap"; up: number; shut: number }; // (back view) hands overhead, shut = palms together
export type BeanS = {
  face: FaceS; lid: number; tilt: number; light: number; arms: BeanArms;
  /** head offset (lean) in bean units */ lean?: P2;
  meme?: boolean; buzz?: number;
  /** 0 = front, 1 = 3/4 (face turned over the shoulder), 2 = BACK view */ view?: 0 | 1 | 2;
  chair?: boolean;
};

// ---------------- pieces ----------------
const chair = (p: Pen, light: number) => {
  // the wooden school chair: back posts + top rail behind his shoulders, the seat + legs under him
  for (const s of [-1, 1]) { const x = 300 + s * 132; p.gradFill(rrect(x - 16, 300, x + 16, 975, 8), WOOD, WOOD_DK, light, 0.3); p.poly(rrect(x - 16, 300, x + 16, 975, 8), null, 5); }
  const rail = rrect(150, 300, 450, 352, 16);
  p.gradFill(rail, WOOD, WOOD_DK, light, 0.3); p.poly(rail, null, 5);
  p.stroke([[170, 314], [430, 314]], 5, rgba(WHITE, 0.35));
  const seat = rrect(140, 620, 460, 660, 12);
  p.gradFill(seat, WOOD, WOOD_DK, light, 0.3); p.poly(seat, null, 5);
  for (const s of [-1, 1]) p.poly(rrect(300 + s * 120 - 13, 660, 300 + s * 120 + 13, 975, 6), WOOD_DK, 4.5);
};
const legsSeated = (p: Pen, s: BeanS) => {
  const a = B_A;
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 52, 610], knee: P2 = [300 + sd * 70, 700], foot: P2 = [300 + sd * 76, 940];
    limb(p, [hip, knee, foot], SKIN_B, 0.4 * a, 5);
    p.ell(foot[0] + sd * 10, 950, 0.42 * a, 0.18 * a, "#f4f4f8", 5);
    p.ell(foot[0] + sd * 10, 942, 0.42 * a, 0.07 * a, "#e84a4a", 0);
  }
  const sp: P2[] = [[300 - 1.02 * a, 556], [300 + 1.02 * a, 556], [300 + 1.12 * a, 690], [300 + 0.14 * a, 702], [300, 664], [300 - 0.14 * a, 702], [300 - 1.12 * a, 690]];
  p.gradFill(sp, SHORTS, SHORTS_DK, s.light, 0.3); p.poly(sp, null, 5);
};
const torso = (p: Pen, s: BeanS, back = false) => {
  const c = B_BODY, pts = blobPts(c[0], c[1], { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 26 }, 60);
  p.shadedFill(pts, TEE, TEE_DK, s.light, RX, 0.4);
  p.clip(pts, () => {
    for (let i = 0; i < 5; i++) { const y = c[1] - 0.62 * RY + i * 0.34 * RY; p.poly(rrect(c[0] - 2 * RX, y, c[0] + 2 * RX, y + 0.13 * RY, 2), rgba(STRIPE, 0.85), 0); }
    if (!back) p.ell(c[0], c[1] - RY * 1.0, 0.36 * RX, 0.16 * RY, TEE_DK, 4);
    else p.stroke([[c[0], c[1] - RY], [c[0], c[1] + RY]], 3, rgba(INK, 0.15));
    p.poly([[c[0] - 2 * RX, c[1] + 0.86 * RY], [c[0] + 2 * RX, c[1] + 0.86 * RY], [c[0] + 2 * RX, c[1] + 2 * RY], [c[0] - 2 * RX, c[1] + 2 * RY]], rgba(INK, 0.12), 0);
  });
  p.inkRing(pts, 5, thickAngle(s.light), 0.4);
};
/** messy bean hair: the cap + 3 stray tufts + the cowlick (shift = 3/4 turn) */
const hairFront = (p: Pen, a: number, light: number, shift: number) => {
  const col = HAIR, hd = mul(col, SH_HAIR), sx = shift * a * 0.45;
  const cap: P2[] = [...thru([-0.99 * a, -0.05 * a], [-0.78 * a, -0.86 * a], [0.02 * a, -1.02 * a], 10), ...thru([0.02 * a, -1.02 * a], [0.78 * a, -0.86 * a], [0.99 * a, -0.1 * a], 10).slice(1),
    ...thru([0.99 * a, -0.1 * a], [0.85 * a, -0.45 * a], [0.55 * a + sx, -0.5 * a], 6).slice(1), [0.38 * a + sx, -0.36 * a], [0.3 * a + sx, -0.46 * a],
    ...thru([0.3 * a + sx, -0.46 * a], [0.05 * a + sx, -0.3 * a], [-0.2 * a + sx, -0.42 * a], 8).slice(1), [-0.3 * a + sx, -0.3 * a], [-0.45 * a + sx, -0.44 * a],
    ...thru([-0.45 * a + sx, -0.44 * a], [-0.8 * a, -0.3 * a], [-0.99 * a, -0.05 * a], 6).slice(1)];
  p.gradFill(cap, col, hd, light, 0.3); p.poly(cap, null, 5);
  p.stroke(thru([0.12 * a, -0.9 * a], [0.42 * a, -0.82 * a], [0.66 * a, -0.6 * a], 6), 0.05 * a, rgba(WHITE, 0.5));
  for (const [x0, y0, x1, y1] of [[-0.62, -0.84, -0.86, -1.02], [0.58, -0.86, 0.86, -0.98]] as const) { const tf = thru([x0 * a, y0 * a], [(x0 + x1) / 2 * a, (y0 + y1) / 2 * a - 0.08 * a], [x1 * a, y1 * a], 6); p.stroke(tf, 0.1 * a + 10, INK); p.stroke(tf, 0.1 * a, col); }
  const cw = thru([-0.08 * a, -0.98 * a], [-0.22 * a, -1.28 * a], [0.22 * a, -1.36 * a], 8); p.stroke(cw, 0.13 * a + 10, INK); p.stroke(cw, 0.13 * a, col);
};
/** the back of his head: all hair, the cowlick swirl on the crown, ears either side */
const hairBack = (p: Pen, a: number, light: number) => {
  const hp = blobPts(0, 0, headBlob(23, a, 0));
  p.gradFill(hp, HAIR, mul(HAIR, SH_HAIR), light, 0.3); p.inkRing(hp, 5.5, thickAngle(light), 0.4);
  p.clip(hp, () => {
    p.poly([[-1.2 * a, 0.62 * a], [1.2 * a, 0.62 * a], [1.2 * a, 1.2 * a], [-1.2 * a, 1.2 * a]], SKIN_B, 0); // the nape
    for (let i = 0; i < 7; i++) { const x = (-0.75 + i * 0.25) * a; p.stroke(thru([x, 0.66 * a], [x + 0.06 * a, 0.56 * a], [x + 0.02 * a, 0.48 * a], 5), 0.12 * a, HAIR); }
    p.arc(0.1 * a, -0.5 * a, 0.22 * a, 0.18 * a, 0, 300, 5, rgba(INK, 0.5));
    p.arc(0.1 * a, -0.5 * a, 0.1 * a, 0.08 * a, 0, 300, 4, rgba(INK, 0.5));
    p.stroke(thru([-0.6 * a, -0.6 * a], [-0.3 * a, -0.8 * a], [0.2 * a, -0.86 * a], 6), 0.05 * a, rgba(WHITE, 0.4));
  });
  const cw = thru([0.1 * a, -0.92 * a], [0.0 * a, -1.24 * a], [0.36 * a, -1.3 * a], 8); p.stroke(cw, 0.13 * a + 10, INK); p.stroke(cw, 0.13 * a, HAIR);
};
/** THE MEME hair: blown STRAIGHT BACK by his own pop: long swept streaks streaming up + back off the crown, wind lines */
const blownHair = (p: Pen, a: number, buzz: number) => {
  // wide flowing locks swept UP and BACK (all bending the same way, wavy flicked ends), the forehead bared
  const n = 7;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), bx = (u - 0.5) * 1.6 * a, by = -0.5 * a - 0.38 * a * Math.sin(u * Math.PI);
    const L = a * (1.0 + 0.4 * Math.sin(u * Math.PI) + 0.12 * rnd(5, i)), lean = (u - 0.5) * 0.7, wob = (buzz ? 1 : -1) * 0.07 * a;
    const dir: P2 = [Math.sin(lean), -Math.cos(lean)], nrm: P2 = [-dir[1], dir[0]], w = 0.2 * a;
    const P = (k: number, o: number): P2 => [bx + dir[0] * L * k + nrm[0] * (o + Math.sin(k * 5 + i) * 0.1 * a * k + wob * k * k), by + dir[1] * L * k + nrm[1] * (o + Math.sin(k * 5 + i) * 0.1 * a * k + wob * k * k)];
    const pts: P2[] = [];
    for (let k = 0; k <= 10; k++) pts.push(P(k / 10, -w * (1 - 0.55 * k / 10)));
    pts.push(P(1.08, 0.06 * a)); // the flicked tip
    for (let k = 10; k >= 0; k--) pts.push(P(k / 10, w * (1 - 0.75 * k / 10)));
    p.poly(pts, i % 2 ? HAIR : mul(HAIR, [1.2, 1.12, 1.05]), 5);
    p.stroke([P(0.1, 0), P(0.5, -0.02 * a), P(0.85, 0)], 0.04 * a, rgba(WHITE, 0.4));
  }
  // wind / speed lines streaming up past the head
  for (let i = 0; i < 6; i++) { const x = (-1.3 + i * 0.52) * a + (buzz ? 6 : -6), y0 = -0.95 * a - (i % 2) * 0.35 * a; p.stroke([[x, y0], [x + (x / a) * 0.12 * a, y0 - (0.45 + 0.2 * (i % 3)) * a]], 6, rgba(WHITE, 0.9)); }
};
const head = (p: Pen, s: BeanS, skin: string) => {
  const a = B_A, view = s.view ?? 0, sh = view === 1 ? 0.75 : 0, lt = s.light - s.tilt, ln = s.lean ?? [0, 0];
  const big = s.meme ? 1.1 : 1;
  local(p, B_HEAD[0] + ln[0], B_HEAD[1] + ln[1], s.tilt, () => {
    if (view === 2) { for (const sd of [-1, 1]) p.ell(sd * 0.98 * a, 0.08 * a, 0.16 * a, 0.21 * a, skin, 4.5); hairBack(p, a, lt); return; }
    if (s.meme) blownHair(p, a, s.buzz ?? 0);
    for (const sd of [-1, 1]) if (!(sh > 0.3 && sd > 0)) { p.ell(sd * 0.98 * a, 0.08 * a, 0.16 * a, 0.21 * a, skin, 4.5); p.arc(sd * 0.98 * a, 0.08 * a, 0.07 * a, 0.1 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3, rgba(INK, 0.5)); }
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    if (s.meme) for (const sd of [-1, 1]) { // puffed cheeks bulging past the jaw line
      p.ell(sd * 0.78 * a, 0.42 * a, 0.34 * a, 0.3 * a, skin, 5.5);
    }
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (s.meme) p.clip(hp, () => { glow(p, 0, -0.1 * a, 1.3 * a, "#8af4ff", 0.3); for (const sd of [-1, 1]) glow(p, sd * 0.66 * a, 0.42 * a, 0.36 * a, "#ff5a7a", 0.55); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (s.meme) for (const sd of [-1, 1]) p.arc(sd * 0.72 * a, 0.44 * a, 0.2 * a, 0.16 * a, sd > 0 ? -40 : 140, sd > 0 ? 60 : 240, 4, rgba(INK, 0.55));
    face(p, s.face, a * big, skin, s.lid, { nose: "#ff4a4a", shift: sh });
    if (s.meme) { const band = [...thru([-0.92 * a, -0.42 * a], [0, -1.0 * a], [0.92 * a, -0.42 * a], 12), ...thru([0.92 * a, -0.42 * a], [0, -0.78 * a], [-0.92 * a, -0.42 * a], 12).slice(1)]; p.poly(band, HAIR, 4.5); }
    else hairFront(p, a, lt, sh);
  });
};
// ---------------- arms + the clasp ----------------
/** the interlaced clasp (local: knuckle-row centre 0,0; width ~2*W). palms: palms to the lens; knuckles: backs */
export const clasp = (p: Pen, view: ClaspV, W: number, skin: string, light: number, pop = 0, buzz = 0) => {
  const sk2 = mul(skin, [0.95, 0.86, 0.86]);
  if (view === "knuckles") {
    // two hand backs meeting in the middle, the interlaced fingers wrapping DOWN over the front
    const back = rrect(-W, -0.28 * W, W, 0.72 * W, 0.42 * W);
    p.shadedFill(back, skin, mul(skin, SH_SKIN), light, W, 0.35);
    p.clip(back, () => {
      for (let i = 0; i < 8; i++) { // finger strips, alternating hands (alternate shade)
        const x = -W + (i + 0.5) * (2 * W / 8);
        p.poly(rrect(x - W / 8 + 2, 0.02 * W, x + W / 8 - 2, 0.76 * W, W / 9), i % 2 ? skin : sk2, 3.5);
        p.stroke([[x - W / 14, 0.42 * W], [x + W / 14, 0.42 * W]], 2.5, rgba("#a85a5a", 0.5));
      }
    });
    p.poly(back, null, 5);
    // the knuckle row: 8 shiny bumps (THE lens target)
    for (let i = 0; i < 8; i++) {
      const x = -W + (i + 0.5) * (2 * W / 8), r = W / 8.6 * (1 + 0.25 * pop * ((i + buzz) % 2));
      p.ell(x, -0.04 * W, r, r * 0.86, skin, 4);
      p.arc(x, -0.04 * W, r * 0.62, r * 0.5, 200, 330, 3, rgba("#a85a5a", 0.6));
      p.dot(x - r * 0.3, -0.04 * W - r * 0.35, r * 0.18, rgba(WHITE, 0.8));
    }
    // the two thumbs crossed on top
    if (pop < 0.01) for (const s of [-1, 1]) { const b: P2 = [s * 0.25 * W, -0.22 * W], t2: P2 = [-s * 0.18 * W, -0.52 * W]; tapered(p, b, t2, 0.3 * W + 10, 0.26 * W + 10, INK); tapered(p, b, t2, 0.3 * W, 0.26 * W, s < 0 ? skin : sk2); p.ell(t2[0], t2[1] + 0.04 * W, 0.08 * W, 0.06 * W, "#ffe8ee", 2); }
  } else {
    // palms toward the lens: two palms side by side, fingertips curling over the top, thumbs up the middle
    for (let i = 0; i < 8; i++) { const x = -W * 0.88 + i * (1.76 * W / 7); p.poly(rrect(x - W / 9, -0.5 * W, x + W / 9, -0.02 * W, W / 9), i % 2 ? skin : sk2, 4); p.arc(x, -0.2 * W, W / 14, W / 30, 200, 340, 2.5, rgba("#a85a5a", 0.6)); p.ell(x, -0.42 * W, W / 16, W / 20, "#ffe8ee", 2); }
    for (const s of [-1, 1]) {
      const pm = ellPts(s * 0.5 * W, 0.18 * W, 0.52 * W, 0.56 * W, 36);
      p.shadedFill(pm, skin, mul(skin, SH_SKIN), light, W, 0.35); p.poly(pm, null, 5);
      p.stroke(thru([s * 0.85 * W, 0.12 * W], [s * 0.55 * W, 0.26 * W], [s * 0.2 * W, 0.18 * W], 6), 3, rgba(INK, 0.35));
      p.stroke(thru([s * 0.8 * W, 0.36 * W], [s * 0.5 * W, 0.46 * W], [s * 0.25 * W, 0.4 * W], 6), 3, rgba(INK, 0.3));
    }
    for (const s of [-1, 1]) { const b: P2 = [s * 0.12 * W, 0.5 * W], t2: P2 = [s * 0.1 * W, -0.05 * W]; tapered(p, b, t2, 0.24 * W + 10, 0.2 * W + 10, INK); tapered(p, b, t2, 0.24 * W, 0.2 * W, skin); }
  }
  if (pop > 0.01) { // mid-POP: little bubbles bursting off the knuckle row + pop ticks
    for (let i = 0; i < 6; i++) { const an = rad([-178, -152, -28, -2, 150, 30][i] + buzz * 9), r = W * (1.15 + 0.2 * ((i + buzz) % 2)); const c: P2 = [Math.cos(an) * r, -0.1 * W + Math.sin(an) * r * 0.75]; p.ell(c[0], c[1], W * 0.11 * pop, W * 0.11 * pop, "#e8fdff", 3); p.dot(c[0] - W * 0.03, c[1] - W * 0.04, W * 0.025, WHITE); }
    for (let i = 0; i < 6; i++) { const an = rad([-185, -160, -135, -45, -20, 5][i] - buzz * 6); p.stroke([[Math.cos(an) * W * 1.0, -0.1 * W + Math.sin(an) * W * 0.62], [Math.cos(an) * W * 1.45, -0.1 * W + Math.sin(an) * W * 0.95]], 7, "#ffffff"); }
  }
};
const sleeve = (p: Pen, sh: P2, el: P2) => limb(p, [sh, mixP(sh, el, 0.38)], TEE, 60, 5);
const arms = (p: Pen, s: BeanS, skin: string) => {
  const A = s.arms;
  if (A.kind === "clap") { // back view: forearms up over his head, clapping
    for (const sd of [-1, 1]) {
      const sh: P2 = sd < 0 ? SH_R : SH_L, el: P2 = [300 + sd * 165, 250 - 40 * A.up], wr: P2 = [300 + sd * (A.shut ? 34 : 80), 30 + 60 * (1 - A.up)];
      limb(p, [sh, el, wr], skin, 42, 5); sleeve(p, sh, el);
      local(p, wr[0], wr[1], sd * (A.shut ? 0.5 : 0.25), () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, "open", skin, sd > 0)), 0.34);
    }
    return;
  }
  if (A.kind === "free") {
    for (let i = 0; i < 2; i++) {
      const sh = i ? SH_L : SH_R;
      limb(p, [sh, A.el[i], A.wr[i]], skin, 44, 5); sleeve(p, sh, A.el[i]);
      local(p, A.wr[i][0], A.wr[i][1], A.ang[i], () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand[i], skin, i === 1)), 0.36);
    }
    return;
  }
  // clasp: upper arms out to the elbows, forearms come FORWARD (foreshortened: wider toward the lens) to the clasp sides
  for (let i = 0; i < 2; i++) {
    const sh = i ? SH_L : SH_R, sd = i ? 1 : -1, el = A.el[i], wr: P2 = [A.k[0] + sd * A.size * 0.82, A.k[1] + A.size * 0.42];
    limb(p, [sh, el], skin, 42, 5); sleeve(p, sh, el);
    tapered(p, el, wr, 44 + 10, 66 + 10, INK); tapered(p, el, wr, 44, 66, skin);
  }
  local(p, A.k[0], A.k[1], 0, () => clasp(p, A.view, A.size, skin, s.light, A.pop ?? 0, s.buzz ?? 0));
};

/** draw BEAN (bean units; soles y 975, centre x 300) */
export const drawBean = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  const skin = SKIN_B, back = s.view === 2;
  if (s.chair) chair(p, s.light);
  legsSeated(p, s);
  torso(p, s, back);
  p.poly(rrect(B_HEAD[0] - 0.24 * B_A, B_HEAD[1] + 0.5 * B_A, B_HEAD[0] + 0.24 * B_A, B_BODY[1] - RY + 16, 12), skin, 0);
  if (back) { head(p, s, skin); arms(p, s, skin); }
  else { head(p, s, skin); arms(p, s, skin); }
  if (s.meme) { // books' worth of loose pages + sparkle stars blasting up round him (fx adds the flying books)
    const bz = s.buzz ?? 0;
    for (const [x, y, r] of [[70, 60, 0.4], [520, 90, -0.5], [110, -60, -0.3], [490, -40, 0.6]] as const) local(p, x + bz * 5, y - bz * 6, r + bz * 0.08, () => { const pg = rrect(-34, -44, 34, 44, 4); p.poly(pg, "#fffaf0", 4); for (let i = 0; i < 4; i++) p.stroke([[-22, -24 + i * 15], [22, -24 + i * 15]], 3, rgba(INK, 0.35)); });
    for (const [x, y] of [[40, 230], [560, 240], [300, -110]] as const) p.poly(starPts(x, y + bz * 4, 26, 4, 0.3, bz * 0.4), "#eaffff", 3);
  }
  p.ol = olS;
};
export { lerp };
