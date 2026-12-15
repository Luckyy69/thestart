// OWNER: agent c (cast). The supporting characters of "Stomach Eats Itself" (window cards), BUILT on the shared figure kit (cast_sm_kit: long
// sleeves to the wrist + a ribbed cuff, standing legs, the long-sleeved top, crew mouths) + the ONE limb design (arm3 / armOnto, every reach
// clamped by the IK lengths: forearm 0.7-1.0 x the upper arm) + the ONE finger-level hand (cast_tn_hand) + the cute eyes (cast_sm_eye).
// Every hand is OPEN, a PRESENT / CHEER / SHRUG palm (chest / shoulder height), a GRIP (the rollers, the trowels, the last tile: chest height)
// or a REST (beside the chest); every move blends WRIST TARGETS on paths that never dip (mixUp); safeT wherever a twist passes edge-on. No
// hand ever passes in front of a lower belly / hips; NOTHING stick-shaped below the chest; nobody behind anyone's hips; faces never covered.
//   TUMMY (shots 2-4 at tummySoles): a cute WIDE, CHUBBY, ROUND PINK KIDNEY BEAN / cartoon stomach (one body, clearly wider than tall, a broad rounded top: the face high on it, no belly detail), a YELLOW HARD HAT
//     (always on: dome + brim + ridge), an ORANGE HI-VIS JACKET (silver stripe, long orange sleeves with darker cuffs, a V neckline), stubby
//     pink legs + brown boots; big cute eyes (simple lids, never half-lidded), a wide friendly mouth (never a tongue). His face "turns" by
//     sliding the features (look -1 = down / toward the wall or pool, 0 = the lens, 1 = the monitor, 2 = up at the lamp). Shot 2: presents
//     the pool (his RIGHT palm, screen-left), cheers (both palms up at shoulder height), watches the monitor, THE SUSPICIOUS LOOK (one brow
//     down, eyes on BEAN on the monitor, then sliding slowly to the LENS on "you're made of" 146-157) + the lean. Shot 3: the "?" SHRUG,
//     proud + nod, STARTLED (palms up, a hop) on "Now", worried (hands fidgeting at his chest), flinches, sad droop. Shot 4: a short TROWEL in
//     his LEFT fist (screen-right) at chest height the whole shot; THE LAST TILE in his RIGHT hand (screen-left: the side its slot is on)
//     550-562, pressed into tilePt(LAST_TILE) ON 562; 566-580 he WIPES HIS BROW with the BACK of that hand at head height (a sweep out
//     across his temple, above the eye line), grinning; THE MEME "THE DEAD-INSIDE DEFLATE" 576-594 (memeAt): the grin drops to a flat line,
//     the face slides to the LENS, the whole bean SQUASHES ~6 % + the shoulders sink, the hard hat slides slowly askew, one eye outline
//     twitches on 588; the trowel stays at chest height.
//   THE CREW (shots 3 + 4; crewAt / crewSoles; CREW_SC): worker beans in BLUE OVERALLS (bib + straps + buttons) over long-sleeved shirts
//     (mint / lilac / sunny), hard hats with a coloured band. Shot 3: SHORT slime ROLLERS held in BOTH fists at CHEST height, the roller head
//     ON crewAt.roller against the tiles (rolling 250-270), carried up at chest height while walking (a little walk cycle), the proud "ta-da"
//     open palm at shoulder height (272-300), walk off left. Shot 4: a short trowel in the RIGHT fist at chest height, the time-lapse
//     (crewAt.zip: quick trowel taps at chest / shoulder height while zipping; speed lines are fx), cheers (palms up at shoulder height).
//   BEAN ON THE MONITOR (shot 2; monAt + body monBodyAt): BEAN waist-up (the hoodie, the burger) on the screen plane, clipped to the screen,
//     over a little live picnic feed (sky, grass, sun): munching (the burger at his mouth), eyes slide to screen-left (look), THE GASP (round
//     eyes wide, a small dark "o" mouth, no tongue), the burger arm swings out to his side at SHOULDER height and TUCKS BEHIND his upper back
//     (hide: drawn behind his body from the side position on; never near his belly).
import { Pen, INK, mul } from "../bridge/toon";
import { Stage, blob } from "../bridge/cast";
import {
  V3, FPS, SM_PAL, TUMMY_SC, CREW_SC, CREW_N, TILE_S, tummySoles, crewSoles, tummyAt, crewAt, memeAt, monAt, tummyBlinkAt, tilePt,
  LAST_TILE, cycSin,
} from "./story";
import { monBodyAt } from "./body";
import { CamB, Card, cardOf } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp } from "./cast_kit";
import { UM, handP, palmOf, PALM_C, BEAN_SC, HandP, handAng } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY, HEAD_K, rotP } from "./cast_rl_bean";
import { B_A } from "./cast_bean";
import { headDefaultsNB } from "./cast_nb";
import { F, fkey, sm, camOf, projector, Proj, arm3, armOnto, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { Look, sleeveArm, armPts, mixUp, safeT, drawTop, crewMouth, CMouth, standLeg2, drawLegs } from "./cast_sm_kit";
import { cuteEye, EyeO } from "./cast_sm_eye";
import { smBean, SmBeanS, BURGER_W } from "./cast_sm_bean";
import { MOUTH_V } from "./cast_sm_plan";

type T3 = [number, number, number];
type Eye2 = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
const LT = -2.3;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const hp = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
/** a point in figure metres (x right, y UP from the soles) -> card units */
const mU = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const eyes2 = (lid: number, look: P2, o: { bot?: number; wide?: number } = {}): Eye2 => ({ R: { lid, look, bot: o.bot, wide: o.wide }, L: { lid, look, bot: o.bot, wide: o.wide } });
const blinkF = (f: number, ph: number) => { const c = (((f + ph) % 97) + 97) % 97; return c < 2 ? sm(c / 2) : c < 3 ? 1 : c < 5 ? 1 - sm((c - 3) / 2) : 0; };
const gripAt = (A: ArmX): { at: P2; an: number } => ({ at: palmOf(A), an: handAng(A) });

// ======================================================================================================================
// THE PROPS (card units): the short ROLLER, the short TROWEL, the held TILE
// ======================================================================================================================
/** THE SHORT SLIME ROLLER: a short wooden grip from G (the lower fist) to a little wire frame, a fat glossy teal roller head centred on R */
const drawRoller = (p: Pen, G: P2, R: P2, u: number) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const hw = 0.1 * u, hr = 0.04 * u, top: P2 = [R[0] - hw - 0.012 * u, R[1]];
  const gE: P2 = [G[0] + (top[0] - G[0]) * 0.45, G[1] + (top[1] - G[1]) * 0.45];
  p.stroke([gE, [top[0], gE[1] - 0.01 * u], top], 0.014 * u + 7, INK); p.stroke([gE, [top[0], gE[1] - 0.01 * u], top], 0.014 * u, "#c8ccd8");
  p.stroke([G, gE], 0.03 * u + 8, INK); p.stroke([G, gE], 0.03 * u, SM_PAL.grip);
  p.stroke([[G[0] + 0.004 * u, G[1] - 0.008 * u], [gE[0] + 0.004 * u, gE[1] - 0.008 * u]], 3, rgba(WHITE, 0.35));
  p.poly(rrect(R[0] - hw, R[1] - hr, R[0] + hw, R[1] + hr, hr * 0.9), SM_PAL.roller, 4.4);
  p.poly(rrect(R[0] - hw * 0.85, R[1] - hr * 0.7, R[0] + hw * 0.85, R[1] - hr * 0.25, hr * 0.2), rgba(SM_PAL.slimeHi, 0.75), 0);
  for (let i = -2; i <= 2; i++) p.stroke([[R[0] + i * hw * 0.35, R[1] - hr * 0.1], [R[0] + i * hw * 0.35 + 0.01 * u, R[1] + hr * 0.75]], 2.4, rgba(SM_PAL.rollerDk, 0.6));
};
/** THE SHORT TROWEL: a short round wooden grip in the fist (centred on the palm), a little steel neck, a flat diamond blade held LEVEL out
 *  to the side `dir` (+1 screen-right) */
