// OWNER: agent b (interior / props + overlays). THE GAG MACHINES of "Ears" (3D, lit by world; text painted on canvas textures, readable):
//   BATH (shots 1 + 4):
//     THE PHOTO ROW (PHOTO_C[0..4], PHOTO_W x PHOTO_H, on the back wall from frame 0): 5 chunky honey-wood frames (photoFrame) with cream mats,
//       each a cute painted portrait of BEAN (the same drawing: messy brown hair, red nose, CUTE ROUND C-EARS) at story PHOTO_AGES (baby (a
//       bonnet-free round baby, a tuft), kid, teen, adult, grandpa (white tuft, round glasses, mustard cardigan)), his round ears visibly a
//       little BIGGER in each (PHOTO_EARS, a UNIFORM scale, never a stretch). photosAt: each PINGS in turn (a warm glint on the glass + a tiny
//       wiggle of the frame about its hanging point) 62 / 66 / 70 / 74 / 78. Still at 0 / 729 (the pings are 0 there).
//     THE BIRTHDAY CAKE (CAKE_C on the vanity counter, CAKE_STAND_H / CAKE_R / CAKE_H): a round cream cake with white frosting drips + a ring of
//       red berries, on a lilac CAKE STAND (a wide flat plate on a SHORT WIDE drum foot: no stem, nothing stick-like); candlesAt: pops in 134-140,
//       CANDLES rise + light one by one (short stubby striped candles (candleA..C), tiny round cartoon flames (flame / flameHi) that flicker
//       gently; each new candle: a little pop), gone under the wipe (216). No fire hazard, no smoke.
//   CLINIC (shot 2):
//     THE EXAM LAMP (EXAM_LAMP_C, EXAM_LAMP_R; on the cabinet top): a squat cream DOME (a wide round shade) on a SHORT WIDE DRUM base (no stem,
//       no arm, no cable), the dome tilted toward the measure spot, its round lens (lampLens) dark-cream when off and HOT (blooming softly)
//       when lampAt.on (with the overshoot); its glow + pools are lightfx's.
//     THE SWITCH PUCK (SWITCH_C, SWITCH_R): a flat round cream push-button puck on the cabinet top; it DIPS 6 mm under the doctor's mitten
//       (lampAt.press) and its ring lights (puckLit) from 226.
//     THE TALLY COUNTER (TALLY_C; on the back wall above the queue): a chunky red rounded box with 3 cream digit windows showing tallyAt.n as
//       "000".."312" (ink digits, >= 6 % of the frame in C2queue); while tallyAt.roll the digit wheels roll (soft vertical motion streaks
//       inside each window, never a flicker); a little bump on each click. NO words on it.
//   PORCH (shot 3):
//     THE EAR RULER (EAR_RULER_C, EAR_RULER_W x EAR_RULER_H; earRulerAt): a short FLAT yellow ruler upright beside grandpa's screen-right ear at
//       ear height (ticks only, NO numbers), a soft cream rim; slides up 442-450; its "+1 cm" mark (a small bright bracket at the ear's top)
//       lights with earRulerAt.mark. Gone 500.
// Text rule: NO text in 3D except the tally digits (the labels are overlays).
// BUILD (agent b):
//   PHOTOS: an extruded rounded honey-wood ring (wood grain) + cream mat + the painted portrait (body_ea_art portraitTex, self-glow so it
//     reads in the golden look), a flat brass nail-head above; each frame hangs in a pivot group at its nail (the wiggle turns about it); the
//     ping = an additive diagonal sheen sweeping across the glass + a small glint star at the top corner (NOINK).
//   CAKE: a short wide drum foot + a wide flat plate (no stem); the cake = a cylinder with the painted side (drips + a pink ribbon) + a white
//     frosting lid + 12 red berries; 16 stubby striped candles (11 outer, 5 inner; lit front-first so the count reads) each RISING out of the
//     cake over 4 frames from its CANDLES frame, then its tiny teardrop flame pops on (hot core + a soft glow dot), flickering gently. The
//     whole cake scales in about its foot (candlesAt.on, the overshoot).
//   LAMP: a wide drum base + a wide short collar on the cabinet top; the head = a round cream BALL cut by a round window (LAMP_CUT) + a
//     darker lip ring + an equator band, the window aimed at LAMP_AIM (between the measure spot and the C2lamp lens); the lens = a hot
//     Fresnel-ringed disc in the window (dim cream off; on: lampLens x
//     (1 + 1.6 on) = soft bloom). lampLensAt / lampAimAt report it for lightfx.
//   PUCK: a flat base ring + a flat cream button that dips (press) + a hot ring (puckLit, on).
//   TALLY: TALLY_BOX = 1.5 x 0.73 m (= story TALLY_W x TALLY_H) so the digit cap is ~0.39 m = ~6.5 % of the
//     frame in C2queue (contract note for the lead); 3 raised dark-red bezels with cream digit windows (one Dyn canvas each: an odometer
//     wheel, cylinder shading, the roll = continuous wheel positions + soft vertical streak copies); two flat brass bolts; a flat cream
//     click-button on top; the click bumps the box (scale 1 + 0.035 click).
//   EAR RULER: a rounded yellow strip with the painted tick face + a cream rim plate behind; yawed to face the C3ear lens; slides up from
//     0.12 m below as it pops (earRulerAt.on); the "+1 cm" mark = an additive glowing bracket at the ear's top on the ear side of the ruler.
// Contracts (fx / lightfx / cast read): tallyPtAt, lampLensAt, puckTopAt, cakeTopAt (+ lampAimAt: the lens' unit aim, world direction).
import * as THREE from "three";
import { SHOTS, BATH, CLINIC, PORCH, EA_PAL, V3, PHOTO_C, PHOTO_W, PHOTO_H, PHOTO_PINGS, CAKE_C, CAKE_STAND_H, CAKE_R, CAKE_H, CAKE_TOP_Y, EXAM_LAMP_C,
  EXAM_LAMP_R, SWITCH_C, SWITCH_R, TALLY_C, EAR_RULER_C, EAR_RULER_W, EAR_RULER_H, CANDLES, CABINET_TOP, FPS, photosAt, candlesAt, lampAt, tallyAt,
  earRulerAt, smooth, wob, clamp01, Place } from "./story";
