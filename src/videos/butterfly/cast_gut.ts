// OWNER: cast. The NEW characters of "Gut Texts" (Canvas2D, ink outlines; each in its own card units: x 300 = centre line, y 975 =
// soles, 1 unit = SU * its scale):
//   drawStom   THE STOMACH: a cute pink stomach-shaped bean (a fat kidney / J body = its whole head + body, the little oesophagus
//              tube on top with a rim, a tiny duodenum curl low on the right), soft rugae folds + a gloss, big expressive eyes (cast_kit
//              face), little round ears (so it can clap its hands over them), rubber-hose arms with mitts, stubby legs, pink sneakers.
//              Arm targets are given per call (palm points + hand kinds) so a hand can land ON the light switch's handle. Seated
//              variant for the cable reel (legs dangling, a tiny phone in both hands, thumbs a blur).
//   drawCar    A BLOOD-CELL BEAN in its little round red bubble car: the bean = a red biconcave disc (a lighter rim, a dimple in the
//              middle of its face), the car = a glossy red jelly-bean body, a glass dome, chunky wheels (spokes turn on the wheel
//              phase), headlights; three views by heading vs the camera: "front" / "back" / "side" (side faces screen-left; the
//              caller mirrors for screen-right: no text anywhere, so mirroring is safe).
//   drawWorker A NERVE-CELL WORKER: a glowing cyan star-shaped neuron bean (wiggly dendrite hair with bulbs, a long axon tail with
//              myelin beads curling on the ground), a YELLOW HARD HAT, little boots; pose "hammer" (frame pairs), "clip" (reading a
//              clipboard), "wave".
//   drawOfficerBust the OFFICER leaning out of the BRAIN's window (shot 10): head + shoulders + arms above the sill line, bored,
//              thumbing a tiny phone.
import { Pen, INK, blobPts, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, glow, cl01, limb, tapered, starPts, ellPts, drawHand, HandK, HAND_WRIST, FaceS, face, rnd, qbez } from "./cast_kit";
import { BF_PAL } from "./story";
import { drawOfficer, OfS } from "./cast_officer";

