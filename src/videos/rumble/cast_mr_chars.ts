// OWNER: cast (agent c). THE CREW of "Muscle Rumble": generic beans on BEAN's skeleton (BEAN units, the same 3D-solved limbs: cast_tn_kit
// arm3 / armOnto) with THE SAME finger-level hand (cast_rl_limb rlArm -> cast_tn_hand tnHand) in their own skins + sleeves. The worker look
// (hard hat, coveralls, boots) is the ghost FINAL crew's (cast_gh_chars), re-coloured.
//   THE FIBRE WORKERS (2, THE MUSCLE HALL): little bean workers in ORANGE coveralls + YELLOW hard hats (no letters), the near TEAM_K members
//     of every rope's team (the sets instance the far ones). Each card stands AT its grip (ropeGrip: both fists ON the rope at his
//     screen-left side, at belly height); a YANK (twitchK: the whole team of one rope together, out of step with the neighbours) = a heave:
//     he leans away + squats, a grunt face, a sweat flick. Cards are shared textures (key = pose + look + size tier).
//   THE EAR GUARD (3, THE HUM LAB): a sleepy generic bean watchman in a BLUE peaked cap + a blue jacket, sitting on the front edge of his stool
//     (GUARD_SEAT_H), arms folded on his tummy, ASLEEP (a slow snore: the chest rises, the head nods, a slack "o" mouth), peeks ONE eye open
//     (654-660) at the ruler, shuts it again.
//   THE MINI-CROWD (5 after the curtain, 6): fans in the pit seen from BEHIND (the camera is behind them): dark concert SILHOUETTES with a warm
//     stage rim light; in 6 they CHEER: arms up, OPEN hands or fists (never a single finger, never horns), bouncing on every strum.
//   THE CRICKET (5): a small green cartoon cricket on the stage edge (side view, big eye, antennae); on each chirp (stageAt.cricket) its wings
//     lift + rub and the antennae flick.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Place, SU } from "../bridge/cast";
import { V3, ARM, LAB, STAGE, twitchK, ropeGrip, ROPE_HALF, ROPE_Y, ROPE_R, WORKER_SC, GUARD_L, GUARD_SC, humAt, stageAt, memeAt, fanSoles, FAN_SC, CRICKET_L, MR_PAL, hash2 } from "./story";
import { CamB, cardOf, unitW, ndc, visH } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, cl01, face, Expr, glow } from "./cast_kit";
import { UM, mU, LegS, handP, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { F, fkey, at, sm, arm3, armOnto, ArmX, armKey, windowed, Proj, projector } from "./cast_tn_kit";

const FIST_C = 23;
/** a FLAT projector (orthographic card units): shared worker / fan textures never depend on the camera */
const FLAT = { pr: (P: [number, number, number]): P2 => [P[0], P[1]], k: () => 1, un: (U: P2, z: number): [number, number, number] => [U[0], U[1], z], zOf: () => 0, w3: () => [0, 0, 0], world: () => [0, 0, 0], du: 1e9 } as unknown as Proj;
const legsOf = (pelvis: P2, spread = 0.1, dx = 0, bend = 0): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + dx + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * (0.15 + bend), 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1), mk(1)];
};
const boot = (p: Pen, A: P2, sd: number, col: string, dk: string) => local(p, A[0], A[1] + SHOE_DY, 0, () => {
  p.poly([[-34 * sd, 4], [-38 * sd, -30], [-4 * sd, -36], [34 * sd, -24], [56 * sd, -8], [56 * sd, 6]], col, 4.6);
  p.poly(rrect(-40, -2, 58, 10, 4).map(([x, y]) => [x * sd, y] as P2), dk, 4);
  p.ell(10 * sd, -26, 11, 5, rgba(WHITE, 0.25), 0);
});
/** the texture size tier for a card of height hM metres at world point X seen from B */
const tier = (B: CamB, X: V3, hM: number): [number, number, number] => {
  const d = Math.max(0.1, ndc(B, X)[2]), px = (hM / visH(B, d)) * 2560 * 1.15;
  for (const h of [160, 320, 640, 1024, 1600]) if (px <= h * 0.92) return [Math.round(h * 0.6), h, h / 1000];
  return [1200, 2000, 2];
};

