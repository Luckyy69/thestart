// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat). Drawings: fx_fl.ts (this
// film's: comet sparkles, whooshes, stars, confetti, Zs, the meme burst, hearts ...) + the shared kits (fx_draw / fx_pop /
// fx_cards).
//   (shot 1) the hook's plain FLOATER squiggle (a soft see-through card: no face yet, it reads as a real floater), the swat
//   WHOOSH arcs (beside his face, never over it) + the squiggle's dodge / duck streaks, BONK stars circling over his head;
//   THE EYEPORT CARD: a crisp round eye (fx_eye drawIrisFace) exactly on story EYEP_L (EYEP_D across) for every portal push
//   into / out of BEAN's eye (portals 1 + 3: on from f0 - 8 to the end of the dissolve; portal 2: through the dissolve to
//   f1 + 6), crisp at 2048.
//   (shot 2) the JIGGLE ring through the gel on "jelly" (207), "hi!" twinkles by the ghosts' waving hands (284).
//   (shot 3) slide streaks behind the squiggle as it slides away, BEAN's dizzy stars (522-540), the PARTY: confetti (only
//   at grandpa's sides: never over a face) + streamers, the photo FLASH (617: one decaying flash) + a pop star.
//   (shots 4 + 6) "Z"s floating off sleeping grandpa, THE SPARKLES (story sparkAt; see sparkles() below).
//   (shot 5) the white cell's squeeze puffs, the GAP's twinkle star (with lightfx's glow).
//   (shot 6) THE MEME: a pop-art burst BEHIND BEAN's head, the falling SANDWICH (+ motion lines; it then lies on the blanket),
//   the finger-trace sparkle trail (906-940), the BUDDY's sparkle trail (1012-1060) + its heart.
// The full-frame overlay is fx_vision.tsx (Floaters.tsx draws it): IrisWipe (story irisAt).
// RULES: no pops (every card scales or fades in/out), pure functions of (id, t) (seeded; two-drawing alternations on frame
// PAIRS, never a strobe), every effect is GONE before its shot's portal push / hard cut / iris (except the EYEPORT face),
// cards stay clear of faces and >= 0.6 m off the lens (except the EYEPORT face + the photo flash + the sky sparkles, which
// live in his EYE), fully INSIDE the frame, OUT of the watermark corner (top-left) + the caption band. No small text labels.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace, SU } from "../bridge/cast";
import { V3, FPS, HILL, EYE, SHOTS, EYEP_D, PORTAL_SPANS, BLANKET_L, camAt, smooth, clamp01, hookAt, sparkAt, squigAt, gazeAt, partyAt, turnAt, ghostAt, GHOSTS, capAt, capPoint, peakAt, endAt, buddyAt } from "./story";
import { EYEPORT_AT, headAt, squigW, beanTipW, buddyW, buddySc } from "./cast";
import { drawGhost, GHOST_C } from "./cast_ghost";
import { drawSandwichFall } from "./cast_sit";
import { drawIrisFace } from "./fx_eye";
import * as X from "./fx_fl";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const qa = (a: number, n = 6) => Math.max(0, Math.min(n, Math.round(a * n)));   // quantised alpha level (texture cache)

/** the EYEPORT card's world centre (== HILL + story EYEP_L, nudged 1 cm toward the lens so it sits over the head card) */
export const EYEPORT_C: V3 = at(EYEPORT_AT, 0, 0, 0.01);
/** is the EYEPORT card on at frame f of shot id (and its alpha) */
export const eyeportK = (id: number, f: number) => {
  let k = 0;
  if (SHOTS[id - 1].place !== "hill") return 0;
  for (const P of PORTAL_SPANS) {
    // (fixB #14) portal 3: the crisp card only fades in late in the push (774-780), so he is never odd-eyed on "stare at a blue sky"
    if (P.out === id) k = Math.max(k, Math.min(1, Math.max(0, (f - (P.out === 4 ? 774 : P.f0 - 8)) / 6)));
    // (fixA #3) portal 2 out: gone by 400, BEFORE his pupils start swinging (gazeAt 400): never a double iris
    if (P.inn === id) k = Math.max(k, f <= P.f1 - 11 ? 1 : Math.max(0, 1 - (f - (P.f1 - 11)) / 7));
  }
  return k;
};

