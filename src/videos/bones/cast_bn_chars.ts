// OWNER: agent c (cast). The supporting characters of "Bones" (window cards), BUILT agent c: ONE shared cartoon-blob kit (round superellipse
// bodies with ink rims, the cute eyes of cast_bn_eye, SHORT stubby sleeved arms ending in round MITTEN hands: no fingers at all, so no hand
// can ever read as a gesture). Every hand is OPEN (a mitten), a WAVE (an open mitten at shoulder height), a CLAP (open mittens at chest
// height), a GRIP (the "10" badge, a fork, a carried brick, a coffee mug, the chief's clipboard: all at CHEST height or above) or a REST in
// front of the chest; hands travel on smooth paths at chest height or above; arms are clamped SHORT (<= ARM_L) and always bent. Nothing
// stick-shaped below the chest; no bone shapes on any body; nobody behind anyone's hips; faces never covered. Generic cartoon characters.
//   THE BONE BUDDY "buddy" (shots 1 + 4 at buddySoles, BUDDY_SC, BEHIND THE PLANTER (props' sandstone box hides everything below the chest):
//     a cute kids'-sticker kid skeleton: a big ROUND bone-white skull-head (soft cheekbone shading only), BIG CUTE CARTOON EYES (white, dark
//     irises, big shines, simple lids: NEVER sockets), a tiny nose dot, rosy cheeks, a wide happy smile, a plain curve or an open D (never a
//     grimace, never a jaw gap); a LONG-SLEEVED orange T-shirt (a white star print) with sleeves to the wrists + round bone-white MITTENS (NO
//     arm bones, ribs, collarbones, spine or pelvis). buddyAt: THE WAVE (its RIGHT mitten at shoulder height, loop-safe wag), the hop on
//     "younger", the eep-hands in front of its chest, the claps on "thirty", the "10" BADGE held up in BOTH mittens at chest height (settled ON
//     544, wiggles 590-612, poofs 626-634), its look at BEAN in THE MEME (it beams proudly back at him).
//   THE CREW (shot 2; crewAt + crewBlinkAt + munchAt / buildAt + body biteBrickAt / layBrickAt): CREW_SC, ROUND + WIDE blobs (as wide as they
//     are tall + the hat: never capsules), big cute eyes, stubby sleeve-less nub arms with mittens, two little feet. Each worker SCOOTS along
//     the wall front to stand BESIDE the brick it works on (never in front of it: the bite / lay always reads), stations computed from the
//     story slots (see stations below), quick happy waddles between events (never through each other: >= one body width apart):
//     - MUNCHERS "m0" / "m1" (purple-blue, a tiny white chef BIB + a little chef hat, a SHORT silver FORK in the RIGHT mitten held at chest
//       height tines UP): ON each bite the fork tips go ONTO the bitten brick (body biteBrickAt), the body leans in, the cheeks PUFF round + a
//       closed-mouth chew (never a tongue, never a wedge mouth); crumbs are fx's.
//     - BUILDERS "b0" / "b1" (orange, a yellow HARD HAT, a lime hi-vis VEST with a short TROWEL tucked in its chest pocket): a fresh WHITE brick
//       forms on the brick-side mitten at chest height (osteoblasts MAKE bone: it scales in with a gleam, b-10..b-6), is lifted on that palm to
//       its slot (body layBrickAt) and set down ON the lay frame (the brick hands over to body on that frame at that spot), then a proud little
//       pat-pat with the mitten. High courses: a happy tiptoe hop so the mitten still reaches.
//     - pop (each springs up out of the floor 151-164), hello (an open-mitten wave at shoulder height 156-170), mug (288-366: a COFFEE MUG in
//       the free mitten at chest height, sipping FROM BELOW between events), stretch (330-346: both mittens up at shoulder height, eyes shut
//       happy, never a yawn).
//   THE CHIEFS (shot 3; chiefAt + chiefBlinkAt; chiefSoles): "cm" the muncher chief (a TALL chef hat, a big-but-SHORT silver fork held UPRIGHT
//     at chest height, raised up at shoulder height on the cheer) screen-left of THE PLAN board; "cb" the builder chief (a hard hat with a
//     white stripe + a CLIPBOARD (squiggles only, no words) held at chest height) between the board + THE YEARS COUNTER. squint (the floodlight
//     clunks on: a happy scrunch), present (an open mitten toward the board at chest height 403-425), look (at the board / "cb" at the
//     counter), cheer + hop (both mittens up at shoulder height 466-491).
import { Pen, INK, mul } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, FPS, BN_PAL, BUDDY_SC, CREW_SC, BRICK_W, BRICK_H, buddySoles, munchSoles, buildSoles, chiefSoles, buddyAt, crewAt, munchAt, buildAt,
  chiefAt, buddyBlinkAt, crewBlinkAt, chiefBlinkAt, cycSin, MUNCH_BITES, BUILD_LAYS, oldBrickPt, newBrickPt, lidEnv,
} from "./story";
import { CamB, Card, cardOf, worldU, unitW } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp } from "./cast_kit";
import { UM, BEAN_SC } from "./cast_rl_limb";
import { windowed, BB, fkey, sm, camOf, F } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_bn_eye";
import { drawBadge, drawSparkle } from "./glyph";

const LT = -2.3;
type E2 = Omit<EyeO, "sd" | "skin">;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** figure metres (x right, y UP from the soles) -> card units */
const mU = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const lerpP = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** a superellipse blob (flatter top / rounder bottom), card units */
const roundPts = (cx: number, cy: number, a: number, b: number, rot = 0, n = 72): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? 2.5 : 2.2);
    const x = a * Math.sign(c) * Math.abs(c) ** e, y = b * Math.sign(s) * Math.abs(s) ** e;
    o.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return o;
};