// ======================================================================================================================
// THE FIBRE WORKERS
// ======================================================================================================================
const COVER = MR_PAL.coverall, COVER_DK = "#d0602e", BOOT_C = "#6a3e24", BOOT_DK = "#2a1a12", TEE_W = "#f6f2ea";
const LOOKS: { skin: string; hair: string }[] = [{ skin: "#f6c29a", hair: "#6a3a22" }, { skin: "#d99a6c", hair: "#2a1a14" }, { skin: "#ffd6b8", hair: "#c8642a" }, { skin: "#b87a52", hair: "#1a1210" }];
/** how many of each team's workers are drawn as cards (k 0 .. TEAM_K-1: the sets instance the rest) */
export const TEAM_K = 4;
/** the worker head: radius (units) + centre (card units) */
const CR_A = 0.235 * UM, CREW_HC = mU(0, 1.34);
const hardHat = (p: Pen, a: number, col: string, lt: number) => {
  // a real CONSTRUCTION HELMET (ghost QA-A 9): a tall dome with ribs, a thin FLAT brim all round, a shine
  const dk = mul(col, [0.72, 0.66, 0.6]);
  const dome: P2[] = [...thru([-1.0 * a, -0.44 * a], [-0.9 * a, -1.34 * a], [0, -1.42 * a], 12), ...thru([0, -1.42 * a], [0.9 * a, -1.34 * a], [1.0 * a, -0.44 * a], 12).slice(1)];
  p.gradFill(dome, col, dk, lt, 0.3); p.poly(dome, null, 5);
  const rg: P2[] = [...thru([-0.13 * a, -0.46 * a], [-0.15 * a, -1.16 * a], [0, -1.43 * a], 10), ...thru([0, -1.43 * a], [0.15 * a, -1.16 * a], [0.13 * a, -0.46 * a], 10).slice(1)];
  p.poly(rg, mul(col, [1.08, 1.08, 1.12]), 3.4);
  for (const sd of [-1, 1]) p.stroke(thru([sd * 0.55 * a, -0.47 * a], [sd * 0.62 * a, -1.0 * a], [sd * 0.3 * a, -1.33 * a], 10), 3.2, rgba(INK, 0.4));
  p.stroke(thru([-0.72 * a, -0.66 * a], [-0.66 * a, -1.06 * a], [-0.4 * a, -1.26 * a], 8), 0.07 * a, rgba(WHITE, 0.65));
  const brim: P2[] = [...thru([-1.2 * a, -0.46 * a], [0, -0.54 * a], [1.2 * a, -0.46 * a], 14), ...thru([1.2 * a, -0.46 * a], [0, -0.32 * a], [-1.2 * a, -0.46 * a], 14).slice(1)];
  p.poly(brim, mul(col, [0.92, 0.9, 0.86]), 5);
  p.stroke(thru([-1.08 * a, -0.45 * a], [0, -0.39 * a], [1.08 * a, -0.45 * a], 12), 2.6, rgba(WHITE, 0.5));
};
/** (QA fix A1) the HAULING pose. The worker stands ON his rope, square to the lens; the rope crosses his belly at its own projected screen angle
 *  `ra` (rad, screen x right / y down, pointing to the rope's FAR end = the tendon wall), drawn ON the card (a braided segment), BOTH fists wrapped
 *  round it (the rear fist toward the far end, the front fist toward us: never crossed / folded arms); he leans BACK against the pull (toward
 *  the near end) + braces his legs. THE YANK (y 0..1): both fists HAUL along the rope toward him, he throws his weight back + squats, a grunt.
 *  y = his yank (quantised), v = the look variant */