// ============================== THE STOMACH ==============================
const ST = BF_PAL.stomach, ST_DK = BF_PAL.stomachDk, ST_LT = "#ffc6d2";
/** the stomach's face centre (units) + face half-width */
export const STOM_FACE: P2 = [282, 548];
export const STOM_A = 124;
/** shoulders (units): screen-left, screen-right */
export const STOM_SL: P2 = [118, 668], STOM_SR: P2 = [474, 652];
/** the seat line of the seated drawing (units) */
export const STOM_SEAT_Y = 846;
export type StomArm = { gp: P2; hand: HandK; ex?: number; bend?: number };
export type StomS = {
  lt: number; ph: number; face: FaceS; lid: number;
  L: StomArm; R: StomArm;
  /** frame-pair skew while shaking (-1..1) */ sk: number;
  seated?: boolean; phone?: { at: P2; type: number };
  /** awe glow on the face (the turn) */ glowK?: number;
};
/** the body outline (units): a fat kidney with a dent on the upper right (the lesser curve), fuller at the bottom-left */
const stomBody = (): P2[] => {
  const cx = 292, cy = 600, rx = 206, ry = 250, pts: P2[] = [];
  for (let i = 0; i < 90; i++) {
    const t = (i / 90) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    let x = Math.sign(c) * Math.abs(c) ** 0.86, y = Math.sign(s) * Math.abs(s) ** 0.92;
    // the lesser-curve dent (upper right) + the greater-curve bulge (lower left)
    const dent = Math.exp(-(((t - 5.75 + (t < 1 ? 2 * Math.PI : 0)) / 0.5) ** 2)) * 0.2;
    x -= dent * Math.sign(c || 1);
    if (c < 0 && s > -0.2) { x *= 1.06; y *= 1.02; }
    pts.push([cx + x * rx, cy + y * ry]);
  }
  return pts;
};
const STOM_PTS = stomBody();
const stomShoe = (p: Pen, c: P2, sd: number, rot = 0) => local(p, c[0], c[1], rot, () => {
  p.poly([[-30 * sd, 2], [-32 * sd, -24], [-6 * sd, -30], [26 * sd, -20], [46 * sd, -8], [48 * sd, 4]], "#ff6a9a", 4.5);
  p.poly(rrect(-34, -2, 50, 10, 5).map(([x, y]) => [x * sd, y] as P2), WHITE, 4);
  p.stroke([[0, -26], [12 * sd, -16]], 3, WHITE);
});
const stomHand = (p: Pen, sh: P2, A: StomArm, mirror: boolean) => {
  // a rubber-hose arm: a smooth curve from the shoulder to the wrist, bowing to one side, + a mitt along the forearm
  const gp = A.gp, d: P2 = [gp[0] - sh[0], gp[1] - sh[1]], L = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / L, d[0] / L];
  const bend = (A.bend ?? 0.18) * L * (mirror ? -1 : 1);
  const wr: P2 = [gp[0] - (d[0] / L) * 26, gp[1] - (d[1] / L) * 26];
  const ctl: P2 = [sh[0] + d[0] * 0.5 + n[0] * bend, sh[1] + d[1] * 0.5 + n[1] * bend];
  const pts = qbez(sh, ctl, wr, 14);
  limb(p, pts, ST, 30, 4.5);
  const tq = pts[pts.length - 2], an = Math.atan2(wr[0] - tq[0], -(wr[1] - tq[1])) + (A.ex ?? 0);
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand, ST_LT, mirror)), 0.3);
};
export const drawStom = (p: Pen, s: StomS, layer: "body" | "arms" = "body") => {
  const olS = p.ol; p.ol = 5; const g = p.g, lt = s.lt, sk = s.sk;
  g.save();
  // the shake / lean: a small skew about the soles (frame pairs)
  if (sk) { g.translate(300, 975); g.transform(1, 0, -0.05 * sk, 1, 0, 0); g.translate(-300, -975); }
  const seated = !!s.seated;
  if (layer === "arms") {
    stomHand(p, STOM_SL, s.L, false);
    stomHand(p, STOM_SR, s.R, true);
    if (s.phone && s.phone.type) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
      const an = -Math.PI / 2 + sd * (0.5 + 0.35 * i) + (s.ph ? 0.12 : -0.12), c = s.phone.at;
      p.stroke([[c[0] + sd * 30 + Math.cos(an) * 46, c[1] - 30 + Math.sin(an) * 46], [c[0] + sd * 30 + Math.cos(an) * 66, c[1] - 30 + Math.sin(an) * 66]], 5, INK);
    }
    g.restore(); p.ol = olS; return;
  }
  // ---- legs (stubby; dangling forward when seated) ----
  for (const sd of [-1, 1]) {
    const hip: P2 = [292 + sd * 62, 812];
    if (seated) { const knee: P2 = [292 + sd * 70, 880], foot: P2 = [292 + sd * 82, 950]; limb(p, [hip, knee, foot], ST_DK, 44, 4.5); stomShoe(p, [foot[0] + sd * 4, 972], sd, sd * 0.2); }
    else { const foot: P2 = [292 + sd * 66, 948]; limb(p, [hip, [hip[0] + sd * 4, 880], foot], ST_DK, 46, 4.5); stomShoe(p, [foot[0] + sd * 6, 970], sd, 0); }
  }
  // ---- the oesophagus tube on top (behind the body) with its rim, + the tiny duodenum curl ----
  const tube = qbez([352, 420], [362, 340], [404, 296], 12);
  limb(p, tube, ST_DK, 70, 5);
  p.stroke(tube.slice(0, 10), 36, rgba(ST, 0.9));
  local(p, 404, 296, 0.75, () => { p.ell(0, 0, 44, 16, ST_DK, 4.5); p.ell(0, -2, 30, 8, "#a8304e", 3); });
  const duo = qbez([458, 770], [516, 790], [520, 846], 10);
  limb(p, duo, ST_DK, 48, 4.5);
  p.ell(520, 850, 22, 14, ST_DK, 4);
  // ---- little round ears ----
  for (const sd of [-1, 1]) local(p, STOM_FACE[0] + sd * 186, STOM_FACE[1] - 26 + (sd > 0 ? 6 : 0), 0, () => { p.ell(0, 0, 30, 40, ST, 4.5); p.arc(0, 0, 14, 22, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.5)); });
  // ---- the body ----
  p.shadedFill(STOM_PTS, ST, ST_DK, lt, 230, 0.4);
  p.clip(STOM_PTS, () => {
    // soft rugae folds low on the belly + a gloss on the upper left + blush
    for (const [x0, y0, x1, y1, x2, y2] of [[150, 700, 230, 730, 300, 712], [170, 760, 260, 792, 350, 770], [214, 812, 290, 836, 380, 818], [380, 700, 420, 690, 452, 650]] as const)
      p.stroke(thru([x0, y0], [x1, y1], [x2, y2], 10), 6, rgba(ST_DK, 0.55));
    p.ell(176, 430, 60, 34, rgba(WHITE, 0.45), 0, 0, 360, -0.6);
    p.ell(164, 422, 22, 11, rgba(WHITE, 0.8), 0, 0, 360, -0.6);
    for (const sd of [-1, 1]) glow(p, STOM_FACE[0] + sd * 92, STOM_FACE[1] + 50, 46, "#ff5a7a", 0.4);
    if ((s.glowK ?? 0) > 0.02) glow(p, STOM_FACE[0], STOM_FACE[1] + 220, 260, "#7ae8ff", 0.5 * (s.glowK ?? 0));
  });
  p.inkRing(STOM_PTS, 5.5, thickAngle(lt), 0.4);
  // ---- the face ----
  local(p, STOM_FACE[0], STOM_FACE[1], 0, () => face(p, s.face, STOM_A, ST, s.lid, { noNose: true, noBlush: true }));
  // ---- the phone (seated typing): a tiny generic slab held in both mitts, the thumbs a blur ----
  if (s.phone) local(p, s.phone.at[0], s.phone.at[1], -0.1, () => {
    p.poly(rrect(-30, -50, 30, 50, 10), "#3a3450", 4.5); p.poly(rrect(-23, -40, 23, 40, 6), "#bfe8ff", 0);
    for (let i = 0; i < 3; i++) p.poly(rrect(-18, -32 + i * 22, 8 - i * 6, -20 + i * 22, 5), i % 2 ? "#ffe27a" : WHITE, 2);
  });
  g.restore();
  p.ol = olS;
};
/** the stomach's arm bounds (for the card shift: keep every mitt inside the canvas) */
export const stomBounds = (s: StomS): [number, number] => {
  const xs = [60, 540, s.L.gp[0] - 70, s.R.gp[0] + 70, s.L.gp[0] + 70, s.R.gp[0] - 70];
  return [Math.min(...xs), Math.max(...xs)];
};