const drawTrowel = (p: Pen, at: P2, an: number, dir: number, u: number) => {
  local(p, at[0], at[1], an, () => {
    p.poly(rrect(-0.06 * u, -0.017 * u, 0.06 * u, 0.017 * u, 0.016 * u), SM_PAL.grip, 4);
    p.stroke([[dir * 0.06 * u, 0], [dir * 0.085 * u, -0.02 * u], [dir * 0.1 * u, -0.02 * u]], 0.012 * u + 6, INK);
    p.stroke([[dir * 0.06 * u, 0], [dir * 0.085 * u, -0.02 * u], [dir * 0.1 * u, -0.02 * u]], 0.012 * u, SM_PAL.steelDk);
    const b: P2[] = [[dir * 0.09 * u, -0.02 * u], [dir * 0.15 * u, -0.05 * u], [dir * 0.24 * u, -0.022 * u], [dir * 0.15 * u, 0.006 * u]];
    p.poly(b, SM_PAL.trowel, 4);
    p.stroke([[dir * 0.12 * u, -0.03 * u], [dir * 0.2 * u, -0.024 * u]], 3, rgba(WHITE, 0.8));
  });
};
/** THE HELD TILE (the last tile): a square bubblegum tile with a white grout rim + a gloss tick, size s (units), centred on c */
const drawTile = (p: Pen, c: P2, s: number, k: number) => {
  if (k < 0.01) return;
  local(p, c[0], c[1], 0, () => {
    p.poly(rrect(-s / 2, -s / 2, s / 2, s / 2, s * 0.06), SM_PAL.grout, 4.4);
    p.poly(rrect(-s * 0.44, -s * 0.44, s * 0.44, s * 0.44, s * 0.05), SM_PAL.tile, 0);
    p.poly(rrect(-s * 0.44, s * 0.2, s * 0.44, s * 0.44, s * 0.05), rgba(SM_PAL.tileDk, 0.45), 0);
    p.stroke([[-s * 0.3, -s * 0.3], [-s * 0.05, -s * 0.3]], s * 0.05, rgba(WHITE, 0.8));
  }, k);
};

// ======================================================================================================================
// TUMMY
// ======================================================================================================================
const TUMMY_LOOK: Look = { skin: SM_PAL.tummy, cloth: SM_PAL.vest, clothDk: SM_PAL.vestDk, cuff: SM_PAL.vestDk, pants: SM_PAL.tummy, pantsDk: SM_PAL.tummyDk, shoe: SM_PAL.boot, shoeDk: "#4a2a18", sole: "#3a2214" };
/** Tummy's arm lengths (units): short + bent (forearm 0.9 x upper) */
const T_ARM: [number, number] = [0.2 * UM, 0.18 * UM];
/** the body: a WIDE, CHUBBY KIDNEY-BEAN / cartoon-stomach (wider than tall: 1.04 x 0.88 m, the hips tucked under it, a broad rounded top for the hard hat, a soft
 *  J / kidney dent low on his right side); centre (metres) + half-sizes; the face centre; the shoulders (out at the sides of the round body);
 *  the jacket neckline */
