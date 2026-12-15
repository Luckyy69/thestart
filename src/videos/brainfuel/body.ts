// OWNER: agent b (interior / props + overlays). The GAG MACHINES + LABELS of "Brainfuel", pure functions of (id, t) keyed off story pieAt /
// dayAt / lampAt / thinkDialAt / meterAt / monitorsAt. The spec (lead):
//   THE LIVING ROOM (shots 1 + 3, local to LIVING):
//   THE ENERGY PIE (PIE_C, PIE_R, tilted PIE_TILT toward the lens; pieAt): a big round cartoon pie on a lilac-white plate, PIZZA-LIKE (a fat
//     golden crust ring with little cream lightning-squiggle marks, red sauce, melty yellow cheese), cut into 5 EQUAL slices with clear cut
//     lines, floating at BEAN's head height beside him (screen-right; a soft sparkle ring under the plate so the float reads as magic, no
//     stand, no stick). Pops in 88-96 (pieAt.on, overshoot), pops away 196-204. Slice 0 (screen-left upper, nearest Brainy) LIFTS OUT when
//     Brainy grabs it (pieAt.grab: the plate shows the gap with a few crumbs; cast draws the slice in Brainy's mitten from the moment it
//     leaves: hand off at grab > 0.05, the slice tip at story piePt + the slice-0 offset: export pieSliceAt for cast); the gap REFILLS with a
//     pop + sparkle (pieAt.refill 157 / 167 / 177).
//   THE WALL CALENDAR (CAL_C, CAL_W x CAL_H; dayAt): a cute tear-off wall calendar: a red top bar with two brass rings, a cream page with the
//     DAY in huge bold letters ("MON" / "TUE" / "WED" / "THU" / "FRI" / "SAT" / "SUN": >= 6 % in C1pie: tell the lead the size you reach),
//     no numbers, no month, no brand. Each flip (dayAt.curl) the page curls UP and over the top (a quick 4-frame curl), the next page under
//     it. THE LOOP: MON at 0 and 787.
//   THE LAMP PUCK (PUCK_C, PUCK_R; lampAt): a round cream push-button puck on the side table (chest height for seated BEAN), a soft ring that
//     glows warm when the lamp is ON (lampAt.on); it dips under his flat mitten (lampAt.press: export puckTopAt for cast).
//   THE CONTROL ROOM (shot 2, local to CTRL):
//   THE THINK DIAL (DIAL_C, DIAL_R, its face tilted DIAL_TILT up toward the lens; thinkDialAt): a BIG round flat dial set into the console top
//     (a chunky brass bezel, a cream face with a green -> yellow -> RED arc and a fat pointer PAINTED ON the face (no knob, no stick, no
//     lever), "MAX" printed in red at the arc's end); the pointer swings NORMAL -> MAX 364-383 (turn), a tiny ratchet bounce ON 383 (max).
//     Brainy's flat open palm rests ON the face (cast: export dialFaceAt). Its "THINK" plate on the console front (THINK_LABEL_C, W x H:
//     bold, >= 6 % in C2room).
//   THE ENERGY METER (METER_C, METER_R; meterAt): a big round gauge on a short wide base on the console: "ENERGY" on its face, a needle (0..100
//     % round the arc: meterAt.needle) and a fat DIGITAL READOUT "20%" (lcd style) that ticks to "21%" ON "barely" 394-397 (meterAt.shown)
//     with a tiny bip flash (meterAt.bip). Readout >= 6 % in C2room.
//   THE MONITORS (MONITORS rects on the curved back wall, monitorPt(i); monitorsAt): chunky bezels, glowing screens ALWAYS ON (soft generic
//     content: wave lines, bar graphs, blinking dots, a little heart-free pulse line; NO text, NO numbers, NO logos), content scrolling on
//     monitorsAt.ph.
//   THE "ON" NEON SIGN (ONSIGN_C, ONSIGN_W x ONSIGN_H; monitorsAt.sign): a dark rounded BOARD on the wall (no pole, no cable) with "ON" in
//     pink neon tube letters (one bold word, >= 6 % in C2wide), brightness monitorsAt.sign (its bloom is a's).
// Rules: nothing pops (scale things in); the words drawn here are ONLY "MON".."SUN", "THINK", "MAX", "ENERGY", the readout "20%" / "21%",
// "ON"; nothing in the watermark corner; nothing over faces; nothing stick- or knob-shaped near a belly / hips; NO pipes / hoses / tubes /
// cables / wires.
// CONTRACTS (cast / fx read these, NOT the raw story points): pieSliceAt (the grabbed slice's rest pose on the plate), puckTopAt (BEAN's tap
// lands here), dialFaceAt (Brainy's palm), meterTipAt (the needle tip), readoutAt (the readout's centre: the "+1%" chip sits beside it).
// BUILD (agent b):
//   THE PIE: 5 extruded wedges (a 9 mm cut gap) sharing ONE painted pizza top (planar UVs: crust ring + cream bolt squiggles, sauce, melty
//     cheese + bubbles), each with a chunky crust-arc torus; a lilac-white dish behind; twinkling glints + a soft glow under it. Slice 0
//     hides once grab > 0.05 (cast's from there) and pops back in (scale about its own centre) on each refill 157 / 167 / 177; crumbs in the gap.
//   THE CALENDAR: a backing card, a red top bar + 2 brass rings, a page stack; the showing page = dayAt.day (dayAt.next while a page flips);
//     the flipping page is a 16-row strip bent along its length (a real CURL up and over the top hinge, shrinking behind the bar at the end).
//     Every day word shares ONE fitted size (the widest fits the page).
//   THE THINK DIAL: a chunky tilted brass drum pod on the console top (its face lifted DIAL_LIFT above DIAL_C so the whole round face clears
//     the console top: dialFaceAt reports the real face), cream face with the green -> yellow -> red arc + ticks, a FLAT painted pointer
//     (NORMAL -60 deg .. MAX +120 deg, clockwise from the top), a flat brass centre disc (no knob), a red "MAX" tab out of the bezel at the
//     arc's end. THE METER: a round gauge face (arc + ticks + "ENERGY") on a wide LCD base block whose front IS the readout panel.
//   THE MONITORS: rounded bezels facing the room centre, each screen a live canvas (waves / bars / dot matrix / radar sweep / pulse line;
//     no text, no digits). THE ON SIGN: a rounded dark board + brass screws, the neon "ON" a hot additive card (outlined tube letters + glow).
import * as THREE from "three";
import {
  SHOTS, LIVING, CTRL, V3, Place, EN_PAL, PIE_C, PIE_R, PIE_TILT, CAL_C, CAL_W, CAL_H, PUCK_C, PUCK_R, DIAL_C, DIAL_R, DIAL_TILT, THINK_LABEL_C,
  THINK_LABEL_W, THINK_LABEL_H, METER_C, METER_R, MONITORS, ONSIGN_C, ONSIGN_W, ONSIGN_H, CONSOLE_TOP, pieAt, dayAt, lampAt, thinkDialAt, meterAt,
  monitorsAt, monitorPt, CT_CENTER, DAYS, k1, hash2,
} from "./story";
import { mk, colMat, texMat, hotMat, lathe, Dyn, glintSprite, glowDot, TAU } from "./body_dm_kit";
import { rboxGeo, fitFont, capText, rrPath, planarUV, wedgeShape, EN_FONT } from "./body_en_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const P = EN_PAL;
const SLICES = 5;
/** slice i's centre angle on the pie face (rad, CCW from screen-right; slice 0 = upper-left, nearest Brainy) */
const sliceAng = (i: number) => Math.PI * 0.62 + (i * TAU) / SLICES;
/** the pie group's tilt: the face (local XY, normal +z) rotated about x so its normal sits PIE_TILT from vertical, toward the lens */
const PIE_ROT = -(Math.PI / 2 - PIE_TILT);
const PIE_TOP = 0.05; // slab thickness (the top face at local z = PIE_TOP)
const pieLocal = (x: number, y: number, z: number): V3 => [PIE_C[0] + x, PIE_C[1] + y * Math.cos(PIE_ROT) - z * Math.sin(PIE_ROT), PIE_C[2] + y * Math.sin(PIE_ROT) + z * Math.cos(PIE_ROT)];
/** THE DIAL: its face lifted above DIAL_C (so the tilted round face clears the console top) */
const DIAL_LIFT = 0.12, DIAL_FWD = 0.02;
const DIAL_ROT = -(Math.PI / 2 - DIAL_TILT);
const DIAL_FACE: V3 = [DIAL_C[0], DIAL_C[1] + DIAL_LIFT, DIAL_C[2] + DIAL_FWD];
/** the dial pointer's angle (deg, clockwise from the face's top): NORMAL .. MAX */
const DIAL_A0 = -60, DIAL_A1 = 120;
/** THE METER: the face at local z METER_FZ; the LCD base block (its front = the readout panel) */
const METER_FZ = 0.04;
const LCD_W = 0.58, LCD_H = 0.32, LCD_Y = CONSOLE_TOP + 0.02 + LCD_H / 2 + 0.02, LCD_Z = METER_C[2] + 0.13;