const ropeSeg = (p: Pen, G: P2, d: P2, L0: number, L1: number, r: number) => {
  const n: P2 = [-d[1], d[0]], A: P2 = [G[0] - d[0] * L0, G[1] - d[1] * L0], Bq: P2 = [G[0] + d[0] * L1, G[1] + d[1] * L1];
  const quad: P2[] = [[A[0] + n[0] * r, A[1] + n[1] * r], [Bq[0] + n[0] * r, Bq[1] + n[1] * r], [Bq[0] - n[0] * r, Bq[1] - n[1] * r], [A[0] - n[0] * r, A[1] - n[1] * r]];
  p.poly(quad, MR_PAL.fibre, 0);
  p.clip(quad, () => {
    // the braid: diagonal strand grooves + a glossy highlight along the top
    for (let s = -L0 - 2 * r; s < L1 + 2 * r; s += r * 0.9) {
      const c: P2 = [G[0] + d[0] * s, G[1] + d[1] * s];
      p.stroke([[c[0] + n[0] * r + d[0] * r * 0.5, c[1] + n[1] * r + d[1] * r * 0.5], [c[0] - n[0] * r - d[0] * r * 0.5, c[1] - n[1] * r - d[1] * r * 0.5]], r * 0.22, rgba(MR_PAL.fibreDk, 0.85));
    }
    p.stroke([[A[0] + n[0] * r * 0.45, A[1] + n[1] * r * 0.45], [Bq[0] + n[0] * r * 0.45, Bq[1] + n[1] * r * 0.45]], r * 0.28, rgba(MR_PAL.fibreHi, 0.8));
  });
  // ink only along the two long sides (the ends run on into the 3D rope)
  p.stroke([quad[0], quad[1]], 4.6, INK); p.stroke([quad[2], quad[3]], 4.6, INK);
};
const workerDraw = (p: Pen, y: number, v: number, lt: number, ra: number) => {
  const olS = p.ol; p.ol = 5;
  const L = LOOKS[v % LOOKS.length];
  const d: P2 = [Math.cos(ra), Math.sin(ra)];            // toward the FAR end (the anchor); the pull is -d
  const back = d[0] > 0 ? -1 : 1, bx = Math.abs(d[0]);    // he leans back AGAINST the pull: toward -d on screen
  // THE HEAVE: squat + throw the weight back (more on the yank)
  const pelvis: P2 = [PELVIS0[0] + back * (0.02 + 0.04 * y) * UM * (0.4 + 0.6 * bx), PELVIS0[1] + (0.05 + 0.12 * y) * UM], lean = back * (0.1 + 0.28 * y) * (0.35 + 0.65 * bx);
  const B = bodyPts(pelvis, lean);
  const G: P2 = [300, 975 - (ROPE_Y / WORKER_SC) * UM];   // where the rope crosses his body (== ropeGrip, the card stands ON the rope)
  const dress = (A: ArmX): ArmX => ({ ...A, skin: L.skin, cloth: COVER, stripe: MR_PAL.hardHat, sleeveK: 0.62 });
  // both fists ON the rope: the rear one 0.13 toward the anchor, the front one 0.13 toward us; the yank hauls them 0.12 toward him
  const haul = -0.18 * y * UM, gap = 0.13 * UM;
  const hp = (s: number): P2 => [G[0] + d[0] * (s + haul), G[1] + d[1] * (s + haul)];
  const Pa = hp(gap), Pb = hp(-gap);
  // which shoulder takes which fist: the one on its own side (never crossing)
  const [PR, PLf] = Pa[0] < Pb[0] ? [Pa, Pb] : [Pb, Pa];
  // the fingers wrap round the rope: the hand points across it, downward
  let nx = -d[1], ny = d[0]; if (ny < 0) { nx = -nx; ny = -ny; }
  const ha = Math.atan2(nx, -ny);
  const armR = armOnto(FLAT, B.shR, PR, 0.1 * UM, [0, -FIST_C], ha, handP("grip", -1, false), [-1, 0.9, 0.3]);
  const armL = armOnto(FLAT, B.shL, PLf, 0.1 * UM, [0, -FIST_C], ha, handP("grip", 1, false), [1, 0.9, 0.3]);
  const [lr, ll] = legsOf(pelvis, 0.17 + 0.05 * y, back * 0.02 * UM * y, 0.3 + 0.25 * y);
  for (const Lg of [ll, lr]) { rlLeg(p, Lg, COVER, COVER_DK); boot(p, Lg.A, Lg === lr ? -1 : 1, BOOT_C, BOOT_DK); }
  p.g.save(); p.g.translate(pelvis[0], pelvis[1]); p.g.rotate(lean); p.g.translate(-pelvis[0], -pelvis[1]);
  const Bq = bodyPts(pelvis, 0);
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(L.skin, [0.92, 0.82, 0.84]), 4.5);
  const tp = blobPts(Bq.torso[0], Bq.torso[1], { a: TORSO_RX * 1.02, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 37 }, 60);
  p.shadedFill(tp, COVER, COVER_DK, lt, TORSO_RX, 0.4);
  const top = Bq.torso[1] - TORSO_RY, cx = Bq.torso[0];
  p.clip(tp, () => {
    p.poly([[cx - 0.09 * UM, top - 10], [cx + 0.09 * UM, top - 10], [cx, top + 0.11 * UM]], TEE_W, 3.6);
    p.stroke([[cx, top + 0.11 * UM], [cx, Bq.torso[1] + TORSO_RY]], 3.4, rgba(INK, 0.5));
    // the bib pocket + a reflective stripe (no letters)
    p.poly(rrect(cx - 0.07 * UM, top + 0.17 * UM, cx + 0.07 * UM, top + 0.27 * UM, 6), mul(COVER, [0.9, 0.86, 0.84]), 3.4);
    p.poly(rrect(cx - 0.3 * UM, Bq.torso[1] + 0.06 * UM, cx + 0.3 * UM, Bq.torso[1] + 0.1 * UM, 2), "#fff4c8", 2.6);
  });
  p.poly(tp, null, 5);
  // the head (the hard hat, the face: GRITTED effort -> a big GRUNT on the yank, sweat flicks)
  const hc: P2 = [CREW_HC[0], CREW_HC[1] + (pelvis[1] - PELVIS0[1])], a = CR_A;
  local(p, hc[0], hc[1], -0.12 * back * y, () => {
    for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, L.skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
    for (const sd of [-1, 1]) p.poly([[sd * 0.78 * a, -0.46 * a], [sd * 1.08 * a, -0.42 * a], [sd * 1.04 * a, -0.2 * a], [sd * 0.9 * a, -0.06 * a]], L.hair, 3.4);
    const hpts = blobPts(0, 0, headBlob(43, a, 0));
    p.shadedFill(hpts, L.skin, mul(L.skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
    p.clip(hpts, () => glow(p, 0, 0.1 * a, 1.1 * a, "#ff3a4a", 0.12 + 0.4 * y));
    p.inkRing(hpts, 5.4, 7, 0.4);
    const e: Expr = y > 0.3 ? "crackSq" : "determined";
    face(p, { e, look: [0, 0], k: 1 }, a, L.skin, 0, { nose: mul(L.skin, [1.0, 0.78, 0.74]), browW: 1.25 });
    if (y > 0.4) for (const [x, yy, r] of [[-1.2, -0.15, -0.6], [1.18, -0.05, 0.6]] as [number, number, number][])
      local(p, x * a, yy * a, r, () => { p.poly([[0, -0.2 * a], [0.1 * a, 0.03 * a], [0, 0.13 * a], [-0.1 * a, 0.03 * a]], "#bfe8ff", 3.4); p.ell(-0.03 * a, 0, 0.025 * a, 0.04 * a, rgba(WHITE, 0.85), 0); }, 0.8);
    local(p, 0, 0, -0.05 * y, () => hardHat(p, a, MR_PAL.hardHat, lt));
  });
  p.g.restore();
  // THE ROPE across his belly (over the coverall), then the arms + fists ON it
  const rr = (ROPE_R / WORKER_SC) * UM;
  ropeSeg(p, G, d, 0.34 * UM, 0.34 * UM, rr);
  rlArm(p, dress(armL)); rlArm(p, dress(armR));
  // the yank: little effort ticks off the hauling fists (toward him)
  if (y > 0.2) for (const P of [Pa, Pb]) for (const s of [-1, 1]) {
    const o: P2 = [P[0] - d[0] * 0.16 * UM + d[1] * s * 0.11 * UM, P[1] - d[1] * 0.16 * UM - d[0] * s * 0.11 * UM], e: P2 = [o[0] - d[0] * 0.16 * UM * y, o[1] - d[1] * 0.16 * UM * y];
    p.g.lineCap = "round"; p.stroke([o, e], 12, INK); p.stroke([o, e], 6, "#fff4c8");
  }
  p.ol = olS;
};
/** (QA fix A1) the card is pulled this far (m) toward the camera along its own view ray (same image, scaled): the 3D rope behind it is hidden
 *  inside his silhouette, so the painted rope across his belly + his fists read IN FRONT of the rope */
const WORKER_PULL = 0.32;
const workerCards = (P: Place[], t: number, B: CamB, C: V3, lt: number) => {
  const f = F(t);
  for (let col = -ROPE_HALF; col <= ROPE_HALF; col++) for (let k = 0; k < TEAM_K; k++) {
    const G = ropeGrip(col, k, f);
    // the card stands ON its rope at the grip (soles under the rope line)
    const O0 = at(ARM, G[0], 0, G[2]), Gw = at(ARM, G[0], G[1], G[2]);
    const dz = C[2] - O0[2];
    if (dz < 0.5 + WORKER_PULL) continue;
    // the rope's screen direction at the grip (toward the far end), quantised
    const s0 = ndc(B, Gw), s1 = ndc(B, at(Gw, 0, 0, -0.5));
    const ra = Math.round(Math.atan2(-(s1[1] - s0[1]) * 1280, (s1[0] - s0[0]) * 720) / 0.08) * 0.08;
    const v3: V3 = [C[0] - O0[0], C[1] - O0[1], C[2] - O0[2]], L3 = Math.hypot(v3[0], v3[1], v3[2]), q = WORKER_PULL / L3;
    const O: V3 = [O0[0] + v3[0] * q, O0[1] + v3[1] * q, O0[2] + v3[2] * q];
    const y = Math.round(twitchK(col, k, f) * 4) / 4, v = Math.floor(hash2(col + 31, k + 7) * LOOKS.length);
    const sz = tier(B, at(O, 0, 0.25, 0), 0.5 * (1 - q));
    P.push({ key: `worker|${y}|${v}|${ra.toFixed(2)}|${Math.round(lt * 10)}`, draw: (p) => workerDraw(p, y, v, lt, ra), x: O[0], y: O[1], z: O[2], scale: BEAN_SC * WORKER_SC * (1 - q), size: sz });
  }
};

// ======================================================================================================================
// THE EAR GUARD
// ======================================================================================================================
/** the guard's seat height (world m, the sets' stool top) + how far his card sits in front of GUARD_L (the stool's front edge) */
export const GUARD_SEAT_H = 0.5, GUARD_DZ = 0.17;
const JACKET = "#4a64b8", JACKET_DK = "#2e4280", PANTS = "#3a3f58", GSKIN = "#f2c49e";
const G_A = 0.235 * UM;
type GuardSt = { snore: number; peek: number; nod: number; ph: number };
/** the guard's head centre in his card units */
const guardHC = (s: GuardSt): P2 => { const seat = 975 - (GUARD_SEAT_H / GUARD_SC) * UM; return [300 + 0.03 * UM, seat - 0.66 * UM + 0.02 * UM * s.nod]; };
const guardDraw = (p: Pen, s: GuardSt, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const seat = 975 - (GUARD_SEAT_H / GUARD_SC) * UM, pelvis: P2 = [300, seat - 0.04 * UM];
  // the legs: thighs forward (foreshortened), the shins dangling from the stool edge, the feet crossed at the ankles
  for (const sd of [-1, 1]) {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], K: P2 = [pelvis[0] + sd * 0.13 * UM, pelvis[1] + 0.1 * UM], A: P2 = [pelvis[0] - sd * 0.02 * UM, pelvis[1] + 0.42 * UM];
    rlLeg(p, { H, K, A, foot: { kind: "none" } }, PANTS, "#262a3c");
    boot(p, [A[0], A[1] - 0.02 * UM], sd, "#3a2a22", "#1a1210");
  }
  // the torso: a blue watchman's jacket, gold buttons, a little torch on the belt; the chest rises on the snore
  const tc: P2 = [300, pelvis[1] - 0.26 * UM - 0.012 * UM * s.snore];
  const tp = blobPts(tc[0], tc[1], { a: TORSO_RX * 1.08, b: TORSO_RY * (1 + 0.03 * s.snore), nTop: 2.1, nBot: 2.8, egg: 0.1, asym: 0, rot: 0, noise: 0.01, seed: 41 }, 60);
  p.shadedFill(tp, JACKET, JACKET_DK, lt, TORSO_RX, 0.4);
  p.clip(tp, () => {
    p.stroke([[tc[0], tc[1] - TORSO_RY], [tc[0], tc[1] + TORSO_RY]], 3.4, rgba(INK, 0.45));
    for (let i = 0; i < 3; i++) p.ell(tc[0] + 10, tc[1] - 0.12 * UM + i * 0.08 * UM, 6, 6, "#ffd23a", 2.4);
    p.poly(rrect(tc[0] - 0.3 * UM, tc[1] + 0.13 * UM, tc[0] + 0.3 * UM, tc[1] + 0.17 * UM, 2), "#1e2236", 2.6);
    p.poly(rrect(tc[0] - 0.13 * UM, tc[1] - 0.17 * UM, tc[0] - 0.05 * UM, tc[1] - 0.12 * UM, 3), "#ffd23a", 2.4);   // a badge (no letters)
  });
  p.poly(tp, null, 5);
  // the arms FOLDED on his tummy (both forearms across, hands tucked: no fingers out)
  const shR: P2 = [tc[0] - 0.155 * UM, tc[1] - 0.2 * UM], shL: P2 = [tc[0] + 0.155 * UM, tc[1] - 0.2 * UM];
  const dress = (A: ArmX): ArmX => ({ ...A, skin: GSKIN, cloth: JACKET, stripe: "#ffd23a", sleeveK: 0.85 });
  const fR = arm3(FLAT, shR, [tc[0] + 0.1 * UM, tc[1] + 0.06 * UM, 0.16 * UM], [-1, 1, 0.3], handP("rest", -1, false), { ha: Math.PI / 2 + 0.3 });
  const fL = arm3(FLAT, shL, [tc[0] - 0.1 * UM, tc[1] + 0.12 * UM, 0.17 * UM], [1, 1, 0.3], handP("rest", 1, false), { ha: -Math.PI / 2 - 0.3 });
  p.poly(rrect(tc[0] - 0.055 * UM, tc[1] - TORSO_RY - 0.08 * UM, tc[0] + 0.055 * UM, tc[1] - TORSO_RY + 0.04 * UM, 10), mul(GSKIN, [0.92, 0.82, 0.84]), 4.5);
  rlArm(p, dress(fL)); rlArm(p, dress(fR));
  // the head: nodding, the CAP tipped over one eye, asleep (a slack snore "o"), THE PEEK = his screen-right eye opens
  const hc = guardHC(s), a = G_A, tilt = 0.16 + 0.05 * s.nod - 0.1 * s.peek;
  local(p, hc[0], hc[1], tilt, () => {
    for (const sd of [-1, 1]) { p.ell(sd * 0.98 * a, 0.08 * a, 0.19 * a, 0.25 * a, GSKIN, 4.5); p.ell(sd * 0.98 * a, 0.08 * a, 0.08 * a, 0.13 * a, rgba("#b86a4a", 0.45), 0); }
    const hp = blobPts(0, 0, headBlob(47, a, 0));
    p.shadedFill(hp, GSKIN, mul(GSKIN, [0.92, 0.8, 0.82]), lt, a, 0.4);
    p.inkRing(hp, 5.4, 7, 0.4);
    const e: Expr = s.peek > 0.5 ? "peek" : "snore";
    face(p, { e, look: [-0.5 * s.peek, 0.1], k: 1 }, a, GSKIN, 0, { nose: mul(GSKIN, [1.0, 0.78, 0.74]), browW: 1.2 });
    // a stubble moustache (generic, friendly)
    p.poly([[-0.2 * a, 0.33 * a], [0, 0.29 * a], [0.2 * a, 0.33 * a], [0.12 * a, 0.38 * a], [0, 0.35 * a], [-0.12 * a, 0.38 * a]], "#7a5a3a", 2.6);
    // THE CAP: a blue peaked watchman's cap, tipped down
    local(p, 0, -0.02 * a, -0.08, () => {
      const crown: P2[] = [...thru([-0.95 * a, -0.42 * a], [-0.9 * a, -1.05 * a], [0, -1.12 * a], 12), ...thru([0, -1.12 * a], [0.9 * a, -1.05 * a], [0.95 * a, -0.42 * a], 12).slice(1)];
      p.gradFill(crown, MR_PAL.guardCap, mul(MR_PAL.guardCap, [0.7, 0.7, 0.8]), lt, 0.3); p.poly(crown, null, 5);
      p.poly(rrect(-0.96 * a, -0.56 * a, 0.96 * a, -0.4 * a, 4), "#1e2448", 4);
      const peak: P2[] = [...thru([-0.9 * a, -0.42 * a], [0, -0.1 * a], [0.9 * a, -0.42 * a], 12), ...thru([0.9 * a, -0.42 * a], [0, -0.3 * a], [-0.9 * a, -0.42 * a], 12).slice(1)];
      p.poly(peak, "#14182e", 4.5);
      p.ell(0, -0.8 * a, 0.12 * a, 0.1 * a, "#ffd23a", 2.6);
    });
  });
  p.ol = olS;
};
const guardSt = (t: number): GuardSt => {
  const f = F(t), Hm = humAt(3, t);
  const ph = Math.sin((f / 44) * Math.PI * 2);
  return { snore: Math.round(ph * 4) / 4, peek: Math.round(Hm.peek * 5) / 5, nod: Math.round(ph * 4) / 4 * (1 - Hm.peek), ph: 0 };
};
const guardCard = (P: Place[], t: number, B: CamB, C: V3, lt: number) => {
  const O = at(LAB, GUARD_L[0], GUARD_L[1], GUARD_L[2] + GUARD_DZ), K = cardOf(O, BEAN_SC * GUARD_SC, C);
  const s = guardSt(t);
  windowed(P, B, `guard|${fkey(s)}|${Math.round(lt * 10)}`, K, [60, 180, 540, 990], (p) => guardDraw(p, s, lt), { shadow: true, cap: 1280 });
};
/** THE EAR GUARD's head centre (world): the Zzz + the lightfx guards */
export const guardHeadW = (_id: number, t: number): V3 => {
  const O = at(LAB, GUARD_L[0], GUARD_L[1], GUARD_L[2] + GUARD_DZ), s = guardSt(t), hc = guardHC(s);
  return [O[0] + (hc[0] - 300) * SU * BEAN_SC * GUARD_SC, O[1] + (975 - hc[1]) * SU * BEAN_SC * GUARD_SC, O[2] + 0.02];
};