import { colMat, hotMat, mk, Dyn, setHot, texMat, lathe, glintSprite, glowDot, rrShape, extrude, fxCard, TAU } from "./body_dm_kit";
import { rboxGeo, fitFont, capText, rrPath } from "./body_ea_kit";
import { NOINK } from "../bridge/ink";
import { portraitTex, cakeSideTex, candleTex, earRulerTex, bracketTex, sheenTex, woodTex, fresnelTex } from "./body_ea_art";

const P = EA_PAL;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ---------------- layout (local to each place) ----------------
/** the tally box as drawn (LARGER than story TALLY_W x TALLY_H: the "312" cap reaches ~6.8 % in C2queue) */
export const TALLY_BOX = { w: 1.5, h: 0.73, d: 0.14, winW: 0.4, winH: 0.55, gap: 0.055 };
const TALLY_FACE_Z = TALLY_C[2] + 0.02 + TALLY_BOX.d;
/** the exam lamp's aim (local unit vector): between the measure spot and the C2lamp lens */
const LAMP_AIM = new THREE.Vector3(0.75, -0.28, 0.6).normalize();
/** the lamp ball's window cut (rad from the back pole): the window radius = R sin(cut), its plane at R cos(cut) */
const LAMP_CUT = Math.PI * 0.66;
const LAMP_CEN: V3 = [EXAM_LAMP_C[0], EXAM_LAMP_C[1], EXAM_LAMP_C[2]];
/** the candles' positions on the cake top (local to the cake, x / z), lit in this order (front first) */
const CANDLE_XZ: [number, number][] = (() => {
  const ro = CAKE_R * 0.74, ri = CAKE_R * 0.36;
  const outer = Array.from({ length: 11 }, (_, k) => Math.PI / 2 + (k * TAU) / 11).map((a) => [Math.cos(a) * ro, Math.sin(a) * ro] as [number, number]);
  outer.sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  const inner = Array.from({ length: 5 }, (_, k) => Math.PI / 2 + 0.6 + (k * TAU) / 5).map((a) => [Math.cos(a) * ri, Math.sin(a) * ri] as [number, number]);
  inner.sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  return [...outer.slice(0, 6), ...inner, ...outer.slice(6)];
})();
const CANDLE_H = 0.055, CANDLE_R = 0.0105;
const FROST_T = 0.014;
const CANDLE_BASE_Y = CAKE_STAND_H + CAKE_H + FROST_T * 0.5;