// ---------------- CONTRACTS (world metres) ----------------
/** THE PIE's slice i at rest on the plate (world centre of its top) */
export const pieSliceAt = (i = 0): V3 => {
  const a = sliceAng(i), r = PIE_R * 0.55;
  return at(LIVING, ...pieLocal(Math.cos(a) * r, Math.sin(a) * r, PIE_TOP));
};
/** the lamp puck's top (world) as it dips under BEAN's tap: his flat mitten lands HERE */
export const puckTopAt = (t: number): V3 => at(LIVING, PUCK_C[0], PUCK_C[1] + 0.035 - 0.012 * lampAt(t).press, PUCK_C[2]);
/** the THINK dial's face centre (world, 2 cm off the face along its normal): Brainy's flat palm lands HERE */
export const dialFaceAt = (_t: number): V3 => at(CTRL, DIAL_FACE[0], DIAL_FACE[1] + 0.02 * Math.cos(DIAL_TILT), DIAL_FACE[2] + 0.02 * Math.sin(DIAL_TILT));
/** the ENERGY meter needle's tip (world) */
export const meterTipAt = (t: number): V3 => {
  const a = (-0.75 + 1.5 * meterAt(t).needle) * Math.PI;
  return at(CTRL, METER_C[0] + Math.sin(a) * METER_R * 0.78, METER_C[1] + Math.cos(a) * METER_R * 0.78, METER_C[2] + METER_FZ + 0.012);
};
/** the readout's centre (world: the LCD panel on the meter's base) */
export const readoutAt = (): V3 => at(CTRL, METER_C[0], LCD_Y, LCD_Z + 0.03);