// ============================== THE BLOOD-CELL BEAN + ITS CAR ==============================
const RED = BF_PAL.blood, RED_DK = BF_PAL.bloodDk, CAR = BF_PAL.car, CAR_DK = "#c8302a";
/** the blood-cell bean's head: a red biconcave disc (lighter thick rim, a dimple in the middle), a cheerful face; turn -1..1 (side
 *  views: the face slides toward the heading); back = the back of the disc */
export const bloodHead = (p: Pen, c: P2, R: number, o: { turn: number; back?: boolean; talk?: number; ph: number; look?: P2 }) => local(p, c[0], c[1], 0, () => {
  const sx = o.back ? 1 : 1 - 0.18 * Math.abs(o.turn);
  const disc = ellPts(0, 0, R * sx, R, 48);
  p.shadedFill(disc, "#ff5a5a", RED_DK, -2.3, R, 0.35);
  p.clip(disc, () => {
    // the dimple: a darker soft dish in the middle
    const dx = o.turn * R * 0.3;
    p.ell(dx, R * 0.05, R * 0.56 * sx, R * 0.5, rgba(RED_DK, 0.55), 0);
    glow(p, dx - R * 0.12, -R * 0.12, R * 0.3, "#ffffff", 0.18);
  });
  p.poly(disc, null, 4.5);
  p.ell(-R * 0.45 * sx, -R * 0.5, R * 0.18, R * 0.1, rgba(WHITE, 0.75), 0, 0, 360, -0.6);
  if (o.back) return;
  const fx = o.turn * R * 0.32, lk = o.look ?? [o.turn * 0.6, 0];
  for (const sd of [-1, 1]) {
    const ex = fx + sd * R * 0.26 * (1 - 0.25 * Math.abs(o.turn)), ey = -R * 0.12;
    p.ell(ex, ey, R * 0.15, R * 0.19, WHITE, 3.5);
    p.dot(ex + lk[0] * R * 0.06, ey + R * 0.03 + lk[1] * R * 0.05, R * 0.085, INK);
    p.dot(ex + lk[0] * R * 0.06 - R * 0.03, ey - R * 0.02, R * 0.03, WHITE);
  }
  if ((o.talk ?? 0) && o.ph) p.ell(fx, R * 0.36, R * 0.13, R * 0.12, "#5a1424", 3.5);
  else p.stroke(thru([fx - R * 0.22, R * 0.3], [fx, R * 0.44], [fx + R * 0.22, R * 0.3], 10), 4.5, INK);
  for (const sd of [-1, 1]) glow(p, fx + sd * R * 0.44, R * 0.26, R * 0.14, "#ffb0b0", 0.6);
});
export type CarView = "front" | "back" | "side";
export type CarS = { view: CarView; wheel: number; talk: number; ph: number; look?: P2; drive: number; peek?: number };
const wheel = (p: Pen, c: P2, r: number, ph: number, w = 1) => local(p, c[0], c[1], 0, () => {
  p.ell(0, 0, r * w, r, "#2a2430", 4.5);
  p.ell(0, 0, r * 0.55 * w, r * 0.55, "#e8e2ec", 3.5);
  if (w > 0.7) for (let i = 0; i < 3; i++) { const a = ph * Math.PI * 2 + (i * Math.PI * 2) / 3; p.stroke([[0, 0], [Math.cos(a) * r * 0.5 * w, Math.sin(a) * r * 0.5]], 4, "#8a8494"); }
  p.dot(0, 0, r * 0.14, "#ff5a4a");
});
/** a blood-cell bean driving its little round car (card units: ground y 975, centre x 300). "side" faces screen-left. */
export const drawCar = (p: Pen, s: CarS) => {
  const olS = p.ol; p.ol = 4.5;
  const bob = s.drive ? (Math.floor(s.wheel * 4) % 2 ? -3 : 0) : 0, gY = 975;
  if (s.view === "side") {
    const wr = 54;
    // the bean behind the dome (it leans into the drive)
    if (!s.peek) bloodHead(p, [312, 600 + bob], 112, { turn: -0.75, ph: s.ph, talk: s.talk, look: s.look ?? [-0.8, 0] });
    // the steering wheel + a little red mitt on it
    p.stroke([[226, 742 + bob], [262, 690 + bob]], 10, INK);
    p.ell(262, 690 + bob, 12, 24, null, 6, 0, 360, 0.4);
    p.ell(258, 694 + bob, 16, 13, "#ff6a6a", 4);
    // the glass dome
    const dome: P2[] = [...thru([168, 760 + bob], [240, 520 + bob], [428, 760 + bob], 16)];
    p.poly(dome, rgba("#d8f4ff", 0.35), 5);
    p.stroke(thru([210, 700 + bob], [244, 600 + bob], [300, 560 + bob], 8), 7, rgba(WHITE, 0.75));
    // the body: a glossy red jelly bean
    const body: P2[] = [...thru([92, 862 + bob], [96, 744 + bob], [210, 742 + bob], 10), ...thru([210, 742 + bob], [320, 760 + bob], [470, 736 + bob], 10).slice(1), ...thru([470, 736 + bob], [524, 800 + bob], [500, 880 + bob], 8).slice(1), ...thru([500, 880 + bob], [300, 900 + bob], [92, 862 + bob], 10).slice(1)];
    p.shadedFill(body, CAR, CAR_DK, -2.3, 220, 0.4);
    p.clip(body, () => { p.ell(250, 760 + bob, 170, 18, rgba(WHITE, 0.5), 0); p.stroke([[200, 790 + bob], [200, 880 + bob]], 4, rgba(CAR_DK, 0.6)); });
    p.poly(body, null, 5);
    // headlight (front = screen-left), tail light, exhaust pipe (back)
    p.ell(104, 800 + bob, 18, 22, "#fff4b0", 4); p.ell(100, 794 + bob, 6, 7, WHITE, 0);
    p.poly(rrect(492, 790 + bob, 512, 826 + bob, 6), "#ff3a3a", 3.5);
    p.poly(rrect(500, 864 + bob, 540, 880 + bob, 5), "#8a8494", 3.5);
    wheel(p, [176, gY - wr], wr, -s.wheel); wheel(p, [420, gY - wr], wr, -s.wheel);
    if (s.peek) { bloodHead(p, [312, 560 + bob], 140, { turn: 0, ph: s.ph, talk: 1, look: [0, -0.6] }); p.ell(262, 500 + bob, 34, 18, rgba(WHITE, 0.7), 0, 0, 360, -0.5); }
  } else {
    const front = s.view === "front", wr = 46;
    if (s.peek) { /* the popped-out head is drawn last */ } else if (!front) {
      // from behind: the back of the bean's disc in the dome, the rear lights + the exhaust
      bloodHead(p, [300, 610 + bob], 110, { turn: 0, back: true, ph: s.ph });
    } else bloodHead(p, [300, 610 + bob], 110, { turn: 0, ph: s.ph, talk: s.talk, look: s.look ?? [0, 0.2] });
    // the wheels peeking out at the sides
    for (const sd of [-1, 1]) wheel(p, [300 + sd * 150, gY - wr], wr, s.wheel, 0.45);
    const dome: P2[] = [...thru([150, 770 + bob], [300, 480 + bob], [450, 770 + bob], 16)];
    p.poly(dome, rgba("#d8f4ff", 0.35), 5);
    p.stroke(thru([190, 700 + bob], [220, 590 + bob], [282, 540 + bob], 8), 7, rgba(WHITE, 0.75));
    const body: P2[] = [...thru([120, 880 + bob], [104, 760 + bob], [300, 744 + bob], 12), ...thru([300, 744 + bob], [496, 760 + bob], [480, 880 + bob], 12).slice(1), ...thru([480, 880 + bob], [300, 910 + bob], [120, 880 + bob], 10).slice(1)];
    p.shadedFill(body, CAR, CAR_DK, -2.3, 220, 0.4);
    p.clip(body, () => p.ell(260, 768 + bob, 150, 16, rgba(WHITE, 0.5), 0));
    p.poly(body, null, 5);
    if (front) {
      for (const sd of [-1, 1]) { p.ell(300 + sd * 120, 808 + bob, 30, 28, "#fff4b0", 4.5); p.ell(300 + sd * 120 - 8, 800 + bob, 9, 8, WHITE, 0); }
      p.stroke(thru([250, 846 + bob], [300, 866 + bob], [350, 846 + bob], 8), 6, INK);
    } else {
      for (const sd of [-1, 1]) p.poly(rrect(300 + sd * 120 - 22, 794 + bob, 300 + sd * 120 + 22, 824 + bob, 8), "#ff3a3a", 4);
      p.poly(rrect(330, 872 + bob, 364, 900 + bob, 6), "#8a8494", 3.5);
    }
    // QA-A B#5: seen from the high road-map cameras the bean POPS ITS HEAD OUT of the sunroof and grins back up at us (a blood-cell
    // bean in a car, never a UFO): a big face over the dome, the white blood-cell dimple highlight
    if (s.peek) {
      bloodHead(p, [300, 560 + bob], 140, { turn: 0, ph: s.ph, talk: 1, look: [0, -0.6] });
      p.ell(250, 500 + bob, 34, 18, rgba(WHITE, 0.7), 0, 0, 360, -0.5);
    }
  }
  p.ol = olS;
};

