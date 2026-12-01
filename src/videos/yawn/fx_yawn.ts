// OWNER: cast + fx. "Catch This Yawn" effect DRAWINGS (unlit cards; fx.ts places them): the HAAWWN yawn lines, the dotted
// eye-line, the sound arcs, the forehead X-RAY (the BRAIN TEMP gauge seen through an iris), the memo, heat wiggles,
// snowflakes, hearts, the AHHH burst, steam jets, suction streaks, the friend's cap + a newspaper sheet, the FACE COPIER
// thought-cloud, the CATCH-O-METER, the dog tags, a cricket, a tumbleweed, "zzz".
import { Pen, INK } from "../bridge/toon";
import { drawThermoFace, drawThermoCore, drawThermoNeedle, THERMO_CORE } from "./props_draw";
import { P2, WHITE, rgba, local, alpha, glow, rrect, starPts, puffPts, letter, vgrad, qbez, rnd, FONT, HAND } from "./fx_draw";

const thru = (a: P2, k: P2, b: P2, n = 12) => qbez(a, [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], b, n);
const ell = (cx: number, cy: number, rx: number, ry: number, n = 40): P2[] => { const o: P2[] = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; o.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return o; };
const heart = (p: Pen, x: number, y: number, s: number, col = "#ff4a7a", ol = 6) => local(p, x, y, 0, () => {
  const pts: P2[] = [...thru([0, 0.35 * s], [-0.75 * s, -0.1 * s], [-0.5 * s, -0.55 * s], 8), ...thru([-0.5 * s, -0.55 * s], [-0.25 * s, -0.75 * s], [0, -0.42 * s], 6).slice(1), ...thru([0, -0.42 * s], [0.25 * s, -0.75 * s], [0.5 * s, -0.55 * s], 6).slice(1), ...thru([0.5 * s, -0.55 * s], [0.75 * s, -0.1 * s], [0, 0.35 * s], 8).slice(1)];
  p.poly(pts, col, ol); p.ell(-0.3 * s, -0.42 * s, 0.1 * s, 0.07 * s, rgba(WHITE, 0.8), 0);
});
export { heart };

// ---------------- the yawn lines ----------------
/** HAAWWN (512 x 256): three soft pastel wavy lines curling away from the mouth (the mouth is off the card's LEFT edge;
 *  mirror the card for the other side) + a soft lowercase "haawwn". ph = two drawings */
export const fxHaawn = (p: Pen, ph: number, word = "haawwn", col = "#b8a8ff", mir = false) => {
  const X = (x: number) => (mir ? 512 - x : x), L = word ? 300 : 440;
  for (let k = 0; k < 3; k++) {
    const pts: P2[] = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([X(24 + L * u), 128 + (k - 1) * (30 + 46 * u) + 13 * Math.sin(u * 9 + ph * 1.4 + k)]); }
    p.stroke(pts, 16, rgba(INK, 0.6)); p.stroke(pts, 9, k === 1 ? "#ffffff" : col);
  }
  if (word) local(p, X(412), 128, (mir ? 0.12 : -0.12) + 0.05 * ph, () => letter(p, word, 0, 0, 58, vgrad(p, -29, 29, ["#ffffff", col]), 11, 4, 190, HAND, 700));
};
/** the dotted EYE-LINE (1024 x 128): dots from the left end (the watcher's eyes) to the right end (the yawner), an eye icon
 *  at the left, a "!" sparkle at the right; v 0..1 how far it has drawn */
export const fxEyeLine = (p: Pen, v: number, rev = false, tall = false) => {
  // tall (1024 x 512, qa): the bow rises ~0.8 of the card height, so it clears the head between the two
  const n = 16, X = (u: number) => (rev ? 954 - u * 884 : 70 + u * 884), Yy = (u: number) => (tall ? 476 - 410 * Math.sin(u * Math.PI) : 220 - 170 * Math.sin(u * Math.PI));
  for (let i = 0; i < n; i++) { const u = i / (n - 1); if (u > v) break; p.dot(X(u), Yy(u), 15, INK); p.dot(X(u), Yy(u), 9, "#fff27a"); }
  if (v > 0.95) p.poly(starPts(X(1), Yy(1) - 10, 56, 4, 0.3), "#fff27a", 7);
};
/** SOUND ARCS (512 x 512): concentric ")))" arcs travelling to the right, phase v 0..1 */
export const fxSoundArcs = (p: Pen, v: number, bold = 1) => {
  for (let k = 0; k < 4; k++) {
    const u = (k / 4 + v) % 1, r = 60 + 360 * u, a = 1 - u;
    alpha(p, a, () => { p.arc(40, 256, r, r, -32, 32, 18 * bold, INK); p.arc(40, 256, r, r, -32, 32, 10 * bold, "#9ad8ff"); });
  }
};