// ---------------- painted maps ----------------
const pieTopTex = () => ctex("en_pietop", 1024, 1024, (g, r) => {
  const c = 512;
  // crust ring
  const cg = g.createRadialGradient(c, c, 380, c, c, 512); cg.addColorStop(0, P.pieCrustDk); cg.addColorStop(0.35, P.pieCrust); cg.addColorStop(1, P.pieCrustDk);
  g.fillStyle = cg; g.fillRect(0, 0, 1024, 1024);
  // sauce + cheese
  g.fillStyle = P.pieSauce; g.beginPath(); g.arc(c, c, 432, 0, TAU); g.fill();
  g.fillStyle = P.pieCheese; g.beginPath();
  for (let i = 0; i <= 64; i++) { const a = (i / 64) * TAU, rr = 404 + 14 * Math.sin(a * 9) + 8 * Math.sin(a * 23); g.lineTo(c + Math.cos(a) * rr, c + Math.sin(a) * rr); }
  g.fill();
  // melty cheese bubbles + soft highlights
  for (let i = 0; i < 70; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 370, s = 10 + r() * 26; g.fillStyle = r() < 0.6 ? P.pieCheeseDk : "#fff0a0"; g.globalAlpha = 0.55; g.beginPath(); g.ellipse(c + Math.cos(a) * d, c + Math.sin(a) * d, s, s * 0.75, r() * 3, 0, TAU); g.fill(); }
  // a few round sauce-red toppings
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU + 0.3, d = 160 + (i % 3) * 80; g.globalAlpha = 1; g.fillStyle = "#d8402e"; g.beginPath(); g.arc(c + Math.cos(a) * d, c + Math.sin(a) * d, 26, 0, TAU); g.fill(); g.fillStyle = "rgba(255,200,160,0.5)"; g.beginPath(); g.arc(c + Math.cos(a) * d - 8, c + Math.sin(a) * d - 8, 8, 0, TAU); g.fill(); }
  g.globalAlpha = 1;
});
const crustTex = () => ctex("en_crust", 512, 128, (g, r) => {
  g.fillStyle = P.pieCrust; g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 60; i++) { g.fillStyle = P.pieCrustDk; g.globalAlpha = 0.25; g.beginPath(); g.arc(r() * 512, r() * 128, 4 + r() * 8, 0, TAU); g.fill(); }
  g.globalAlpha = 1;
  // cream lightning squiggles along the crust's top (tube angle ~ v 0.25 -> canvas y ~96)
  g.strokeStyle = P.pieBolt; g.lineWidth = 9; g.lineJoin = "round"; g.lineCap = "round";
  for (const x0 of [60, 316]) { g.beginPath(); g.moveTo(x0, 96); g.lineTo(x0 + 40, 80); g.lineTo(x0 + 60, 104); g.lineTo(x0 + 100, 86); g.lineTo(x0 + 120, 110); g.lineTo(x0 + 160, 92); g.stroke(); }
});
/** a calendar day page (shared fitted size for every day) */
const PAGE_W = CAL_W * 0.92, PAGE_H = CAL_H * 0.78;
const pageTex = (day: string) => ctex(`en_calpage_${day}`, 512, Math.round((512 * PAGE_H) / PAGE_W), (g) => {
  const w = 512, h = Math.round((512 * PAGE_H) / PAGE_W);
  g.fillStyle = P.cal; g.fillRect(0, 0, w, h);
  // perforation dots along the top
  g.fillStyle = "rgba(120,100,90,0.45)"; for (let x = 14; x < w; x += 22) { g.beginPath(); g.arc(x, 12, 4, 0, TAU); g.fill(); }
  const px = fitFont(g, DAYS, h * 0.5, w * 0.9);
  capText(g, day, w / 2, h * 0.5, px, day === "SUN" || day === "SAT" ? "#d8302a" : P.calInk);
  // a little red swoosh under the word
  g.strokeStyle = P.calTop; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(w * 0.24, h * 0.84); g.quadraticCurveTo(w * 0.5, h * 0.9, w * 0.76, h * 0.84); g.stroke();
});
const paperBackTex = () => ctex("en_calback", 64, 64, (g) => { g.fillStyle = "#efe4d0"; g.fillRect(0, 0, 64, 64); });
const dialFaceTex = () => ctex("en_dialface", 512, 512, (g) => {
  const c = 256, R = 250;
  g.fillStyle = P.dial; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  // the arc band green -> yellow -> red (clockwise from top: canvas angle = a - 90 deg)
  const seg = 60;
  for (let i = 0; i < seg; i++) {
    const u0 = i / seg, u1 = (i + 1.2) / seg, a0 = ((DIAL_A0 - 40 + (DIAL_A1 - DIAL_A0 + 40) * u0 - 90) * Math.PI) / 180, a1 = ((DIAL_A0 - 40 + (DIAL_A1 - DIAL_A0 + 40) * u1 - 90) * Math.PI) / 180;
    g.strokeStyle = u0 < 0.45 ? P.meterGreen : u0 < 0.75 ? P.meterYellow : P.meterRed; g.lineWidth = 46; g.beginPath(); g.arc(c, c, R - 46, a0, a1); g.stroke();
  }
  // ticks
  g.strokeStyle = P.dialPointer; g.lineWidth = 7; g.lineCap = "round";
  for (let i = 0; i <= 8; i++) { const a = ((DIAL_A0 - 40 + ((DIAL_A1 - DIAL_A0 + 40) * i) / 8 - 90) * Math.PI) / 180; g.beginPath(); g.moveTo(c + Math.cos(a) * (R - 84), c + Math.sin(a) * (R - 84)); g.lineTo(c + Math.cos(a) * (R - 108), c + Math.sin(a) * (R - 108)); g.stroke(); }
  g.strokeStyle = "rgba(36,23,38,0.25)"; g.lineWidth = 6; g.beginPath(); g.arc(c, c, R - 3, 0, TAU); g.stroke();
});
const maxTabTex = () => ctex("en_maxtab", 256, 144, (g) => {
  g.clearRect(0, 0, 256, 144); rrPath(g, 6, 6, 244, 132, 40); g.fillStyle = P.dialMax; g.fill(); g.lineWidth = 8; g.strokeStyle = "#7a1018"; g.stroke();
  const px = fitFont(g, ["MAX"], 92, 210); capText(g, "MAX", 128, 74, px, "#fff8ec");
});
const thinkTex = () => ctex("en_thinkplate", 1024, Math.round((1024 * THINK_LABEL_H) / THINK_LABEL_W), (g) => {
  const w = 1024, h = Math.round((1024 * THINK_LABEL_H) / THINK_LABEL_W);
  g.fillStyle = P.thinkPlate; rrPath(g, 0, 0, w, h, h * 0.22); g.fill();
  g.strokeStyle = "#c8a050"; g.lineWidth = 14; rrPath(g, 14, 14, w - 28, h - 28, h * 0.18); g.stroke();
  g.fillStyle = "#b89040"; for (const x of [40, w - 40]) { g.beginPath(); g.arc(x, h / 2, 13, 0, TAU); g.fill(); }
  const px = fitFont(g, ["THINK"], h * 0.66, w * 0.9); capText(g, "THINK", w / 2, h * 0.52, px, P.thinkInk);
});
const meterFaceTex = () => ctex("en_meterface", 512, 512, (g) => {
  const c = 256, R = 250;
  g.fillStyle = P.meterFace; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  // the arc 0..100 % (-135 .. +135 deg clockwise from the top): green -> yellow -> red
  for (let i = 0; i < 54; i++) {
    const u0 = i / 54, a0 = ((-135 + 270 * u0 - 90) * Math.PI) / 180, a1 = ((-135 + 270 * (i + 1.2) / 54 - 90) * Math.PI) / 180;
    g.strokeStyle = u0 < 0.6 ? P.meterGreen : u0 < 0.85 ? P.meterYellow : P.meterRed; g.lineWidth = 30; g.beginPath(); g.arc(c, c, R - 34, a0, a1); g.stroke();
  }
  g.strokeStyle = P.needle; g.lineCap = "round";
  for (let i = 0; i <= 20; i++) { const a = ((-135 + 13.5 * i - 90) * Math.PI) / 180, L = i % 5 ? 18 : 34; g.lineWidth = i % 5 ? 5 : 8; g.beginPath(); g.moveTo(c + Math.cos(a) * (R - 56), c + Math.sin(a) * (R - 56)); g.lineTo(c + Math.cos(a) * (R - 56 - L), c + Math.sin(a) * (R - 56 - L)); g.stroke(); }
  const px = fitFont(g, ["ENERGY"], 46, 250); capText(g, "ENERGY", c, c - 92, px, P.thinkInk);
  // a little lightning bolt under the pivot
  g.fillStyle = P.meterYellow; g.strokeStyle = P.thinkInk; g.lineWidth = 6; g.lineJoin = "round";
  g.beginPath(); g.moveTo(c + 6, c + 34); g.lineTo(c - 22, c + 84); g.lineTo(c - 2, c + 84); g.lineTo(c - 10, c + 122); g.lineTo(c + 24, c + 68); g.lineTo(c + 4, c + 68); g.closePath(); g.fill(); g.stroke();
});
const lcdTex = (txt: string) => ctex(`en_lcd_${txt}`, 512, Math.round((512 * (LCD_H - 0.04)) / (LCD_W - 0.05)), (g) => {
  const w = 512, h = Math.round((512 * (LCD_H - 0.04)) / (LCD_W - 0.05));
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#26382e"); bg.addColorStop(1, P.lcd);
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const px = fitFont(g, ["20%", "21%"], h * 0.74, w * 0.9);
  g.shadowColor = "rgba(122,255,154,0.9)"; g.shadowBlur = 18;
  capText(g, txt, w / 2, h * 0.5, px, P.lcdDigit);
  g.shadowBlur = 0;
  g.fillStyle = "rgba(255,255,255,0.06)"; g.fillRect(0, 0, w, h * 0.35);
});
const onTex = () => ctex("en_onneon", 1024, Math.round((1024 * ONSIGN_H) / ONSIGN_W), (g) => {
  const w = 1024, h = Math.round((1024 * ONSIGN_H) / ONSIGN_W);
  g.clearRect(0, 0, w, h);
  const px = fitFont(g, ["ON"], h * 0.85, w * 0.9);
  g.font = `900 ${Math.round(px)}px ${EN_FONT}`;
  g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  const by = h * 0.5 + (px * 0.727) / 2;
  g.shadowColor = P.onNeon; g.shadowBlur = 40; g.strokeStyle = P.onNeon; g.lineWidth = 34; g.strokeText("ON", w / 2, by);
  g.shadowBlur = 16; g.lineWidth = 22; g.strokeText("ON", w / 2, by);
  g.shadowBlur = 0; g.strokeStyle = "#ffd8e4"; g.lineWidth = 9; g.strokeText("ON", w / 2, by);
});