const T_BODY_Y = 0.8, T_RX = 0.52, T_RY = 0.44, T_FACE_Y = 0.99, T_SH_Y = 0.84, T_SH_X = 0.4, T_JK_Y = 0.865;
/** the kidney-bean outline (canvas px): a superellipse with a broad top, a fuller bottom, the right lobe a touch bigger, a soft dent */
const kidneyPts = (cx: number, cy: number, a: number, b: number, rot: number, n = 96): P2[] => {
  const pts: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t), e = 2 / (sn < 0 ? 2.5 : 2.3);
    let X = Math.sign(c) * Math.abs(c) ** e;
    const Y = Math.sign(sn) * Math.abs(sn) ** e;
    X *= (1 + 0.05 * Y) * (1 + 0.04 * Math.sign(X));
    const dt = Math.atan2(Math.sin(t - 2.45), Math.cos(t - 2.45)), r = 1 - 0.1 * Math.exp(-((dt / 0.42) ** 2));
    const x = a * X * r, y = b * Y * r;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return pts;
};
const T_A = 0.22 * UM;
type TummyS = {
  sq: number; hop: number; lean: number; tilt: number; aR: ArmX; aL: ArmX; fdx: number; fdy: number; eyes: Eye2; brow: [number, number]; m: CMouth;
  hat: number; twitch: number; trowel?: { at: P2; an: number }; tile?: { c: P2; s: number; k: number }; blush: number; mTilt: number;
};
/** the body transform: the squash about the soles (deflate) + the hop + the lean (about the soles) */
const tBody = (s: { sq: number; hop: number; lean: number }) => (q: P2): P2 => {
  const y = 975 - (975 - q[1]) * (1 - s.sq) - s.hop * UM, x = 300 + (q[0] - 300) * (1 + 0.5 * s.sq);
  return rotP([x, y], [300, 975], s.lean);
};
const tummyFace = (s: { sq: number; hop: number; lean: number; fdx: number; fdy: number }): P2 => tBody(s)(mU(s.fdx, T_FACE_Y + s.fdy));
const drawTummy = (p: Pen, s: TummyS) => {
  const olS = p.ol; p.ol = 5;
  const L = TUMMY_LOOK, T = tBody(s);
  // the stubby legs + boots (hip -> ankle ~0.3 m: never stretched)
  for (const sd of [-1, 1]) {
    const H = T(mU(sd * 0.14, 0.44)), A = mU(sd * 0.15, 0.1);
    p.stroke([H, A], 0.12 * UM + 10, INK); p.stroke([H, A], 0.12 * UM, L.skin);
    p.ell(A[0] + sd * 0.025 * UM, A[1] + 0.035 * UM, 0.1 * UM, 0.058 * UM, L.shoe, 4.6);
    p.stroke([[A[0] - 0.06 * UM + sd * 0.025 * UM, A[1] + 0.07 * UM], [A[0] + 0.1 * UM + sd * 0.025 * UM, A[1] + 0.07 * UM]], 5, L.sole);
    p.ell(A[0] + sd * 0.06 * UM, A[1] + 0.01 * UM, 0.025 * UM, 0.014 * UM, rgba(WHITE, 0.3), 0);
  }
  // THE ROUND KIDNEY-BEAN BODY (one silhouette, wider than tall)
  const c = T(mU(0, T_BODY_Y));
  const body = kidneyPts(c[0], c[1], T_RX * UM * (1 + 0.5 * s.sq), T_RY * UM * (1 - s.sq), s.lean);
  p.shadedFill(body, L.skin, L.pantsDk, LT, T_RX * UM, 0.4);
  p.clip(body, () => {
    // THE HI-VIS JACKET: the lower body (below the shoulders) with a V neckline, a silver stripe, a zip line
    const y0 = T(mU(0, T_JK_Y))[1], vy = T(mU(0, 0.7))[1], cx = c[0];
    const jk: P2[] = [[cx - 2 * UM, y0], [cx - 0.16 * UM, y0], [cx, vy], [cx + 0.16 * UM, y0], [cx + 2 * UM, y0], [cx + 2 * UM, c[1] + 2 * UM], [cx - 2 * UM, c[1] + 2 * UM]];
    p.poly(jk, L.cloth, 0);
    p.poly(jk.map(([x, y]) => [x, y + 0.3 * UM] as P2), rgba(L.clothDk, 0.35), 0);
    const sy = T(mU(0, 0.58))[1];
    p.poly([[cx - 2 * UM, sy - 0.03 * UM], [cx + 2 * UM, sy - 0.03 * UM], [cx + 2 * UM, sy + 0.03 * UM], [cx - 2 * UM, sy + 0.03 * UM]], SM_PAL.stripe, 0);
    p.stroke([[cx - 2 * UM, sy - 0.03 * UM], [cx + 2 * UM, sy - 0.03 * UM]], 2.6, rgba(INK, 0.4)); p.stroke([[cx - 2 * UM, sy + 0.03 * UM], [cx + 2 * UM, sy + 0.03 * UM]], 2.6, rgba(INK, 0.4));
    p.stroke([[cx - 2 * UM, y0], [cx - 0.16 * UM, y0], [cx, vy], [cx + 0.16 * UM, y0], [cx + 2 * UM, y0]], 4, INK);
    p.stroke([[cx, vy], [cx, c[1] + 2 * UM]], 3, rgba(INK, 0.45));
    p.stroke(thru([c[0] - 0.9 * T_RX * UM, c[1] - 0.15 * T_RY * UM], [c[0] - 0.62 * T_RX * UM, c[1] - 0.82 * T_RY * UM], [c[0], c[1] - T_RY * UM * (1 - s.sq)], 10), 7, rgba("#ffe0e8", 0.35));
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // THE FACE (around the face centre; the features slide with the look)
  const fc = tummyFace(s), a = T_A;
  local(p, fc[0], fc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(sd * 0.62 * a, 0.36 * a, 0.16 * a, 0.09 * a, rgba(SM_PAL.cheek, 0.3 + 0.3 * s.blush), 0);
    const es = (0.95 * a) / B_A;
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const tw = s.twitch > 0 && sd > 0 ? 1 : 0;
      local(p, sd * 0.36 * a + tw * 1.5, -0.08 * a, tw * 0.05, () => cuteEye(p, 0, 0, { ...(sd < 0 ? s.eyes.R : s.eyes.L), sd, skin: SM_PAL.tummy, iris: "#5a2a3a" }), es * (1 + 0.04 * tw));
    }
    for (const sd of [-1, 1]) { const by = sd < 0 ? s.brow[0] : s.brow[1]; p.stroke(thru([sd * 0.2 * a, -0.42 * a + by], [sd * 0.36 * a, -0.5 * a + by], [sd * 0.52 * a, -0.45 * a + by * 0.8], 6), 0.065 * a, SM_PAL.tummyDk); }
    local(p, 0, 0.3 * a, s.mTilt, () => crewMouth(p, s.m, 0, 0, a / 44, 1));
  });
  // THE HARD HAT (always on; slides askew with s.hat)
  // seated on the BROAD rounded crown of the round body (scaled up to suit it)
  const top = T(mU(s.fdx * 0.4, T_BODY_Y + T_RY - 0.05));
  local(p, top[0] + 0.05 * UM * s.hat, top[1] + 0.03 * UM * s.hat, -0.24 * s.hat + s.tilt * 0.6, () => {
    const dome = [...thru([-0.25 * UM, 0.02 * UM], [0, -0.21 * UM], [0.25 * UM, 0.02 * UM], 18)];
    p.poly(dome, SM_PAL.hat, 4.6);
    p.clip(dome, () => { p.poly(rrect(-0.04 * UM, -0.3 * UM, 0.04 * UM, 0.05 * UM, 0.02 * UM), SM_PAL.hatDk, 0); p.stroke(thru([-0.18 * UM, -0.06 * UM], [-0.12 * UM, -0.15 * UM], [-0.03 * UM, -0.18 * UM], 6), 6, rgba(WHITE, 0.5)); });
    p.poly(dome, null, 4.6);
    p.poly(rrect(-0.31 * UM, -0.005 * UM, 0.31 * UM, 0.045 * UM, 0.022 * UM), SM_PAL.hat, 4.4);
    p.stroke([[-0.28 * UM, 0.032 * UM], [0.28 * UM, 0.032 * UM]], 3, rgba(SM_PAL.hatDk, 0.8));
  }, 1.22, 0.95);   // a wide, LOW hard hat: broad brim on the broad crown, never a tall cap on a tip
  // the arms (orange sleeves, darker cuffs, pink hands), the held props, the hands in front
  sleeveArm(p, s.aR, L, "arm", LT); sleeveArm(p, s.aL, L, "arm", LT);
  if (s.trowel) drawTrowel(p, s.trowel.at, s.trowel.an, 1, UM);
  if (s.tile) drawTile(p, s.tile.c, s.tile.s, s.tile.k);
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  p.ol = olS;
};
type TPlan = { s: TummyS; J: Proj; K: Card };
const tummyPlan = (id: number, t: number, C: V3): TPlan => {
  const f = t * FPS, T = tummyAt(id, t), M = memeAt(id, t), K = cardOf(tummySoles(id, t), BEAN_SC * TUMMY_SC, C), J = projector(K, C);
  const br = cycSin(f, 1, 0.3);
  // ---- body ----
  const hop = 0.035 * T.cheer * Math.abs(Math.sin(((f - 86) / 9) * Math.PI)) + (id === 3 ? 0.04 * Math.sin(Math.PI * cl01((f - 332) / 7)) : 0) + 0.02 * T.flinch;
  const sq = 0.1 * M.deflate + 0.03 * T.sad - 0.004 * br;   // (qa B10) a visible deflate
  const lean = -0.06 * T.lean;
  const sh = 0.03 * T.shrug + 0.02 * T.alarm - 0.055 * M.deflate - 0.02 * T.sad;
  const Tb = tBody({ sq, hop, lean });
  const shR = Tb(mU(-T_SH_X, T_SH_Y + sh)), shL = Tb(mU(T_SH_X, T_SH_Y + sh));
  // ---- the arms ----
  const rest = (S: P2, sd: -1 | 1, k = 0) => arm3(J, S, Wm(S, sd * 0.15, 0.14 + 0.02 * k, 0.04), [sd, 1, 0.3], hp("rest", sd, false), {}, T_ARM);
  const palmUp = (S: P2, sd: -1 | 1, dx: number, dy: number, ha: number, dz = 0.12) => arm3(J, S, Wm(S, sd * dx, dy, dz), [sd, 0.8, -0.2], hp("open", sd, true), { ha: sd * ha }, T_ARM);
  const fidget = (S: P2, sd: -1 | 1) => arm3(J, S, Wm(S, -sd * 0.05, 0.03 + 0.01 * Math.sin(f * 0.35 + sd), 0.2), [sd, 1, 0.1], hp("rest", sd, false), { ha: -sd * 0.9 }, T_ARM);
  let aR = rest(shR, -1, T.sad), aL = rest(shL, 1, T.sad);
  let trowel: TummyS["trowel"], tile: TummyS["tile"];
  if (id === 2) {
    aR = mixUp(J, shR, aR, palmUp(shR, -1, 0.17, 0.05, 1.05, 0.14), T.present, 0.03);
    if (T.cheer > 0.001) { aR = mixUp(J, shR, aR, palmUp(shR, -1, 0.12, -0.08, 0.35), T.cheer, 0.03); aL = mixUp(J, shL, aL, palmUp(shL, 1, 0.12, -0.08, 0.35), T.cheer, 0.03); }
  } else if (id === 3) {
    if (T.shrug > 0.001) { aR = mixUp(J, shR, aR, palmUp(shR, -1, 0.16, 0.05, 1.15), T.shrug, 0.03); aL = mixUp(J, shL, aL, palmUp(shL, 1, 0.16, 0.05, 1.15), T.shrug, 0.03); }
    const al = T.alarm * (1 - T.worry);
    if (al > 0.001) { aR = mixUp(J, shR, aR, palmUp(shR, -1, 0.14, -0.06, 0.45), al, 0.03); aL = mixUp(J, shL, aL, palmUp(shL, 1, 0.14, -0.06, 0.45), al, 0.03); }
    const wo = T.worry * (1 - 0.5 * T.sad);
    if (wo > 0.001) { aR = mixUp(J, shR, aR, fidget(shR, -1), wo, 0.03); aL = mixUp(J, shL, aL, fidget(shL, 1), wo, 0.03); }
  } else if (id === 4) {
    // LEFT (screen-right): THE TROWEL at chest height, blade level out to the side; the cheer lifts it to shoulder height
    const tw = arm3(J, shL, Wm(shL, 0.07, 0.11 + 0.02 * M.deflate, 0.16), [1, 1, 0.1], hp("grip", 1, false), { ha: 0.18 }, T_ARM);
    aL = mixUp(J, shL, tw, arm3(J, shL, Wm(shL, 0.1, -0.06, 0.12), [1, 0.8, -0.2], hp("grip", 1, false), { ha: 0.3 }, T_ARM), T.cheer, 0.03);
    // RIGHT (screen-left): cheer palm / THE LAST TILE / the press / THE BROW WIPE / rest
    aR = mixUp(J, shR, aR, palmUp(shR, -1, 0.12, -0.06, 0.35), T.cheer, 0.03);
    // (qa A1) every reach SHORT + BENT: the press lands on the slot's SCREEN point at a shallow depth (the hand never stretches back to the
    // wall), Tummy stands beside the slot (TUMMY_REBUILD_X), and bent() clamps any wrist target to <= 0.78 x the full arm
    const tw3 = tilePt(LAST_TILE[0], LAST_TILE[1]), tp = J.w3(tw3) as T3, TP = J.pr(tp), pz = 0.35 * tp[2];
    const bent = (A: ArmX, S: P2): ArmX => {
      if (!A.W3 || !A.pole) return A;
      const D = [A.W3[0] - S[0], A.W3[1] - S[1], A.W3[2]], d = Math.hypot(D[0], D[1], D[2]), mx = 0.78 * (T_ARM[0] + T_ARM[1]);
      if (d <= mx) return A;
      const k = mx / d;
      return arm3(J, S, [S[0] + D[0] * k, S[1] + D[1] * k, D[2] * k], A.pole, A.H, { ha: A.ha, ex: A.ex }, T_ARM);
    };
    const carryP: P2 = [shR[0] - 0.1 * UM, shR[1] + 0.08 * UM];
    const holdA = bent(armOnto(J, shR, carryP, 0.14 * UM, [0, -PALM_C], -0.35, hp("grip", -1, false), [-1, 1, 0.1], {}, T_ARM), shR);
    const pressA = bent(armOnto(J, shR, TP, pz, [0, -PALM_C], -0.55, hp("open", -1, false), [-1, 1, 0.3], {}, T_ARM), shR);
    const holdK = k1(f, [[546, 0], [551, 1]]);
    if (f < 566) { aR = mixUp(J, shR, aR, holdA, holdK * (1 - T.cheer), 0.03); aR = mixUp(J, shR, aR, pressA, T.place, 0.0); }
    // THE BROW WIPE (566-580): the BACK of his right hand at FOREHEAD height beside his temple: the wrist straight above the shoulder, the
    // elbow OUT to the side (a bent V, never a tube up his side), the fingers tipped in toward the brow line and sweeping OUT; the hand stays
    // outside the eye (never over the face)
    const wipeK = k1(f, [[566, 0], [570, 1], [575, 1], [580, 0]]), sweep = k1(f, [[569, 0], [575, 1]]);
    const wipeA = bent(arm3(J, shR, Wm(shR, -0.04 - 0.04 * sweep, -0.26 - 0.02 * sweep, 0.1), [-1, 0.25, -0.15], hp("flat", -1, false), { ha: 0.45 - 0.55 * sweep }, T_ARM), shR);
    if (f >= 566) aR = mixUp(J, shR, f < 572 ? pressA : rest(shR, -1), wipeA, wipeK, 0.02);
    const g = gripAt(aL);
    trowel = { at: g.at, an: g.an * 0.4 + 0.1 };
    if (f >= 550 && f < 562) {
      const e = J.pr(J.w3(at(tw3, TILE_S / 2, 0, 0)) as T3), ts = Math.abs(e[0] - TP[0]) * 2;
      const s0 = TILE_S * UM * 0.9 * (aR.hk ?? 1);
      // (qa B3) carried by its lower-right CORNER (the tile up-left of the palm: the hand covers only the corner, never a "window"); the
      // press slides it under the palm so it lands exactly on the slot
      const pc = palmOf(aR), sz = lerp(s0, ts, T.place), off = 0.36 * sz * (1 - T.place);
      tile = { c: [pc[0] - off, pc[1] - off], s: sz, k: T.tile };
    }
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the face ----
  const lk = T.look;
  // the features slide toward what he looks at (a 3/4 "turn" on the flat card)
  let fdx = lk >= 0 ? (lk <= 1 ? 0.05 * lk : 0.05 * (2 - lk)) : 0.045 * lk, fdy = lk > 1 ? 0.03 * (lk - 1) : lk < 0 ? 0.015 * lk : 0;
  let look: P2 = lk >= 0 ? (lk <= 1 ? [0.7 * lk, 0] : [0.7 * (2 - lk), -0.9 * (lk - 1)]) : [0.6 * lk, -0.45 * lk];
  let brow: [number, number] = [-3, -3], m: CMouth = "smile", lid = 0, bot = 0, wide = 0, blush = 0.2, mTilt = 0, tilt = 0;
  if (id === 2) {
    if (T.present > 0.3 || T.cheer > 0.3) { m = T.cheer > 0.3 ? "bliss" : "grin"; brow = [-10, -10]; bot = 0.25 * T.cheer; }
    if (T.sus > 0.01) {
      // THE SUSPICIOUS LOOK: one brow DOWN, the other up, a tight sideways mouth; eyes on the monitor, then sliding to the LENS (146-157)
      const toLens = k1(f, [[146, 0], [157, 1], [166, 1], [172, 0]]);
      brow = [lerp(brow[0], 8, T.sus), lerp(brow[1], -12, T.sus)]; m = "tight"; mTilt = 0.15 * T.sus;
      look = [lerp(look[0], 0.75, T.sus), lerp(look[1], 0.05, T.sus)];
      look = [lerp(look[0], -0.05, toLens), lerp(look[1], 0, toLens)]; fdx = lerp(fdx, 0.02, toLens);
      lid = 0.12 * T.sus; tilt = 0.06 * T.lean;
    }
  } else if (id === 3) {
    if (T.shrug > 0.01) { brow = [lerp(-3, -14, T.shrug), lerp(-3, -6, T.shrug)]; m = T.shrug > 0.5 ? "o" : m; tilt = -0.1 * T.shrug; }
    if (T.proud > 0.01) { m = "grin"; brow = [-10, -10]; bot = 0.3 * T.proud; fdy += 0.01 * T.proud; }
    if (T.nod !== 0) tilt += 0.02 * T.nod;
    if (T.alarm > 0.01) { wide = 0.55 * T.alarm; brow = [lerp(brow[0], -18, T.alarm), lerp(brow[1], -18, T.alarm)]; m = "O"; bot = 0; }
    if (T.worry > 0.01) { wide = lerp(wide, 0.25, T.worry); brow = [lerp(brow[0], -16, T.worry), lerp(brow[1], -4, T.worry)]; m = "wobble"; }
    if (T.flinch > 0.05) wide = Math.max(wide, 0.4 * T.flinch);
    if (T.sad > 0.01) { brow = [lerp(brow[0], -16, T.sad), lerp(brow[1], 2, T.sad)]; m = T.sad > 0.5 ? "sigh" : m; lid = 0.12 * T.sad; look = [lerp(look[0], -0.2, T.sad), lerp(look[1], 0.6, T.sad)]; }
  } else if (id === 4) {
    if (T.worry > 0.01) { brow = [lerp(-3, -14, T.worry), lerp(-3, -3, T.worry)]; m = "wobble"; }
    if (T.look < -0.3) { m = "tight"; brow = [-6, -2]; }
    if (T.cheer > 0.01) { m = "bliss"; brow = [-12, -12]; bot = 0.3 * T.cheer; }
    if (T.grin > 0.01 && M.flat < 0.5) { m = "grin"; brow = [-11, -11]; bot = 0.2 * T.grin; blush = 0.45; }
    // THE MEME: a flat line, the face slides to the lens, eyes round + open + LEVEL, looking just through the lens
    if (M.on > 0.01) {
      if (M.flat > 0.5) m = "flat";
      fdx = lerp(fdx, 0, M.look); fdy = lerp(fdy, -0.01, M.look); look = [lerp(look[0], 0, M.look), lerp(look[1], 0.05, M.look)];
      brow = [lerp(brow[0], -2, M.flat), lerp(brow[1], -2, M.flat)]; bot = lerp(bot, 0, M.flat); wide = 0.15 * M.flat; blush = lerp(blush, 0.05, M.deflate);
      tilt = -0.02 * M.deflate;
    }
  }
  const bl = M.on > 0.01 ? 0 : tummyBlinkAt(t);
  const s: TummyS = { sq, hop, lean, tilt, aR, aL, fdx, fdy, eyes: eyes2(Math.max(lid, bl), look, { bot, wide }), brow, m, hat: M.hat, twitch: M.twitch, trowel, tile, blush, mTilt };
  return { s, J, K };
};
const tummyPts = (s: TummyS): P2[] => {
  const T = tBody(s), pts: P2[] = [T(mU(-0.66, 1.5)), T(mU(0.66, 1.5)), T(mU(-0.66, 0.3)), T(mU(0.66, 0.3)), mU(-0.45, 0), mU(0.45, -0.02), ...armPts([s.aR, s.aL])];
  if (s.trowel) pts.push([s.trowel.at[0] + 0.3 * UM, s.trowel.at[1] - 0.1 * UM], [s.trowel.at[0] - 0.1 * UM, s.trowel.at[1] + 0.05 * UM]);
  if (s.tile) pts.push([s.tile.c[0] - s.tile.s * 0.7, s.tile.c[1] - s.tile.s * 0.7], [s.tile.c[0] + s.tile.s * 0.7, s.tile.c[1] + s.tile.s * 0.7]);
  return pts;
};

// ======================================================================================================================
// THE CREW
// ======================================================================================================================
type CrewDef = { look: Look; hat: string; band: string; seed: number };
const mkLook = (shirt: string, skin: string): Look => ({ skin, cloth: shirt, clothDk: mul(shirt, [0.78, 0.78, 0.8]), cuff: mul(shirt, [0.7, 0.7, 0.74]), pants: SM_PAL.overall, pantsDk: SM_PAL.overallDk, shoe: SM_PAL.boot, shoeDk: "#4a2a18", sole: "#3a2214" });
const CREW_DEFS: CrewDef[] = [
  { look: mkLook(SM_PAL.shirtA, "#f2c49a"), hat: SM_PAL.crewHat, band: SM_PAL.crewHatB, seed: 31 },
  { look: mkLook(SM_PAL.shirtB, "#c88a62"), hat: SM_PAL.crewHatB, band: SM_PAL.crewHat, seed: 32 },
  { look: mkLook(SM_PAL.shirtC, "#ffd9b8"), hat: SM_PAL.crewHat, band: SM_PAL.crewHatB, seed: 33 },
];
const HEAD_A = 0.235 * UM;
type CrewS = {
  pelvis: P2; lean: number; aR: ArmX; aL: ArmX; hdy: number; tilt: number; eyes: Eye2; brow: [number, number]; m: CMouth;
  legs: [number, number]; roller?: { G: P2; R: P2 }; trowel?: { at: P2; an: number; dir: number };
};
const crewHC = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + s.hdy * UM]; };
const overallsFront = (q: Pen) => {
  const bib: P2[] = [[-0.52 * TORSO_RX, -0.42 * TORSO_RY], [0.52 * TORSO_RX, -0.42 * TORSO_RY], [0.6 * TORSO_RX, 0.3 * TORSO_RY], [1.5 * TORSO_RX, 0.3 * TORSO_RY], [1.5 * TORSO_RX, 1.6 * TORSO_RY], [-1.5 * TORSO_RX, 1.6 * TORSO_RY], [-1.5 * TORSO_RX, 0.3 * TORSO_RY], [-0.6 * TORSO_RX, 0.3 * TORSO_RY]];
  q.poly(bib, SM_PAL.overall, 3.6);
  for (const sd of [-1, 1]) {
    q.stroke([[sd * 0.42 * TORSO_RX, -0.4 * TORSO_RY], [sd * 0.62 * TORSO_RX, -1.1 * TORSO_RY]], 0.07 * UM + 7, INK);
    q.stroke([[sd * 0.42 * TORSO_RX, -0.4 * TORSO_RY], [sd * 0.62 * TORSO_RX, -1.1 * TORSO_RY]], 0.07 * UM, SM_PAL.overall);
    q.ell(sd * 0.4 * TORSO_RX, -0.3 * TORSO_RY, 0.022 * UM, 0.022 * UM, SM_PAL.hazard, 3);
  }
  q.poly(rrect(-0.28 * TORSO_RX, -0.2 * TORSO_RY, 0.28 * TORSO_RX, 0.12 * TORSO_RY, 4), SM_PAL.overallDk, 3);
  q.stroke([[-1.5 * TORSO_RX, 0.3 * TORSO_RY], [-0.6 * TORSO_RX, 0.3 * TORSO_RY]], 3, rgba(INK, 0.5)); q.stroke([[0.6 * TORSO_RX, 0.3 * TORSO_RY], [1.5 * TORSO_RX, 0.3 * TORSO_RY]], 3, rgba(INK, 0.5));
};
const drawCrew = (p: Pen, d: CrewDef, s: CrewS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = d.look;
  drawLegs(p, standLeg2(s.pelvis, -1, -0.1 + s.legs[0], Math.max(0, s.legs[0]) * 0.4), standLeg2(s.pelvis, 1, 0.1 + s.legs[1], Math.max(0, -s.legs[1]) * 0.4), L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), mul(L.skin, [0.95, 0.88, 0.88]), 4.5));
  drawTop(p, B.torso, s.lean, L, LT, { w: 1.06, seed: d.seed, rib: false, neck: true, extra: overallsFront });
  const hc = crewHC(s), a = HEAD_A;
  local(p, hc[0], hc[1], s.tilt, () => {
    for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, L.skin, 4.5); p.ell(sd * 0.98 * a, 0.09 * a, 0.075 * a, 0.12 * a, rgba("#b8644a", 0.45), 0); }
    const hpz = thru([-0.98 * a, 0.05 * a], [0, -1.02 * a], [0.98 * a, 0.05 * a], 16).concat(thru([0.96 * a, 0.12 * a], [0, 1.0 * a], [-0.96 * a, 0.12 * a], 16));
    p.shadedFill(hpz, L.skin, mul(L.skin, [0.92, 0.8, 0.82]), LT, a, 0.4);
    p.inkRing(hpz, 5.4, 7, 0.4);
    const es = (0.8 * a) / B_A;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.37 * a, -0.02 * a, 0, () => cuteEye(p, 0, 0, { ...(sd < 0 ? s.eyes.R : s.eyes.L), sd, skin: L.skin }), es);
    for (const sd of [-1, 1]) { const by = sd < 0 ? s.brow[0] : s.brow[1]; p.stroke(thru([sd * 0.22 * a, -0.36 * a + by], [sd * 0.37 * a, -0.43 * a + by], [sd * 0.52 * a, -0.38 * a + by * 0.8], 6), 0.06 * a, "#3a2418"); }
    p.ell(0, 0.22 * a, 0.13 * a, 0.1 * a, mul(L.skin, [0.96, 0.82, 0.78]), 3.4);
    for (const sd of [-1, 1]) p.ell(sd * 0.55 * a, 0.32 * a, 0.12 * a, 0.07 * a, rgba(SM_PAL.cheek, 0.35), 0);
    local(p, 0, 0.58 * a, 0, () => crewMouth(p, s.m, 0, 0, a / 50, 1));
    // THE HARD HAT: a dome + a brim + a coloured band
    const dome = thru([-1.02 * a, -0.42 * a], [0, -1.32 * a], [1.02 * a, -0.42 * a], 18);
    p.poly(dome, d.hat, 4.6);
    p.clip(dome, () => { p.poly(rrect(-1.2 * a, -0.62 * a, 1.2 * a, -0.44 * a, 2), d.band, 0); p.poly(rrect(-0.08 * a, -1.4 * a, 0.08 * a, -0.44 * a, 3), rgba(INK, 0.12), 0); p.stroke(thru([-0.7 * a, -0.7 * a], [-0.5 * a, -1.0 * a], [-0.15 * a, -1.14 * a], 6), 7, rgba(WHITE, 0.55)); });
    p.poly(dome, null, 4.6);
    p.poly(rrect(-1.2 * a, -0.48 * a, 1.2 * a, -0.36 * a, 0.06 * a), d.hat, 4.2);
  });
  sleeveArm(p, s.aR, L, "arm", LT); sleeveArm(p, s.aL, L, "arm", LT);
  if (s.roller) drawRoller(p, s.roller.G, s.roller.R, UM);
  if (s.trowel) drawTrowel(p, s.trowel.at, s.trowel.an, s.trowel.dir, UM);
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  p.ol = olS;
};
type CPlan = { s: CrewS; J: Proj; K: Card; def: CrewDef };
const crewPlan = (id: number, t: number, C: V3, i: number): CPlan => {
  const f = t * FPS, W = crewAt(id, t, i), K = cardOf(crewSoles(id, t, i), BEAN_SC * CREW_SC, C), J = projector(K, C);
  const br = cycSin(f, 1, 0.2 + 0.3 * i);
  const walking = !Number.isNaN(W.walk), wph = walking ? ((W.walk + 4 * i) / 7) * Math.PI : 0;
  const bob = walking ? Math.abs(Math.sin(wph)) : 0;
  const zipB = W.zip > 0.01 ? Math.abs(Math.sin(((f + 3 * i) / 3) * Math.PI)) * W.zip : 0;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.015 * UM * bob - 0.012 * UM * zipB];
  const lean = 0.004 * br + (walking ? 0.03 * Math.sin(wph) : 0) + 0.03 * W.zip * (i % 2 ? 1 : -1);
  const Bp = bodyPts(pelvis, lean), shR = Bp.shR, shL = Bp.shL;
  const legs: [number, number] = walking ? [0.07 * Math.sin(wph), -0.07 * Math.sin(wph)] : [0, 0];
  const rest = (S: P2, sd: -1 | 1) => arm3(J, S, Wm(S, -sd * 0.03, 0.17 + 0.002 * br, 0.15), [sd, 1, 0.1], hp("rest", sd, false), { ha: -sd * 1.2 });
  const palmUp = (S: P2, sd: -1 | 1, dx: number, dy: number, ha: number) => arm3(J, S, Wm(S, sd * dx, dy, 0.14), [sd, 0.8, -0.2], hp("open", sd, true), { ha: sd * ha });
  let aR = rest(shR, -1), aL = rest(shL, 1);
  let roller: CrewS["roller"], trowel: CrewS["trowel"];
  let m: CMouth = "smile", brow: [number, number] = [-4, -4], bot = 0.1, look: P2 = [0.1, 0];
  if (id === 3) {
    // THE ROLLER: the head ON crewAt.roller (rolling) or carried up at chest height (walking / posing); both fists on the short grip
    let R: P2;
    // (the story's contact y is the crew's HEAD height at CREW_SC: the head stays on the coat front x, pinned to their SHOULDER band so both
    // fists on the short grip stay at CHEST height)
    if (W.roller) { const r = J.pr(J.w3(W.roller) as T3); R = [r[0], shR[1] - 0.02 * UM - 0.06 * UM * W.roll]; }
    else R = [shL[0] + 0.2 * UM, shL[1] - 0.02 * UM];
    const G: P2 = [R[0] - 0.2 * UM, R[1] + 0.22 * UM], G2: P2 = [G[0] + 0.06 * UM, G[1] - 0.065 * UM];
    aR = armOnto(J, shR, G, 0.2 * UM, [0, -PALM_C], 1.05, hp("grip", -1, false), [-1, 1, 0.1]);
    aL = armOnto(J, shL, G2, 0.2 * UM, [0, -PALM_C], 1.05, hp("grip", 1, false), [1, 1, 0.1]);
    if (W.proud > 0.001) {
      // TA-DA: the LEFT hand lets go + opens up beside his shoulder (the roller stays in the right fist at chest height)
      aL = mixUp(J, shL, aL, palmUp(shL, 1, 0.14, -0.04, 0.45), W.proud, 0.04);
      m = "bliss"; bot = 0.4 * W.proud; brow = [-10, -10];
    }
    roller = { G, R };
    look = W.roller ? [0.6, -0.2] : walking ? [f < 300 ? 0.5 : -0.5, 0] : [0, 0];
    if (W.roller) m = "grin";
  } else if (id === 4) {
    // THE TROWEL in his RIGHT fist (screen-left), blade out to the left; TAPS at chest / shoulder height during the time-lapse
    const tap = W.zip > 0.01 ? Math.sin(((f + 2 * i) / 3) * Math.PI) * W.zip : 0;
    aR = arm3(J, shR, Wm(shR, -0.08, 0.12 - 0.06 * Math.max(0, tap), 0.17), [-1, 1, 0.1], hp("grip", -1, false), { ha: -0.15 - 0.25 * tap });
    if (W.zip > 0.01) aL = mixUp(J, shL, aL, palmUp(shL, 1, 0.12, 0.08, 0.9), W.zip * 0.6, 0.03);
    if (W.cheer > 0.001) {
      aR = mixUp(J, shR, aR, arm3(J, shR, Wm(shR, -0.1, -0.05, 0.12), [-1, 0.8, -0.2], hp("grip", -1, false), { ha: -0.3 }), W.cheer, 0.03);
      aL = mixUp(J, shL, aL, palmUp(shL, 1, 0.12, -0.06, 0.35), W.cheer, 0.03);
      m = "bliss"; bot = 0.4 * W.cheer; brow = [-12, -12];
    } else if (W.zip > 0.3) { m = "grin"; brow = [-8, -8]; look = [i % 2 ? 0.5 : -0.5, -0.2]; }
    const g = gripAt(aR);
    trowel = { at: g.at, an: g.an * 0.3 - 0.05, dir: -1 };
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  const s: CrewS = { pelvis, lean, aR, aL, hdy: 0.003 * br + 0.01 * bob, tilt: walking ? 0.03 * Math.sin(wph) : 0.03 * zipB, eyes: eyes2(blinkF(f, 17 + 23 * i), look, { bot }), brow, m, legs, roller, trowel };
  return { s, J, K, def: CREW_DEFS[i % 3] };
};
const crewPts = (s: CrewS): P2[] => {
  const hc = crewHC(s), r = HEAD_A, pts: P2[] = [[hc[0] - 1.4 * r, hc[1] - 1.5 * r], [hc[0] + 1.4 * r, hc[1] + 1.1 * r], ...armPts([s.aR, s.aL]), [300, 990], [300 - 0.3 * UM, 900], [300 + 0.3 * UM, 900]];
  if (s.roller) pts.push([s.roller.R[0] - 0.14 * UM, s.roller.R[1] - 0.07 * UM], [s.roller.R[0] + 0.14 * UM, s.roller.R[1] + 0.07 * UM], s.roller.G);
  if (s.trowel) pts.push([s.trowel.at[0] - 0.3 * UM, s.trowel.at[1] - 0.1 * UM], [s.trowel.at[0] + 0.3 * UM, s.trowel.at[1] + 0.08 * UM]);
  return pts;
};