// ---------------- the forehead X-RAY: the BRAIN TEMP gauge (1024 or 2048 square; iris 0..1) ----------------
/** (cam) EXACTLY props' gauge (props_draw drawThermoFace + drawThermoCore (hot) + the red needle at the HQ gauge's angle ang, in
 *  the same proportions: the card's full diameter == the gauge FACE (THERMO_D)), so the portal 1 dissolve (314-326) reads as one
 *  push: the face, the hot brain core, the needle all land on top of each other. */
export const fxXrayGauge = (p: Pen, iris: number, ang: number, S = 1024) => {
  const k = S / 1024, C = 512 * k, R = 512 * k, r = Math.max(2, R * iris), g = p.g;
  g.save(); g.beginPath(); g.arc(C, C, r, 0, Math.PI * 2); g.clip();
  drawThermoFace(g, S);
  const cr = R * THERMO_CORE; g.save(); g.translate(C - cr, C - cr); drawThermoCore(g, 2 * cr, true); g.restore();
  // the needle + hub: props_draw's drawThermoNeedle (the SAME drawing the HQ gauge shows), rotated by the gauge angle
  g.save(); g.translate(C, C); g.rotate(ang); g.translate(-C, -C); drawThermoNeedle(g, S); g.restore();
  g.restore();
  // the iris rim: an x-ray glow ring + ink (only while it opens: gone once the circle fills the frame in the push)
  if (iris < 0.999 || S < 2048) {
    g.save(); g.strokeStyle = "rgba(150,240,255,0.9)"; g.lineWidth = 26 * k; g.beginPath(); g.arc(C, C, Math.max(1, r - 13 * k), 0, Math.PI * 2); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 12 * k; g.beginPath(); g.arc(C, C, Math.max(1, r - 6 * k), 0, Math.PI * 2); g.stroke(); g.restore();
  }
};

// ---------------- shot 2 ----------------
/** the "SCIENTISTS SAY: TRY A YAWN" memo (512 x 384), flapping (ph) */
export const fxMemo = (p: Pen, ph: number) => local(p, 256, 192, ph ? -0.06 : 0.06, () => {
  p.poly([[-210, -150], [210, -160], [220, 150], [-200, 160]], "#fffaf0", 12);
  p.poly(rrect(-208, -150, 208, -100, 4), "#ff6a5a", 0);
  letter(p, "MEMO", 0, -124, 40, WHITE, 0, 0, 380);
  letter(p, "SCIENTISTS SAY:", 0, -50, 46, INK, 0, 0, 390);
  letter(p, "TRY A", 0, 18, 58, INK, 0, 0, 380);
  letter(p, "YAWN!", 0, 96, 92, "#e8302a", 14, 0, 380);
});
/** heat wiggles (256 x 512, soft): three wavy amber lines rising */
export const fxHeat = (p: Pen, ph: number) => {
  for (let k = 0; k < 3; k++) { const pts: P2[] = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([60 + k * 68 + 18 * Math.sin(u * 10 + ph * 2.2 + k * 1.7), 490 - 460 * u]); } p.stroke(pts, 14, "rgba(255,150,60,0.55)"); p.stroke(pts, 6, "rgba(255,230,150,0.7)"); }
};
/** a cartoon SNOWFLAKE (256 x 256) */
export const fxFlake = (p: Pen, rot: number) => local(p, 128, 128, rot, () => {
  for (let i = 0; i < 6; i++) local(p, 0, 0, (i * Math.PI) / 3, () => { p.stroke([[0, 0], [0, -100]], 26, INK); p.stroke([[-30, -66], [0, -46], [30, -66]], 20, INK); });
  for (let i = 0; i < 6; i++) local(p, 0, 0, (i * Math.PI) / 3, () => { p.stroke([[0, 0], [0, -100]], 13, "#e8f8ff"); p.stroke([[-30, -66], [0, -46], [30, -66]], 9, "#e8f8ff"); });
  p.dot(0, 0, 22, "#e8f8ff");
});
/** floating HEARTS (512 x 512) rising, phase v */
export const fxHearts = (p: Pen, v: number) => {
  for (let i = 0; i < 4; i++) { const u = (i / 4 + v) % 1, a = Math.sin(u * Math.PI); alpha(p, a * 1.4, () => heart(p, 110 + 100 * i + 30 * Math.sin(u * 6 + i), 460 - 380 * u, 80 + 20 * (i % 2), i % 2 ? "#ff5a8a" : "#ff8ac8", 8)); }
};