// ---------------- the camera (story camAt, as world.ts poses it; roll ignored) ----------------
type Basis = { pos: V3; fwd: V3; right: V3; up: V3; tx: number; ty: number };
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const camB = (id: number, f: number): Basis => {
  const c = camAt(id, f), fwd = nrm(sub(c.look, c.pos)), right = nrm(cross(fwd, [0, 1, 0])), up = cross(right, fwd), ty = Math.tan((c.fov * Math.PI) / 360);
  return { pos: c.pos, fwd, right, up, tx: ty * (1080 / 1920), ty };
};
/** world -> NDC (x right, y up, -1..1) + depth */
const proj = (B: Basis, P: V3): [number, number, number] => { const v = sub(P, B.pos), z = dot(v, B.fwd); return [dot(v, B.right) / (z * B.tx), dot(v, B.up) / (z * B.ty), z]; };
/** NDC + depth -> world */
const unproj = (B: Basis, x: number, y: number, d: number): V3 => [0, 1, 2].map((j) => B.pos[j] + d * (B.fwd[j] + x * B.tx * B.right[j] + y * B.ty * B.up[j])) as V3;
/** screen zones nothing bright may cross: faces (NDC centre, radius in NDC-x units) */
type Zone = [number, number, number];
const faceZones = (id: number, t: number, B: Basis): Zone[] => {
  const z: Zone[] = [];
  const add = (P: V3, R: number) => { const [x, y, d] = proj(B, P); if (d > 0.05) z.push([x, y, R / (d * B.tx)]); };
  add(headAt(id, t, "bean"), 0.36);
  add(at(headAt(id, t, "bean"), 0, -0.3, 0), 0.3);   // + his jaw / chest (the meme jaw)
  add(headAt(id, t, "gpa"), 0.42);
  if (id === 6 && buddyAt(id, t).k > 0.02) add(buddyW(t), 0.14);
  return z;
};
const zoneD = (zs: Zone[], x: number, y: number) => {
  let m = 9;
  for (const [cx, cy, r] of zs) m = Math.min(m, Math.hypot(x - cx, (y - cy) * (1920 / 1080)) - r);
  return m;
};
/** the frame edge, the watermark corner (top-left) and the caption band (capY = its centre, fraction of the height) */
const offLimits = (x: number, y: number, capY: number) => Math.abs(x) > 0.88 || y > 0.9 || y < -0.9 || (x < -0.1 && y > 0.66) || Math.abs(y - (1 - 2 * capY)) < 0.11;