// ---------------- THE ENERGY PIE ----------------
class Pie {
  g = new THREE.Group(); slices: THREE.Mesh[] = []; crumbs = new THREE.Group(); glints: THREE.Sprite[] = []; glow: THREE.Sprite;
  constructor(L: THREE.Group) {
    this.g.position.set(PIE_C[0], PIE_C[1], PIE_C[2]); this.g.rotation.x = PIE_ROT;
    // the dish (lathe about z)
    const dish = lathe([[0.001, -0.035], [PIE_R * 1.02, -0.035], [PIE_R * 1.16, -0.005], [PIE_R * 1.2, 0.012], [PIE_R * 1.17, 0.016], [PIE_R * 1.06, -0.012], [0.001, -0.012]], 64);
    dish.rotateX(Math.PI / 2);
    this.g.add(mk(dish, colMat(P.piePlate, { side: THREE.DoubleSide }, 0.25), false));
    const top = texMat(pieTopTex(), 0.28), side = colMat(P.pieCrust, {}, 0.2), crustM = texMat(crustTex(), 0.25);
    const span = TAU / SLICES;
    for (let i = 0; i < SLICES; i++) {
      const am = sliceAng(i), a0 = am - span / 2, a1 = am + span / 2;
      const geo = new THREE.ExtrudeGeometry(wedgeShape(a0, a1, PIE_R * 0.985, 0.0045), { depth: PIE_TOP - 0.012, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.004, bevelSegments: 2, curveSegments: 18 });
      geo.translate(0, 0, 0.006); planarUV(geo, PIE_R);
      const cx = Math.cos(am) * PIE_R * 0.55, cy = Math.sin(am) * PIE_R * 0.55;
      geo.translate(-cx, -cy, 0);
      const s = mk(geo, [top, side], false); s.position.set(cx, cy, 0);
      // the chunky crust arc along the outer edge
      const cr = new THREE.TorusGeometry(PIE_R * 0.9, 0.032, 10, 28, span - 0.05); cr.rotateZ(a0 + 0.025); cr.translate(-cx, -cy, PIE_TOP - 0.004);
      s.add(mk(cr, crustM, false));
      this.slices.push(s); this.g.add(s);
    }
    // crumbs in slice 0's gap (seen only while the gap is open)
    const am0 = sliceAng(0);
    for (let k = 0; k < 7; k++) {
      const d = PIE_R * (0.25 + 0.6 * hash2(k, 3)), a = am0 + (hash2(k, 4) - 0.5) * 0.9;
      const c = mk(new THREE.IcosahedronGeometry(0.008 + 0.006 * hash2(k, 5), 0), colMat(k % 2 ? P.pieCrust : P.pieCheeseDk), false);
      c.position.set(Math.cos(a) * d, Math.sin(a) * d, 0.004); this.crumbs.add(c);
    }
    this.g.add(this.crumbs);
    L.add(this.g);
    // the floating magic: a soft glow + twinkling glints under the plate (world-placed, NOINK)
    this.glow = glowDot("pieglow", "rgba(255,240,200,0.55)", "rgba(255,220,160,0.18)"); this.glow.scale.set(PIE_R * 3.2, PIE_R * 1.1, 1);
    this.glow.position.set(PIE_C[0], PIE_C[1] - PIE_R * 0.75, PIE_C[2] + 0.05); L.add(this.glow);
    for (let k = 0; k < 5; k++) { const s = glintSprite(); this.glints.push(s); L.add(s); }
  }
  update(t: number) {
    const f = t * 30, Pi = pieAt(t);
    const vis = Pi.on > 0.001;
    this.g.visible = vis; this.glow.visible = vis;
    this.g.scale.setScalar(Math.max(0.001, Pi.on));
    // slice 0: gone while grabbed (cast's), back with a pop on each refill
    const gone = Pi.n === 4 && Pi.grab > 0.05;
    this.slices[0].visible = !gone;
    let pop = 1;
    for (const r of [157, 167, 177]) if (f >= r && f < r + 5) pop = k1(f - r, [[0, 0.25], [2, 1.14], [4, 1]]);
    this.slices[0].scale.setScalar(pop);
    this.crumbs.visible = gone;
    (this.glow.material as THREE.SpriteMaterial).opacity = 0.75 * Math.min(1, Pi.on);
    this.glints.forEach((s, k) => {
      const a = -Math.PI / 2 + (k - 2) * 0.42, tw = 0.5 + 0.5 * Math.sin(f * 0.42 + k * 2.3);
      s.visible = vis;
      s.position.set(PIE_C[0] + Math.cos(a) * PIE_R * 1.25, PIE_C[1] + Math.sin(a) * PIE_R * 0.75 - 0.02, PIE_C[2] + 0.12);
      s.scale.setScalar(0.07 * Math.min(1, Pi.on) * (0.45 + 0.55 * tw));
    });
  }
}