// ======================================================================================================================
// BEAN ON THE MONITOR (shot 2)
// ======================================================================================================================
/** monitor-BEAN's figure scale (x BEAN's) and the figure height (m) that sits at the screen centre */
const MON_SC = 0.5, MON_MID_Y = 1.0, MON_DZ = 0.06;
type MPlan = { s: SmBeanS; K: Card; J: Proj; clip: P2[] };
const monCard = (id: number, t: number): Card => {
  const M = monBodyAt(id, t), n: V3 = [Math.sin(M.yaw), 0, Math.cos(M.yaw)];
  return { O: [M.screen[0] + n[0] * MON_DZ, M.screen[1] - 0.04 - MON_MID_Y * MON_SC, M.screen[2] + n[2] * MON_DZ], S: BEAN_SC * MON_SC, yaw: M.yaw, roll: 0 };
};
const monPlan = (id: number, t: number, C: V3): MPlan => {
  const f = t * FPS, Mo = monAt(id, t), K = monCard(id, t), J = projector(K, C), Mb = monBodyAt(id, t);
  const br = cycSin(f, 2, 0.4);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]], lean = 0.004 * br - 0.04 * Mo.gasp, B = bodyPts(pelvis, lean);
  const shR = B.shR, shL = B.shL;
  const munch = Mo.chew * (0.5 + 0.5 * Math.sin(f * 0.75));
  const headDy = 0.006 * UM * munch + 0.004 * UM * br, tilt = -0.05 * Mo.look - 0.04 * Mo.gasp;
  const hc: P2 = [B.head[0], B.head[1] + headDy];
  const mouth = rotP([hc[0] + MOUTH_V[0] * HEAD_K, hc[1] + MOUTH_V[1] * HEAD_K], hc, tilt);
  // the RIGHT hand rests at his chest; the LEFT holds the burger: at his mouth while munching, down to the chest on the look, then THE
  // HIDE: out to his side at SHOULDER height, then tucked behind his upper back
  const aR = arm3(J, shR, Wm(shR, 0.02, 0.17 + 0.002 * br, 0.15), [-1, 1, 0.1], hp("rest", -1, false), { ha: 1.2 });
  const eat = armOnto(J, shL, [mouth[0] + 0.03 * UM, mouth[1] + (0.11 + 0.015 * munch) * UM], 0.24 * UM, [0, -PALM_C], -0.1, hp("grip", 1, false), [1, 1, -0.1]);
  const chest = arm3(J, shL, Wm(shL, -0.02, 0.2, 0.2), [1, 1, 0.1], hp("grip", 1, false), { ha: -0.12 });
  const side = arm3(J, shL, Wm(shL, 0.3, 0.02, 0.04), [1, 0.6, -0.4], hp("grip", 1, false), { ha: 0.6 });
  const back = arm3(J, shL, Wm(shL, -0.1, 0.16, -0.22), [1, 0.9, -0.5], hp("grip", 1, false), { ha: 0.2 });
  let aL = mixUp(J, shL, chest, eat, Mo.chew, 0.0);
  const hd = Mo.hide;
  if (hd > 0.001) aL = hd < 0.55 ? mixUp(J, shL, aL, side, hd / 0.55, 0.04) : mixUp(J, shL, side, back, (hd - 0.55) / 0.45, 0.0);
  const backL = hd >= 0.55;
  const pl = palmOf(aL);
  const burger = { c: [pl[0] + 0.01 * UM, pl[1] - 0.085 * UM] as P2, w: BURGER_W * (aL.hk ?? 1), an: -0.06, k: 1 };
  const h = headDefaultsNB(LT, Math.floor(f / 2) % 2);
  h.cheeks = 0.4 * Mo.chew * (0.7 + 0.3 * munch);
  h.mouth = Mo.gasp > 0.3 ? "ooh" : Mo.chew > 0.5 ? "sealed" : "smile";
  h.brow = [lerp(-6, -22, Mo.gasp), lerp(-6, -14, Mo.gasp)]; h.blush = 0.3;
  const look: P2 = [lerp(0.15, -0.7, Mo.look), lerp(0.1, 0, Mo.look)];
  const wide = 0.6 * Mo.gasp, bl = Mo.gasp > 0.1 ? 0 : blinkF(f, 37);
  const eyes = { R: { lid: bl, wide, look }, L: { lid: bl, wide, look } };
  const s: SmBeanS = { light: LT, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: standLeg2(pelvis, -1, -0.1), legL: standLeg2(pelvis, 1, 0.1), legs: false, armR: safeT(aR, -1), armL: safeT(aL, 1), backL, head: h, headTilt: tilt, headDy, headDx: 0, eyes, burger };
  // the screen rect on the card (units): its 4 corners on the screen plane
  const n: V3 = [Math.sin(Mb.yaw), 0, Math.cos(Mb.yaw)], rt: V3 = [n[2], 0, -n[0]];
  const clip: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => J.pr(J.w3(at(Mb.screen, rt[0] * x * Mb.w * 0.46, y * Mb.h * 0.44, rt[2] * x * Mb.w * 0.46))));
  return { s, K, J, clip };
};
/** the live picnic feed behind monitor-BEAN (a warm sky, a low sun, a hill of grass), clipped to the screen */
const drawFeed = (p: Pen, clip: P2[]) => {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of clip) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const g = p.g, sky = g.createLinearGradient(0, y0, 0, y1);
  sky.addColorStop(0, SM_PAL.skyHigh); sky.addColorStop(0.7, SM_PAL.skyLow);
  g.fillStyle = sky; g.fillRect(x0 - 10, y0 - 10, x1 - x0 + 20, y1 - y0 + 20);
  p.ell(x1 - (x1 - x0) * 0.14, y0 + (y1 - y0) * 0.5, (x1 - x0) * 0.06, (x1 - x0) * 0.06, SM_PAL.sun, 0);
  p.poly([[x0 - 10, y0 + (y1 - y0) * 0.66], ...thru([x0, y0 + (y1 - y0) * 0.66], [(x0 + x1) / 2, y0 + (y1 - y0) * 0.58], [x1, y0 + (y1 - y0) * 0.7], 12), [x1 + 10, y1 + 10], [x0 - 10, y1 + 10]], SM_PAL.grass, 0);
};

