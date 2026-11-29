// OWNER: cast. The AIR MOLECULES for "Secret Tunnel" (NEW drawings, 600 x 1000 design space, soles y 975): little
// two-ball "dumbbell" characters (N2 / O2: a head ball + a body ball on a short bond, a chest letter) with tiny faces,
// stick arms + legs, pale sky blue / white, 4 variants. Drawn chunky with a heavy ink line (MOL_SC cards are small).
// Every pose is one canvas per (variant, mood, phase): a crowd of 14 shares a handful of canvases.
//   float (outside, happy) | bye (waving, leaving) | brr (shivering, hugging itself; v scarf) | tea | cards | lounge
//   (inside, chilling) | cross (planted, arms crossed) | sit (sat on the floor, arms crossed) | sign ("WE'RE NOT MOVING")
//   | squash (pressed up under the dome: flat-topped head, squished face, hands up on the membrane) | boing (bouncing
//   on the dome) | wheee (arms up down the slide; v ring = a rubber ring) | wave (shot 4)
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rad, thru, ellPts, rgba, rrect, local, FaceS, face, letter, starPts } from "./cast_kit";

export type MolMood = "float" | "bye" | "brr" | "tea" | "cards" | "lounge" | "cross" | "sit" | "sign" | "squash" | "push" | "boing" | "wheee" | "wave";
export type MolS = { v: number; mood: MolMood; ph: number; scarf?: boolean; ring?: boolean; sign?: number };
const COL = ["#bfe6ff", "#f4fbff", "#a8dcff", "#d4ddff"];
const OL = 9; // heavy ink for the small cards
/** the drawing's centre (design units): molsAt's p is this point */
export const MOL_CY = 560;

const stick = (p: Pen, pts: P2[]) => { p.stroke(pts, 22 + 2 * OL, INK); p.stroke(pts, 22, "#eaf6ff"); };
const mitt = (p: Pen, c: P2, open = false) => { p.ell(c[0], c[1], open ? 30 : 26, open ? 30 : 26, WHITE, OL * 0.7); if (open) for (let i = 0; i < 3; i++) { const an = rad(-130 + i * 40); p.ell(c[0] + Math.cos(an) * 34, c[1] + Math.sin(an) * 34, 11, 11, WHITE, OL * 0.55); } };
const foot = (p: Pen, c: P2, sd: number) => p.ell(c[0] + sd * 10, c[1], 34, 18, "#ffffff", OL * 0.7);