// ---------------- shot 3 ----------------
/** the AHHH... pop-art burst (1024 x 768) */
export const fxAhhh = (p: Pen, ph: number) => {
  const g = p.g; g.save(); g.scale(2, 1.5);
  p.poly(starPts(266, 262, 250, 17, 0.66, 0.1, 21, 0.24), "#2a9aff", 0);
  const star = starPts(256, 256, 248, 17, 0.66, 0.1 + ph * 0.06, 21, 0.24);
  p.poly(star, "#bff6ff", 11);
  p.clip(star, () => { for (let y = 20; y < 500; y += 26) for (let x = ((y / 26) % 2) * 13 + 14; x < 500; x += 26) p.dot(x, y, 4, "rgba(80,170,255,0.5)"); });
  g.restore();
  local(p, 512, 392, -0.07 + ph * 0.03, () => letter(p, "AHHH...", 0, 0, 200, vgrad(p, -100, 100, ["#ffffff", "#7ad8ff"]), 34, 12, 880));
};
/** a STEAM JET (256 x 512): a column of puffs blasting UP from the bottom centre (the ear), ph = two drawings */
export const fxSteamJet = (p: Pen, ph: number, k: number) => {
  for (let i = 0; i < 6; i++) {
    const u = (i + (ph ? 0.5 : 0)) / 6, y = 480 - 440 * u, r = (26 + 58 * u) * k, x = 128 + 18 * Math.sin(i * 1.9 + ph);
    p.poly(puffPts(x, y, r, r * 0.85, 7, i * 3 + ph, 1.12), i % 2 ? "#ffffff" : "#eef6ff", 8);
  }
  for (const sd of [-1, 1]) p.stroke([[128 + sd * 70, 420], [128 + sd * 100, 330]], 9, INK);
};
/** the icy SUCTION (1024 x 1024, soft): streaks converging INTO the centre, kept to an outer ring (r > rin) */
export const fxSuck = (p: Pen, ph: number, rin = 0.5) => {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + rnd(3, i) * 0.2, u = ((i * 0.37 + (ph ? 0.5 : 0)) % 1), r0 = 512 * (0.98 - 0.16 * u), r1 = 512 * Math.max(rin, 0.98 - 0.16 * u - 0.24);
    p.stroke([[512 + Math.cos(a) * r0, 512 + Math.sin(a) * r0], [512 + Math.cos(a + 0.12) * r1, 512 + Math.sin(a + 0.12) * r1]], 14, "rgba(220,248,255,0.75)");
  }
};
/** (qa) the JAW CREW's yellow HARD HAT tumbling away in the blast (256 x 256) */
export const fxHardHat = (p: Pen, rot: number) => local(p, 128, 128, rot, () => {
  p.poly([[-104, 30], [104, 30], [96, 50], [-96, 50]], "#ffcf1a", 8);
  p.poly([...thru([-84, 34], [-74, -64], [0, -76], 10), ...thru([0, -76], [74, -64], [84, 34], 10).slice(1)], "#ffcf1a", 9);
  p.stroke([[0, -72], [0, 30]], 6, "rgba(0,0,0,0.35)"); p.ell(-30, -30, 18, 10, "rgba(255,255,255,0.7)", 0);
});
/** the friend's red backwards CAP flying (256 x 256) */
export const fxCap = (p: Pen, rot: number) => local(p, 128, 128, rot, () => {
  p.poly([[-90, 10], [-150, 18], [-148, 44], [-86, 36]], "#b8301e", 8);
  p.poly([...thru([-96, 34], [-80, -70], [0, -80], 10), ...thru([0, -80], [80, -70], [96, 34], 10).slice(1), ...thru([96, 34], [0, 50], [-96, 34], 10).slice(1)], "#e8402a", 9);
  p.dot(0, -78, 10, "#b8301e");
});
/** a flying NEWSPAPER sheet (256 x 256) */
export const fxSheet = (p: Pen, rot: number, ph: number) => local(p, 128, 128, rot, () => {
  p.poly([[-100, -70], [100, -80 + (ph ? 14 : 0)], [96, 74], [-96, 70 - (ph ? 12 : 0)]], "#f4f0e2", 8);
  letter(p, "YAWN", 0, -36, 54, INK, 0, 0, 170);
  for (let i = 0; i < 4; i++) p.stroke([[-76, 4 + i * 16], [76, 2 + i * 16]], 5, rgba(INK, 0.35));
});
/** the FACE COPIER thought-cloud (1024 x 768): a tiny operator at a photocopier, Mom's face in, copies out; c = copy phase
 *  (copies flown), hearts 0..1 */