// ======================================================================================================================
// THE SHARED BITS: mitten hands, stubby sleeve arms, held things
// ======================================================================================================================
/** a round MITTEN (no fingers): centre c, radius r, angle an (0 = the mitten points UP), the thumb bump on side ts (-1 screen-left / +1) */
const mitten = (p: Pen, c: P2, r: number, an: number, col: string, ts: number) => {
  local(p, c[0], c[1], an, () => {
    if (ts === 0) {
      // qa fix (A1/B7): an OPEN flat PALM facing the lens (fingers together: a rounded paddle, a soft palm pad, two short finger creases;
      // NO thumb bump, no single protrusion)
      p.poly(roundPts(0, -0.08 * r, 0.84 * r, 1.04 * r), col, 4.6);
      p.ell(0, 0.24 * r, 0.5 * r, 0.42 * r, rgba(WHITE, 0.3), 0);
      for (const x of [-0.26, 0.26]) p.stroke([[x * r, -1.0 * r], [x * r, -0.56 * r]], 2.6, rgba(INK, 0.45));
      p.ell(-0.36 * r, -0.5 * r, 0.16 * r, 0.12 * r, rgba(WHITE, 0.5), 0);
      return;
    }
    p.ell(ts * 0.78 * r, 0.15 * r, 0.42 * r, 0.5 * r, col, 4.2, 0, 360, ts * 0.5);
    p.ell(0, -0.05 * r, 0.86 * r, r, col, 4.6);
    p.ell(-0.3 * r, -0.4 * r, 0.22 * r, 0.16 * r, rgba(WHITE, 0.55), 0);
  });
};
/** a stubby SLEEVED arm: shoulder S -> wrist W (a soft bend, never straight), width w, cloth col, a cuff band (cuff) at the wrist */
const stubArm = (p: Pen, S: P2, W: P2, w: number, col: string, dk: string, bend: number, cuff?: string) => {
  const m = lerpP(S, W, 0.5), d: P2 = [W[0] - S[0], W[1] - S[1]], L = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / L, d[0] / L];
  const k: P2 = [m[0] + n[0] * bend * L * 0.22, m[1] + n[1] * bend * L * 0.22], pts = thru(S, k, W, 10);
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  p.stroke(pts, w + 9, INK); p.stroke(pts, w, col);
  p.stroke(pts.slice(2).map(([x, y]) => [x + 2, y + w * 0.28] as P2), w * 0.3, rgba(dk, 0.45));
  if (cuff) { const c0 = lerpP(S, W, 0.82); p.stroke([c0, W], w + 9, INK); p.stroke([c0, W], w + 2, cuff); }
};
/** clamp a hand target to within L of the shoulder (the arm never stretches) */
const reach = (S: P2, T: P2, L: number): P2 => { const d = dist(S, T); return d <= L ? T : lerpP(S, T, L / d); };
/** THE BRICK (one design with body's: a rounded cream block, round honey pores, chunky ink); centre c, width w (card units), k scale */
const drawBrick = (p: Pen, c: P2, w: number, k = 1, tilt = 0) => {
  if (k < 0.02) return;
  local(p, c[0], c[1], tilt, () => {
    const h = w * (BRICK_H / BRICK_W);
    p.poly(rrect(-w / 2, -h / 2, w / 2, h / 2, h * 0.3), BN_PAL.brickNew, 4.4);
    p.poly(rrect(-w / 2, h * 0.12, w / 2, h / 2, h * 0.3), rgba(BN_PAL.brickNewDk, 0.6), 0);
    for (const [x, y, r] of [[-0.28, -0.12, 0.13], [0.05, 0.08, 0.1], [0.3, -0.1, 0.12], [-0.06, -0.22, 0.07]] as [number, number, number][]) p.ell(x * w, y * h * 1.6, r * h, r * h, BN_PAL.pore, 0);
    p.poly(rrect(-w / 2, -h / 2, w / 2, h / 2, h * 0.3), null, 4.4);
    p.stroke([[-w * 0.36, -h * 0.32], [w * 0.1, -h * 0.32]], 3, rgba(WHITE, 0.8));
  }, k);
};
/** a SHORT silver FORK: the handle end in the mitten at g, pointing at angle an (0 = UP), length len (card units); 3 short tines */
const drawFork = (p: Pen, g: P2, an: number, len: number) => {
  local(p, g[0], g[1], an, () => {
    const hw = len * 0.075, tl = len * 0.3, y0 = -len + tl;
    p.poly(rrect(-hw, y0, hw, len * 0.15, hw), BN_PAL.fork, 3.6);
    p.poly(thru([-hw * 2.6, y0 + 2], [0, y0 + hw * 2.4], [hw * 2.6, y0 + 2], 8).concat([[hw * 2.6, y0 - 2], [-hw * 2.6, y0 - 2]]), BN_PAL.fork, 3.6);
    for (const x of [-1, 0, 1]) p.poly(rrect(x * hw * 1.9 - hw * 0.55, -len, x * hw * 1.9 + hw * 0.55, y0, hw * 0.5), BN_PAL.fork, 3.2);
    p.stroke([[-hw * 0.3, len * 0.1], [-hw * 0.3, y0]], 2.4, rgba(WHITE, 0.8));
  });
};
/** a COFFEE MUG: its handle at g (in the mitten), body to the side sd, height h (card units); coffee shows at the top */
const drawMug = (p: Pen, g: P2, sd: number, h: number, tilt = 0) => {
  local(p, g[0], g[1], tilt, () => {
    const w = h * 0.9, cx = sd * (w * 0.62);
    p.arc(cx - sd * w * 0.5, 0, h * 0.2, h * 0.24, sd > 0 ? 90 : 270, sd > 0 ? 270 : 450, h * 0.09 + 7, INK);
    p.arc(cx - sd * w * 0.5, 0, h * 0.2, h * 0.24, sd > 0 ? 90 : 270, sd > 0 ? 270 : 450, h * 0.09, BN_PAL.mug);
    p.poly(rrect(cx - w / 2, -h / 2, cx + w / 2, h / 2, h * 0.14), BN_PAL.mug, 4.2);
    p.poly(rrect(cx - w / 2, h * 0.05, cx + w / 2, h * 0.22, 1), rgba(BN_PAL.badge30, 0.8), 0);
    p.poly(rrect(cx - w / 2, -h / 2, cx + w / 2, h / 2, h * 0.14), null, 4.2);
    p.ell(cx, -h / 2, w / 2, h * 0.1, BN_PAL.coffee, 3.4);
    p.stroke([[cx - w * 0.3, -h * 0.3], [cx - w * 0.3, h * 0.3]], 3, rgba(WHITE, 0.7));
  });
};
/** the CLIPBOARD (squiggles only, NO words): its grip at the top clip g, w x h */
const drawClipboard = (p: Pen, g: P2, w: number, h: number, tilt: number) => {
  local(p, g[0], g[1], tilt, () => {
    p.poly(rrect(-w / 2, 0, w / 2, h, w * 0.06), BN_PAL.plank, 4.2);
    p.poly(rrect(-w * 0.42, h * 0.08, w * 0.42, h * 0.94, 2), WHITE, 3);
    for (let i = 0; i < 5; i++) { const y = h * (0.22 + i * 0.14), q: P2[] = []; for (let j = 0; j <= 8; j++) q.push([-w * 0.32 + j * w * 0.08, y + 2.5 * Math.sin(j * 1.9 + i)]); p.stroke(q, 3, rgba("#5a6a8a", 0.8)); }
    p.poly(rrect(-w * 0.16, -h * 0.05, w * 0.16, h * 0.07, 3), BN_PAL.fork, 3.4);
  });
};