// ---------------- THE WALL CALENDAR ----------------
class Calendar {
  page: THREE.Mesh; flipF: THREE.Mesh; flipB: THREE.Mesh; geo: THREE.PlaneGeometry; base: Float32Array; shown = ""; flipping = "";
  readonly top: number;
  constructor(L: THREE.Group) {
    const [x, y, z] = CAL_C, barH = CAL_H * 0.2;
    this.top = y + CAL_H / 2 - barH;
    // backing card + a page stack
    const back = mk(rboxGeo(CAL_W, CAL_H, 0.012, 0.03, 0.004), colMat("#e8d8c0"), false); back.position.set(x, y, z + 0.006); L.add(back);
    for (let k = 0; k < 3; k++) {
      const s = mk(new THREE.PlaneGeometry(PAGE_W, PAGE_H), colMat(k % 2 ? "#f4ead8" : "#fbf4e6", {}, 0.2), false);
      s.position.set(x + 0.002 * k, this.top - PAGE_H / 2 - 0.004 * (3 - k), z + 0.014 + 0.002 * k); L.add(s);
    }
    // the showing page
    this.page = mk(new THREE.PlaneGeometry(PAGE_W, PAGE_H), texMat(pageTex("MON"), 0.42), false);
    this.page.position.set(x, this.top - PAGE_H / 2, z + 0.022); L.add(this.page);
    // the flipping page: a strip hinged at the top edge, bent per frame
    this.geo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, 1, 16); this.geo.translate(0, -PAGE_H / 2, 0);
    this.base = Float32Array.from(this.geo.attributes.position.array as Float32Array);
    this.flipF = mk(this.geo, texMat(pageTex("MON"), 0.42, { side: THREE.FrontSide }), false);
    this.flipB = mk(this.geo, texMat(paperBackTex(), 0.3, { side: THREE.BackSide }), false);
    for (const m of [this.flipF, this.flipB]) { m.position.set(x, this.top, z + 0.026); m.visible = false; L.add(m); }
    // the red top bar + two brass rings through it
    const bar = mk(rboxGeo(CAL_W + 0.02, barH, 0.045, 0.025, 0.012), colMat(P.calTop, {}, 0.18), false); bar.position.set(x, y + CAL_H / 2 - barH / 2, z + 0.03); L.add(bar);
    for (const dx of [-CAL_W * 0.28, CAL_W * 0.28]) {
      const r = mk(new THREE.TorusGeometry(0.03, 0.009, 10, 24), colMat("#d8a83a", {}, 0.25), false);
      r.rotation.y = Math.PI / 2; r.position.set(x + dx, this.top + 0.004, z + 0.04); L.add(r);
    }
  }
  private setMap(m: THREE.Mesh, day: string) {
    const mat = m.material as THREE.MeshPhongMaterial, tex = pageTex(day);
    if (mat.map !== tex) { mat.map = tex; mat.emissiveMap = tex; mat.needsUpdate = true; }
  }
  update(t: number) {
    const D = dayAt(t), curling = D.curl > 0.001;
    const under = curling ? D.next : D.day;
    if (under !== this.shown) { this.shown = under; this.setMap(this.page, under); }
    this.flipF.visible = this.flipB.visible = curling;
    if (!curling) return;
    if (D.day !== this.flipping) { this.flipping = D.day; this.setMap(this.flipF, D.day); }
    const c = D.curl, hinge = Math.PI * 0.92 * (c * c * (3 - 2 * c)), bend = 1.6 * Math.sin(Math.PI * c), shrink = 1 - 0.96 * Math.max(0, Math.min(1, (c - 0.3) / 0.6));
    const pos = this.geo.attributes.position as THREE.BufferAttribute, rows = 17, ds = (PAGE_H / 16) * shrink;
    let yy = 0, zz = 0;
    const col: [number, number][] = [];
    for (let j = 0; j < rows; j++) {
      col.push([yy, zz]);
      const s = (j + 0.5) / 16, phi = hinge + bend * s * s;
      yy -= Math.cos(phi) * ds; zz += Math.sin(phi) * ds;
    }
    for (let i = 0; i < pos.count; i++) {
      const by = this.base[i * 3 + 1], j = Math.round((-by / PAGE_H) * 16);
      pos.setXYZ(i, this.base[i * 3], col[j][0], col[j][1]);
    }
    pos.needsUpdate = true; this.geo.computeVertexNormals();
  }
}

