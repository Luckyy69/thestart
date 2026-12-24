// OWNER: cast. THE ANIMALS + the two racers, painted on their own wide cards in the same line and units as the people: THE PANDA (broad, boxy, short neck, square eye patches, a flat green waistcoat), THE QUOKKA (one low broad square, always grinning, a flat square cap), MOUTH (a coral box on four square tyres with a drawn closed smile), BRAIN (a broad lilac box under a square shell, glasses).
// A card = an anchor (world), a box round it (m, y up) and a drawing in card units (UM per metre, y down, the anchor at 0, 0). Everything is a pure function of (id, t).
import * as THREE from "three";
import { Pen, INK } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, FPS, YO_PAL, KIT, TRK, at, pandaAt, quokkaAt, racerAt, duskAt, shotAt } from "./story";
import { P2, UM, rrect, thru, rgba, glow, local, WHITE, inkScaled, lightOf, camOf, F } from "./yo_kit";
import { CamB, ndc, visH } from "./yo_cam";
import { sign } from "./yo_geo";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, cl = (x: number) => Math.max(0, Math.min(1, x));
/** the clean card of one thing: bb = [x0, y0, x1, y1] (m from the anchor, y up); canvas = its size on the screen, never over 2048 */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, draw: (p: Pen) => void) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = bb[2] - bb[0], h = bb[3] - bb[1], ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = kk / UM, ink = Math.round(Math.max(0.28, Math.min(1.6, Math.sqrt(2.2 / (ppm / UM)))) * 20) / 20;
  const cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, yaw = Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate(-cx * UM, cy * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk = 0.6, happy = 0) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.1], [x, y + s * ry * 0.45 + ry * 0.1], [x + rx * 0.95, y + ry * 0.1], 12), ink * 1.5); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.86, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, YO_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** soft light on the lit side + a thin rim along the far one */
const lightOn = (p: Pen, Q: P2[], lt: number, R: number, hi: string, al: number, rim: string) => p.clip(Q, () => { glow(p, Q[0][0] * 0 + Math.cos(lt) * R * 0.7, Math.min(...Q.map((q) => q[1])) + R * 0.35, R * 1.1, hi, al); const g = p.g, bx = Math.cos(lt) * 9, by = Math.sin(lt) * 6; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rim; g.fill("evenodd"); });