type CardO = { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean };
type CardFn = (key: string, draw: (p: Pen) => void, P: V3, w: number, h?: number, o?: CardO) => void;

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), pair = Math.floor(f / 2) % 2;
  const card: CardFn = (key, draw, P, w, h = w, o = {}) => {
    if (w < 0.002 || h < 0.002) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  const B = camB(id, f);
  // ---- the EYEPORT card (portal faces on the hill) ----
  const ek = eyeportK(id, f);
  if (ek > 0.01) card(`eyeport|${Math.round(ek * 8)}`, (p) => { p.g.globalAlpha = ek; drawIrisFace(p.g, 1024, 1024, 1000, { shine: true }); p.g.globalAlpha = 1; }, EYEPORT_C, EYEP_D * 1.02, EYEP_D * 1.02, { cw: 2048, ch: 2048 });

  // ================= shot 1: THE HOOK =================
  if (id === 1) {
    const H = hookAt(id, t), S = squigAt(id, t), hd = headAt(id, t);
    // the plain FLOATER: a pale see-through squiggle (no face yet), spinning lazily (the card is square: design x 0..600, y 300..900)
    if (S.k > 0.02) {
      // (fixA #15) ~1.5x the chase size: it must read at phone size
      const sc = 0.22 * S.k, C = squigW(id, t), ph = Math.floor(f / 3) % 8, w = 600 * SU * sc;
      card(`floater|${ph}|${qa(S.k)}`, (p) => { const g = p.g; g.save(); g.globalAlpha = 0.86 * S.k; g.scale(512 / 600, 512 / 600); g.translate(0, -300); drawGhost(p, { kind: "squig", pose: "drift", face: 0, ph, light: 0, plain: 1 }); g.restore(); },
        [C[0], C[1] - (GHOST_C[1] - 600) * SU * sc, C[2]], w, w, { soft: true, rot: S.spin });
    }
    // swat WHOOSHES: curved motion arcs BESIDE his face (screen-right), the second over his head
    const w1 = clamp01((f - 30) / 3) * (1 - clamp01((f - 37) / 5)), w2 = clamp01((f - 50) / 3) * (1 - clamp01((f - 56) / 5));
    if (w1 > 0.02) card(`whoosh1|${qa(w1)}|${pair}`, (p) => X.whoosh(p, w1, pair, 1), at(hd, 0.36, -0.02, 0.1), 0.3, 0.3);
    if (w2 > 0.02) card(`whoosh2|${qa(w2)}|${pair}`, (p) => X.whoosh(p, w2, pair, 2), at(hd, 0.3, 0.36, 0.1), 0.3, 0.3);
    // the squiggle's DODGE (up, 34-42) + DUCK (down, 54-62) streaks (on its far side)
    const d1 = clamp01((f - 33) / 2) * (1 - clamp01((f - 39) / 4)), d2 = clamp01((f - 53) / 2) * (1 - clamp01((f - 59) / 4)), sq = squigW(id, t);
    if (d1 > 0.02) card(`dodge|${qa(d1)}|${pair}`, (p) => X.streaks(p, d1, pair), at(sq, 0.02, -0.11, 0.02), 0.12, 0.12, { rot: Math.PI / 2 });
    if (d2 > 0.02) card(`duck|${qa(d2)}|${pair}`, (p) => X.streaks(p, d2, pair), at(sq, 0.03, 0.11, 0.02), 0.1, 0.1, { rot: -Math.PI / 2 });   // (fixA #10) below his eye: it ducks to his chin
    // BONK stars circling over his head (58-74)
    if (H.bonk > 0.05) stars(card, f, at(hd, 0, 0.4, 0.05), 0.16, H.bonk, "bonk");
  }

  // ================= shot 2: INSIDE THE EYE =================
  if (id === 2) {
    // the JIGGLE: a soft ring rippling out through the gel on "jelly"
    const jd = f - 206;
    if (jd >= 0 && jd < 18) for (const [o, z] of [[0, -9.5], [5, -7.5]] as [number, number][]) { const u = (jd - o) / 18; if (u > 0 && u < 1) card(`jiggle${o}|${Math.round(u * 9)}`, (p) => X.ring(p, 1 - u), at(EYE, 0, -0.1, z), 2.5 + 10 * u, 2.5 + 10 * u, { soft: true }); }   // (fixA #5) two rings
    // "hi!" twinkles by the waving hands (284-306)
    GHOSTS.forEach((_G, i) => {
      const g = ghostAt(id, t, i);
      if (g.wave > 0.3 && g.look < 0.3) card(`hi|${pair}|${qa(g.wave)}`, (p) => X.twinkle(p, pair, g.wave), at(g.p, 0.42, 0.66, 0.05), 0.22, 0.22);
    });
  }

  // ================= shot 3: THE CHASE + THE PARTY =================
  if (id === 3) {
    const S = squigAt(id, t), S1 = squigAt(id, t - 2 / FPS), vx = ((S.x - S1.x) * FPS) / 2, vy = ((S.y - S1.y) * FPS) / 2, v = Math.hypot(vx, vy);
    // slide streaks trailing the squiggle (only on the side AWAY from his eye)
    const sk = clamp01((v - 0.22) / 0.3) * S.k;
    if (sk > 0.05) {
      const sq = squigW(id, t), dx = -vx / v, dy = -vy / v, P = at(sq, dx * 0.11, dy * 0.11, 0.01);
      // (fixA #10) never across his eyes / brow: the streak card stays >= 0.13 m off both eyes
      const eyeD = Math.min(Math.hypot(P[0] - EYEPORT_AT[0], P[1] - EYEPORT_AT[1]), Math.hypot(P[0] - EYEPORT_AT[0] + 0.17, P[1] - EYEPORT_AT[1]));
      if (P[0] - EYEPORT_AT[0] > 0.07 && eyeD > 0.17) card(`slide|${qa(sk)}|${pair}`, (p) => X.streaks(p, sk, pair), P, 0.13, 0.13, { rot: Math.atan2(dy, dx) });
    }
    // BEAN's dizzy stars (522-540)
    const G = gazeAt(id, t);
    if (G.dizzy > 0.05) stars(card, f, at(headAt(id, t), 0.1, 0.24, 0.2), 0.1, G.dizzy, "dizzy");   // (fixB #15) a smaller, lower orbit IN FRONT of his hair   // (fixA #4) lower + screen-right: clear of the watermark
    // THE PARTY: confetti at grandpa's sides (never across a face) + streamers, the photo FLASH on "collect"
    const PA = partyAt(id, t), gh = headAt(id, t, "gpa");
    if (PA.party > 0.02) {
      const k = PA.party * (1 - smooth((f - 644) / 10));
      for (let i = 0; i < 26; i++) {
        const life = 1.4 + 0.8 * hh(i, 1), u = ((t - 19.4) / life + hh(i, 2)) % 1, side = i % 2 ? 1 : -1;
        if (u < 0) continue;
        const x = side * (0.44 + (side < 0 ? 0.16 : 0.3) * hh(i, 3)) - 0.05, y = 0.46 - 0.9 * u, sw = 0.04 * Math.sin(u * 9 + i), a = k * Math.sin(Math.PI * u) ** 0.5, s = 0.045 * Math.min(1, a * 2);
        if (a > 0.05) card(`conf|${i % 6}|${Math.floor(f / 3 + i) % 2}`, (p) => X.confetti(p, i % 6, Math.floor(f / 3 + i) % 2), at(gh, x + sw, y, 0.22 + 0.02 * (i % 3)), s, s, { rot: u * 7 + i });
      }
    }
    const fl = f - 617;
    if (fl >= 0 && fl < 4) { const a = [0.3, 0.16, 0.07, 0.02][fl], P = unproj(B, 0, 0, 0.8); card(`flash|${fl}`, (p) => X.flash(p, a), P, 2 * 0.8 * B.tx * 1.15, 2 * 0.8 * B.ty * 1.15, { soft: true }); }
  }

  // ================= shots 4 + 6: grandpa's Zs, THE SPARKLES =================
  if (id === 4 || id === 6) {
    if (turnAt(id, t).snooze > 0.5) {
      // (fixB #5/#20) the Zs rise up-LEFT off him (into the frame, clear of the corner); shot 6 keeps grandpa out of frame
      const gh = headAt(id, t, "gpa"), fade = id === 4 ? 1 - smooth((f - 740) / 10) : 0;
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.55 + i / 3) % 1, a = fade * Math.sin(Math.PI * u);
        if (a > 0.05) card(`zz|${qa(a, 4)}`, (p) => X.zed(p, a), at(gh, -0.06 - 0.2 * u, 0.36 + 0.44 * u, 0.1), 0.11 + 0.08 * u, 0.11 + 0.08 * u, { rot: -0.2 + 0.25 * Math.sin(u * 5) });
      }
    }
    sparkles(id, t, f, B, card);
  }

  // ================= shot 5: THE CAPILLARY =================
  if (id === 5) {
    const C = capAt(id, t), W = capPoint(C.white);
    // squeeze puffs where it presses on the tube walls (2 drawings)
    if (C.squeeze > 0.6) for (const sd of [-1, 1]) card(`squeeze|${sd}|${pair}`, (p) => X.squeeze(p, sd, pair), at(W, 0.03, sd * 0.085, 0.09), 0.08, 0.08);
    // the GAP's twinkle (the sparkle he sees!)
    const g = capPoint(C.white - 0.17 - C.gap / 2), gk = clamp01((f - 800) / 8) * (1 - clamp01((f - 834) / 4));
    if (gk > 0.02) card(`gap|${pair}|${qa(gk)}`, (p) => X.twinkle(p, pair, gk), at(g, 0, 0, 0.1), 0.18, 0.18, { soft: true });
  }

  // ================= shot 6: THE PEAK + THE BUTTON =================
  if (id === 6) {
    const P = peakAt(id, t), hd = headAt(id, t);
    // the pop-art BURST behind his head (the meme)
    // (fixB #11) it FADES out with the meme (868-876), never a one-frame switch
    if (P.meme > 0.02) card(`burst|${pair}|${qa(P.meme, 8)}`, (p) => X.burst(p, pair, P.meme), at(hd, 0, 0.1, -0.24), 1.9 * (0.85 + 0.15 * P.meme), 1.9 * (0.85 + 0.15 * P.meme));
    // the falling SANDWICH: up out of his hand, spinning, down onto the blanket (it stays there)
    if (f >= 838 && f < 890) {   // (it is out of frame from the glide on: no cropped prop at the edge of the end framing)
      // (fixB #10) it pops up out of his hand beside the meme jaw (never over it) and lands on the blanket by his knee,
      // well inside the frame
      const S0: V3 = at(HILL, -0.2, 0.46, 0.32), S1: V3 = at(HILL, -0.18, 0.3, 0.42), u = P.drop, mid: V3 = [S0[0] - 0.04, S0[1] + 0.08, S0[2] + 0.05];
      const pos = [0, 1, 2].map((j) => (1 - u) * (1 - u) * S0[j] + 2 * (1 - u) * u * mid[j] + u * u * S1[j]) as V3, rot = u < 1 ? u * 9 : 9.15;
      card(`sand|${Math.round(rot * 4)}`, (p) => drawSandwichFall(p, rot), pos, 0.2, 0.2);
      if (u > 0.35 && u < 0.97) card(`sandv|${pair}`, (p) => X.fallLines(p, pair), at(pos, 0, 0.15, -0.01), 0.18, 0.18);
      if (f >= 857 && f < 866) { const d = (f - 857) / 9; card(`flump|${Math.round(d * 6)}`, (p) => X.dust(p, d), at(S1, 0, -0.03, 0.04), 0.26, 0.26, { soft: true }); }
    }
    // the finger-TRACE sparkle trail (906-940)
    const E = endAt(id, t);
    if (E.trace > 0.05) for (let k = 0; k < 9; k++) {
      const tk = t - (k * 1.4) / FPS, a = E.trace * (1 - k / 9);
      if (endAt(id, tk).trace < 0.05) continue;
      card(`trail|${qa(a)}|${(f + k) % 2}`, (p) => X.dot4(p, a, (f + k) % 2), beanTipW(id, tk), 0.07 * (1 - k / 14), 0.07 * (1 - k / 14), { soft: true });
    }
    // the BUDDY's sparkle trail (swoop in + zip away) and its heart on the wave
    const Bd = buddyAt(id, t);
    if (Bd.k > 0.02) {
      const moving = (Bd.swoop > 0 && Bd.swoop < 0.98) || (Bd.off > 0.01 && Bd.off < 0.99);
      if (moving) for (let k = 1; k < 10; k++) {
        const tk = t - (k * 1.2) / FPS;
        if (buddyAt(id, tk).k < 0.02) continue;
        const a = (1 - k / 10) * Bd.k, s = 0.08 * (1 - k / 12) * (0.6 + (0.4 * buddySc(tk)) / 0.38);
        card(`btrail|${qa(a)}|${(f + k) % 2}`, (p) => X.dot4(p, a, (f + k) % 2), buddyW(tk), s, s, { soft: true });
      }
      const hk = clamp01((f - 1030) / 4) * (1 - clamp01((f - 1048) / 4));
      if (hk > 0.02) { const c = buddyW(t); card(`heart|${qa(hk)}|${pair}`, (p) => X.heart(p, hk, pair), at(c, 0.13, 0.17 + 0.05 * clamp01((f - 1030) / 18), 0.03), 0.11 * smooth(hk), 0.11 * smooth(hk)); }   // (fixB #19) it scales up from 0
    }
  }
  void cam;
  return out;
};