// ======================================================================================================================
// THE BONE BUDDY (figure metres: world = fig x BUDDY_SC)
// ======================================================================================================================
const BD_HY = 1.06 / BUDDY_SC, BD_HR = 0.19 / BUDDY_SC, BD_SH_Y = 0.995, BD_SH_X = 0.2, BD_ARM = 0.27, BD_MIT = 0.062;
/** qa fix (B3): THE "10" BADGE radius (figure metres; digits 1.08 r: >= 6 % of the frame in C4meme) + the proud tiptoe rise while held */
const BD_BADGE_R = 0.18, BD_RISE = 0.14;
type BuddyS = { hop: number; tilt: number; hdx: number; R: P2; L: P2; anR: number; anL: number; eyes: E2; m: number; blush: number; badge: number; bw: number; bc: P2 };
const buddyHC = (s: BuddyS): P2 => mU(s.hdx, BD_HY + s.hop);
/** the skull-head outline (card units): a big round dome, the cheeks a touch narrower (a soft sticker skull, no jaw) */
const skullPts = (c: P2, r: number): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < 64; i++) {
    const t = (i / 64) * Math.PI * 2, s = Math.sin(t), x = Math.cos(t) * r * 1.04 * (s > 0 ? 1 - 0.13 * s * s : 1), y = s * r * (s > 0 ? 0.94 : 1);
    o.push([c[0] + x, c[1] + y]);
  }
  return o;
};
const drawBuddy = (p: Pen, s: BuddyS) => {
  const olS = p.ol; p.ol = 5;
  const T = (x: number, y: number) => mU(x, y + s.hop);
  // THE SHIRT (long-sleeved orange tee: a rounded torso below the head, tucked behind the planter)
  const sh: P2[] = [...thru(T(-0.25, 0.45), T(-0.27, 0.8), T(-0.215, 1.03), 8), ...thru(T(-0.2, 1.05), T(0, 1.11), T(0.2, 1.05), 10), ...thru(T(0.215, 1.03), T(0.27, 0.8), T(0.25, 0.45), 8)];
  p.shadedFill(sh, BN_PAL.buddyShirt, BN_PAL.buddyShirtDk, LT, 0.27 * UM, 0.4);
  p.clip(sh, () => {
    // the white star print (a friendly 5-point star, no bones)
    const c = T(0.06, 0.86), r = 0.06 * UM, st: P2[] = [];
    for (let j = 0; j < 10; j++) { const b = (j / 10) * Math.PI * 2 - Math.PI / 2, rr = j % 2 ? r * 0.45 : r; st.push([c[0] + Math.cos(b) * rr, c[1] + Math.sin(b) * rr]); }
    p.poly(st, WHITE, 3.4);
    p.stroke(thru(T(-0.24, 0.9), T(-0.2, 1.0), T(-0.12, 1.06), 8), 7, rgba("#ffd0a0", 0.4));
  });
  p.poly(sh, null, 5);
  // the collar band
  p.poly([...thru(T(-0.1, 1.07), T(0, 1.03), T(0.1, 1.07), 8), ...thru(T(0.12, 1.1), T(0, 1.06), T(-0.12, 1.1), 8)], BN_PAL.buddyShirtDk, 3.4);
  // THE HEAD
  const hc = buddyHC(s), a = BD_HR * UM;
  local(p, hc[0], hc[1], s.tilt, () => {
    const hp = skullPts([0, 0], a);
    p.shadedFill(hp, BN_PAL.boneWhite, BN_PAL.boneShade, LT, a, 0.35);
    p.clip(hp, () => {
      // soft cheekbone shading + a cranium highlight (no sockets, no seams)
      for (const sd of [-1, 1]) p.ell(sd * 0.72 * a, 0.42 * a, 0.3 * a, 0.2 * a, rgba(BN_PAL.boneShade, 0.45), 0);
      p.ell(-0.32 * a, -0.6 * a, 0.3 * a, 0.16 * a, rgba(WHITE, 0.7), 0, 0, 360, -0.4);
    });
    p.inkRing(hp, 5.4, 7, 0.4);
    // rosy cheeks
    for (const sd of [-1, 1]) p.ell(sd * 0.62 * a, 0.36 * a, 0.17 * a, 0.1 * a, rgba(BN_PAL.cheek, 0.4 + 0.3 * s.blush), 0);
    // BIG CUTE EYES
    const es = (0.33 * a) / 26;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.37 * a, -0.04 * a, 0, () => cuteEye(p, 0, 0, { ...s.eyes, sd, skin: BN_PAL.boneWhite, iris: "#3a2a4a" }), es);
    // the tiny nose DOT (never a hole)
    p.ell(0, 0.22 * a, 0.06 * a, 0.045 * a, rgba("#c8a8a0", 0.9), 2.6);
    // THE SMILE: a wide happy curve; m 0 a closed curve, m 1 a happy open grin (dark plum, a white top band, no tongue)
    const mw = 0.34 * a, my = 0.46 * a, m = cl01(s.m);
    const top = thru([-mw, my - 0.05 * a], [0, my + 0.1 * a], [mw, my - 0.05 * a], 14), bot = thru([mw, my - 0.05 * a], [0, my + (0.1 + 0.2 * m) * a], [-mw, my - 0.05 * a], 14);
    if (m > 0.05) {
      // a happy open D smile (dark plum, a small white top-teeth band, NO tongue, no tooth grid)
      const sh2 = [...top, ...bot];
      p.poly(sh2, "#5a1e2a", 0);
      p.clip(sh2, () => { p.poly(thru([-mw, my - 0.1 * a], [0, my + 0.06 * a], [mw, my - 0.1 * a], 12).concat(thru([mw, my - 0.0 * a], [0, my + 0.14 * a], [-mw, my - 0.0 * a], 12)), WHITE, 0); });
      p.poly(sh2, null, 4.2);
    } else {
      // closed: a plain soft happy curve (no tooth ticks: they read as a stitched mouth)
      p.stroke(top, 5.5, INK);
    }
    for (const sd of [-1, 1]) p.arc(sd * (mw + 0.03 * a), my - 0.07 * a, 0.05 * a, 0.06 * a, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3.2);
  });
  // THE ARMS (long orange sleeves to the wrist + a darker cuff) + MITTENS; the "10" badge between the mittens when held
  const shR = T(-BD_SH_X, BD_SH_Y), shL = T(BD_SH_X, BD_SH_Y), w = 0.085 * UM;
  stubArm(p, shR, s.R, w, BN_PAL.buddyShirt, BN_PAL.buddyShirtDk, 0.6, BN_PAL.buddyShirtDk);
  stubArm(p, shL, s.L, w, BN_PAL.buddyShirt, BN_PAL.buddyShirtDk, -0.6, BN_PAL.buddyShirtDk);
  if (s.badge > 0.02) local(p, s.bc[0], s.bc[1], s.bw, () => drawBadge(p.g, "10", 0, 0, BD_BADGE_R * UM, BN_PAL.badge10, undefined, 1, 1.12), s.badge);
  // qa fix (B7): OPEN flat palms (fingers together, no thumb bump, never a ball)
  mitten(p, s.R, BD_MIT * UM, s.anR, BN_PAL.boneWhite, 0);
  mitten(p, s.L, BD_MIT * UM, s.anL, BN_PAL.boneWhite, 0);
  p.ol = olS;
};
type BPlan = { s: BuddyS; K: Card };
const buddyPlan = (id: number, t: number, C: V3): BPlan => {
  const f = t * FPS, R = buddyAt(id, t), K = cardOf(buddySoles(id, t), BEAN_SC * BUDDY_SC, C);
  const br = cycSin(f, 1, 0.3);
  const hold = id === 4 ? k1(f, [[528, 0], [538, 1], [634, 1], [644, 0]]) : 0;
  const hop = 0.045 * R.hop + 0.004 * br + (id === 4 ? 0.012 * R.clap * Math.abs(Math.sin(((f - 505) / 6) * Math.PI)) : 0) + BD_RISE * hold;
  const T = (x: number, y: number) => mU(x, y + hop);
  const shR = T(-BD_SH_X, BD_SH_Y), shL = T(BD_SH_X, BD_SH_Y), Lr = BD_ARM * UM;
  // REST: the "eep" mittens in front of the chest (a happy little hold, chest height)
  let Rh = T(-0.12, 0.88), Lh = T(0.12, 0.88), anR = 0.5, anL = -0.5;
  // THE WAVE (its RIGHT mitten up at shoulder height, rocking side to side: loop-safe wag)
  if (R.wave > 0.001) {
    const wg = R.wag;
    // qa fix (B7): a SHORT bent arm (reach ~0.78 of the arm), the open palm beside the cheek at shoulder height, rocking by angle
    Rh = lerpP(Rh, T(-0.35 + 0.012 * wg, 1.12 - 0.006 * Math.abs(wg)), R.wave); anR = lerp(anR, -0.25 + 0.35 * wg, R.wave);
    Lh = lerpP(Lh, T(0.1, 0.9), R.wave * 0.5);
  }
  // THE CLAP (open mittens meeting at chest height: two drawings apart / together, eased)
  if (R.clap > 0.001) {
    const ap = 0.5 - 0.5 * Math.cos(((f - 505) / 6) * Math.PI * 2);
    Rh = lerpP(Rh, T(-0.035 - 0.08 * ap, 0.95), R.clap); Lh = lerpP(Lh, T(0.035 + 0.08 * ap, 0.95), R.clap); anR = lerp(anR, 1.25, R.clap); anL = lerp(anL, -1.25, R.clap);
  }
  // THE "10" BADGE (qa fix B3): BIG, held up just under the chin (its top clear of the face), both open palms on its LOWER rim (the digits
  // stay clear); the buddy rises on tiptoe (BD_RISE) so the planter never hides it (in place 528-538, settles ON 544, wiggles, poofs)
  const bw = 0.16 * R.badgeWag, bR = BD_BADGE_R * UM, bc = T(0, 0.865 + 0.004 * Math.sin(bw * 3));
  if (hold > 0.001) {
    const ga = 0.85, cR: P2 = [bc[0] - bR * Math.cos(ga - bw), bc[1] + bR * Math.sin(ga - bw)], cL: P2 = [bc[0] + bR * Math.cos(ga + bw), bc[1] + bR * Math.sin(ga + bw)];
    Rh = lerpP(Rh, cR, hold); Lh = lerpP(Lh, cL, hold); anR = lerp(anR, 0.75 + bw, hold); anL = lerp(anL, -0.75 + bw, hold);
  }
  Rh = reach(shR, Rh, Lr); Lh = reach(shL, Lh, Lr);
  // ---- the face ----
  const lk = R.look, bl = buddyBlinkAt(t);
  const look: P2 = [lerp(0, 0.75, -lk), lerp(0, 0.15, -lk)];
  const happy = Math.max(R.hop, R.clap, R.badge > 0.5 ? 0.6 : 0, -lk);
  const eyes: E2 = { lid: bl, bot: (0.12 + 0.25 * happy) * (1 - bl), look, wide: 0.1 * R.hop };
  const s: BuddyS = { hop, tilt: 0.05 * Math.sin(f * 0.12) * R.wave * 0.5 - 0.06 * lk + 0.08 * R.hop * 0, hdx: 0.012 * R.wag * R.wave - 0.015 * lk, R: Rh, L: Lh, anR, anL, eyes, m: Math.max(R.hop, R.clap, 0.6 * R.wave, -lk * 0.7, R.badge * 0.8), blush: happy, badge: R.badge, bw, bc };
  return { s, K };
};