export const fxCopier = (p: Pen, c: number, hearts: number, ph: number) => {
  const cl = puffPts(512, 360, 470, 300, 13, 7, 1.1);
  p.poly(cl, "#ffffff", 12);
  // the little bubbles trailing down to BEAN's head (bottom centre)
  p.ell(470, 700, 34, 28, "#ffffff", 9); p.ell(440, 748, 18, 15, "#ffffff", 7);
  // the copier
  p.poly(rrect(380, 280, 680, 470, 18), "#c8d0dc", 10); p.poly(rrect(370, 250, 690, 296, 10), "#9aa4b8", 9);
  p.poly(rrect(420, 400, 640, 450, 8), "#5a6478", 6); p.poly(rrect(600, 300, 660, 340, 6), ph ? "#7affa0" : "#3ac860", 5);
  local(p, 530, 360, 0, () => letter(p, "FACE COPIER", 0, 0, 58, INK, 0, 0, 290));
  glow(p, 530, 300, 120, "#fff27a", ph ? 0.5 : 0.25);
  // the tiny operator (beehive, mint cardigan) pressing the button
  p.poly(rrect(700, 330, 780, 470, 30), "#7adcb8", 8); p.poly(puffPts(740, 238, 44, 50, 8, 3, 1.06), "#b03a6a", 8);
  p.ell(740, 290, 44, 42, "#ffd8c0", 8); p.dot(726, 286, 6, INK); p.dot(752, 286, 6, INK); p.stroke(thru([724, 304], [740, 314], [756, 304], 6), 5, INK);
  p.stroke([[700, 380], [660, 330 + (ph ? 6 : 0)]], 18, INK); p.stroke([[700, 380], [660, 330 + (ph ? 6 : 0)]], 10, "#ffd8c0");
  // Mom's face going in (left)
  const momFace = (x: number, y: number, s: number, yawn: number) => local(p, x, y, 0, () => {
    p.poly([[-70 * s, -80 * s], [70 * s, -84 * s], [74 * s, 80 * s], [-66 * s, 84 * s]], "#fffaf0", 6);
    p.poly(puffPts(0, -38 * s, 30 * s, 20 * s, 7, 4, 1.06), "#8a4a2a", 4); p.ell(0, 4 * s, 42 * s, 40 * s, "#ffd6bc", 5);
    for (const e of [-1, 1]) p.ell(e * 15 * s, -2 * s, 11 * s, 11 * s, rgba(WHITE, 0.3), 4);
    if (yawn > 0.5) p.ell(0, 24 * s, 9 * s, 13 * s, "#3e0818", 3); else p.stroke(thru([-12 * s, 20 * s], [0, 30 * s], [12 * s, 20 * s], 6), 4, INK);
  });
  momFace(250, 330, 1.25, 0);
  p.stroke([[330, 330], [380, 330]], 10, INK); p.poly([[372, 310], [396, 330], [372, 350]], INK, 0);
  // copies flying out (right/down): Mom's face over and over (with hearts on "cares")
  for (let i = 0; i < 3; i++) {
    const u = (c + i / 3) % 1, x = 540 + 330 * u - 60, y = 470 + 110 * u - 40 * Math.sin(u * Math.PI);
    alpha(p, Math.min(1, Math.sin(u * Math.PI) * 2.2), () => { momFace(x, y + 40, 0.8, i % 2); if (hearts > 0.2) heart(p, x + 52, y - 26, 44 * hearts, "#ff4a7a", 5); });
  }
};
/** the CATCH-O-METER (1024 x 768): three rows (FAMILY / FRIENDS / STRANGERS) with fill bars; hi = the active row */
export const fxMeter = (p: Pen, vals: [number, number, number], hi: number, ph: number) => {
  p.poly(rrect(40, 40, 984, 728, 60), "#2a2440", 14);
  p.poly(rrect(70, 70, 954, 698, 40), "#3a3458", 0);
  letter(p, "CATCH-O-METER", 512, 132, 84, vgrad(p, -40, 40, ["#fffbd0", "#ffc830"]), 16, 0, 860);
  const rows: [string, string][] = [["FAMILY", "#ff5a8a"], ["FRIENDS", "#ffb02a"], ["STRANGERS", "#8a9ab8"]];
  rows.forEach(([lab, col], i) => {
    const y = 250 + i * 160, on = i === hi;
    if (on) { p.poly(rrect(74, y - 70, 950, y + 70, 30), rgba("#ffffff", 0.14), 0); glow(p, 512, y, 420, col, 0.15); }
    letter(p, lab, 250, y, on ? 62 : 54, on ? "#ffffff" : "#b8b0d0", on ? 9 : 0, 0, 330);
    p.poly(rrect(430, y - 38, 900, y + 38, 38), "#1a1630", 8);
    const w = 470 * Math.max(0, Math.min(1, vals[i]));
    if (w > 40) { p.poly(rrect(434, y - 33, 430 + w, y + 33, 33), col, 0); p.poly(rrect(444, y - 28, 426 + w, y - 8, 10), rgba("#ffffff", 0.4), 0); }
    if (vals[i] > 0.02) letter(p, `${Math.round(vals[i] * 100)}%`, 665, y + 2, 54, "#ffffff", 10, 0, 300);
    void ph;   // (qa) the tiny "meh" tag is gone (unreadable at phone size)
  });
};