// ======================================================================================================================
// THE MINI-CROWD (seen from behind: concert silhouettes) + THE CRICKET
// ======================================================================================================================
const FAN_COLS = ["#2a2440", "#30284a", "#241f38", "#2e2a46"];
/** a fan from BEHIND: pose u (0 idle .. 1 arms up), bounce, open (true: open hands, false: fists), rim (the stage light 0..1) */
const fanDraw = (p: Pen, v: number, up: number, open: boolean, rim: number) => {
  const olS = p.ol; p.ol = 4;
  const col = FAN_COLS[v % FAN_COLS.length], dk = mul(col, [0.8, 0.8, 0.85]), rimC = "#ffb070";
  const pelvis = PELVIS0, B = bodyPts(pelvis, 0);
  const [lr, ll] = legsOf(pelvis, 0.1);
  for (const Lg of [ll, lr]) rlLeg(p, Lg, dk, dk);
  // arms: down by the sides -> UP over the head (OPEN hands, palms to the stage = the backs to us; or FISTS)
  const arm = (S: P2, sd: -1 | 1): ArmX => {
    const down = arm3(FLAT, S, [S[0] + sd * 0.08 * UM, S[1] + 0.46 * UM, 0], [sd, 0.3, -0.3], handP("rest", sd, false), { ex: -sd * 0.1 });
    const upA = arm3(FLAT, S, [S[0] + sd * (0.16 + 0.04 * v) * UM, S[1] - 0.44 * UM, 0], [sd, 0.2, 0.3], handP(open ? "splay" : "fist", sd, false), { ha: sd * (0.25 + 0.06 * (v % 3)) });
    if (up <= 0.001) return down;
    if (up >= 0.999) return upA;
    // up the sides through an elbows-out key (never across the head)
    const mid = arm3(FLAT, S, [S[0] + sd * 0.4 * UM, S[1] + 0.05 * UM, 0], [sd, 0.3, 0.2], handP(open ? "splay" : "fist", sd, false), { ha: sd * 1.3 });
    return up < 0.5 ? { ...mid, ...arm3(FLAT, S, [lerp(S[0] + sd * 0.08 * UM, S[0] + sd * 0.4 * UM, up * 2), lerp(S[1] + 0.46 * UM, S[1] + 0.05 * UM, up * 2), 0], [sd, 0.3, 0], handP(open ? "splay" : "fist", sd, false), { ha: lerp(Math.PI - sd * 0.1, sd * 1.3, sm(up * 2)) }) }
      : arm3(FLAT, S, [lerp(S[0] + sd * 0.4 * UM, S[0] + sd * (0.16 + 0.04 * v) * UM, sm(up * 2 - 1)), lerp(S[1] + 0.05 * UM, S[1] - 0.44 * UM, sm(up * 2 - 1)), 0], [sd, 0.25, 0.2], handP(open ? "splay" : "fist", sd, false), { ha: lerp(sd * 1.3, sd * (0.25 + 0.06 * (v % 3)), sm(up * 2 - 1)) });
  };
  const dress = (A: ArmX): ArmX => ({ ...A, skin: dk, cloth: col, stripe: col, sleeveK: 0.5 });
  const aR = arm(B.shR, -1), aL = arm(B.shL, 1);
  const tp = blobPts(B.torso[0], B.torso[1], { a: TORSO_RX * 1.05, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 53 + v }, 60);
  p.poly(tp, col, 4);
  // the back of the head (hair) + the warm rim light from the stage on the top edges
  const hc = mU(0, 1.27), a = 0.22 * UM;
  p.poly(rrect(hc[0] - 0.05 * UM, hc[1] + 0.12 * UM, hc[0] + 0.05 * UM, hc[1] + 0.3 * UM, 8), dk, 4);
  const hp = blobPts(hc[0], hc[1], headBlob(61 + v, a, 0));
  p.poly(hp, mul(col, [0.85, 0.82, 0.9]), 4.5);
  for (const sd of [-1, 1]) p.ell(hc[0] + sd * 0.98 * a, hc[1] + 0.1 * a, 0.16 * a, 0.22 * a, dk, 3.6);
  if (rim > 0.01) {
    p.clip(hp, () => p.stroke(thru([hc[0] - 0.85 * a, hc[1] - 0.45 * a], [hc[0], hc[1] - 1.05 * a], [hc[0] + 0.85 * a, hc[1] - 0.45 * a], 12), 0.12 * a, rgba(rimC, 0.75 * rim)));
    p.clip(tp, () => p.stroke(thru([B.shR[0], B.shR[1] + 8], [B.torso[0], B.torso[1] - TORSO_RY + 6], [B.shL[0], B.shL[1] + 8], 12), 14, rgba(rimC, 0.5 * rim)));
  }
  rlArm(p, dress(aR)); rlArm(p, dress(aL));
  p.ol = olS;
};
const fanCards = (P: Place[], id: number, t: number, B: CamB, lt: number) => {
  const f = F(t);
  const M = memeAt(id, t), S5 = stageAt(id, t);
  const rim = id === 6 ? 1 : Math.round(10 * cl01(S5.curtain)) / 10;
  for (let r = 0; r < 2; r++) for (let i = -4; i <= 4; i++) {
    // (QA-B fix 2) the meme crowd: OPEN hands only
    const v = Math.floor(hash2(r * 13 + 3, i + 17) * 8), open = id === 6 || (i + r) % 2 === 0;
    // 5: a little sway (the murmur), arms down; 6: CHEER (arms up), BOUNCING on the strums (out of step by a frame per fan)
    let up = 0, hop = 0;
    if (id === 6) {
      const lag = (v % 3), st = memeAt(6, (f - lag) / 30).strum;
      up = Math.round(10 * cl01(M.cheer * (0.75 + 0.25 * st))) / 10; hop = Math.round(st * 4) / 4;
    } else if (f >= 790) up = (v % 4 === 0) ? Math.round(10 * sm((f - 790) / 12) * 0.35) / 10 : 0;
    // (QA-B fix 2) in the meme the fans crowd up to the stage edge (raised on the pit steps) so their heads + hands fill the frame bottom
    const So = fanSoles(r, i), lift = id === 6 ? 0.34 : 0, zz = id === 6 ? So[2] - 0.32 - 0.2 * r : So[2];
    const O = at(STAGE, So[0], So[1] + lift + (0.05 + 0.06 * (id === 6 ? 1 : 0)) * hop * FAN_SC, zz);
    const sz = tier(B, at(O, 0, 0.5, 0), 1.6 * FAN_SC);
    P.push({ key: `fan|${v}|${up}|${open ? 1 : 0}|${rim}|${Math.round(lt * 10)}`, draw: (p) => fanDraw(p, v, up, open, rim), x: O[0], y: O[1], z: O[2], scale: BEAN_SC * FAN_SC, size: sz });
  }
};
/** THE CRICKET (side view, facing screen-left; design units: the feet on y 975, centred on x 300; c = the chirp 0..1, ph the rub pair) */
const cricketDraw = (p: Pen, c: number, ph: number) => {
  const olS = p.ol; p.ol = 7;
  const G = MR_PAL.cricket, Gd = mul(G, [0.66, 0.72, 0.6]), Gl = mul(G, [1.25, 1.18, 1.2]);
  // the legs: the big folded hind leg (a jumper), two small front legs
  p.stroke([[400, 900], [470, 780], [520, 965]], 22, INK); p.stroke([[400, 900], [470, 780], [520, 965]], 12, Gd);
  for (const x of [230, 300]) { p.stroke([[x, 900], [x - 25, 970]], 14, INK); p.stroke([[x, 900], [x - 25, 970]], 6, Gd); }
  // the body (an abdomen + a thorax), stripes
  p.ell(360, 880, 150, 70, G, 7);
  for (const x of [390, 430, 470]) p.stroke(thru([x, 820], [x + 10, 880], [x, 940], 8), 4, rgba(INK, 0.4));
  // the WINGS: folded over the back; on a chirp they LIFT + rub (two drawings)
  const lift = c * (ph ? 0.32 : 0.22);
  local(p, 300, 835, -lift, () => {
    p.poly([[0, 0], [230, -10], [250, 20], [10, 30]], Gl, 6);
    p.stroke([[30, 10], [220, 4]], 3, rgba(INK, 0.4)); p.stroke([[60, 20], [230, 14]], 3, rgba(INK, 0.3));
  });
  if (c > 0.05) local(p, 290, 815, 0, () => { p.stroke([[-6, -20], [-24, -46]], 6, rgba(G, 0.9 * c)); p.stroke([[14, -26], [16, -54]], 6, rgba(G, 0.9 * c)); });
  // the head: round, a BIG eye (a deadpan half-lid), the antennae (flick on the chirp)
  p.ell(225, 860, 72, 66, G, 7);
  p.ell(208, 845, 30, 30, WHITE, 5); p.ell(202, 850, 15, 17, INK, 0); p.dot(197, 843, 5, WHITE);
  p.stroke([[180, 822], [238, 822]], 7, INK);
  p.stroke(thru([180, 885], [196, 892], [214, 886], 6), 5, INK);
  const fl = c * (ph ? 1 : -1) * 0.25;
  for (const [x0, L, an] of [[232, 300, -2.3], [248, 260, -2.05]] as [number, number, number][]) {
    const a2 = an + fl, pts = thru([x0, 800], [x0 + Math.cos(a2 + 0.25) * L * 0.5, 800 + Math.sin(a2 + 0.25) * L * 0.5], [x0 + Math.cos(a2) * L, 800 + Math.sin(a2) * L], 12);
    p.stroke(pts, 9, INK); p.stroke(pts, 3.5, Gd);
  }
  p.ol = olS;
};
const cricketCard = (P: Place[], t: number) => {
  const S5 = stageAt(5, t), c = Math.round(cl01(S5.cricket) * 5) / 5, ph = Math.floor(F(t) / 2) % 2;
  const O = at(STAGE, ...CRICKET_L);
  P.push({ key: `cricket|${c}|${c > 0 ? ph : 0}`, draw: (p) => cricketDraw(p, c, c > 0 ? ph : 0), x: O[0], y: O[1], z: O[2], scale: 0.1 / (600 * SU) * 3.4, size: [480, 800, 0.8] });
};

// ======================================================================================================================
/** every crew card for shot id */
export const crewCards = (P: Place[], id: number, t: number, B: CamB, C: V3, lt: number) => {
  if (id === 2) workerCards(P, t, B, C, lt);
  if (id === 3) guardCard(P, t, B, C, lt);
  if ((id === 5 && F(t) >= 776) || id === 6) fanCards(P, id, t, B, lt);
  if (id === 5) cricketCard(P, t);
};
void projector; void unitW; void armKey; void STAGE;