// ======================================================================================================================
// THE CREW + THE CHIEFS (figure metres: world = fig x CREW_SC)
// ======================================================================================================================
const W2F = 1 / CREW_SC;
/** the blob (world metres): centre height, half width, half height; shoulders; the arm reach; the mitten radius */
const CB_Y = 0.34 * W2F, CB_RX = 0.3 * W2F, CB_RY = 0.32 * W2F, CB_SH_Y = 0.36 * W2F, CB_SH_X = 0.25 * W2F, CB_ARM = 0.17 * W2F, CB_MIT = 0.055 * W2F;
const CB_EYE_Y = 0.5 * W2F, CB_MOUTH_Y = 0.4 * W2F;
type CrewKind = "m" | "b" | "cm" | "cb";
type CrewS = {
  kind: CrewKind; pop: number; sq: number; hop: number; lean: number;
  R: P2; L: P2; anR: number; anL: number;
  eyes: E2; m: "smile" | "chew" | "grin" | "o" | "proud"; cheeks: number; blush: number; fdx: number;
  fork?: { an: number; len: number; h?: "R" | "L" }; mug?: { tilt: number; h: "R" | "L" }; brick?: { c: P2; k: number }; clip?: number; gleam?: number; openR?: boolean; openL?: boolean;
};
const crewT = (s: CrewS) => (x: number, y: number): P2 => {
  const sx = 1 + 0.4 * s.sq, sy = 1 - s.sq, q = mU(x * sx, y * sy + s.hop);
  const c = mU(0, 0), an = s.lean, dx = q[0] - c[0], dy = q[1] - c[1];
  const P: P2 = [c[0] + dx * Math.cos(an) - dy * Math.sin(an), c[1] + dx * Math.sin(an) + dy * Math.cos(an)];
  return [300 + (P[0] - 300) * s.pop, 975 + (P[1] - 975) * s.pop];
};
const COLS: Record<CrewKind, [string, string]> = { m: [BN_PAL.muncher, BN_PAL.muncherDk], cm: [BN_PAL.muncher, BN_PAL.muncherDk], b: [BN_PAL.builder, BN_PAL.builderDk], cb: [BN_PAL.builder, BN_PAL.builderDk] };
const drawCrew = (p: Pen, s: CrewS) => {
  if (s.pop < 0.02) return;
  const olS = p.ol; p.ol = 5;
  const T = crewT(s), [col, dk] = COLS[s.kind], u = UM * s.pop;
  const muncher = s.kind === "m" || s.kind === "cm";
  // little feet
  for (const sd of [-1, 1]) { const c = T(sd * 0.12 * W2F, 0.03 * W2F); p.ell(c[0], c[1], 0.075 * W2F * u, 0.04 * W2F * u, dk, 4.2); }
  // THE BODY
  const c = T(0, CB_Y), body = roundPts(c[0], c[1], CB_RX * u * (1 + 0.4 * s.sq), CB_RY * u * (1 - s.sq), s.lean);
  p.shadedFill(body, col, dk, LT, CB_RX * u, 0.4);
  p.clip(body, () => {
    if (muncher) {
      // the tiny white CHEF BIB (a rounded apron on the lower front, a neck tie line)
      const b0 = T(0, 0.27 * W2F);
      p.poly(roundPts(b0[0], b0[1] + 0.06 * W2F * u, 0.14 * W2F * u, 0.13 * W2F * u, s.lean), BN_PAL.bib, 3.6);
      p.stroke([T(-0.13 * W2F, 0.36 * W2F), T(0, 0.33 * W2F), T(0.13 * W2F, 0.36 * W2F)], 3, rgba(INK, 0.4));
    } else {
      // the lime hi-vis VEST (two front panels + two silver reflective stripes) + a trowel in the chest pocket
      const v: P2[] = [T(-0.4 * W2F, 0.36 * W2F), T(-0.06 * W2F, 0.36 * W2F), T(-0.03 * W2F, 0.0), T(-0.4 * W2F, 0.0)];
      const v2: P2[] = [T(0.06 * W2F, 0.36 * W2F), T(0.4 * W2F, 0.36 * W2F), T(0.4 * W2F, 0.0), T(0.03 * W2F, 0.0)];
      for (const q of [v, v2]) p.poly(q, BN_PAL.vest, 3.4);
      for (const y of [0.13, 0.22]) { p.stroke([T(-0.4 * W2F, y * W2F), T(-0.05 * W2F, y * W2F)], 0.025 * W2F * u, "#e8ecf4"); p.stroke([T(0.05 * W2F, y * W2F), T(0.4 * W2F, y * W2F)], 0.025 * W2F * u, "#e8ecf4"); }
      if (s.kind === "b") { // the TROWEL tucked in the pocket (a short wooden grip + the top of the blade)
        const g = T(0.17 * W2F, 0.33 * W2F);
        p.poly(rrect(g[0] - 0.012 * W2F * u, g[1] - 0.08 * W2F * u, g[0] + 0.012 * W2F * u, g[1], 3), BN_PAL.trowelGrip, 3);
        p.poly([T(0.12 * W2F, 0.3 * W2F), T(0.22 * W2F, 0.3 * W2F), T(0.17 * W2F, 0.25 * W2F)], BN_PAL.trowel, 3);
        p.poly(rrect(...T(0.09 * W2F, 0.3 * W2F), ...T(0.25 * W2F, 0.25 * W2F), 3), rgba(mul(BN_PAL.vest, [0.85, 0.85, 0.8]), 1), 3);
      }
    }
    p.stroke(thru(T(-0.26 * W2F, 0.3 * W2F), T(-0.2 * W2F, 0.52 * W2F), T(-0.05 * W2F, 0.6 * W2F), 8), 8, rgba(WHITE, 0.28));
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // THE FACE (eyes, cheeks, mouth)
  const fc = T(s.fdx * W2F, CB_EYE_Y), a = 0.1 * W2F * u;
  local(p, fc[0], fc[1], s.lean, () => {
    const es = (0.55 * a) / 26;
    for (const sd of [-1, 1]) {
      const cr = 0.42 * a * (1 + 0.5 * s.cheeks);
      p.ell(sd * (1.05 + 0.15 * s.cheeks) * a, 1.0 * a, cr, cr * 0.8, s.cheeks > 0.05 ? mul(col, [1.08, 1.05, 1.05]) : rgba(BN_PAL.cheek, 0.35 + 0.3 * s.blush), s.cheeks > 0.05 ? 3.4 * cl01(s.cheeks * 3) : 0);
      if (s.cheeks > 0.05) p.ell(sd * (1.05 + 0.15 * s.cheeks) * a, 1.0 * a, cr * 0.5, cr * 0.32, rgba(BN_PAL.cheek, 0.5), 0);
    }
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.8 * a, 0, 0, () => cuteEye(p, 0, 0, { ...s.eyes, sd, skin: col, iris: "#2a1a3a" }), es);
    const myy = (CB_EYE_Y - CB_MOUTH_Y) * UM * s.pop, mw = 0.5 * a;
    switch (s.m) {
      case "smile": p.stroke(thru([-mw, myy - 0.1 * a], [0, myy + 0.22 * a], [mw, myy - 0.1 * a], 10), 4.6, INK); break;
      case "proud": p.stroke(thru([-mw * 1.1, myy - 0.14 * a], [0, myy + 0.3 * a], [mw * 1.1, myy - 0.14 * a], 10), 5, INK); for (const sd of [-1, 1]) p.arc(sd * mw * 1.2, myy - 0.14 * a, 0.08 * a, 0.1 * a, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break;
      case "chew": { const q: P2[] = []; for (let i = 0; i <= 8; i++) q.push([-mw * 0.6 + i * mw * 0.15, myy + 0.08 * a + 0.06 * a * Math.sin(i * 2.2)]); p.stroke(q, 4.4, INK); break; }
      case "o": p.ell(0, myy + 0.05 * a, 0.13 * a, 0.16 * a, "#5a1e2a", 3.6); break;
      case "grin": {
        const m = [...thru([-mw, myy - 0.1 * a], [0, myy - 0.04 * a], [mw, myy - 0.1 * a], 10), ...thru([mw, myy - 0.1 * a], [0, myy + 0.42 * a], [-mw, myy - 0.1 * a], 12)];
        p.poly(m, "#5a1e2a", 0); p.clip(m, () => p.poly(rrect(-mw, myy - 0.2 * a, mw, myy + 0.03 * a, 2), WHITE, 0)); p.poly(m, null, 4.2); break;
      }
    }
  }, 1);
  // THE HATS
  const ht = T(0.02 * W2F, CB_Y + CB_RY * (1 - s.sq) / (1 - s.sq) - 0.03 * W2F);
  local(p, ht[0], ht[1], s.lean + 0.06, () => {
    if (muncher) {
      // the CHEF HAT: a band + a puffy top (the chief's is TALL)
      const tall = s.kind === "cm" ? 1.9 : 1, w = 0.12 * W2F * u, bh = 0.05 * W2F * u;
      const pf = [-0.7, 0, 0.7].map((x) => [x * w, -bh - 0.07 * W2F * u * tall] as P2);
      if (tall > 1.2) p.poly(rrect(-w * 0.95, -bh - 0.13 * W2F * u * tall, w * 0.95, -bh, 6), BN_PAL.bib, 4.2);
      for (const [x, y] of pf) p.ell(x, y - (tall - 1) * 0.06 * W2F * u, w * 0.62, w * 0.6, BN_PAL.bib, 4.2);
      p.ell(0, -bh - 0.09 * W2F * u * tall - (tall - 1) * 0.04 * W2F * u, w * 0.7, w * 0.62, BN_PAL.bib, 0);
      p.poly(rrect(-w, -bh, w, bh * 0.4, 4), BN_PAL.bib, 4.2);
      p.stroke([[-w * 0.8, -bh * 0.3], [w * 0.8, -bh * 0.3]], 2, rgba(INK, 0.25));
    } else {
      // the HARD HAT: a yellow dome + a brim + a ridge (the chief's with a white stripe)
      const w = 0.17 * W2F * u, h = 0.11 * W2F * u;
      p.poly(thru([-w, 0], [0, -h * 1.9], [w, 0], 16), BN_PAL.hardHat, 4.4);
      p.clip(thru([-w, 0], [0, -h * 1.9], [w, 0], 16), () => { p.stroke([[0, -h * 1.3], [0, 0]], w * 0.18, s.kind === "cb" ? WHITE : BN_PAL.hardHatDk); p.ell(-w * 0.45, -h * 0.6, w * 0.18, h * 0.3, rgba(WHITE, 0.55), 0); });
      p.poly(rrect(-w * 1.22, -h * 0.12, w * 1.22, h * 0.2, h * 0.15), BN_PAL.hardHatDk, 4);
    }
  });
  // THE ARMS (short nub sleeves in the body colour) + the held things + MITTENS
  const shR = T(-CB_SH_X, CB_SH_Y), shL = T(CB_SH_X, CB_SH_Y), w = 0.095 * W2F * u;
  stubArm(p, shR, s.R, w, col, dk, 0.5);
  stubArm(p, shL, s.L, w, col, dk, -0.5);
  if (s.brick) drawBrick(p, s.brick.c, BRICK_W * W2F * u, s.brick.k);
  if (s.gleam && s.brick && s.gleam > 0.02) drawSparkle(p.g, s.brick.c[0] + 0.1 * W2F * u, s.brick.c[1] - 0.06 * W2F * u, 0.06 * W2F * u, s.gleam);
  if (s.fork) drawFork(p, s.fork.h === "L" ? s.L : s.R, s.fork.an, s.fork.len);
  if (s.mug) drawMug(p, s.mug.h === "L" ? s.L : s.R, s.mug.h === "L" ? 1 : -1, 0.1 * W2F * u, s.mug.tilt * (s.mug.h === "L" ? 1 : -1));
  if (s.clip !== undefined) drawClipboard(p, [s.L[0], s.L[1] - 0.03 * W2F * u], 0.2 * W2F * u, 0.26 * W2F * u, s.clip);
  mitten(p, s.R, CB_MIT * u, s.anR, col, s.openR ? 0 : 1);
  mitten(p, s.L, CB_MIT * u, s.anL, col, s.openL ? 0 : -1);
  p.ol = olS;
};

// ---------------- THE STATIONS (where each worker stands beside the brick it works on; world x) ----------------
type Ev = { f: number; x: number; k: number };
const BITE_EV: Ev[][] = [[], []], LAY_EV: Ev[][] = [[], []];
// qa fix (B5): the workers stand a little closer beside their bricks (tighter shot-2 framing; still beside, never in front of, the brick)
MUNCH_BITES.forEach((b, i) => { const w = i % 2, X = oldBrickPt(i)[0] - 1000; BITE_EV[w].push({ f: b, x: X + (w === 0 ? -0.44 : 0.42), k: i }); });
BUILD_LAYS.forEach((b, i) => { const w = i % 2, X = newBrickPt(i)[0] - 1000; LAY_EV[w].push({ f: b, x: X + (w === 0 ? -0.43 : 0.43), k: i }); });
/** a worker's station x (world, place-local) at frame f: hold at each event; scoot right after it (leave e+3 .. arrive by next - pre) */
const stationAt = (E: Ev[], f: number, pre: number): { x: number; walk: number } => {
  if (f <= E[0].f) return { x: E[0].x, walk: 0 };
  for (let j = 0; j < E.length - 1; j++) {
    const A = E[j], B2 = E[j + 1];
    if (f < B2.f) {
      const w0 = A.f + 3, w1 = Math.max(w0 + 4, Math.min(A.f + 14, B2.f - pre)), u = sm((f - w0) / (w1 - w0));
      return { x: lerp(A.x, B2.x, u), walk: f > w0 && f < w1 && Math.abs(B2.x - A.x) > 0.01 ? Math.sin(((f - w0) / (w1 - w0)) * Math.PI) : 0 };
    }
  }
  return { x: E[E.length - 1].x, walk: 0 };
};
const crewSoles = (who: string, f: number): { O: V3; walk: number } => {
  const m = who[0] === "m", i = Number(who[1]), base = m ? munchSoles(i) : buildSoles(i);
  const E = m ? BITE_EV[i] : LAY_EV[i], st = stationAt(E, f, m ? 2 : 10), side = i === 0 ? 1 : -1;
  // the LUNGE toward the work during each event (never toward the other worker: each works on its own side)
  let lg = 0;
  for (const e of E) lg = Math.max(lg, m ? lidEnv(f, e.f, 3, 1, 3) : k1(f, [[e.f - 8, 0], [e.f - 4, 1], [e.f + 2, 1], [e.f + 5, 0]]));
  // qa fix (B5): b0 waits just off the C2munch frame (screen-right) and scoots in to its first station 195-207 (during the glide)
  const inB0 = who === "b0" ? 1 - sm((f - 195) / 12) : 0, wB0 = who === "b0" && f > 195 && f < 207 ? Math.sin(((f - 195) / 12) * Math.PI) : 0;
  return { O: [1000 + st.x + 0.38 * inB0 + side * (m ? 0.04 : 0.08) * lg, base[1], base[2]], walk: Math.max(st.walk, wB0) };   // cam pass: a smaller muncher lunge (C2site frame edge)
};

type CPlan = { s: CrewS; K: Card };
const crewPlan = (id: number, t: number, C: V3, who: "m0" | "m1" | "b0" | "b1"): CPlan => {
  const f = t * FPS, i = Number(who[1]), m = who[0] === "m", Cr = crewAt(id, t), Mu = munchAt(t), Bu = buildAt(t);
  const so = crewSoles(who, f), K = cardOf(so.O, BEAN_SC * CREW_SC, C);
  const toU = (X: V3) => { const q = worldU(K, X, C); return q; };
  const br = cycSin(f, 2, 0.2 * (i + (m ? 0 : 2)));
  const pop = Cr.pop[m ? i : 2 + i];
  const s: CrewS = { kind: m ? "m" : "b", pop, sq: 0.03 * br + 0.12 * so.walk * 0.4, hop: 0.03 * W2F * so.walk, lean: 0.08 * so.walk * Math.sign(1), R: [0, 0], L: [0, 0], anR: 0.4, anL: -0.4,
    eyes: { lid: crewBlinkAt(t), bot: 0.1, look: [0, 0] }, m: "smile", cheeks: 0, blush: 0.3, fdx: 0 };
  // the pop squash (springy: overshoot squashes wide)
  if (pop < 1.1 && pop > 0) s.sq += 0.12 * Math.max(0, pop - 1) * 8 - 0.1 * (1 - Math.min(1, pop));
  const T0 = () => crewT(s);
  // ---- this worker's event (the bite / the lay) ----
  const E = m ? BITE_EV[i] : LAY_EV[i];
  let ev = 0, evi = -1;
  E.forEach((e, j) => { const env = m ? lidEnv(f, e.f, 2, 0, 2) : f >= e.f - 10 && f < e.f + 4 ? 1 : 0; if (env > ev) { ev = env; evi = j; } });
  const side = i === 0 ? 1 : -1;   // the side the work is on (m0 / b0 work screen-right of themselves, m1 / b1 screen-left)
  // rest positions (chest height)
  let T = T0();
  const restR = (): P2 => T(-0.33 * W2F, 0.26 * W2F), restL = (): P2 => T(0.33 * W2F, 0.26 * W2F);
  s.R = restR(); s.L = restL();
  const Lr = CB_ARM * UM * pop;
  // the WORK hand is the one on the work side (never an arm across the face); the FREE hand waves hello + holds the mug
  const wh: "R" | "L" = side > 0 ? "L" : "R", fh: "R" | "L" = side > 0 ? "R" : "L", fs = fh === "L" ? 1 : -1;
  const restOf = (h: "R" | "L") => (h === "L" ? restL() : restR());
  const getH = (h: "R" | "L") => (h === "L" ? s.L : s.R);
  const setH = (h: "R" | "L", P: P2, an?: number) => { if (h === "L") { s.L = P; if (an !== undefined) s.anL = an; } else { s.R = P; if (an !== undefined) s.anR = an; } };
  if (m) {
    // THE FORK (RIGHT mitten): upright at chest height between bites; ON a bite its tips go onto the bitten brick
    s.fork = { an: side * 0.35, len: 0.17 * W2F * UM * pop, h: wh };
    if (evi >= 0 && ev > 0.001) {
      const e = E[evi], X = oldBrickPt(e.k), tip = toU([X[0] + 0.06 * -side, X[1] + 0.02, X[2] + 0.17]);
      s.lean = lerp(s.lean, 0.12 * side, ev); s.sq += 0.04 * ev; s.fdx = 0.05 * side * ev; T = T0();
      const shW = T(side * CB_SH_X, CB_SH_Y), dir: P2 = [tip[0] - shW[0], tip[1] - shW[1]], dl = Math.hypot(dir[0], dir[1]) || 1, fl = s.fork.len;
      const hand = reach(shW, [tip[0] - (dir[0] / dl) * fl, tip[1] - (dir[1] / dl) * fl], Lr);
      setH(wh, lerpP(restOf(wh), hand, ev));
      const anTo = Math.atan2(tip[0] - hand[0], -(tip[1] - hand[1]));
      s.fork.an = lerp(side * 0.35, anTo, ev);
      s.m = "chew"; s.cheeks = ev; s.eyes = { ...s.eyes, bot: 0.3 * ev, look: [0.6 * side, 0.1] };
    }
    // the chew lingers a few frames after each bite (puffed cheeks, closed mouth: munch munch)
    const after = Math.max(...E.map((e) => (f >= e.f && f < e.f + 7 ? 1 - (f - e.f) / 7 : 0)), 0);
    if (after > ev) { s.m = "chew"; s.cheeks = Math.max(s.cheeks, 0.7 * after); s.eyes = { ...s.eyes, bot: Math.max(s.eyes.bot ?? 0, 0.4 * after) }; }
  } else {
    // THE BRICK on the brick-side mitten: forms b-10..b-6 (gleam), lifted to its slot b-6..b, set ON b (body draws it from b), pat b..b+4
    const brickHand = side > 0 ? "L" : "R";
    if (evi >= 0) {
      const e = E[evi], X = newBrickPt(e.k), XF: V3 = [X[0], X[1], X[2] + 0.17], slot = toU(XF);
      const grow = sm((f - (e.f - 10)) / 4), lift = sm((f - (e.f - 6)) / 6);
      const ratio = Math.hypot(C[0] - so.O[0], C[2] - so.O[2]) / Math.max(0.3, Math.hypot(C[0] - XF[0], C[2] - XF[2])), bk = lerp(1, ratio, lift), hw = BRICK_H * W2F * UM * pop * 0.5 * bk;
      const chest = T(side * 0.32 * W2F, 0.24 * W2F);
      // a happy tiptoe hop when the slot is high (the mitten still reaches: never a stretched arm)
      const shB = T(side * CB_SH_X, CB_SH_Y), need = dist(shB, [slot[0], slot[1] + hw + CB_MIT * UM * pop * 0.6]) - Lr;
      if (need > 0) { s.hop += (need / UM) * lift; T = T0(); }
      const sh2 = T(side * CB_SH_X, CB_SH_Y), c = lerpP(chest, slot, lift), hand = reach(sh2, [c[0], c[1] + hw + CB_MIT * UM * pop * 0.6], Lr);
      if (f < e.f - 0.01) {
        s.brick = { c: [hand[0], hand[1] - hw - CB_MIT * UM * pop * 0.6], k: grow * bk }; s.gleam = grow > 0 && grow < 1 ? 1 - grow : 0;
        if (brickHand === "L") { s.L = hand; s.anL = -0.05; } else { s.R = hand; s.anR = 0.05; }
        s.m = lift > 0.3 ? "o" : "proud"; s.eyes = { ...s.eyes, look: [0.4 * side, lift > 0.3 ? -0.5 : 0.3] };
      } else {
        // the PAT-PAT on the laid brick (the mitten taps its top twice), a proud little nod
        const pat = Math.abs(Math.sin(((f - e.f) / 4) * Math.PI * 2)) * 0.012 * W2F * UM;
        const ph: P2 = reach(sh2, [slot[0], slot[1] - hw - CB_MIT * UM * pop * 0.5 - pat], Lr);
        if (brickHand === "L") { s.L = ph; s.anL = 1.4; } else { s.R = ph; s.anR = -1.4; }
        s.m = "proud"; s.eyes = { ...s.eyes, bot: 0.4, look: [0.3 * side, 0.2] };
      }
    }
  }
  // ---- the hello wave (156-170): the free (non-tool) mitten up at shoulder height, rocking ----
  if (Cr.hello > 0.001) {
    const wv = Math.sin(((f - 156) / 4) * Math.PI) * 0.4, up = T(0.35 * W2F, 0.55 * W2F);
    const up2 = T(fs * 0.35 * W2F, 0.55 * W2F); void up;
    setH(fh, lerpP(getH(fh), [up2[0] + 0.02 * W2F * UM * wv, up2[1]], Cr.hello), fs * (0.3 + wv) * Cr.hello + (fh === "L" ? s.anL : s.anR) * (1 - Cr.hello));
    s.m = "grin"; s.eyes = { ...s.eyes, bot: 0.3 * Cr.hello };
  }
  // ---- the COFFEE MUG (288-366) in the free LEFT mitten at chest height (builder b0 sets bricks with its LEFT: the mug goes to its RIGHT
  //      side only when it is not working; to keep it simple the mug is held only by the munchers + b1 and by b0 between its lays) ----
  const mugOn = Cr.mug > 0.5;
  if (mugOn) {
    // THE SIP (from below, between events): the mug rises to the mouth, a contented closed-eye sip
    const sip = Math.max(0, ...E.map((e) => lidEnv(f, e.f + 11, 3, 3, 3)));
    const mouth = T(0.02 * W2F, CB_MOUTH_Y - 0.02 * W2F), base = restOf(fh);
    setH(fh, lerpP(base, [mouth[0] + fs * 0.07 * W2F * UM, mouth[1] + 0.06 * W2F * UM], sip * (1 - ev)), fs * (-0.4 + 0.3 * sip));
    s.mug = { tilt: -0.35 * sip, h: fh };
    if (sip > 0.2 && ev < 0.01) { s.eyes = { ...s.eyes, lid: Math.max(s.eyes.lid, 0.85 * sip) }; s.m = "smile"; }
  }
  // ---- THE STRETCH (330-346: both mittens up at shoulder height, eyes shut happy; not while working) ----
  const stK = Cr.stretch * (1 - ev);
  if (stK > 0.001) {
    s.R = lerpP(s.R, T(-0.34 * W2F, 0.56 * W2F), stK); s.L = lerpP(s.L, T(0.34 * W2F, 0.56 * W2F), stK); s.sq -= 0.06 * stK;
    s.eyes = { ...s.eyes, lid: Math.max(s.eyes.lid, 0.9 * stK) }; s.m = "proud";
  }
  // clamp both mittens (never a stretched arm)
  const shR = T(-CB_SH_X, CB_SH_Y), shL = T(CB_SH_X, CB_SH_Y);
  s.R = reach(shR, s.R, Lr); s.L = reach(shL, s.L, Lr);
  return { s, K };
};
const chiefPlan = (id: number, t: number, C: V3, who: "cm" | "cb"): CPlan => {
  const f = t * FPS, Ch = chiefAt(id, t), mch = who === "cm", K = cardOf(chiefSoles(mch ? "m" : "b"), BEAN_SC * CREW_SC * 1.12, C);
  const br = cycSin(f, 1, mch ? 0 : 0.4);
  const s: CrewS = { kind: who, pop: 1, sq: 0.025 * br - 0.04 * Ch.cheer, hop: 0.07 * W2F * Ch.hop, lean: 0, R: [0, 0], L: [0, 0], anR: 0.4, anL: -0.4,
    eyes: { lid: chiefBlinkAt(t), bot: 0.12, look: [0, 0] }, m: "smile", cheeks: 0, blush: 0.35, fdx: 0 };
  const T = crewT(s), Lr = CB_ARM * UM;
  // qa fix (B2): in C3plan the board is screen-LEFT of BOTH chiefs (the cam looks toward -x: screen-right = -z; the board spans z 1.25-2.75,
  // "cm" stands at z 1.72 in front of its right half, "cb" at z 0.6): each presents with its RIGHT (screen-left) mitten; "cm" holds its fork
  // in its LEFT (screen-right) mitten.
  let R = T(-0.33 * W2F, 0.26 * W2F), L = T((mch ? 0.22 : 0.33) * W2F, 0.26 * W2F), anR = 0.4, anL = -0.4;   // "cm": the fork hand in front of its chest (in frame)
  // PRESENT: the board-side (screen-left) OPEN palm toward the board at chest height (a proud "ta-da")
  if (Ch.present > 0.001) { R = lerpP(R, T(-0.37 * W2F, 0.45 * W2F), Ch.present); anR = lerp(anR, -0.65, Ch.present); }
  // CHEER (qa fix A1): the RIGHT arm short + bent, an OPEN palm WAVE beside the head at SHOULDER height (reach <= 0.8 Lr, never above the
  // head), rocking by angle; the LEFT keeps its fork / clipboard up at chest-shoulder height
  if (Ch.cheer > 0.001) {
    const wv = Math.sin(((f - 466) / 5) * Math.PI);
    R = lerpP(R, T(-0.345 * W2F, 0.44 * W2F + 0.006 * W2F * wv), Ch.cheer); anR = lerp(anR, -0.22 + 0.24 * wv, Ch.cheer);
    L = lerpP(L, T((mch ? 0.24 : 0.33) * W2F, 0.33 * W2F), Ch.cheer); anL = lerp(anL, -0.2, Ch.cheer);
  }
  const shR = T(-CB_SH_X, CB_SH_Y), shL = T(CB_SH_X, CB_SH_Y);
  s.R = reach(shR, R, Lr * 0.82); s.L = reach(shL, L, Lr); s.anR = anR; s.anL = anL;
  s.openR = true;   // the free (screen-left) hand is ALWAYS an open palm (no shape swap mid-move)
  if (mch) s.fork = { an: 0.12, len: 0.2 * W2F * UM, h: "L" };
  else s.clip = 0.08 - 0.1 * Ch.cheer;
  // the face: squint at the clunk, proud presenting, looking at the board / the counter, the cheer grin
  const lk = Ch.look;
  s.eyes = { ...s.eyes, look: [lerp(0, mch ? -0.75 : (f > 448 ? 0.85 : -0.75), lk), lerp(0, -0.1, lk)] };
  if (Ch.squint > 0.01) { s.eyes = { ...s.eyes, bot: lerp(0.12, 0.7, Ch.squint), lid: Math.max(s.eyes.lid, 0.45 * Ch.squint) }; s.m = "o"; }
  if (Ch.present > 0.3) { s.m = "proud"; s.eyes = { ...s.eyes, bot: 0.35 }; }
  if (Ch.cheer > 0.3) { s.m = "grin"; s.eyes = { ...s.eyes, bot: 0.45 }; s.blush = 0.7; }
  s.fdx = 0.04 * (lk > 0.01 ? (mch ? -1 : f > 448 ? 1 : -1) * lk : 0);
  return { s, K };
};

// ======================================================================================================================
// CONTRACTS + the cards
// ======================================================================================================================
export type BnWho = "buddy" | "m0" | "m1" | "b0" | "b1" | "cm" | "cb";
/** the head (or face) centre (world) of a supporting character (the buddy: its skull centre; the crew + chiefs: their eye line) */
export const bnCharHead = (id: number, t: number, who: BnWho | string): V3 => {
  const f = t * FPS;
  if (who === "buddy") { const S = buddySoles(id, t); return at(S, 0, BD_HY * BUDDY_SC, 0.02); }
  if (who === "cm" || who === "cb") { const S = chiefSoles(who === "cm" ? "m" : "b"); return at(S, 0, CB_EYE_Y * CREW_SC * 1.12, 0.02); }
  const so = crewSoles(who, f).O;
  return at(so, 0, CB_EYE_Y * CREW_SC, 0.02);
};
/** a supporting character's mitten (world, its centre; on its card). side R = its RIGHT (screen-left), L = its LEFT */
export const bnHandAt = (id: number, t: number, who: BnWho | string, side: "R" | "L" = "R"): V3 => {
  const P = planOf(id, t, who as BnWho);
  if (!P) return bnCharHead(id, t, who);
  return unitW(P.K, side === "R" ? P.s.R : P.s.L);
};
const planOf = (id: number, t: number, who: BnWho, C0?: V3): { s: { R: P2; L: P2 }; K: Card } | null => {
  const C = C0 ?? camC(id, t);
  if (who === "buddy") return id === 1 || id === 4 ? buddyPlan(id, t, C) : null;
  if (who === "cm" || who === "cb") return id === 3 ? chiefPlan(id, t, C, who) : null;
  return id === 2 ? crewPlan(id, t, C, who) : null;
};
const camC = (id: number, t: number): V3 => camOf(id, F(t)).C;

const BUDDY_BB: BB = [mU(-0.62, 0)[0], mU(0, 1.68)[1], mU(0.62, 0)[0], mU(0, 0.3)[1]];
const CREW_BB: BB = [mU(-0.75 * W2F, 0)[0], mU(0, 1.25 * W2F)[1], mU(0.75 * W2F, 0)[0], mU(0, -0.02)[1]];

/** every supporting character's cards */
export const bnChars = (P: Place[], B: CamB, id: number, t: number, C: V3) => {
  if (id === 1 || id === 4) {
    const Pl = buddyPlan(id, t, C);
    windowed(P, B, `buddy|${fkey(Pl.s)}`, Pl.K, BUDDY_BB, (p) => drawBuddy(p, Pl.s), { shadow: false, cap: 1400 });
  }
  if (id === 2) {
    for (const who of ["m0", "m1", "b0", "b1"] as const) {
      const Pl = crewPlan(id, t, C, who);
      if (Pl.s.pop < 0.02) continue;
      windowed(P, B, `${who}|${fkey(Pl.s)}`, Pl.K, CREW_BB, (p) => drawCrew(p, Pl.s), { shadow: true, cap: 1100 });
    }
  }
  if (id === 3) {
    for (const who of ["cm", "cb"] as const) {
      const Pl = chiefPlan(id, t, C, who);
      windowed(P, B, `${who}|${fkey(Pl.s)}`, Pl.K, CREW_BB, (p) => drawCrew(p, Pl.s), { shadow: true, cap: 1100 });
    }
  }
};
