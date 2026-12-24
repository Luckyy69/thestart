// OWNER: cast. THE ANIMALS + the things that leave a head, painted on their own wide cards in the same line and units as the people: THE ORCA (broad, boxy, closed mouth), THE WARDEN (a low square snail, the eyes ON the head), THE BIRD (a small square), the flying HATS, THE HEADPHONES on their own way.
// A card = an anchor (world), a box round it (m, y up) and a drawing in card units (UM per metre, y down, the anchor at 0, 0). Everything is a pure function of (id, t).
import * as THREE from "three";
import { Pen, INK, mul } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, FPS, SO_PAL, HATS, hatAt, snailAt, birdAt, orcaAt, phonesAt, WARD, CITY, ORCA_HEAD, ORCA_PH, shotAt } from "./story";
import { P2, UM, rrect, thru, rgba, glow, local, WHITE, inkScaled, lightOf, camOf, F } from "./so_kit";
import { CamB, ndc, visH, nearer, unitW } from "./so_cam";
import { drawPhones, drawHat } from "./so_head";
import { SPEC } from "./so_folk";
import { castOn } from "./so_cast";
import { seatK, sitAt, headPt } from "./so_body";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n;
/** the clean card of one thing: bb = [x0, y0, x1, y1] (m from the anchor, y up); canvas = its size on the screen, never over 2048 */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, draw: (p: Pen) => void) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = bb[2] - bb[0], h = bb[3] - bb[1], ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = kk / UM, ink = Math.round(Math.max(0.28, Math.min(1.6, Math.sqrt(2.2 / (ppm / UM)))) * 20) / 20;
  const cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, yaw = Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate(-cx * UM, cy * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
/** a big round eye with a lid of its own colour */
const eyeB = (p: Pen, x: number, y: number, r: number, look: P2, lid: number, lidC: string, ink: number, pk = 0.55) => {
  if (lid > 0.88) { p.stroke(thru([x - r * 0.95, y], [x, y + r * 0.42], [x + r * 0.95, y], 12), ink * 1.35); return; }
  const E: P2[] = Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * Math.PI * 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r * 1.06]; }); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = r * pk, px = x + look[0] * (r - q) * 0.92, py = y + look[1] * (r - q) * 0.95; p.dot(px, py, q, SO_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - r * 1.1 + 2.12 * r * lid; p.poly([[x - r * 1.4, y - r * 1.6], [x + r * 1.4, y - r * 1.6], [x + r * 1.4, yl], [x - r * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** soft light on the lit side + a thin rim along the far one */
const lightOn = (p: Pen, Q: P2[], lt: number, R: number, hi: string, al: number, rim: string) => p.clip(Q, () => { glow(p, Q[0][0] * 0 + Math.cos(lt) * R * 0.7, Math.min(...Q.map((q) => q[1])) + R * 0.35, R * 1.1, hi, al); const g = p.g, bx = Math.cos(lt) * 9, by = Math.sin(lt) * 6; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rim; g.fill("evenodd"); });

// ---------------------------------------------------------------- THE ORCA (2.3 m wide, 2.25 m high over its foot line)
type OrcaS = { sq: number; look: [number, number]; lid: number; brow: number; mouth: string; phones: number; fin: number; tail: number; sea: boolean; lt: number };
const drawOrca = (p: Pen, s: OrcaS) => {
  const g = p.g, NAVY = s.sea ? "#24386e" : "#2a3a72", DK = s.sea ? "#121c48" : "#161f4c", W0 = 1.15, H0 = 2.22; g.save(); g.scale(1 - 0.6 * s.sq, 1 + s.sq);
  const Y = (y: number) => -M(y), I = 12;
  if (s.sea) {   // the short tail, turned away behind it; the low back fin
    local(p, M(0.86), Y(1.62), 0.3 + 0.16 * s.tail, () => { const q: P2[] = [[-M(0.3), M(0.2)], ...thru([-M(0.3), M(0.02)], [M(0.1), -M(0.16)], [M(0.62), -M(0.22)], 10), ...thru([M(0.66), -M(0.12)], [M(0.52), M(0.02)], [M(0.6), M(0.16)], 8), ...thru([M(0.56), M(0.24)], [M(0.2), M(0.3)], [-M(0.2), M(0.4)], 10)]; p.shadedFill(q, NAVY, DK, s.lt, M(0.5), 0.3); p.poly(q, null, I); });
    const f: P2[] = [[-M(0.42), Y(2.1)], ...thru([-M(0.36), Y(2.2)], [-M(0.06), Y(2.48)], [M(0.16), Y(2.56)], 10), [M(0.28), Y(2.54)], ...thru([M(0.3), Y(2.5)], [M(0.24), Y(2.32)], [M(0.4), Y(2.1)], 10)]; p.shadedFill(f, NAVY, DK, s.lt, M(0.5), 0.3); p.poly(f, null, I);
  }
  // the flippers: broad square paddles at both sides
  for (const sd of [-1, 1]) local(p, sd * M(W0 - 0.12), Y(0.74), sd * (0.42 - 0.42 * s.fin), () => { const q = rrect(sd > 0 ? -M(0.1) : -M(0.56), -M(0.02), sd > 0 ? M(0.56) : M(0.1), M(0.42), M(0.13), 8); p.shadedFill(q, NAVY, DK, s.lt, M(0.6), 0.3); p.poly(q, null, I); });
  // the body: one big soft box
  const w = M(W0), Q: P2[] = [...thru([-w, Y(0.4)], [-w * 1.0, Y(1.1)], [-w * 0.97, Y(1.55)], 10), ...thru([-w * 0.97, Y(1.55)], [-w * 0.86, Y(2.12)], [-w * 0.4, Y(H0)], 16).slice(1), ...thru([-w * 0.4, Y(H0)], [0, Y(H0 + 0.02)], [w * 0.4, Y(H0)], 8).slice(1), ...thru([w * 0.4, Y(H0)], [w * 0.86, Y(2.12)], [w * 0.97, Y(1.55)], 16).slice(1), ...thru([w * 0.97, Y(1.55)], [w * 1.0, Y(1.1)], [w, Y(0.4)], 10).slice(1), ...thru([w, Y(0.4)], [w * 0.93, Y(0.1)], [w * 0.5, Y(0)], 10).slice(1), ...thru([-w * 0.5, Y(0)], [-w * 0.93, Y(0.1)], [-w, Y(0.4)], 10)];
  p.shadedFill(Q, NAVY, DK, s.lt, w * 1.25, 0.35); lightOn(p, Q, s.lt, w, s.sea ? "#5ad0e8" : "#8a9ae8", 0.42, s.sea ? "rgba(120,230,240,0.55)" : "rgba(255,210,170,0.55)");
  p.clip(Q, () => { // the white chin + belly: one broad square field
    const c = M(0.84), B: P2[] = [[-c * 0.92, Y(-0.1)], ...thru([-c * 0.98, Y(0.3)], [-c, Y(0.92)], [-c * 0.66, Y(1.06)], 14), ...thru([-c * 0.66, Y(1.06)], [0, Y(1.12)], [c * 0.66, Y(1.06)], 10).slice(1), ...thru([c * 0.66, Y(1.06)], [c, Y(0.92)], [c * 0.98, Y(0.3)], 14).slice(1), [c * 0.92, Y(-0.1)]]; p.shadedFill(B, s.sea ? "#eefcff" : "#ffffff", s.sea ? "#9ad8ee" : "#c8c0ee", s.lt, c * 1.5, 0.3); p.poly(B, null, I);
    // the two white patches: broad soft squares over the eyes
    for (const sd of [-1, 1]) local(p, sd * M(0.67), Y(1.74), sd * 0.24, () => { const q = rrect(-M(0.24), -M(0.115), M(0.24), M(0.115), M(0.09), 8); p.poly(q, s.sea ? "#e4faff" : "#ffffff", I); });
  });
  p.inkRing(Q, 16 / 1.0 * 0.9, Math.PI / 2, 0.25);
  // its face: big calm eyes, a small closed mouth
  for (const sd of [-1, 1]) { const x = sd * M(0.5), y = Y(1.36); eyeB(p, x, y, M(0.155), s.look, s.lid, NAVY, I, 0.56); const b = s.brow, yb = y - M(0.225 + 0.03 * b), q = thru([x - sd * M(0.14), yb + M(b < 0 ? -0.075 * b : -0.02 * b)], [x, yb - M(0.028)], [x + sd * M(0.15), yb + M(0.015)], 10); p.stroke(q, 25, INK); p.stroke(q, 11, "#8fa8f0"); }
  for (const sd of [-1, 1]) p.ell(sd * M(0.62), Y(0.98), M(0.1), M(0.055), rgba("#ff7a9a", 0.5), 0);
  const y = Y(0.86); if (s.mouth === "smile") p.stroke(thru([-M(0.2), y - M(0.02)], [0, y + M(0.07)], [M(0.2), y - M(0.02)], 16), 15); else if (s.mouth === "blast") { const c = M(0.29), q: P2[] = Array.from({ length: 41 }, (_, i) => { const u = i / 20 - 1; return [u * c, y + M(0.02) + M(0.05) * Math.sin(u * 6.6)]; }); for (const sd of [-1, 1]) p.ell(sd * M(0.54), y + M(0.0), M(0.14), M(0.1), rgba("#ff7a9a", 0.5), 0); p.stroke(q, 21); } else if (s.mouth === "purse") p.stroke(thru([-M(0.075), y + M(0.012)], [0, y - M(0.012)], [M(0.075), y + M(0.012)], 10), 17); else p.stroke([[-M(0.15), y + M(0.01)], [M(0.15), y + M(0.01)]], 15);
  if (s.phones > 0.5) drawPhones(p, M(0.22 * ORCA_PH), 0.04 * M(0.22 * ORCA_PH), Y(ORCA_HEAD), 0, s.lt, 0, I);
  g.restore();
};
// ---------------------------------------------------------------- THE WARDEN (the middle of its foot = 0, 0; 0.66 m wide)
type SnailS = { brow: number; lid: number; look: [number, number]; flat: number; sq: number; lt: number };
const drawSnail = (p: Pen, s: SnailS) => {
  const L = "#b8a0f4", LD = "#7a5cc8", H = "#ff5a7a", HD = "#b0245e", CR = "#fff0cc", g = p.g; g.save(); g.scale(1 - 0.6 * s.sq, 1 + s.sq);
  // the foot: one broad flat slab
  const f = rrect(-M(0.3), -M(0.085), M(0.33), 0, M(0.035)); p.shadedFill(f, L, LD, s.lt, M(0.4), 0.3); p.poly(f, null, 6);
  // the square house; when the storm presses it flat it gets lower and wider
  const k = Math.max(0, Math.min(1.05, s.flat)), hh = 0.33 * (1 - 0.74 * k), hw = 0.17 * (1 + 0.24 * k), cx = 0.145, Q = rrect(M(cx - hw), -M(0.06 + hh), M(cx + hw), -M(0.055), M(Math.min(0.045, hh * 0.3))); p.shadedFill(Q, H, HD, s.lt, M(0.3), 0.35);
  p.clip(Q, () => { const x = (u: number) => M(cx + u * hw), y = (v: number) => -M(0.06 + hh * v); p.poly([[x(-1.2), y(0.99)], [x(1.2), y(0.99)], [x(1.2), y(1.2)], [x(-1.2), y(1.2)]], "#ff9ab0", 0); p.stroke([[x(-0.62), y(0.02)], [x(-0.62), y(0.8)], [x(0.66), y(0.8)], [x(0.66), y(0.24)], [x(-0.2), y(0.24)], [x(-0.2), y(0.54)], [x(0.26), y(0.54)]], M(0.03) * (1 - 0.55 * k), CR); }); p.poly(Q, null, 6);
  // the head: a square on a short broad neck, the eyes ON it
  const n = rrect(-M(0.295), -M(0.2), -M(0.075), -M(0.012), M(0.03)); p.shadedFill(n, L, LD, s.lt, M(0.3), 0.3); p.poly(n, null, 6);
  const hx = -0.185, hy = 0.27, D = rrect(M(hx - 0.165), -M(hy + 0.145), M(hx + 0.165), -M(hy - 0.145), M(0.065), 8); p.shadedFill(D, L, LD, s.lt, M(0.24), 0.35); lightOn(p, D, s.lt, M(0.16), "#ffffff", 0.3, "rgba(255,226,190,0.6)"); p.poly(D, null, 6.4);
  for (const sd of [-1, 1]) { const x = M(hx + sd * 0.078), y = -M(hy + 0.012), up = sd > 0 ? Math.max(0, s.brow) : 0; eyeB(p, x, y, M(0.056), s.look, Math.max(0, s.lid * (sd > 0 ? 1 - 0.75 * Math.min(1, up) : 1)), "#a088e4", 5.4, 0.55); const yb = y - M(0.074 + 0.045 * up), q = thru([x - M(0.05), yb + M(sd > 0 ? 0.0 : 0.0)], [x, yb - M(0.006 + 0.026 * up)], [x + M(0.05), yb + M(0.0)], 10); p.stroke(q, 15, "#4a2e9a"); }
  p.stroke([[M(hx - 0.04), -M(hy - 0.092)], [M(hx + 0.04), -M(hy - 0.092)]], 7);
  g.restore();
};
// ---------------------------------------------------------------- THE BIRD (the middle of its feet = 0, 0; about 0.7 m)
type BirdS = { sq: number; puff: number; beak: number; brow: number; look: [number, number]; lid: number; wing: number; back: boolean; lt: number };
const drawBird = (p: Pen, s: BirdS) => {
  const T = "#22b4cc", TD = "#1560a0", g = p.g; g.save(); g.scale(1 - 0.6 * s.sq, 1 + s.sq); const w = 0.33 * (1 + 0.42 * s.puff), y0 = 0.05, y1 = 0.67 + 0.1 * s.puff, I = 7;
  for (const sd of [-1, 1]) { const q = rrect(sd * M(0.13) - M(0.062), -M(0.06), sd * M(0.13) + M(0.062), 0, M(0.018)); p.poly(q, "#ffb02a", I); }
  const tail = () => { const q = rrect(-M(0.13), -M(0.36), M(0.13), -M(0.0), M(0.03)); p.shadedFill(q, "#1c8cbc", TD, s.lt, M(0.25), 0.3); p.poly(q, null, I); }; if (!s.back) local(p, M(w * 0.72), -M(0.34), 0.95, tail);
  for (const sd of [-1, 1]) local(p, sd * M(w * 0.93), -M(0.5), -sd * (0.12 + 0.95 * s.wing), () => { const q = rrect(sd > 0 ? -M(0.05) : -M(0.11), -M(0.02), sd > 0 ? M(0.11) : M(0.05), M(0.27), M(0.04)); p.shadedFill(q, "#1c8cbc", TD, s.lt, M(0.25), 0.3); p.poly(q, null, I); });
  const Q = rrect(-M(w), -M(y1), M(w), -M(y0), M(0.12), 10); p.shadedFill(Q, T, TD, s.lt, M(0.5), 0.35); lightOn(p, Q, s.lt, M(0.33), "#a8f4ff", 0.5, "rgba(255,214,140,0.7)");
  if (s.back) { p.poly(Q, null, I); local(p, 0, -M(0.06), 0, () => { const q = rrect(-M(0.19), -M(0.22), M(0.19), M(0.0), M(0.03)); p.shadedFill(q, "#1c8cbc", TD, s.lt, M(0.25), 0.3); p.poly(q, null, I); }); g.restore(); return; }
  p.clip(Q, () => { const c = rrect(-M(w * 0.7), -M(0.31 + 0.12 * s.puff), M(w * 0.7), M(0.1), M(0.07), 8); p.shadedFill(c, "#ffffff", "#c0d8f4", s.lt, M(0.4), 0.3); p.poly(c, null, I); }); p.poly(Q, null, I);
  p.poly(rrect(-M(0.05), -M(y1 + 0.07), M(0.07), -M(y1 - 0.015), M(0.018)), "#1c8cbc", I);   // (one flat square tuft)
  const ey = y1 - 0.2; for (const sd of [-1, 1]) { const x = sd * M(0.145 + 0.03 * s.puff), y = -M(ey); eyeB(p, x, y, M(0.082), s.look, s.lid, "#1c9cc0", I, 0.56); const b = s.brow, yb = y - M(0.112), q: P2[] = [[x - sd * M(0.07), yb - M(0.035 * b)], [x + sd * M(0.075), yb + M(0.02 * b)]]; p.stroke(q, 17, "#0e3a78"); }
  const by = -M(ey - 0.1), o = M(0.012) * s.beak, bw = M(0.075); if (s.beak > 0.05) p.poly([[-bw * 0.72, by - o - 2], [bw * 0.72, by - o - 2], [bw * 0.5, by + o + 4], [-bw * 0.5, by + o + 4]], INK, I);   // (only a dark line between the two halves)
  p.poly([[-bw, by - M(0.012) - o], ...thru([-bw * 0.8, by - M(0.05) - o], [0, by - M(0.074) - o], [bw * 0.8, by - M(0.05) - o], 8), [bw, by - M(0.012) - o]], "#ffd23c", I); p.poly([[-bw * 0.8, by + o], [bw * 0.8, by + o], [bw * 0.36, by + o + M(0.038)], [-bw * 0.36, by + o + M(0.038)]], "#ffa42a", I);
  g.restore();
};

/** everything of shot id at t */
export const beastsAt = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = F(t), B = camOf(id, f, cam), lt = lightOf(cam), pl = shotAt(f).place, q = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 100) : v));
  const O = orcaAt(f); if (O.on) { const s: OrcaS = { sq: O.sq, look: O.look, lid: O.lid, brow: O.brow, mouth: O.mouth, phones: O.phones, fin: O.fin, tail: O.tail, sea: pl === "sea", lt: pl === "sea" ? -1.57 : lt }; card(out, B, "orca|" + q(s), O.p, [-1.85 * O.s, -0.08 * O.s, 1.85 * O.s, 2.75 * O.s], O.roll, (p) => { p.g.save(); p.g.scale(O.s, O.s); drawOrca(p, s); p.g.restore(); }); }
  if (pl === "garden") {
    const S0 = snailAt(f), s: SnailS = { brow: S0.brow, lid: S0.lid, look: S0.look, flat: S0.flat, sq: S0.sq, lt }; card(out, B, "snail|" + q(s), [WARD.x, WARD.y + S0.hop, WARD.z + 0.03], [-0.42, -0.02, 0.46, 0.5], -S0.lean, (p) => drawSnail(p, s));
    if (S0.hat) { const H = SPEC.v1; card(out, B, "hat|sn|" + lt, [WARD.x - 0.185, WARD.y + (0.44 + 0.045 * Math.max(0, S0.brow)) * (1 + S0.sq), WARD.z + 0.05], [-0.26, -0.08, 0.26, 0.16], -0.06 + 0.12 * Math.max(0, S0.brow) - S0.lean, (p) => drawHat(p, M(0.135), lt, H.hatC, H.hatB, H.hatBand, 5)); }
    for (const w of HATS) { const h = hatAt(w, f); if (!h.on || (!h.free && !castOn(id, t, w))) continue; const H = SPEC[w], d = (p: Pen) => drawHat(p, M(0.22), lt, H.hatC, H.hatB, H.hatBand); if (h.free) { card(out, B, `hat|${w}|${lt}`, h.free, [-0.4, -0.11, 0.4, 0.21], -h.rot, d); continue; }
      const st = sitAt(w, id, t, B.C, lt), K = nearer(seatK(w, id, t), B.C, 0.03), P = unitW(K, headPt(st, [0, -0.6 * 114])); card(out, B, `hat|${w}|${lt}`, [P[0], P[1] + h.up, P[2]], [-0.4, -0.11, 0.4, 0.21], -(st.tilt + st.lean) - h.rot, d); }
    const h = phonesAt(f); if (h.on) card(out, B, `phones|${rk(h.s, 40)}|${lt}`, h.p, [-0.38 * h.s, -0.2 * h.s, 0.38 * h.s, 0.38 * h.s], h.rot, (p) => drawPhones(p, M(0.22 * h.s), 0.04 * M(0.22 * h.s), 0, 0, lt, 0, 5.4 * Math.sqrt(h.s)));
  }
  if (pl === "city") { const o = birdAt(f), s: BirdS = { sq: o.sq, puff: o.puff, beak: o.beak, brow: o.brow, look: o.look, lid: o.lid, wing: o.wing, back: o.back, lt }; card(out, B, "bird|" + q(s), [CITY[0], CITY[1] + o.hop, CITY[2]], [-0.75, -0.03, 0.75, 1.0], o.tilt, (p) => drawBird(p, s)); }
  void mul; void FPS; return out;
};