// ======================================================================================================================
// THE CONTRACT HELPERS + smChars
// ======================================================================================================================
export type SmWho = "tummy" | "w0" | "w1" | "w2" | "monBean";
type AnyPlan = { kind: "t"; P: TPlan } | { kind: "c"; P: CPlan } | { kind: "m"; P: MPlan };
const CACHE = new Map<string, AnyPlan>();
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
const planFor = (id: number, t: number, who: string, C?: V3): AnyPlan => {
  const Cc = C ?? camOf(id, F(t)).C, key = `${id}|${who}|${t.toFixed(4)}|${ck(Cc)}`;
  let P = CACHE.get(key);
  if (!P) {
    P = who === "tummy" ? { kind: "t", P: tummyPlan(id, t, Cc) } : who === "monBean" ? { kind: "m", P: monPlan(id, t, Cc) } : { kind: "c", P: crewPlan(id, t, Cc, Number(who.slice(1)) || 0) };
    if (CACHE.size > 160) CACHE.clear();
    CACHE.set(key, P);
  }
  return P;
};
/** the drawn head centre (world) of a supporting character (Tummy: his face centre) */
export const smCharHead = (id: number, t: number, who: SmWho | string): V3 => {
  const A = planFor(id, t, who);
  if (A.kind === "t") { const fc = tummyFace(A.P.s); return A.P.J.world([fc[0], fc[1], 0]); }
  if (A.kind === "c") { const hc = crewHC(A.P.s); return A.P.J.world([hc[0], hc[1], 0]); }
  const s = A.P.s, B = bodyPts(s.pelvis, s.lean); return A.P.J.world([B.head[0], B.head[1] + s.headDy, 0]);
};
/** a supporting character's hand (world, the palm centre). side R = his RIGHT (screen-left), L = his LEFT. TUMMY: R = the last tile + the
 *  brow wipe (shot 4), L = the trowel; the crew: both on the roller grip (shot 3), R = the trowel (shot 4); monitor-BEAN: L = the burger */