// ---------------- shot 4 ----------------
/** a floating TAG with a down-arrow (512 x 384): "HUMAN" / "OWNER" / "STRANGER" */
export const fxTagArrow = (p: Pen, text: string, col: string) => {
  p.poly(rrect(28, 30, 484, 200, 40), col, 12);
  p.poly(rrect(44, 44, 468, 100, 24), rgba("#ffffff", 0.35), 0);
  letter(p, text, 256, 118, text.length > 6 ? 76 : 96, WHITE, 16, 0, 420);
  p.poly([[200, 210], [312, 210], [312, 270], [356, 270], [256, 370], [156, 270], [200, 270]], col, 12);
};
/** "zzz" (256 x 384): three Zs, rising, phase v */
export const fxZzz = (p: Pen, v: number) => {
  for (let i = 0; i < 3; i++) { const u = (i / 3 + v) % 1; alpha(p, Math.sin(u * Math.PI) * 1.6, () => local(p, 80 + 90 * u + 20 * i, 340 - 290 * u, -0.2, () => letter(p, "z", 0, 0, 60 + 70 * u, vgrad(p, -40, 40, ["#ffffff", "#c8c8ff"]), 12, 4, 200, FONT))); }
};
/** a little CRICKET (512 x 256) on the rug, "chirp" note */
export const fxCricket = (p: Pen, ph: number) => {
  p.poly([[120, 180], [300, 150], [360, 170], [330, 200], [140, 210]], "#5ac04a", 8);
  p.ell(360, 168, 40, 34, "#5ac04a", 8); p.dot(372, 160, 8, INK);
  p.stroke([[380, 140], [460, ph ? 60 : 80]], 5, INK); p.stroke([[370, 138], [420, ph ? 50 : 66]], 5, INK);
  for (const x of [170, 230, 290]) p.stroke([[x, 200], [x - 30, 240]], 7, INK);
  p.stroke([[150, 175], [80, 120 + (ph ? -10 : 0)], [40, 230]], 8, INK);
  local(p, 150, 60, -0.1, () => letter(p, "chirp", 0, 0, 54, vgrad(p, -27, 27, ["#ffffff", "#c8ffb0"]), 10, 4, 240, HAND, 700));
};
/** a TUMBLEWEED (256 x 256), rolling rot */
export const fxTumble = (p: Pen, rot: number) => local(p, 128, 128, rot, () => {
  p.poly(ell(0, 0, 100, 96, 24), "rgba(200,150,80,0.25)", 8);
  for (let i = 0; i < 9; i++) { const a = i * 0.7; p.stroke(thru([Math.cos(a) * 96, Math.sin(a) * 92], [Math.cos(a + 1.6) * 30, Math.sin(a + 1.6) * 30], [Math.cos(a + 2.6) * 96, Math.sin(a + 2.6) * 92], 10), 7, "#a8783a"); }
});
/** "yip!" (512 x 256) */
export const fxYip = (p: Pen, ph: number) => local(p, 256, 128, -0.15 + ph * 0.06, () => letter(p, "yip!", 0, 0, 130, vgrad(p, -65, 65, ["#ffffff", "#ffd27a"]), 24, 8, 460));
/** a soft word in the hand font (512 x 256) */
export const fxSoft = (p: Pen, text: string, cols: [string, string], tilt = -0.1, size = 110) => local(p, 256, 128, tilt, () => letter(p, text, 0, 0, size, vgrad(p, -size / 2, size / 2, cols), size * 0.18, size * 0.06, 470, HAND, 700));