export const drawMol = (p: Pen, s: MolS) => {
  const olS = p.ol; p.ol = OL;
  const col = COL[s.v % 4], dk = mul(col, [0.78, 0.82, 0.94]), m = s.mood, ph = s.ph;
  const sit = m === "sit", sq = m === "squash";
  const shiver = m === "brr" ? (ph ? 6 : -6) : 0;
  const bodyC: P2 = [300 + shiver, sit ? 820 : 730], headC: P2 = [300 + shiver * 1.4, sit ? 600 : 505];
  const rb = 112, rh = 132;
  // legs
  if (sit) { stick(p, [[250, 870], [200, 935]]); stick(p, [[350, 870], [400, 935]]); foot(p, [196, 945], -1); foot(p, [404, 945], 1); }
  else {
    const dangle = m === "float" || m === "bye" || m === "boing" || m === "wheee" || m === "squash" || m === "push"; // (qa1) "wave" stands planted (floor + drum skin)
    const sw = dangle ? (ph ? 14 : -14) : 0;
    stick(p, [[258 + shiver, 820], [242 + sw, 930]]); stick(p, [[342 + shiver, 820], [358 - sw, 930]]);
    foot(p, [242 + sw, 944], -1); foot(p, [358 - sw, 944], 1);
  }
  // the rubber ring (behind the body ball, front half drawn after)
  if (s.ring) p.ell(bodyC[0], bodyC[1] + 20, 190, 70, "#ff5a7a", OL);
  // body ball + the bond + the head ball
  const ball = (c: P2, r: number, flatTop = 0) => {
    const pts = ellPts(c[0], c[1], r, r, 48).map(([x, y]) => [x, flatTop ? Math.max(y, c[1] - r * (1 - flatTop)) : y] as P2);
    p.poly(pts, col, 0);
    p.clip(pts, () => { p.ell(c[0] + r * 0.35, c[1] + r * 0.4, r * 0.95, r * 0.8, rgba(dk, 0.7), 0); p.ell(c[0] - r * 0.38, c[1] - r * 0.4 + (flatTop ? r * 0.25 : 0), r * 0.26, r * 0.18, rgba(WHITE, 0.9), 0); });
    p.poly(pts, null, OL);
  };
  ball(bodyC, rb);
  p.poly(rrect(bodyC[0] - 26, headC[1] + rh - 30, bodyC[0] + 26, bodyC[1] - rb + 30, 10), col, OL);
  if (s.v % 2) for (const dx of [-12, 12]) p.stroke([[bodyC[0] + dx, headC[1] + rh - 4], [bodyC[0] + dx, bodyC[1] - rb + 4]], 5, rgba(INK, 0.6)); // O2: a double bond
  letter(p, s.v % 2 ? "O₂" : "N₂", bodyC[0], bodyC[1] + 6, 70, rgba(INK, 0.55), 0);
  if (s.ring) { const g = p.g; g.save(); g.beginPath(); g.rect(0, bodyC[1] + 20, 600, 200); g.clip(); p.ell(bodyC[0], bodyC[1] + 20, 190, 70, "#ff5a7a", OL); for (let i = 0; i < 4; i++) { const an = rad(20 + i * 40); p.ell(bodyC[0] + Math.cos(an) * 172, bodyC[1] + 20 + Math.sin(an) * 62, 22, 16, WHITE, 0); } g.restore(); p.ell(bodyC[0], bodyC[1] + 20, 110, 34, null, OL * 0.6); }
  ball(headC, rh, sq ? 0.55 : 0);
  // the face
  const fe: FaceS = m === "float" ? { e: "jolly" } : m === "bye" ? { e: "calm", look: [-0.6, -0.4] } : m === "brr" ? { e: "brr", shake: ph } : m === "tea" ? { e: "sip" }
    : m === "cards" ? { e: "smirk" } : m === "lounge" ? { e: "smug" } : m === "cross" || m === "sit" || m === "sign" ? { e: "tsk" } : sq ? { e: "squash" } : m === "push" ? { e: "hug" } : m === "boing" || m === "wheee" ? { e: "wheee", shake: ph } : { e: "hi" };
  local(p, headC[0] + (sq ? 0 : 0), headC[1] + (sq ? 30 : 8), 0, () => face(p, fe, sq ? 96 : 104, col, 0, { noNose: true, mouthDy: sq ? -4 : 0 }), sq ? 1.15 : 1, sq ? 0.8 : 1);
  if (m === "brr") { // blue lips / frost, a scarf
    for (const sd of [-1, 1]) p.stroke([[headC[0] + sd * 150, headC[1] - 40], [headC[0] + sd * 175, headC[1] - 60]], 6, rgba("#5ab0ff", 0.8));
    if (s.scarf) { p.poly(rrect(headC[0] - 120, headC[1] + rh - 40, headC[0] + 120, headC[1] + rh + 20, 24), "#e8303a", OL); p.poly([[headC[0] + 50, headC[1] + rh], [headC[0] + 110, headC[1] + rh + 150], [headC[0] + 60, headC[1] + rh + 160], [headC[0] + 20, headC[1] + rh + 10]], "#e8303a", OL); for (let i = 0; i < 4; i++) p.stroke([[headC[0] - 100 + i * 60, headC[1] + rh - 36], [headC[0] - 100 + i * 60, headC[1] + rh + 16]], 6, rgba(WHITE, 0.7)); }
  }
  // arms
  const sL: P2 = [bodyC[0] - rb + 10, bodyC[1] - 30], sR: P2 = [bodyC[0] + rb - 10, bodyC[1] - 30];
  const two = (lL: P2[], lR: P2[], oL = false, oR = false) => { stick(p, [sL, ...lL]); mitt(p, lL[lL.length - 1], oL); stick(p, [sR, ...lR]); mitt(p, lR[lR.length - 1], oR); };
  switch (m) {
    case "float": two([[120, 640], [60, 600 + (ph ? -20 : 0)]], [[480, 640], [540, 600 + (ph ? 0 : -20)]], true, true); break;
    case "bye": two([[130, 760], [120, 830]], [[470, 600], [500 + (ph ? 40 : -20), 440]], false, true); break;
    case "brr": two([[220, 640], [370, 690]], [[380, 640], [230, 700]]); break;
    case "tea": { two([[160, 790], [210, 840]], [[440, 740], [400, 650]]); local(p, 400, 630, 0, () => { p.poly([[-40, -40], [40, -40], [30, 20], [-30, 20]], "#ffffff", OL * 0.7); p.arc(46, -14, 18, 20, -90, 90, 7, INK); p.ell(0, -40, 40, 10, "#c8864a", 4); for (let i = 0; i < 2; i++) p.stroke(thru([-10 + i * 20, -60], [-20 + i * 20, -90], [-8 + i * 20, -120], 5), 4, rgba(WHITE, 0.8)); }); break; }
    case "cards": { two([[170, 680], [230, 640]], [[430, 680], [370, 640]]); for (let i = 0; i < 4; i++) local(p, 300 + (i - 1.5) * 34, 610, (i - 1.5) * 0.25, () => { p.poly(rrect(-30, -50, 30, 40, 6), "#ffffff", 5); p.poly(starPts(0, -10, 14, 4, 0.4), i % 2 ? "#e8303a" : INK, 0); }); break; }
    case "lounge": two([[160, 520], [230, 420]], [[440, 520], [370, 420]]); break;
    case "cross": case "sit": { const y0 = bodyC[1] - 10; two([[sL[0] - 40, y0 + 30], [bodyC[0] + 60, y0 - 10]], [[sR[0] + 40, y0 + 30], [bodyC[0] - 60, y0 + 20]]); break; }
    case "sign": {
      const up = s.sign ?? 1, sy = 260 + (1 - up) * 260;
      two([[150, 650], [200, sy + 150]], [[450, 650], [400, sy + 150]]);
      stick(p, [[300, sy + 160], [300, sy + 60]]);
      local(p, 300, sy, (1 - up) * 0.3, () => {
        p.poly(rrect(-270, -120, 270, 70, 10), "#f4e2b8", OL);
        p.stroke([[-250, -100], [250, -96]], 3, rgba("#a8885a", 0.6));
        letter(p, "WE'RE NOT", 0, -70, 78, "#e8303a", 10, 0, 500); letter(p, "MOVING!", 0, 16, 92, "#e8303a", 11, 0, 500);
      });
      break;
    }
    case "squash": two([[150, 560], [190, headC[1] - 150]], [[450, 560], [410, headC[1] - 150]], true, true); break;
    case "push": two([[150, 520], [150, 300]], [[450, 520], [450, 300]], true, true); break;
    case "boing": case "wheee": two([[140, 520], [130 + (ph ? -10 : 10), 330]], [[460, 520], [470 + (ph ? 10 : -10), 330]], true, true); break;
    case "wave": two([[130, 760], [120, 830]], [[470, 600], [500 + (ph ? 40 : -20), 430]], false, true); break;
  }
  p.ol = olS;
};