// ---------------- THE LAMP PUCK ----------------
class Puck {
  top: THREE.Group = new THREE.Group(); ring: THREE.Mesh; dot: THREE.Mesh;
  constructor(L: THREE.Group) {
    const [x, y, z] = PUCK_C;
    const base = mk(lathe([[0.001, 0], [PUCK_R * 1.12, 0], [PUCK_R * 1.15, 0.006], [PUCK_R * 1.08, 0.012], [0.001, 0.012]], 32), colMat("#d8c8b0"), false);
    base.position.set(x, y, z); L.add(base);
    const cap = mk(lathe([[0.001, 0], [PUCK_R * 0.98, 0], [PUCK_R, 0.012], [PUCK_R * 0.92, 0.021], [PUCK_R * 0.6, 0.023], [0.001, 0.023]], 32), colMat(P.puck, {}, 0.5), false);
    this.top.add(cap);
    this.ring = new THREE.Mesh(new THREE.RingGeometry(PUCK_R * 0.62, PUCK_R * 0.8, 40).rotateX(-Math.PI / 2), hotMat(P.puckLit, 0.5));
    this.ring.position.y = 0.0235; this.ring.layers.set(NOINK); this.top.add(this.ring);
    this.dot = new THREE.Mesh(new THREE.CircleGeometry(PUCK_R * 0.22, 24).rotateX(-Math.PI / 2), hotMat(P.puckLit, 0.5));
    this.dot.position.y = 0.0236; this.dot.layers.set(NOINK); this.top.add(this.dot);
    this.top.position.set(x, y + 0.012, z); L.add(this.top);
  }
  update(t: number) {
    const La = lampAt(t), on = Math.max(0, La.on);
    this.top.position.y = PUCK_C[1] + 0.012 - 0.012 * La.press;
    (this.ring.material as THREE.MeshBasicMaterial).color.set(P.puckLit).multiplyScalar(0.35 + 1.25 * on);
    (this.dot.material as THREE.MeshBasicMaterial).color.set(P.puckLit).multiplyScalar(0.3 + 1.0 * on);
  }
}

// ---------------- THE THINK DIAL + THE "THINK" PLATE ----------------
class Dial {
  pointer = new THREE.Group();
  constructor(C: THREE.Group) {
    const d = new THREE.Group(); d.position.set(...DIAL_FACE); d.rotation.x = DIAL_ROT;
    // the pod: a chunky drum behind the face, reaching down into the console top
    const pod = mk(new THREE.CylinderGeometry(DIAL_R * 1.2, DIAL_R * 1.28, 0.22, 48).rotateX(Math.PI / 2), colMat(P.consoleDk, {}, 0.12));
    pod.position.z = -0.115; d.add(pod);
    // the brass bezel (a fat ring) + the cream face + the flat painted pointer + a flat brass centre disc
    d.add(mk(new THREE.TorusGeometry(DIAL_R * 1.08, DIAL_R * 0.12, 14, 64), colMat("#d8a83a", { shininess: 70 }, 0.22)));
    const face = mk(new THREE.CircleGeometry(DIAL_R * 1.0, 64), texMat(dialFaceTex(), 0.35), false); face.position.z = 0.002; d.add(face);
    const ps = new THREE.Shape(), w = DIAL_R * 0.13, L = DIAL_R * 0.78;
    ps.moveTo(-w, -DIAL_R * 0.12); ps.lineTo(-w * 0.75, L - w * 1.6); ps.lineTo(0, L); ps.lineTo(w * 0.75, L - w * 1.6); ps.lineTo(w, -DIAL_R * 0.12); ps.quadraticCurveTo(0, -DIAL_R * 0.2, -w, -DIAL_R * 0.12);
    const ptr = mk(new THREE.ShapeGeometry(ps, 8), colMat(P.dialPointer, {}, 0.1), false); this.pointer.add(ptr);
    const tip = mk(new THREE.CircleGeometry(w * 0.55, 16), colMat(P.dialMax, {}, 0.3), false); tip.position.set(0, L - w * 1.3, 0.0005); this.pointer.add(tip);
    this.pointer.position.z = 0.004; d.add(this.pointer);
    const disc = mk(new THREE.CircleGeometry(DIAL_R * 0.2, 32), colMat("#d8a83a", {}, 0.25), false); disc.position.z = 0.0055; d.add(disc);
    // the red "MAX" tab out of the bezel at the arc's end
    const a = (DIAL_A1 * Math.PI) / 180, tw = 0.25, th = 0.14;
    const tab = mk(new THREE.PlaneGeometry(tw, th), new THREE.MeshPhongMaterial({ map: maxTabTex(), transparent: true, alphaTest: 0.5, emissive: new THREE.Color(0.35, 0.35, 0.35), emissiveMap: maxTabTex() }), false);
    tab.position.set(Math.sin(a) * DIAL_R + tw * 0.5 + 0.01, Math.cos(a) * DIAL_R - th * 0.5 + 0.01, 0.012); d.add(tab);
    C.add(d);
    // "THINK" plate on the console front
    const plate = mk(rboxGeo(THINK_LABEL_W + 0.02, THINK_LABEL_H + 0.02, 0.016, 0.04, 0.005), colMat("#c8a050", {}, 0.2), false);
    plate.position.set(THINK_LABEL_C[0], THINK_LABEL_C[1], THINK_LABEL_C[2] + 0.004); C.add(plate);
    const lab = mk(new THREE.PlaneGeometry(THINK_LABEL_W, THINK_LABEL_H), texMat(thinkTex(), 0.45, { transparent: true, alphaTest: 0.5 }), false);
    lab.position.set(THINK_LABEL_C[0], THINK_LABEL_C[1], THINK_LABEL_C[2] + 0.0135); C.add(lab);
  }
  update(t: number, f: number) {
    const Th = thinkDialAt(t);
    const a = DIAL_A0 + (DIAL_A1 - DIAL_A0) * Th.turn + 5 * Th.max * Math.sin(f * 2.4);
    this.pointer.rotation.z = (-a * Math.PI) / 180;
  }
}