/** (fx) the tally counter's face centre (world) */
export const tallyPtAt = (): V3 => at(CLINIC, TALLY_C[0], TALLY_C[1], TALLY_FACE_Z + 0.02);
/** (fx / lightfx) the exam lamp's lens centre (world) */
export const lampLensAt = (): V3 => { const d = -Math.cos(LAMP_CUT) * EXAM_LAMP_R - 0.01; return at(CLINIC, LAMP_CEN[0] + LAMP_AIM.x * d, LAMP_CEN[1] + LAMP_AIM.y * d, LAMP_CEN[2] + LAMP_AIM.z * d); };
/** (lightfx) the exam lamp's unit aim (world direction the lens faces) */
export const lampAimAt = (): V3 => [LAMP_AIM.x, LAMP_AIM.y, LAMP_AIM.z];
/** (fx / cast) the switch puck's top centre (world) */
export const puckTopAt = (t: number): V3 => at(CLINIC, SWITCH_C[0], SWITCH_C[1] + 0.03 - 0.006 * lampAt(t).press, SWITCH_C[2]);
/** (fx) the cake top centre (world): the candles' "+1" spot */
export const cakeTopAt = (): V3 => at(BATH, CAKE_C[0], CAKE_TOP_Y, CAKE_C[2]);

/** an odometer digit window: wheel position `pos` (digit units, continuous), speed (digits / frame) */
const drawWheel = (g: CanvasRenderingContext2D, w: number, h: number, pos: number, speed: number) => {
  g.fillStyle = P.tallyFace; g.fillRect(0, 0, w, h);
  const cap = h * (0.3 / TALLY_BOX.winH);
  const px = fitFont(g, ["0", "4", "8"], cap, w * 0.9);
  const pitch = h * 0.86;
  const digitAt = (p: number, alpha: number) => {
    const d0 = Math.floor(p + 1e-6), fr = Math.max(0, p - d0);
    const dg = (k: number) => String(((k % 10) + 10) % 10);
    g.globalAlpha = alpha;
    capText(g, dg(d0), w / 2, h / 2 - fr * pitch, px, P.tallyInk);
    if (fr > 0.001) { capText(g, dg(d0 + 1), w / 2, h / 2 + (1 - fr) * pitch, px, P.tallyInk); capText(g, dg(d0 - 1), w / 2, h / 2 - (1 + fr) * pitch, px, P.tallyInk); }
  };
  if (speed < 0.02) digitAt(pos, 1);
  else {
    const n = 9, spread = Math.min(speed, 1.0);
    for (let k = 0; k < n; k++) digitAt(Math.max(0, pos - (k / (n - 1)) * spread), 1.25 / n);
  }
  g.globalAlpha = 1;
  // the wheel's cylinder shading (top + bottom darken)
  const sh = g.createLinearGradient(0, 0, 0, h);
  sh.addColorStop(0, "rgba(90,30,30,0.42)"); sh.addColorStop(0.2, "rgba(90,30,30,0)"); sh.addColorStop(0.8, "rgba(90,30,30,0)"); sh.addColorStop(1, "rgba(90,30,30,0.42)");
  g.fillStyle = sh; g.fillRect(0, 0, w, h);
  // a soft glass highlight
  g.fillStyle = "rgba(255,255,255,0.18)"; rrPath(g, w * 0.08, h * 0.06, w * 0.84, h * 0.12, h * 0.05); g.fill();
};