export const smHandAt = (id: number, t: number, who: SmWho | string, side: "R" | "L" = "R"): V3 => {
  const A = planFor(id, t, who);
  const arm = A.kind === "m" ? (side === "R" ? A.P.s.armR : A.P.s.armL) : side === "R" ? A.P.s.aR : A.P.s.aL;
  const J = A.P.J, q = palmOf(arm);
  return J.world(J.un(q, arm.W[2]));
};

export const smChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  if (id >= 2 && id <= 4) {
    const A = planFor(id, t, "tummy", C);
    if (A.kind === "t") {
      const { s, K } = A.P;
      windowed(out.places, B, `tummy|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, K, bbOf(tummyPts(s), 0.06 * UM), (p) => drawTummy(p, s), { shadow: true, cap: 2048 });
      blob(out, K.O[0], 0, K.O[2] + 0.05, (K.S / BEAN_SC) * 1.1, 0.5);
    }
    for (let i = 0; i < CREW_N; i++) {
      if (!crewAt(id, t, i).on) continue;
      const Ac = planFor(id, t, `w${i}`, C);
      if (Ac.kind !== "c") continue;
      const { s, K, def } = Ac.P;
      windowed(out.places, B, `crew${i}|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, K, bbOf(crewPts(s), 0.06 * UM), (p) => drawCrew(p, def, s), { shadow: true, cap: 1280 });
      blob(out, K.O[0], 0, K.O[2] + 0.05, K.S / BEAN_SC, 0.45);
    }
  }
  if (id === 2) {
    const A = planFor(id, t, "monBean", C);
    if (A.kind === "m") {
      const { s, K, clip } = A.P;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (const [x, y] of clip) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      windowed(out.places, B, `monBean|${fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), legR: 0, legL: 0 })}`, K, [x0, y0, x1, y1], (p) => {
        const g = p.g; g.save(); g.beginPath(); clip.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip();
        drawFeed(p, clip);
        smBean(p, s);
        g.fillStyle = "rgba(120,170,255,0.07)"; g.fillRect(x0, y0, x1 - x0, y1 - y0);
        for (let y = y0; y < y1; y += 9) { g.fillStyle = "rgba(20,30,60,0.05)"; g.fillRect(x0, y, x1 - x0, 3); }
        g.restore();
      }, { shadow: false, cap: 1280 });
    }
  }
};