// ---------------- THE ENERGY METER ----------------
class Meter {
  needle = new THREE.Group(); lcd: THREE.Mesh; shown = -1;
  constructor(C: THREE.Group) {
    const m = new THREE.Group(); m.position.set(...METER_C);
    // housing (a deep drum) + rim + face
    const hous = mk(new THREE.CylinderGeometry(METER_R * 1.08, METER_R * 1.1, 0.16, 56).rotateX(Math.PI / 2), colMat(P.meterRim2, {}, 0.12)); hous.position.z = METER_FZ - 0.085; m.add(hous);
    const rim = mk(new THREE.TorusGeometry(METER_R * 1.04, 0.026, 12, 64), colMat("#d8a83a", { shininess: 70 }, 0.22)); rim.position.z = METER_FZ; m.add(rim);
    const face = mk(new THREE.CircleGeometry(METER_R, 64), texMat(meterFaceTex(), 0.4), false); face.position.z = METER_FZ; m.add(face);
    // the needle (flat, fat, red tip) + a flat pivot disc
    const ns = new THREE.Shape(), w = METER_R * 0.05, L = METER_R * 0.8;
    ns.moveTo(-w, -METER_R * 0.1); ns.lineTo(-w * 0.45, L); ns.quadraticCurveTo(0, L + w * 0.6, w * 0.45, L); ns.lineTo(w, -METER_R * 0.1); ns.closePath();
    this.needle.add(mk(new THREE.ShapeGeometry(ns, 6), colMat(P.needle, {}, 0.1), false));
    const tip = mk(new THREE.CircleGeometry(w * 0.9, 16), colMat(P.meterRed, {}, 0.3), false); tip.position.set(0, L - w, 0.0005); this.needle.add(tip);
    this.needle.position.z = METER_FZ + 0.004; m.add(this.needle);
    const piv = mk(new THREE.CircleGeometry(METER_R * 0.09, 32), colMat("#d8a83a", {}, 0.25), false); piv.position.z = METER_FZ + 0.007; m.add(piv);
    C.add(m);
    // the wide base block on the console top; its front is the LCD readout panel
    const blk = mk(rboxGeo(LCD_W + 0.08, LCD_H + 0.06, 0.26, 0.06, 0.025), colMat(P.meterRim2, {}, 0.12));
    blk.position.set(METER_C[0], CONSOLE_TOP + 0.02 + (LCD_H + 0.06) / 2, LCD_Z - 0.1); C.add(blk);
    const bez = mk(rboxGeo(LCD_W, LCD_H, 0.02, 0.035, 0.008), colMat("#1a1a26"), false); bez.position.set(METER_C[0], LCD_Y, LCD_Z + 0.03); C.add(bez);
    this.lcd = new THREE.Mesh(new THREE.PlaneGeometry(LCD_W - 0.05, LCD_H - 0.04), new THREE.MeshBasicMaterial({ map: lcdTex("20%"), toneMapped: false }));
    this.lcd.position.set(METER_C[0], LCD_Y, LCD_Z + 0.0415); this.lcd.layers.set(NOINK); C.add(this.lcd);
  }
  update(t: number) {
    const M = meterAt(t);
    this.needle.rotation.z = -(-0.75 + 1.5 * M.needle) * Math.PI;
    const mat = this.lcd.material as THREE.MeshBasicMaterial;
    if (M.shown !== this.shown) { this.shown = M.shown; mat.map = lcdTex(`${M.shown}%`); mat.needsUpdate = true; }
    mat.color.setScalar(1.05 + 0.8 * M.bip);
  }
}