// ============================== THE NERVE-CELL WORKER ==============================
const NV = "#5ae0ff", NV_DK = "#1a8ac8", NV_HI = "#d8fbff";
export type WorkerPose = "hammer" | "clip" | "wave";
export type WorkerS = { pose: WorkerPose; ph: number; k: number; lid: number; look: P2; e: FaceS["e"]; seed: number };
export const WORKER_FACE: P2 = [300, 640];
export const drawWorker = (p: Pen, s: WorkerS) => {
  const olS = p.ol; p.ol = 4.5; const ph = s.ph;
  // ---- the AXON tail: a long wavy tail behind, curling along the ground, myelin beads, a branching tip ----
  const tail: P2[] = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24; tail.push([340 + 230 * u, 820 + 130 * Math.sqrt(u) + 14 * Math.sin(u * 9 + s.seed)]); }
  limb(p, tail, NV_DK, 16, 4);
  p.stroke(tail, 6, NV);
  for (let i = 4; i < 22; i += 5) { const q = tail[i]; p.ell(q[0], q[1], 16, 10, "#f4f0ff", 3.5, 0, 360, 0.3); }
  const tip = tail[tail.length - 1];
  for (const a of [-0.6, 0, 0.6]) { const e: P2 = [tip[0] + 22 * Math.cos(a), tip[1] - 18 + 22 * Math.sin(a)]; p.stroke([tip, e], 5, NV_DK); p.dot(e[0], e[1], 6, "#fff2a8"); }
  // ---- boots ----
  for (const sd of [-1, 1]) {
    limb(p, [[300 + sd * 40, 860], [300 + sd * 44, 940]], NV_DK, 30, 4);
    local(p, 300 + sd * 50, 958, 0, () => { p.poly(rrect(-30, -24, 34, 14, 10).map(([x, y]) => [x * sd, y] as P2), "#6a4a2a", 4); p.stroke([[-26 * sd, 6], [30 * sd, 6]], 4, "#3a2412"); });
  }
  // ---- the DENDRITE hair (behind the soma): wiggly branches with bulbs ----
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42, b0: P2 = [300 + Math.cos(a) * 120, 640 + Math.sin(a) * 130];
    const L = 90 + 40 * rnd(s.seed, i), wv = (ph ? 1 : -1) * 6;
    const pts: P2[] = []; for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push([b0[0] + Math.cos(a) * L * u + Math.sin(u * 7 + i) * 10 + wv * u, b0[1] + Math.sin(a) * L * u]); }
    limb(p, pts, NV, 12, 3.5);
    p.dot(pts[8][0], pts[8][1], 10, NV_HI); p.ell(pts[8][0], pts[8][1], 10, 10, null, 3);
  }
  // ---- the SOMA: a star-ish cell body (rounded points), a glowing core ----
  const soma: P2[] = [];
  for (let i = 0; i < 120; i++) { const t = (i / 120) * Math.PI * 2, r = 1 + 0.1 * Math.cos(6 * t + s.seed); soma.push([300 + Math.cos(t) * 168 * r, 676 + Math.sin(t) * 196 * r]); }
  p.shadedFill(soma, NV, NV_DK, -2.3, 180, 0.4);
  p.clip(soma, () => { glow(p, 300, 700, 150, NV_HI, 0.55); p.ell(220, 560, 40, 22, rgba(WHITE, 0.55), 0, 0, 360, -0.5); });
  p.poly(soma, null, 5);
  // ---- the face ----
  local(p, WORKER_FACE[0], WORKER_FACE[1], 0, () => face(p, { e: s.e, look: s.look }, 96, NV, s.lid, { noNose: true, noBlush: false }));
  // ---- the YELLOW HARD HAT ----
  local(p, 300, 500, s.pose === "hammer" ? (ph ? 0.04 : -0.02) : 0, () => {
    const dome: P2[] = [...thru([-150, 20], [0, -170], [150, 20], 18)];
    p.gradFill(dome, "#ffd23a", "#e0a01a", -2.3, 0.3); p.poly(dome, null, 5);
    p.poly(rrect(-178, 6, 178, 34, 12), "#ffc21a", 5);
    p.stroke(thru([-20, -120], [0, -130], [20, -120], 6), 0.1, INK);
    p.poly(rrect(-16, -128, 16, 10, 8), "#ffe27a", 3.5);
    p.ell(-70, -60, 26, 14, rgba(WHITE, 0.6), 0, 0, 360, -0.6);
  });
  // ---- the arms (thin, glowing) + props ----
  const SL: P2 = [150, 720], SR: P2 = [450, 720];
  const arm = (sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, ex = 0) => {
    limb(p, [sh, el, wr], NV, 24, 4);
    const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + ex;
    local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, NV_HI, mirror)), 0.3);
  };
  if (s.pose === "hammer") {
    // a little mallet, raised / striking (frame pairs) toward a glowing fibre at his feet (screen-left)
    const up = ph ? 1 : 0, el: P2 = [92, up ? 660 : 760], wr: P2 = up ? [70, 560] : [40, 830];
    arm(SL, el, wr, "fist", false, up ? -0.4 : 0.6);
    local(p, wr[0], wr[1], up ? -0.9 : 0.5, () => { p.poly(rrect(-6, -10, 6, 90, 4), "#8a5a2a", 3.5); p.poly(rrect(-30, 80, 30, 116, 8), "#9aa0b0", 4); });
    arm(SR, [480, 800], [460, 880], "rest", true, 0.2);
    if (!up) for (let i = 0; i < 4; i++) { const a = Math.PI * 0.6 + i * 0.4; p.stroke([[28 + Math.cos(a) * 60, 930 + Math.sin(a) * 40], [28 + Math.cos(a) * 90, 930 + Math.sin(a) * 60]], 5, "#fff2a8"); }
  } else if (s.pose === "clip") {
    // a clipboard held up, the other hand ticking it with a pencil
    arm(SL, [140, 830], [230, 800], "grip", false, 0.6);
    local(p, 250, 790, -0.15, () => { p.poly(rrect(-60, -80, 60, 80, 8), "#c88a4a", 4); p.poly(rrect(-48, -64, 48, 70, 4), WHITE, 3); p.poly(rrect(-20, -88, 20, -70, 4), "#9aa0b0", 3); for (let i = 0; i < 4; i++) p.stroke([[-36, -40 + i * 26], [30 - (i % 2) * 18, -40 + i * 26]], 4, rgba(INK, 0.6)); });
    arm(SR, [440, 840], [330, 800 + (ph ? -6 : 4)], "point", true, -0.4);
  } else {
    // waving at the camera (the forearm rocks on frame pairs), the other hand on the hip
    const w = cl01(s.k), wv = ph ? 0.28 : -0.16;
    const el: P2 = mixP([470, 820], [540, 640], w), wr: P2 = mixP([470, 900], [556, 520], w);
    arm(SR, el, wr, w > 0.5 ? "open" : "rest", true, w > 0.5 ? wv : 0);
    arm(SL, [110, 820], [160, 880], "fist", false, 1.2);
  }
  p.ol = olS;
};

// ============================== THE OFFICER at the BRAIN's window (shot 10) ==============================
/** the sill line (officer units): only what is above it is drawn */
export const OFF_SILL_Y = 700;
export const drawOfficerBust = (p: Pen, s: OfS, phoneAt: P2, k: number) => {
  const g = p.g;
  g.save(); g.beginPath(); g.rect(-200, -400, 1000, OFF_SILL_Y + 400); g.clip();
  drawOfficer(p, s, "body");
  g.restore();
  // the tiny phone in his screen-left hand (behind the thumb), the screen glow; k = the "k" just sent (a sparkle)
  local(p, phoneAt[0], phoneAt[1], -0.25, () => { p.poly(rrect(-16, -28, 16, 28, 6), "#3a3450", 3.5); p.poly(rrect(-11, -21, 11, 21, 3), "#d8ecff", 0); if (k > 0.5) p.poly(starPts(20, -30, 12, 4, 0.25, 0), WHITE, 2); });
  // the sill (a little ledge he leans on) is the building's: nothing drawn below OFF_SILL_Y
};
void blobPts; void mul; void alpha; void tapered; void mixP; void starPts;