// ---------------------------------------------------------------- THE PANDA (his feet = 0, 0; 0.8 m wide, 1.7 m high)
type PandaS = { bow: number; sq: number; lid: number; look: [number, number]; brow: number; mouth: string; cheek: number; chew: number; tilt: number; blush: number; dk: number; lt: number };
const drawPanda = (p: Pen, s: PandaS) => {
  const g = p.g, W = "#fffaf0", WD = "#c4b8e4", K = "#33294e", KD = "#1a1230", G = YO_PAL.green, GD = YO_PAL.greenDk, I = 7, b = s.bow; g.save(); g.scale(1 - 0.6 * s.sq, 1 + s.sq);
  // legs: two broad dark square blocks close together, flat
  const L = rrect(-M(0.33), -M(0.32), M(0.33), 0, M(0.05)); p.shadedFill(L, K, KD, s.lt, M(0.5), 0.3); p.poly(L, null, I);
  // the body: one broad box; when he bows the shoulders come down
  const top = 1.27 - 0.13 * b, B = rrect(-M(0.4), -M(top), M(0.4), -M(0.26), M(0.13), 10); p.shadedFill(B, W, WD, s.lt, M(0.75), 0.3);
  p.clip(B, () => { // the dark shoulders, the waistcoat straight across, its broad gold hem
    p.poly([[-M(0.5), -M(top + 0.1)], [M(0.5), -M(top + 0.1)], [M(0.5), -M(top - 0.2)], [-M(0.5), -M(top - 0.2)]], K, 0);
    const v = rrect(-M(0.42), -M(top - 0.17), M(0.42), -M(0.42), M(0.02)); p.shadedFill(v, G, GD, s.lt, M(0.7), 0.3); p.poly(v, null, I);
    p.poly(rrect(-M(0.45), -M(0.52), M(0.45), -M(0.41), M(0.01)), "#f0b429", I); p.poly(rrect(-M(0.45), -M(top - 0.16), M(0.45), -M(top - 0.24), M(0.01)), "#f0b429", I);
  }); lightOn(p, B, s.lt, M(0.4), "#fff0c0", 0.25, s.dk > 0.5 ? "rgba(150,190,255,0.6)" : "rgba(255,214,130,0.75)"); p.poly(B, null, I);
  // short bent arms at the outer edge: a broad dark sleeve down, a short forearm in, a white cuff, a round mitten on the edge of the belly
  const sy = top - 0.13, ay = 0.9; for (const sd of [-1, 1]) {
    const up: P2[] = [[sd * M(0.3), -M(sy + 0.07)], ...thru([sd * M(0.4), -M(sy + 0.07)], [sd * M(0.5), -M(sy - 0.02)], [sd * M(0.53), -M(ay + 0.05)], 12), ...thru([sd * M(0.535), -M(ay - 0.0)], [sd * M(0.5), -M(ay - 0.1)], [sd * M(0.41), -M(ay - 0.1)], 10), [sd * M(0.33), -M(ay - 0.095)], [sd * M(0.33), -M(ay + 0.095)], [sd * M(0.37), -M(ay + 0.115)], [sd * M(0.345), -M(sy - 0.08)]];
    p.shadedFill(up, K, KD, s.lt, M(0.3), 0.3); p.poly(up, null, I); const h = rrect(sd * M(0.255) - M(0.078), -M(ay + 0.08), sd * M(0.255) + M(0.078), -M(ay - 0.08), M(0.055), 8), c = rrect(M(sd * 0.332 - 0.026), -M(ay + 0.107), M(sd * 0.332 + 0.026), -M(ay - 0.107), M(0.016)); p.shadedFill(h, "#4a3d6c", K, s.lt, M(0.16), 0.3); p.poly(h, null, I); p.shadedFill(c, "#ffffff", WD, s.lt, M(0.2), 0.3); p.poly(c, null, I);
  }
  // THE HEAD: a broad rounded square on a short neck; bowing = it comes down and its face slides to the lower edge
  local(p, 0, -M(1.44 - 0.27 * b), s.tilt, () => {
    const a = M(0.31), h = M(0.25), dy = M(0.075) * cl(b), Q = rrect(-a, -h, a, h, M(0.15), 12);
    for (const sd of [-1, 1]) { const e = rrect(sd * M(0.235) - M(0.082), -h - M(0.055), sd * M(0.235) + M(0.082), -h + M(0.1), M(0.045), 8); p.shadedFill(e, K, KD, s.lt, M(0.12), 0.3); p.poly(e, null, I); }
    // the two square cheeks: level with the mouth, part of the head's own outline
    const ck = cl(s.cheek), cy = M(0.085) + dy * 0.5, cx = M(0.045) * s.chew; if (ck > 0.02) for (const sd of [-1, 1]) { const w = M(0.1) * ck * (1 + 0.4 * sd * s.chew), q = rrect(sd > 0 ? a - M(0.1) : -a - w, cy - M(0.105), sd > 0 ? a + w : -a + M(0.1), cy + M(0.105), M(0.04), 8); p.shadedFill(q, W, WD, s.lt, M(0.3), 0.3); p.poly(q, null, I); }
    p.shadedFill(Q, W, WD, s.lt, M(0.44), 0.32); lightOn(p, Q, s.lt, M(0.3), "#fff0c0", 0.35, s.dk > 0.5 ? "rgba(150,190,255,0.55)" : "rgba(255,214,130,0.7)"); p.poly(Q, null, I);
    if (ck > 0.02) p.clip(Q, () => { for (const sd of [-1, 1]) p.poly([[sd * (a + M(0.02)), cy - M(0.095)], [sd * (a - M(0.05)), cy - M(0.095)], [sd * (a - M(0.05)), cy + M(0.095)], [sd * (a + M(0.02)), cy + M(0.095)]], s.lt < -1.57 === sd < 0 ? W : "#ece4f4", 0); });
    p.clip(Q, () => {
      for (const sd of [-1, 1]) { const x = sd * M(0.148), y = -M(0.03) + dy, q = rrect(x - M(0.092), y - M(0.094), x + M(0.092), y + M(0.1), M(0.036), 8); local(p, 0, 0, 0, () => { p.shadedFill(q, K, KD, s.lt, M(0.16), 0.3); p.poly(q, null, I * 0.8); });
        eye(p, x, y + M(0.012), M(0.055), M(0.06), s.look, cl(s.lid * (sd > 0 ? 1 - 0.8 * cl(s.brow) : 1)), "#5a4c86", 5, 0.6); }
      for (const sd of [-1, 1]) p.ell(sd * M(0.235) + cx * 0.3, M(0.115) + dy, M(0.045), M(0.026), rgba("#ff8a8a", 0.5 * s.blush), 0);
    });
    for (const sd of [-1, 1]) { const up = sd > 0 ? cl(s.brow) : 0, yb = -M(0.152 + 0.042 * up) + dy, x = sd * M(0.148); p.stroke(thru([x - M(0.06), yb + M(0.004)], [x, yb - M(0.012 + 0.022 * up)], [x + M(0.06), yb + M(0.004)], 10), 19, K); }
    const ny = M(0.072) + dy; p.poly(rrect(-M(0.048), ny - M(0.022), M(0.048), ny + M(0.022), M(0.018), 8), K, 4); p.ell(-M(0.016), ny - M(0.009), M(0.015), M(0.006), rgba(WHITE, 0.75), 0);
    const my = M(0.134) + dy * 0.85; if (s.mouth === "smile") p.stroke(thru([-M(0.062), my - M(0.012)], [0, my + M(0.018)], [M(0.062), my - M(0.012)], 14), 9); else if (s.mouth === "o") p.poly(rrect(-M(0.034), my - M(0.012), M(0.034), my + M(0.014), M(0.012), 8), YO_PAL.oMouth, 7); else p.stroke([[-M(0.045) + cx, my + M(0.006) * s.chew], [M(0.045) + cx, my - M(0.006) * s.chew]], 9);
  });
  g.restore();
};
// ---------------------------------------------------------------- THE QUOKKA (the middle of his feet = 0, 0; 0.8 m wide, 0.7 m high, 0.9 m with the cap)
type QuoS = { sq: number; look: [number, number]; lid: number; brow: number; wild: number; arm: number; happy: number; turn: number; lt: number };
const drawQuokka = (p: Pen, s: QuoS) => {
  const g = p.g, C = "#d88a4a", CD = "#8a4632", CL = "#ffe0b0", I = 6.4, tx = M(0.05) * s.turn; g.save(); g.scale(1 - 0.6 * s.sq, 1 + s.sq);
  for (const sd of [-1, 1]) { const q = rrect(sd * M(0.23) - M(0.14), -M(0.075), sd * M(0.23) + M(0.14), 0, M(0.03)); p.shadedFill(q, "#b06a3c", CD, s.lt, M(0.2), 0.3); p.poly(q, null, I); }
  // small round-square ears on the two corners, clear of the cap
  for (const sd of [-1, 1]) local(p, sd * M(0.315), -M(0.665), sd * 0.3, () => { const e = rrect(-M(0.088), -M(0.115), M(0.088), M(0.08), M(0.052), 8), n = rrect(-M(0.046), -M(0.072), M(0.046), M(0.06), M(0.028), 6); p.shadedFill(e, C, CD, s.lt, M(0.14), 0.3); p.poly(e, null, I); p.poly(n, "#a85a40", 0); });
  // short broad arms: always both, out to the sides
  for (const sd of [-1, 1]) local(p, sd * M(0.37), -M(0.27), -sd * (0.1 + 0.85 * s.arm), () => { const q = rrect(sd > 0 ? -M(0.05) : -M(0.12), -M(0.05), sd > 0 ? M(0.12) : M(0.05), M(0.15), M(0.055), 8); p.shadedFill(q, C, CD, s.lt, M(0.2), 0.3); p.poly(q, null, I); });
  const B = rrect(-M(0.4), -M(0.7), M(0.4), -M(0.035), M(0.17), 12); p.shadedFill(B, C, CD, s.lt, M(0.55), 0.35); lightOn(p, B, s.lt, M(0.38), "#ffe0a0", 0.4, "rgba(255,226,170,0.7)");
  p.clip(B, () => { const f = rrect(-M(0.3) + tx, -M(0.445), M(0.3) + tx, -M(0.19), M(0.1), 10); p.shadedFill(f, CL, "#f0a874", s.lt, M(0.34), 0.3); // the light muzzle field; the apron straight across
    const a = rrect(-M(0.5), -M(0.155), M(0.5), M(0.1), M(0.02)); p.shadedFill(a, "#fff6e0", "#e0b8a8", s.lt, M(0.5), 0.3); p.poly(a, null, I); p.poly(rrect(-M(0.5), -M(0.165), M(0.5), -M(0.12), M(0.008)), "#ff6a5a", I); }); p.poly(B, null, I);
  // the broad flat square cap sits between the ears
  { const y = -M(0.69), q = rrect(-M(0.17), y - M(0.045), M(0.17), y + M(0.035), M(0.018)), t = rrect(-M(0.215), y - M(0.19), M(0.215), y - M(0.035), M(0.05), 8); p.shadedFill(t, "#ffffff", "#c8b8e4", s.lt, M(0.4), 0.3); p.poly(t, null, I); p.shadedFill(q, "#ff6a5a", "#b8243e", s.lt, M(0.4), 0.3); p.poly(q, null, I); }
  // the face: wide-awake eyes, a small broad nose, the widest closed grin of the forest
  for (const sd of [-1, 1]) { const x = sd * M(0.17) + tx, y = -M(0.465), r = M(0.074 + 0.022 * s.wild); eye(p, x, y, r, r * 1.05, s.look, s.lid, "#b8703c", I * 0.85, 0.66 - 0.2 * s.wild, s.happy); const yb = y - r - M(0.026 + 0.018 * s.brow); p.stroke(thru([x - M(0.056), yb + M(0.008)], [x, yb - M(0.012)], [x + M(0.056), yb + M(0.008)], 10), 14, "#5a2a28"); }
  const fx = tx * 1.35; p.poly(rrect(fx - M(0.05), -M(0.392), fx + M(0.05), -M(0.344), M(0.02), 8), "#3a1a28", 3.5); p.ell(fx - M(0.016), -M(0.379), M(0.015), M(0.006), rgba(WHITE, 0.75), 0);
  for (const sd of [-1, 1]) p.ell(sd * M(0.29) + tx, -M(0.335), M(0.046), M(0.03), rgba("#ff6a6a", 0.6), 0);
  p.stroke(thru([fx - M(0.21), -M(0.318)], [fx, -M(0.208)], [fx + M(0.21), -M(0.318)], 22), 11.5); for (const sd of [-1, 1]) p.stroke(thru([fx + sd * M(0.228), -M(0.34)], [fx + sd * M(0.217), -M(0.312)], [fx + sd * M(0.19), -M(0.302)], 6), 9.5);
  g.restore();
};
// ---------------------------------------------------------------- THE RACERS (the middle of the ground under them = 0, 0)
type RacS = { sq: number; look: [number, number]; lid: number; happy: number; lt: number };
const tyres = (p: Pen, w: number, lt: number) => { for (const sd of [-1, 1]) { const q = rrect(sd * M(w) - M(0.085), -M(0.2), sd * M(w) + M(0.085), 0, M(0.03)); p.shadedFill(q, "#3a2c66", "#1c1240", lt, M(0.2), 0.3); p.poly(q, null, 6.4); } };
const bumper = (p: Pen, w: number, s: string, px: number, lt: number) => { const q = rrect(-M(w), -M(0.195), M(w), -M(0.045), M(0.03)); p.shadedFill(q, "#fff6e0", "#e8c0a0", lt, M(0.6), 0.3); p.poly(q, null, 6.4); sign(p.g, s, 0, -M(0.12) + px * 0.03, px, "#2a1a5a", "#2a1a5a", 0.03, M(2 * w - 0.05)); };
const drawMouth = (p: Pen, s: RacS) => {
  const g = p.g; g.save(); g.scale(1 - 0.6 * s.sq, 1 + s.sq); tyres(p, 0.31, s.lt); const B = rrect(-M(0.345), -M(0.6), M(0.345), -M(0.1), M(0.075), 10); p.shadedFill(B, "#ff6a5a", "#c02a58", s.lt, M(0.5), 0.35); lightOn(p, B, s.lt, M(0.33), "#ffd0a0", 0.45, "rgba(255,226,170,0.7)"); p.clip(B, () => p.poly([[-M(0.4), -M(0.7)], [M(0.4), -M(0.7)], [M(0.4), -M(0.545)], [-M(0.4), -M(0.545)]], "#ffd23c", 6.4)); p.poly(B, null, 6.4);
  for (const sd of [-1, 1]) eye(p, sd * M(0.13), -M(0.438), M(0.078), M(0.078), s.look, s.lid, "#d8405a", 6, 0.58, s.happy); for (const sd of [-1, 1]) p.ell(sd * M(0.265), -M(0.33), M(0.045), M(0.03), rgba("#ffd0b0", 0.55), 0);
  p.stroke(thru([-M(0.17), -M(0.318)], [0, -M(0.225)], [M(0.17), -M(0.318)], 20), 13); bumper(p, 0.3, "MOUTH", 58, s.lt); g.restore();
};
const drawBrain = (p: Pen, s: RacS) => {
  const g = p.g; g.save(); g.scale(1 - 0.6 * s.sq, 1 + s.sq);
  for (const sd of [-1, 1]) { const q = rrect(sd * M(0.35) - M(0.11), -M(0.13), sd * M(0.35) + M(0.11), 0, M(0.03)); p.shadedFill(q, "#9a80e0", "#5a40a8", s.lt, M(0.2), 0.3); p.poly(q, null, 6.4); }
  const S = rrect(-M(0.46), -M(0.7), M(0.46), -M(0.3), M(0.1), 10); p.shadedFill(S, "#2ab898", "#0e6a78", s.lt, M(0.6), 0.35); p.clip(S, () => { for (const x of [-0.2, 0.2]) p.stroke([[M(x), -M(0.8)], [M(x), -M(0.3)]], 9, "#0e5a68"); }); lightOn(p, S, s.lt, M(0.44), "#c0ffd8", 0.4, "rgba(230,255,220,0.6)"); p.poly(S, null, 6.4);
  const B = rrect(-M(0.4), -M(0.56), M(0.4), -M(0.08), M(0.09), 10); p.shadedFill(B, "#c8b0ff", "#7a5cc8", s.lt, M(0.55), 0.35); lightOn(p, B, s.lt, M(0.38), "#ffffff", 0.35, "rgba(255,236,210,0.6)"); p.poly(B, null, 6.4);
  for (const sd of [-1, 1]) { const x = sd * M(0.135), y = -M(0.415), q = rrect(x - M(0.108), y - M(0.088), x + M(0.108), y + M(0.088), M(0.024)); p.poly(q, "#f4f0ff", 0); p.clip(q, () => eye(p, x, y, M(0.075), M(0.075), s.look, s.lid, "#a48ce8", 5.4, 0.56)); p.poly(q, null, 15); } p.stroke([[-M(0.027), -M(0.43)], [M(0.027), -M(0.43)]], 14);
  p.stroke([[-M(0.05), -M(0.268)], [M(0.05), -M(0.268)]], 9); bumper(p, 0.33, "BRAIN", 58, s.lt); g.restore();
};