// ---------------- THE MONITORS (always on) ----------------
const hexRgb = (h: string) => { const c = new THREE.Color(h); return `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`; };
const drawScreen = (g: CanvasRenderingContext2D, w: number, h: number, kind: number, t: number, col: string, i: number) => {
  const rgb = hexRgb(col);
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#16304a"); bg.addColorStop(1, "#0e1e34");
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = `rgba(${rgb},0.16)`; g.lineWidth = 2;
  for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.lineCap = "round"; g.lineJoin = "round";
  if (kind === 0) {
    for (let k = 0; k < 2; k++) {
      g.strokeStyle = k ? `rgba(${rgb},0.55)` : `rgb(${rgb})`; g.lineWidth = k ? 5 : 8; g.beginPath();
      for (let x = 0; x <= w; x += 6) { const y = h * 0.5 + h * (k ? 0.18 : 0.26) * Math.sin(x * (k ? 0.05 : 0.035) - t * (k ? 3.1 : 4.2) + i); x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
    }
  } else if (kind === 1) {
    const n = 7, bw = w / (n * 1.5);
    for (let b = 0; b < n; b++) { const v = 0.3 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.6 + b * 1.3 + i)); g.fillStyle = b % 3 === 2 ? "rgb(255,210,122)" : `rgb(${rgb})`; g.fillRect(bw * 0.5 + b * bw * 1.5, h * 0.9 - v * h * 0.75, bw, v * h * 0.75); }
  } else if (kind === 2) {
    const cols = 8, rows = 5;
    for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) {
      const on = hash2(a + b * 13 + i * 7, Math.floor(t * 5)) > 0.45;
      g.fillStyle = on ? `rgb(${rgb})` : `rgba(${rgb},0.2)`; g.beginPath(); g.arc((a + 0.5) * (w / cols), (b + 0.5) * (h / rows), Math.min(w / cols, h / rows) * 0.28, 0, TAU); g.fill();
    }
  } else if (kind === 3) {
    const cx = w / 2, cy = h / 2, R = h * 0.42;
    g.strokeStyle = `rgba(${rgb},0.5)`; g.lineWidth = 4;
    for (const k of [0.35, 0.7, 1]) { g.beginPath(); g.arc(cx, cy, R * k, 0, TAU); g.stroke(); }
    const a = t * 2.4 + i;
    const sw = g.createConicGradient ? g.createConicGradient(a - 1.2, cx, cy) : null;
    if (sw) { sw.addColorStop(0, `rgba(${rgb},0)`); sw.addColorStop(0.19, `rgba(${rgb},0.55)`); sw.addColorStop(0.191, `rgba(${rgb},0)`); g.fillStyle = sw; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); }
    g.strokeStyle = `rgb(${rgb})`; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.stroke();
    for (let b = 0; b < 3; b++) { g.fillStyle = "rgb(255,210,122)"; g.beginPath(); g.arc(cx + Math.cos(b * 2.1 + i) * R * 0.55, cy + Math.sin(b * 2.1 + i) * R * 0.55, 7, 0, TAU); g.fill(); }
  } else {
    g.strokeStyle = `rgb(${rgb})`; g.lineWidth = 7; g.beginPath();
    for (let x = 0; x <= w; x += 4) { const u = ((x / w) * 2.2 - t * 0.9 + i * 0.3) % 1, uu = u < 0 ? u + 1 : u, bump = Math.exp(-Math.pow((uu - 0.5) * 9, 2)); const y = h * 0.62 - bump * h * 0.4; x ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
    g.fillStyle = `rgba(${rgb},0.35)`; g.fillRect(w * 0.08, h * 0.12, w * 0.3, h * 0.08); g.fillRect(w * 0.08, h * 0.26, w * 0.18, h * 0.06);
  }
  // a soft scanline sheen
  g.fillStyle = "rgba(255,255,255,0.05)"; g.fillRect(0, 0, w, h * 0.3);
};
class Monitors {
  screens: { dyn: Dyn; mesh: THREE.Mesh; kind: number; col: string }[] = [];
  constructor(C: THREE.Group) {
    MONITORS.forEach(([, , w, h], i) => {
      const p = monitorPt(i), col = [P.monGlowA, P.monGlowB, P.monGlowC][i % 3];
      const g = new THREE.Group(); g.position.set(p[0] - CTRL[0], p[1], p[2] - CTRL[2]);
      g.rotation.y = Math.atan2(-g.position.x, CT_CENTER[2] - g.position.z); C.add(g);
      g.add(mk(rboxGeo(w + 0.09, h + 0.09, 0.07, 0.05, 0.02), colMat(P.monBezel, {}, 0.12)));
      const led = new THREE.Mesh(new THREE.CircleGeometry(0.012, 12), hotMat("#7aff9a", 1.4)); led.position.set(w / 2 - 0.01, -h / 2 - 0.022, 0.036); led.layers.set(NOINK); g.add(led);
      const dyn = new Dyn(256, Math.max(64, Math.round((256 * h) / w)));
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: dyn.tex, toneMapped: false, color: new THREE.Color(1.15, 1.15, 1.15) }));
      mesh.position.z = 0.0355; mesh.layers.set(NOINK); g.add(mesh);
      this.screens.push({ dyn, mesh, kind: [0, 1, 2, 3, 4, 1, 4, 0][i % 8], col });
    });
  }
  update(t: number, f: number) {
    const ph = monitorsAt(t).ph;
    this.screens.forEach((s, i) => s.dyn.set(`${f}`, (g) => drawScreen(g, s.dyn.w, s.dyn.h, s.kind, ph, s.col, i)));
  }
}

// ---------------- THE "ON" NEON SIGN ----------------
class OnSign {
  neon: THREE.Mesh;
  constructor(C: THREE.Group) {
    const [x, y, z] = ONSIGN_C;
    const board = mk(rboxGeo(ONSIGN_W, ONSIGN_H, 0.05, 0.08, 0.02), colMat(P.onBoard, {}, 0.12)); board.position.set(x, y, z); C.add(board);
    for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const s = mk(new THREE.CircleGeometry(0.016, 16), colMat("#d8a83a", {}, 0.3), false); s.position.set(x + dx * (ONSIGN_W / 2 - 0.05), y + dy * (ONSIGN_H / 2 - 0.05), z + 0.026); C.add(s);
    }
    this.neon = new THREE.Mesh(new THREE.PlaneGeometry(ONSIGN_W, ONSIGN_H), new THREE.MeshBasicMaterial({ map: onTex(), transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
    this.neon.position.set(x, y, z + 0.03); this.neon.layers.set(NOINK); this.neon.renderOrder = 4; C.add(this.neon);
  }
  update(t: number) {
    (this.neon.material as THREE.MeshBasicMaterial).color.setScalar(0.55 + 1.05 * monitorsAt(t).sign);
  }
}

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { living: new THREE.Group(), ctrl: new THREE.Group() };
  private pie: Pie; private cal: Calendar; private puck: Puck;
  private dial: Dial; private meter: Meter; private mons: Monitors; private on: OnSign;
  constructor() {
    const L = this.groups.living, C = this.groups.ctrl;
    L.position.set(...LIVING); C.position.set(...CTRL);
    this.root.add(L, C);
    this.pie = new Pie(L); this.cal = new Calendar(L); this.puck = new Puck(L);
    this.dial = new Dial(C); this.meter = new Meter(C); this.mons = new Monitors(C); this.on = new OnSign(C);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "living") { this.pie.update(t); this.cal.update(t); this.puck.update(t); return; }
    this.dial.update(t, f); this.meter.update(t); this.mons.update(t, f); this.on.update(t);
  }
}
