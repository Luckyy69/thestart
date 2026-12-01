// OWNER: cast. JOLT for "Red Alert": the adrenaline COURIER, a tiny buzzing yellow lightning-bolt guy (a zig-zag body with a face
// on its broad top, a blue messenger cap on backwards, white cartoon gloves, red sneakers, a jittery two-drawing BUZZ on frame
// pairs). Design units: soles y 975, centre x 300 (card JOLT_SC); his BODY CENTRE is JOLT_C (cast.ts puts it on story joltAt.p).
// Poses: hover (buzzing in mid-air, arms out) | ride (crouched in the capsule, holding his cap, grinning) | pop (jumps out,
// arms up) | zip (leaning into a run) | zap (both hands thrust forward-down at the manifold: the lightning is fx) | cheer.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rgba, local, thru, glow, zig, rrect } from "./cast_kit";

export const JOLT_C: P2 = [300, 640];
export type JoltPose = "hover" | "ride" | "pop" | "zip" | "zap" | "cheer";
export type JoltS = { pose: JoltPose; ph: number; lid: number };
const Y = "#ffe23a", Y_DK = "#f29a1a", CAP = "#2a6ae8", SNEAK = "#ff3a3a";
const glove = (p: Pen, c: P2, r = 22) => { p.ell(c[0], c[1], r, r * 0.9, WHITE, 4); p.stroke([[c[0] - r * 0.4, c[1] - r * 0.2], [c[0] + r * 0.2, c[1] - r * 0.5]], 3, rgba(INK, 0.4)); };
export const drawJolt = (p: Pen, s: JoltS) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, ph = s.ph, j = ph ? 3 : -3, g = p.g;
  const crouch = P === "ride" ? 40 : 0, lean = P === "zip" ? 0.32 : P === "zap" ? 0.12 : 0;
  g.save(); g.translate(JOLT_C[0] + j * 0.6, JOLT_C[1] + crouch + (P === "cheer" ? (ph ? -12 : 0) : 0)); g.rotate(lean);
  glow(p, 0, -20, 230, "#fff27a", 0.45);
  // legs: little ink sticks to red sneakers
  const leg = (sd: number, foot: P2) => { p.stroke([[sd * 22, 120], [(sd * 22 + foot[0]) / 2 + sd * 10, (120 + foot[1]) / 2], foot], 13, INK); p.ell(foot[0] + sd * 10, foot[1] + 6, 30, 16, SNEAK, 4.5); p.stroke([[foot[0] + sd * 10 - 20, foot[1] + 16], [foot[0] + sd * 10 + 22, foot[1] + 16]], 5, WHITE); };
  if (P === "zip") { leg(-1, ph ? [-70, 190] : [-30, 210]); leg(1, ph ? [60, 200] : [80, 170]); }
  else if (P === "hover") { leg(-1, [-36, 220 + j]); leg(1, [40, 214 - j]); }
  else if (P === "ride") { leg(-1, [-60, 160]); leg(1, [60, 160]); }
  else if (P === "pop" || P === "cheer") { leg(-1, [-50, 200]); leg(1, [50, 196]); }
  else { leg(-1, [-44, 214]); leg(1, [48, 214]); }
  // the bolt body: broad top (the face), a zig-zag down to a point
  const body: P2[] = [[-92, -170], [96, -170], [104, -40], [30, -50], [70, 70], [-6, 60], [24, 160], [-84, 20], [-12, 26], [-70, -60], [-96, -60]];
  p.poly(body, Y, 0);
  p.clip(body, () => { p.poly([[30, -200], [120, -200], [120, 200], [10, 200]], rgba(Y_DK, 0.45), 0); p.ell(-50, -130, 40, 18, rgba(WHITE, 0.6), 0); });
  p.poly(body, null, 6);
  // arms + gloves
  const arm = (sd: number, h: P2) => { const sh: P2 = [sd * 90, -70]; p.stroke(thru(sh, [(sh[0] + h[0]) / 2 + sd * 16, (sh[1] + h[1]) / 2 - 10], h, 8), 12, INK); glove(p, h); };
  switch (P) {
    case "hover": arm(-1, [-150, -40 + j]); arm(1, [152, -50 - j]); break;
    case "ride": arm(-1, [-60, -230]); arm(1, [120, -60]); break;
    case "pop": case "cheer": arm(-1, [-140, -240 - j]); arm(1, [140, -240 + j]); break;
    case "zip": arm(-1, [-140, 10]); arm(1, [150, -120]); break;
    case "zap": arm(-1, [80, 60 + j]); arm(1, [150, 40 - j]); for (const h of [[80, 60], [150, 40]] as P2[]) { const z = zig([h[0] + 10, h[1] + 14], [h[0] + 40, h[1] + 70], 3, 10, h[0] + ph); p.stroke(z, 9, INK); p.stroke(z, 4, "#fffbd0"); } break;
  }
  // the face on the broad top
  const ey = -115, shut = s.lid >= 1;
  for (const sd of [-1, 1]) {
    const x = sd * 34 + (P === "zip" ? 14 : 0);
    if (shut || P === "cheer") { p.arc(x, ey + 6, 16, 12, 200, 340, 7); continue; }
    const big = P === "pop" || P === "zap" ? 1.25 : 1;
    p.ell(x, ey, 19 * big, 23 * big, WHITE, 5); p.dot(x + 5, ey + 3, 9 * big, INK); p.dot(x + 1, ey - 3, 3, WHITE);
  }
  // the grin (zap: gritted teeth)
  if (P === "zap") { p.poly(rrect(-36, -82, 40, -58, 6), WHITE, 4.5); p.stroke([[-34, -70], [38, -70]], 3); }
  else { const m: P2[] = [...thru([-40, -82], [0, -78], [40, -82], 8), ...thru([40, -82], [0, -40], [-40, -82], 10).slice(1)]; p.poly(m, "#7a1a2a", 4.5); p.clip(m, () => p.poly([[-44, -86], [44, -86], [44, -72], [-44, -72]], WHITE, 0)); }
  // the cap on backwards (brim behind, at the top-left)
  p.poly([[-84, -176], [-70, -222], [0, -244], [70, -222], [86, -176]], CAP, 5);
  p.poly([[-86, -186], [-150, -178], [-152, -164], [-84, -170]], CAP, 4.5);
  p.dot(0, -244, 9, "#ffd23a");
  // buzz ticks round him (two drawings)
  for (let i = 0; i < 4; i++) { const an = (i / 4) * Math.PI * 2 + (ph ? 0.4 : 0), r0 = 190; p.stroke([[Math.cos(an) * r0, -40 + Math.sin(an) * r0], [Math.cos(an) * (r0 + 30), -40 + Math.sin(an) * (r0 + 30)]], 6, INK); }
  g.restore();
  p.ol = olS;
};