/** everything of shot id at t */
export const beastsAt = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = F(t), B = camOf(id, f, cam), lt = lightOf(cam), pl = shotAt(f).place, q = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 200) : v));
  const P = pandaAt(f); if (P.on) { const s: PandaS = { bow: P.bow, sq: P.sq, lid: P.lid, look: P.look, brow: P.brow, mouth: P.mouth, cheek: P.cheek, chew: P.chew, tilt: P.tilt, blush: P.blush, dk: rk(duskAt(f), 4), lt }; card(out, B, "panda|" + q(s), P.p, [-0.6, -0.03, 0.6, 1.86], P.lean, (p) => drawPanda(p, s)); }
  const Q = quokkaAt(f); if (Q.on) { const s: QuoS = { sq: Q.sq, look: Q.look, lid: Q.lid, brow: Q.brow, wild: Q.wild, arm: Q.arm, happy: Q.happy, turn: Q.turn, lt }; card(out, B, "quo|" + q(s), at(KIT, Q.p[0], Q.p[1] + Q.hop, Q.p[2]), [-0.68, -0.03, 0.68, 1.02], Q.tilt, (p) => drawQuokka(p, s)); }
  if (pl === "track") for (const w of ["brain", "mouth"] as const) { const r = racerAt(w, f), s: RacS = { sq: r.sq, look: r.look, lid: r.lid, happy: r.happy, lt }; card(out, B, w + "|" + q(s), at(TRK, r.p[0], r.p[1] + r.hop, r.p[2]), [-0.56, -0.02, 0.56, 0.8], r.lean, (p) => (w === "mouth" ? drawMouth(p, s) : drawBrain(p, s))); }
  void INK; void FPS; return out;
};