/** three little stars circling over a head (bonk / dizzy): k fades them, they orbit (a new position every 2 frames) */
const stars = (card: CardFn, f: number, C: V3, r: number, k: number, key: string) => {
  for (let i = 0; i < 3; i++) {
    const a = Math.floor(f / 2) * 0.55 + (i * 2 * Math.PI) / 3, s = 0.075 * (0.5 + 0.5 * k) * (1 + 0.15 * Math.sin(a));
    card(`${key}${i}`, (p) => X.star(p, i), at(C, r * Math.cos(a), 0.06 * Math.sin(a), 0.08 * Math.sin(a)), s, s);
  }
};

/** THE SPARKLES (the white blood cells, seen against the blue sky): screen-anchored (they live in BEAN's eye: they ride the
 *  view, like the real thing), bright white-blue comets with short tails zipping on squiggly paths, ~0.5-1 s each, fading in
 *  and out; a cycle whose path would cross a face, the watermark or the caption band is skipped whole, and any sparkle fades
 *  out near a face as the camera moves. Placed 1.2 m in front of the lens (in front of everything they overlay). */
const sparkles = (id: number, t: number, f: number, B: Basis, card: CardFn) => {
  const S = sparkAt(id, t);
  let k = S.k;
  if (id === 4) k *= 1 - smooth((f - 750) / 10);   // gone before the portal push (764)
  if (k < 0.01) return;
  const capY = id === 4 ? 0.78 : f < 960 ? 0.8 : 0.86, zs = faceZones(id, t, B), D = 1.2, N = id === 4 ? 16 : 12;
  for (let i = 0; i < N; i++) {
    const life = 0.55 + 0.45 * hh(i, 1), clock = (t * S.zip) / life + hh(i, 2), n = Math.floor(clock), u = clock - n;
    const x0 = -0.72 + 1.44 * hh(i, n * 3 + 1), y0 = -0.05 + 0.82 * hh(i, n * 3 + 2), an = hh(i, n * 3 + 3) * 6.283, len = 0.35 + 0.35 * hh(i, n + 7);
    const path = (v: number): [number, number] => { const w = 0.07 * Math.sin(v * 6.283 * 1.6 + i), dx = Math.cos(an), dy = Math.sin(an) * (1080 / 1920); return [x0 + dx * len * v - dy * w, y0 + dy * len * v + dx * w]; };
    // the whole-cycle check: skip a cycle that would cross a face / the corner / the captions / the frame edge
    let bad = false;
    for (let s2 = 0; s2 <= 8 && !bad; s2++) { const [x, y] = path(s2 / 8); if (offLimits(x, y, capY) || zoneD(zs, x, y) < 0.06) bad = true; }
    if (bad) continue;
    const [x, y] = path(u), [x1, y1] = path(Math.min(1, u + 0.02));
    const near = clamp01((zoneD(zs, x, y) - 0.02) / 0.08);
    const a = k * Math.sin(Math.PI * u) ** 0.6 * near;
    if (a < 0.03) continue;
    const P = unproj(B, x, y, D), fw = 2 * D * B.tx, rot = Math.atan2((y1 - y) * 1920, (x1 - x) * 1080);
    card(`spk|${qa(a, 5)}`, (p) => X.comet(p, a), P, 0.12 * fw, 0.06 * fw, { soft: true, rot, cw: 256, ch: 128 });
  }
};