export class Body {
  root = new THREE.Group();
  private bath = new THREE.Group(); private clinic = new THREE.Group(); private porch = new THREE.Group();
  private photos: { pivot: THREE.Group; sheen: THREE.Mesh; glint: THREE.Sprite }[] = [];
  private cake = new THREE.Group(); private candles: THREE.Group[] = []; private flames: { glow: THREE.Sprite; g: THREE.Group }[] = [];
  private lens: THREE.Mesh; private puckBtn: THREE.Mesh; private puckRing: THREE.Mesh;
  private tally = new THREE.Group(); private wheels: Dyn[] = [];
  private ruler = new THREE.Group(); private bracket: THREE.Mesh;
  constructor() {
    this.bath.position.set(...BATH); this.clinic.position.set(...CLINIC); this.porch.position.set(...PORCH);
    this.root.add(this.bath, this.clinic, this.porch);
    this.buildPhotos();
    this.buildCake();
    // ---------------- THE EXAM LAMP (a dome on a wide drum: no stem) ----------------
    const C = this.clinic, base = CABINET_TOP;
    const drum = mk(lathe([[0, 0], [0.15, 0], [0.155, 0.02], [0.145, 0.1], [0.12, 0.11], [0, 0.11]], 40), colMat(P.lampDomeDk));
    drum.position.set(LAMP_CEN[0], base, LAMP_CEN[2]); C.add(drum);
    const collar = mk(lathe([[0, 0], [0.11, 0], [0.1, 0.035], [0.08, 0.05], [0, 0.05]], 32), colMat(P.lampDome));
    collar.position.set(LAMP_CEN[0], base + 0.105, LAMP_CEN[2]); C.add(collar);
    const R = EXAM_LAMP_R;
    const dome = new THREE.Group(); dome.position.set(...LAMP_CEN);
    dome.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), LAMP_AIM); C.add(dome);
    // the head: a round cream BALL (a sphere cut by a round window: the pole at +y = the back, the window at y = -LAMP_WIN_Y facing -y = the
    // aim) with a darker lip ring + the Fresnel lens in the window: it reads as a round lamp from every side (never a flat disc / mirror)
    const shellPts: [number, number][] = [];
    for (let k = 0; k <= 24; k++) { const a = (k / 24) * LAMP_CUT; shellPts.push([Math.sin(a) * R, Math.cos(a) * R]); }
    dome.add(mk(lathe(shellPts, 56), colMat(P.lampDome, { side: THREE.DoubleSide }, 0.16)));
    const wr = Math.sin(LAMP_CUT) * R, wy = Math.cos(LAMP_CUT) * R;
    const band = mk(new THREE.TorusGeometry(R * 1.0, 0.011, 10, 56), colMat(P.lampDomeDk)); band.rotation.x = Math.PI / 2; band.position.y = 0; dome.add(band);
    const lip = mk(new THREE.TorusGeometry(wr, 0.022, 14, 56), colMat(P.lampDomeDk)); lip.rotation.x = Math.PI / 2; lip.position.y = wy; dome.add(lip);
    this.lens = mk(new THREE.CircleGeometry(wr * 0.97, 48), hotMat(P.lampDomeDk, 0.7, { map: fresnelTex() }), false); this.lens.rotation.x = Math.PI / 2; this.lens.position.y = wy + 0.012; dome.add(this.lens);
    // ---------------- THE SWITCH PUCK ----------------
    const pk = new THREE.Group(); pk.position.set(SWITCH_C[0], SWITCH_C[1], SWITCH_C[2]); C.add(pk);
    const ring = mk(lathe([[0, 0], [SWITCH_R, 0], [SWITCH_R, 0.014], [SWITCH_R * 0.86, 0.02], [0, 0.02]], 36), colMat(P.cabinetDk)); pk.add(ring);
    this.puckRing = new THREE.Mesh(new THREE.RingGeometry(SWITCH_R * 0.78, SWITCH_R * 0.94, 40), hotMat(P.puckLit, 0.5)); this.puckRing.rotation.x = -Math.PI / 2; this.puckRing.position.y = 0.0205; pk.add(this.puckRing);
    this.puckBtn = mk(lathe([[0, 0], [SWITCH_R * 0.72, 0], [SWITCH_R * 0.72, 0.008], [SWITCH_R * 0.58, 0.012], [0, 0.012]], 36), colMat(P.puck)); this.puckBtn.position.y = 0.018; pk.add(this.puckBtn);
    // ---------------- THE TALLY COUNTER ----------------
    this.buildTally();
    // ---------------- THE EAR RULER ----------------
    const Rg = this.ruler; Rg.position.set(...EAR_RULER_C); Rg.rotation.y = -0.16; this.porch.add(Rg);
    const rim = mk(rboxGeo(EAR_RULER_W + 0.022, EAR_RULER_H + 0.022, 0.01, 0.014, 0.003), colMat(P.labelBg, {}, 0.35), false); rim.position.z = -0.006; Rg.add(rim);
    const strip = mk(rboxGeo(EAR_RULER_W, EAR_RULER_H, 0.012, 0.008, 0.003), colMat(P.rulerDk), false); Rg.add(strip);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(EAR_RULER_W * 0.94, EAR_RULER_H * 0.97), texMat(earRulerTex(), 0.35)); face.position.z = 0.0065; face.frustumCulled = false; Rg.add(face);
    // the "+1 cm" bracket: on the ear side (screen-left) of the ruler, at the ear's top
    this.bracket = fxCard(0.035, 0.07, bracketTex(), { add: true, hot: 1.6, order: 8 });
    this.bracket.position.set(-EAR_RULER_W / 2 - 0.016, 0.075, 0.01); Rg.add(this.bracket);
  }
  private buildPhotos() {
    const ringGeo = (() => {
      const s = rrShape(PHOTO_W, PHOTO_H, 0.02);
      const hole = rrShape(PHOTO_W - 0.056, PHOTO_H - 0.056, 0.008);
      s.holes.push(new THREE.Path(hole.getPoints(24).reverse()));
      return extrude(s, 0.03, 0.007, 3);
    })();
    const wood = texMat(woodTex(P.photoFrame, P.photoFrameDk), 0.1);
    PHOTO_C.forEach((c, i) => {
      const nailY = c[1] + PHOTO_H / 2 + 0.03;
      const pivot = new THREE.Group(); pivot.position.set(c[0], nailY, c[2]); this.bath.add(pivot);
      const nail = mk(new THREE.CylinderGeometry(0.009, 0.009, 0.01, 16), colMat(P.brass), false); nail.rotation.x = Math.PI / 2; nail.position.set(c[0], nailY, c[2] + 0.005); this.bath.add(nail);
      const fr = new THREE.Group(); fr.position.set(0, -0.03 - PHOTO_H / 2, 0.018); pivot.add(fr);
      fr.add(mk(ringGeo, wood, false));
      const mat = mk(new THREE.PlaneGeometry(PHOTO_W - 0.05, PHOTO_H - 0.05), colMat(P.photoMat, {}, 0.3), false); mat.position.z = -0.004; fr.add(mat);
      const pw = PHOTO_W - 0.08, ph = PHOTO_H - 0.08;
      const port = mk(new THREE.PlaneGeometry(pw, ph), texMat(portraitTex(i), 0.32), false); port.position.z = -0.002; fr.add(port);
      const sheen = fxCard(pw, ph, sheenTex(), { add: true, hot: 0.9, order: 6 }); sheen.position.z = 0.002; sheen.visible = false; fr.add(sheen);
      const glint = glintSprite(); glint.position.set(PHOTO_W * 0.36, PHOTO_H * 0.4, 0.02); glint.visible = false; fr.add(glint);
      this.photos.push({ pivot, sheen, glint });
    });
  }
  private buildCake() {
    const K = this.cake;
    // the stand: a short wide drum foot + a wide flat plate (no stem)
    K.add(mk(lathe([[0, 0], [0.1, 0], [0.1, 0.012], [0.088, 0.03], [0.085, 0.085], [0.07, 0.092], [0, 0.092]], 40), colMat(P.cakeStandDk)));
    const plateR = CAKE_R + 0.045;
    K.add(mk(lathe([[0, 0.088], [plateR - 0.01, 0.092], [plateR, CAKE_STAND_H - 0.008], [plateR + 0.004, CAKE_STAND_H], [plateR - 0.012, CAKE_STAND_H], [0, CAKE_STAND_H - 0.004]], 48), colMat(P.cakeStand)));
    // the cake: painted side (drips + ribbon), the frosting lid
    const top = colMat(P.frost, {}, 0.22);
    const cake = mk(new THREE.CylinderGeometry(CAKE_R, CAKE_R, CAKE_H, 48, 1), [texMat(cakeSideTex(), 0.18), top, colMat(P.cakeDk)]); cake.position.y = CAKE_STAND_H + CAKE_H / 2; K.add(cake);
    const lid = mk(lathe([[0, 0], [CAKE_R + 0.007, 0], [CAKE_R + 0.006, FROST_T * 0.55], [CAKE_R * 0.9, FROST_T], [0, FROST_T]], 48), top); lid.position.y = CAKE_STAND_H + CAKE_H - 0.002; K.add(lid);
    // berries round the rim
    const berryG = new THREE.SphereGeometry(0.014, 14, 10), berryM = colMat(P.cakeBerry, {}, 0.25);
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU + 0.13, b = mk(berryG, berryM, false);
      b.position.set(Math.cos(a) * (CAKE_R - 0.008), CAKE_STAND_H + CAKE_H + FROST_T * 0.4 + 0.006, Math.sin(a) * (CAKE_R - 0.008)); K.add(b);
    }
    // the candles (stubby, striped) + flames
    const cg = new THREE.CylinderGeometry(CANDLE_R, CANDLE_R, CANDLE_H, 14); cg.translate(0, CANDLE_H / 2, 0);
    const cols = [P.candleA, P.candleB, P.candleC];
    const coreG = new THREE.SphereGeometry(0.013, 14, 10); coreG.scale(1, 1.6, 1); coreG.translate(0, 0.013 * 1.4, 0);
    const hiG = new THREE.SphereGeometry(0.0068, 10, 8); hiG.scale(1, 1.5, 1); hiG.translate(0, 0.013 * 1.1, 0.005);
    CANDLE_XZ.forEach(([x, z], i) => {
      const cgp = new THREE.Group(); cgp.position.set(x, CANDLE_BASE_Y, z); K.add(cgp);
      const cm = mk(cg, texMat(candleTex(cols[i % 3]), 0.3), false); cm.layers.set(NOINK); cgp.add(cm);
      const fg = new THREE.Group(); fg.position.set(x, CANDLE_BASE_Y + CANDLE_H + 0.002, z); K.add(fg);
      const core = new THREE.Mesh(coreG, hotMat(P.flame, 1.7)); core.frustumCulled = false; core.layers.set(NOINK); fg.add(core);
      const hi = new THREE.Mesh(hiG, hotMat(P.flameHi, 2.2)); hi.frustumCulled = false; hi.layers.set(NOINK); fg.add(hi);
      const glow = glowDot("ea_flame", "rgba(255,230,150,0.8)", "rgba(255,190,90,0.25)"); glow.scale.setScalar(0.08); glow.position.y = 0.02; fg.add(glow);
      this.candles.push(cgp); this.flames.push({ glow, g: fg });
    });
    K.position.set(CAKE_C[0], CAKE_C[1], CAKE_C[2]); this.bath.add(K);
  }
  private buildTally() {
    const T = this.tally, B = TALLY_BOX;
    T.position.set(TALLY_C[0], TALLY_C[1], TALLY_C[2] + 0.02 + B.d / 2); this.clinic.add(T);
    T.add(mk(rboxGeo(B.w, B.h, B.d, 0.09, 0.025), colMat(P.tally)));
    const back = mk(rboxGeo(B.w + 0.05, B.h + 0.05, 0.02, 0.1, 0.006), colMat(P.tallyDk)); back.position.z = -B.d / 2 + 0.006; T.add(back);
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * (B.winW + B.gap);
      const bez = mk(rboxGeo(B.winW + 0.05, B.winH + 0.05, 0.03, 0.045, 0.008), colMat(P.tallyDk)); bez.position.set(x, 0, B.d / 2 + 0.006); T.add(bez);
      const dyn = new Dyn(248, 336); this.wheels.push(dyn);
      const geo = new THREE.ShapeGeometry(rrShape(B.winW, B.winH, 0.03), 8);
      const pos = geo.attributes.position, uv = geo.attributes.uv;
      for (let k = 0; k < pos.count; k++) uv.setXY(k, pos.getX(k) / B.winW + 0.5, pos.getY(k) / B.winH + 0.5);
      const win = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: dyn.tex }));
      win.frustumCulled = false; win.position.set(x, 0, B.d / 2 + 0.0225); T.add(win);
    }
    // two flat brass bolts + a flat cream click-button on top
    for (const s of [-1, 1]) {
      const bolt = mk(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 20), colMat(P.brass), false); bolt.rotation.x = Math.PI / 2;
      bolt.position.set(s * (B.w / 2 - 0.05), B.h / 2 - 0.05, B.d / 2 + 0.002); T.add(bolt);
    }
    const btn = mk(lathe([[0, 0], [0.07, 0], [0.07, 0.025], [0.055, 0.04], [0, 0.04]], 28), colMat(P.tallyFace)); btn.position.set(0.3, B.h / 2 - 0.01, 0); T.add(btn);
  }
  update(id: number, t: number, _f: number, _cam?: THREE.Camera) {
    const place: Place = SHOTS[id - 1].place, f = t * FPS;
    this.bath.visible = place === "bath"; this.clinic.visible = place === "clinic"; this.porch.visible = place === "porch";
    if (place === "bath") {
      const ph = photosAt(t);
      this.photos.forEach((p, i) => {
        p.pivot.rotation.z = ph.wiggle[i];
        const k = ph.ping[i];
        p.sheen.visible = k > 0.02; p.glint.visible = k > 0.02;
        if (k > 0.02) {
          const u = clamp01((f - PHOTO_PINGS[i]) / 8);
          p.sheen.position.set((u - 0.5) * PHOTO_W * 0.9, (u - 0.5) * PHOTO_H * 0.9, 0.002);
          (p.sheen.material as THREE.MeshBasicMaterial).opacity = Math.min(1, k * 1.2);
          p.glint.scale.setScalar(0.07 * k);
        }
      });
      const c = candlesAt(t);
      this.cake.visible = c.on > 0.01; this.cake.scale.setScalar(Math.max(0.001, c.on));
      if (c.on > 0.01) {
        this.candles.forEach((g, i) => {
          const c0 = CANDLES[i], rise = smooth((f - c0) / 4);
          g.visible = rise > 0.001;
          g.scale.set(1, Math.max(0.001, rise), 1);
          const F = this.flames[i], lit = smooth((f - c0 - 2.5) / 2);
          F.g.visible = lit > 0.01;
          F.g.position.y = CANDLE_BASE_Y + CANDLE_H * rise + 0.002;
          if (lit > 0.01) {
            const pop = 1 + 0.35 * wob(f, c0 + 4, 1, 3);
            const fl = Math.sin(t * 9 * 2.1 + i * 1.7), fl2 = Math.sin(t * 9 * 3.3 + i * 2.9);
            F.g.scale.set(lit * pop * (1 + 0.05 * fl2), lit * pop * (1 + 0.12 * fl), lit * pop);
            F.g.rotation.z = 0.08 * fl2;
            F.glow.scale.setScalar(0.08 * (1 + 0.1 * fl));
          }
        });
      }
    } else if (place === "clinic") {
      const L = lampAt(t);
      if (L.on > 0) setHot(this.lens, P.lampLens, 1 + 1.6 * L.on); else setHot(this.lens, P.lampDomeDk, 0.7);
      this.puckBtn.position.y = 0.018 - 0.006 * L.press;
      setHot(this.puckRing, P.puckLit, 0.5 + 1.1 * Math.min(1, L.on));
      const T = tallyAt(t);
      this.tally.scale.setScalar(1 + 0.035 * T.click);
      // the odometer wheels (hundreds, tens, units)
      const pos = [0, 0, 0], spd = [0, 0, 0];
      if (T.roll) {
        const u = clamp01((f - 284) / 7), v = 2 + 310 * smooth(u), sp = (310 * 6 * u * (1 - u)) / 7;
        pos[0] = Math.min(v / 100, 3); pos[1] = v / 10; pos[2] = v; spd[0] = sp / 100; spd[1] = sp / 10; spd[2] = sp;
      } else { const s = String(T.n).padStart(3, "0"); for (let i = 0; i < 3; i++) pos[i] = Number(s[i]); }
      this.wheels.forEach((d, i) => {
        const key = T.roll ? `${pos[i].toFixed(3)}|${spd[i].toFixed(2)}` : `n${pos[i]}`;
        d.set(key, (g) => drawWheel(g, d.w, d.h, pos[i], spd[i]));
      });
    } else {
      const R = earRulerAt(t);
      this.ruler.visible = R.on > 0.01;
      if (R.on > 0.01) {
        this.ruler.scale.setScalar(R.on);
        this.ruler.position.y = EAR_RULER_C[1] - 0.12 * (1 - Math.min(1, R.on));
        this.bracket.visible = false; // (the tiny "+1 cm" bracket read as a stray "[" fragment: the "+1 cm" label carries it)
        (this.bracket.material as THREE.MeshBasicMaterial).opacity = R.mark;
        this.bracket.scale.setScalar(0.85 + 0.15 * R.mark);
      }
    }
  }
}
