// OWNER: agent b (interior / props). The PROP BUILDERS + canvases of "Human Ruler" (props.ts holds the contracts + the Props class):
//   tapeTex / TapeStrip  the generic yellow TAPE MEASURE ribbon: a crisp canvas strip (ink ticks 1 / 5 / 10 cm, ink numbers, red tens),
//                        drawn with its glyphs rotated so they read UPRIGHT on screen whatever way the strip runs; a slightly arched
//                        ribbon mesh whose UVs are anchored to the tape's zero (the numbers never slide: the strip just grows).
//   hookTab / tapeCase   the brass hook tab at the tip; the chunky red case (rubber band, lock button, belt clip; no brand, no text).
//   matchTag             THE MATCH TAG: a cream card on a wooden stake, a red distressed rubber stamp "MATCH" + a big drawn green check.
//   shoe                 his kicked-off sneaker (blue upper, white sole + laces + toe cap, no logo), lying on its side.
//   easel / Parchment    the wooden A-frame field easel + board, the aged parchment (deckled edges, foxing) with THE SKETCH drawn
//                        stroke by stroke (BEAN in a circle + square, our style; only grows), THE "500 YEARS" ribbon banner (unfurls
//                        from its centre: the letters are revealed, never squashed).
//   Deckchair            the generic striped garden deckchair (teal-painted wooden frame, a striped canvas sling that sags + bounces).
// Everything is generic: no brands, no logos, no words but MATCH + 500 YEARS + the tape numbers.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { RL_PAL, V3 } from "./story";
import { Batch, cylY, cylZ, cylX, sph, boxG, rod3 } from "./body_mat";
import { rbox } from "./body_kit";

export const INK = RL_PAL.ink;
export const FONT = "'Inter Display', 'Arial Black', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; return t; };
const hs = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
export const rrect = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
/** one line of chunky caps centred at (x, y = the vertical centre of the caps), condensed to maxW (never clipped) */
export const caps = (g: G, s: string, x: number, y: number, size: number, maxW: number, fill: string | CanvasGradient = INK, o: { stroke?: number; sc?: string; spacing?: number; weight?: number } = {}) => {
  g.save(); g.font = `${o.weight ?? 900} ${size}px ${FONT}`; g.textAlign = "left"; g.textBaseline = "alphabetic";
  const sp = size * (o.spacing ?? 0.04), ws = s.split("").map((c) => g.measureText(c).width), W = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  const k = Math.min(1, maxW / W); g.translate(x - (W * k) / 2, y + size * 0.36); g.scale(k, 1);
  let cx = 0;
  s.split("").forEach((c, i) => {
    if (o.stroke) { g.lineJoin = "round"; g.lineWidth = o.stroke / k; g.strokeStyle = o.sc ?? INK; g.strokeText(c, cx, 0); }
    g.fillStyle = fill; g.fillText(c, cx, 0); cx += ws[i] + sp;
  });
  g.restore();
};

// ---------------- materials ----------------
const MM = new Map<string, THREE.MeshPhongMaterial>();
/** a painted textured part: two-tone shading, a self-glow (albedo x glow) so the print reads in every look, liftK 0 keeps ink black */
export const paintMat = (map: THREE.Texture, o: { glow?: number; spec?: number; shin?: number; side?: THREE.Side; alphaTest?: number; key?: string } = {}) => {
  const glow = o.glow ?? 0.2, key = map.uuid + glow + (o.spec ?? 0.08) + (o.shin ?? 14) + (o.side ?? 0) + (o.alphaTest ?? 0) + (o.key ?? "");
  let m = MM.get(key);
  if (!m) {
    const sp = o.spec ?? 0.08;
    m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map, specular: new THREE.Color(sp, sp, sp), shininess: o.shin ?? 14, emissive: new THREE.Color(glow, glow, glow), emissiveMap: map, side: o.side ?? THREE.FrontSide, alphaTest: o.alphaTest ?? 0 }), 0);
    MM.set(key, m);
  }
  return m;
};
const mk = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
/** a box from a to b (its length along a -> b), cross-section w x d, the w axis kept horizontal */
export const beam = (a: V3, b: V3, w: number, d: number, r = 0.006) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), g = rbox(w, L, d, r, 2);
  const dir = B.clone().sub(A).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  g.applyQuaternion(q); g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return g;
};

// ============================================================ THE TAPE MEASURE
/** a tape texture: cm0..cm1 along the canvas x (pxcm px per cm), the TICK edge at the canvas bottom (or top: tickTop), numbers every
 *  numEvery cm drawn rotated `cw` degrees clockwise (so they read upright on screen for the strip's orientation), tens in red */
export type TapeSpec = { key: string; cm0: number; cm1: number; pxcm: number; h: number; cw: 0 | 90 | 180; tickTop: boolean; numEvery: number; num: number; half?: boolean };
export const tapeTex = (s: TapeSpec) => clampT(ctex(`rl_tape2_${s.key}`, Math.round((s.cm1 - s.cm0) * s.pxcm), s.h, (g) => {
  const W = Math.round((s.cm1 - s.cm0) * s.pxcm), H = s.h, X = (cm: number) => (cm - s.cm0) * s.pxcm;
  // the curved steel: darker edges, a bright band, a warm body
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, RL_PAL.tapeDk); gr.addColorStop(0.12, RL_PAL.tape); gr.addColorStop(0.32, RL_PAL.tapeHi); gr.addColorStop(0.46, RL_PAL.tape); gr.addColorStop(0.88, RL_PAL.tape); gr.addColorStop(1, RL_PAL.tapeDk);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // ink edge lines
  g.fillStyle = INK; g.fillRect(0, 0, W, Math.max(3, H * 0.045)); g.fillRect(0, H - Math.max(3, H * 0.045), W, Math.max(3, H * 0.045));
  const y0 = s.tickTop ? H * 0.04 : H * 0.96, dir = s.tickTop ? 1 : -1;
  const tick = (cm: number, len: number, w: number, col = INK) => { g.fillStyle = col; const x = X(cm); g.fillRect(x - w / 2, Math.min(y0, y0 + dir * len * H), w, len * H); };
  for (let c = Math.ceil(s.cm0 * 2) / 2; c <= s.cm1; c += 0.5) {
    if (c < 0) continue;
    const ci = Math.round(c * 2) / 2, ten = Math.abs(ci % 10) < 1e-6, five = !ten && Math.abs(ci % 5) < 1e-6, whole = Math.abs(ci - Math.round(ci)) < 1e-6;
    const numbered = whole && Math.abs(ci % s.numEvery) < 1e-6 && ci > 0;
    if (!whole) { if (s.half) tick(ci, 0.14, Math.max(2, s.pxcm * 0.06)); continue; }
    const len = numbered ? 0.3 : ten ? 0.5 : five ? 0.38 : 0.24, w = Math.max(2.5, s.pxcm * (ten ? 0.16 : five ? 0.12 : 0.09));
    tick(ci, len, w, ten && ci > 0 ? "#c8202a" : INK);
  }
  // the numbers (upright on screen): centred on their tick, in the far band
  const vC = s.tickTop ? H * 0.66 : H * 0.34;
  for (let c = Math.ceil(Math.max(0.001, s.cm0) / s.numEvery) * s.numEvery; c <= s.cm1 - 0.5; c += s.numEvery) {
    if (c <= 0) continue;
    const t = String(Math.round(c)), ten = Math.round(c) % 10 === 0;
    const size = s.cw === 90 ? Math.min(s.num * H, (0.62 * H) / (t.length * 0.62)) : s.num * H;
    // each number sits just on the LOWER-cm side of its tick (like a real tape), so the tip's own reading is never cut by the strip end
    g.font = `900 ${size}px ${FONT}`; const tw = s.cw === 90 ? size * 0.8 : g.measureText(t).width;
    g.save(); g.translate(X(c) - tw / 2 - s.pxcm * 0.14, vC); g.rotate((s.cw * Math.PI) / 180);
    g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = ten ? "#c8202a" : INK; g.fillText(t, 0, size * 0.04);
    g.restore();
  }
}));

/** a ribbon strip of tape: a 2 x 3 vertex arched quad in WORLD space, UVs anchored to the tape's cm scale */
export class TapeStrip {
  mesh: THREE.Mesh; private geo = new THREE.BufferGeometry(); private pos = new Float32Array(18); private uv = new Float32Array(12);
  constructor(parent: THREE.Object3D, public spec: TapeSpec, public w: number, public flipV = false, glow = 0.24) {
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); this.geo.setAttribute("uv", new THREE.BufferAttribute(this.uv, 2));
    this.geo.setIndex([0, 1, 3, 1, 4, 3, 1, 2, 4, 2, 5, 4]);
    this.mesh = mk(this.geo, paintMat(tapeTex(spec), { glow, spec: 0.35, shin: 60, side: THREE.DoubleSide }), true);
    this.mesh.receiveShadow = true; parent.add(this.mesh);
  }
  /** P0 = the tick edge at the strip's start (cm value c0), eu = the run direction, ev = tick edge -> far edge, n = the arch side, L in m */
  set(P0: V3, eu: V3, ev: V3, n: V3, c0: number, L: number) {
    const S = this.spec, cmLen = S.cm1 - S.cm0, p = this.pos, uv = this.uv, w = this.w;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
      const s = i * L, v = j / 2, arch = Math.sin(v * Math.PI) * w * 0.07, k = (i * 3 + j) * 3;
      p[k] = P0[0] + eu[0] * s + ev[0] * v * w + n[0] * arch; p[k + 1] = P0[1] + eu[1] * s + ev[1] * v * w + n[1] * arch; p[k + 2] = P0[2] + eu[2] * s + ev[2] * v * w + n[2] * arch;
      uv[(i * 3 + j) * 2] = (c0 + s * 100 - S.cm0) / cmLen; uv[(i * 3 + j) * 2 + 1] = this.flipV ? 1 - v : v;
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.uv.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
  }
}
/** the brass HOOK TAB at a tape tip: local x = the run direction, y = across the tape (tick -> far), z = bent toward the viewer */
export const hookTab = (w: number) => {
  const grp = new THREE.Group(), B = new Batch(0.25);
  B.add(rbox(0.012, w * 1.16, 0.0035, 0.0015).translate(0.004, w / 2, 0.001), RL_PAL.brass, "brass");      // the plate over the tip
  B.add(rbox(0.004, w * 1.16, 0.016, 0.0015).translate(0.0105, w / 2, 0.008), RL_PAL.brass, "brass");      // the hook, bent forward
  for (const y of [0.25, 0.75]) B.add(cylZ(0.0024, 0.004, -0.001, w * y, 0.003, 8), RL_PAL.brassDk, "brass"); // two rivets
  B.build(grp, true); grp.traverse((o) => { o.frustumCulled = false; });
  return grp;
};
/** THE TAPE CASE (local: origin = the case's bottom centre, front +z; the tape MOUTH at its bottom-left: (-CASE.w/2, CASE.mouthY)) */
export const CASE = { w: 0.105, h: 0.1, d: 0.046, mouthY: 0.016 };
export const tapeCase = () => {
  const grp = new THREE.Group(), B = new Batch(0.26), { w, h, d } = CASE;
  B.add(rbox(w, h, d, 0.026, 4).translate(0, h / 2, 0), RL_PAL.tapeCase, "gloss");                         // the red shell
  B.add(rbox(w + 0.006, h + 0.006, d * 0.34, 0.028, 3).translate(0, h / 2, 0), "#2a2230", "rubber");        // the rubber grip band
  B.add(cylZ(0.026, 0.006, 0.004, h * 0.52, d / 2 + 0.001, 28), "#f2ece0", "chrome");                       // the hub plate (blank)
  B.add(cylZ(0.009, 0.008, 0.004, h * 0.52, d / 2 + 0.003, 18), RL_PAL.tapeCaseDk, "gloss");               // the hub screw
  B.add(rbox(0.03, 0.016, 0.02, 0.006).translate(0.012, h + 0.005, 0), "#ffd23a", "gloss");                  // the lock button
  B.add(rbox(0.05, 0.07, 0.006, 0.003).translate(0, h * 0.55, -d / 2 - 0.004), "#c8ccd4", "chrome");        // the belt clip
  B.add(rbox(0.012, 0.014, d * 0.7, 0.003).translate(-w / 2 + 0.002, CASE.mouthY, 0), "#1a1420", "rubber"); // the mouth slot
  B.build(grp, true); grp.traverse((o) => { o.frustumCulled = false; });
  return grp;
};
/** a little red END MARKER flag (a pin standing UP from the tape's edge, a pennant flying to local +x; origin = the pin's foot) */
export const FLAG_H = 0.046;
export const endFlag = () => {
  const grp = new THREE.Group(), B = new Batch(0.32), S = new THREE.Shape();
  S.moveTo(0, 0); S.lineTo(0.034, -0.011); S.lineTo(0, -0.022); S.closePath();
  const fg = new THREE.ExtrudeGeometry(S, { depth: 0.003, bevelEnabled: false }); fg.translate(0.0015, FLAG_H - 0.002, -0.0015);
  B.add(fg, "#e0242a", "paint");
  B.add(rod3([0, -0.004, 0], [0, FLAG_H, 0], 0.0022, 8), "#c8ccd4", "chrome");
  B.add(sph(0.0055, 0, FLAG_H + 0.002, 0, 1, 1, 1, 12), "#e0242a", "gloss");
  B.build(grp, true); grp.traverse((o) => { o.frustumCulled = false; });
  return grp;
};

// ============================================================ THE MATCH TAG
/** (cam pass) stake 0.245: the tag's centre at MATCH_L (y 0.86), the stake foot on the bench top (0.5) */
// (QA fix A4) the tag sits high beside his head (MATCH_L y 1.4) on a long stake into the bench top: stake = MATCH_L y 1.36 - h/2 - BENCH_H
// (QA fix C-gag) 0.5x, right above the foot + forearm pair (MATCH_L y 0.9): stake = 0.9 - h/2 - BENCH_H, behind the elbow / heel end
export const MATCH = { w: 0.23, h: 0.115, stake: 0.3425, sx: 0.08 };
const matchTex = () => clampT(ctex("rl_match4", 2000, 1000, (g) => {
  const W = 2000, H = 1000;
  // the cream card (rounded; alpha outside)
  g.clearRect(0, 0, W, H);
  rrect(g, 8, 8, W - 16, H - 16, 70); g.fillStyle = RL_PAL.matchCard; g.fill();
  g.save(); rrect(g, 8, 8, W - 16, H - 16, 70); g.clip();
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(150,110,60,${0.03 + 0.04 * hs(i, 2)})`; g.beginPath(); g.arc(hs(i, 3) * W, hs(i, 4) * H, 4 + 18 * hs(i, 5), 0, 6.3); g.fill(); }
  g.restore();
  rrect(g, 8, 8, W - 16, H - 16, 70); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  // the stamp (its own layer: distressed with holes)
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const s = cv.getContext("2d")!;
  // (QA fix A4) the stamp + its letters fill the card: caps ~50 % of the card height (>= 6 % of the frame height in C2foot)
  s.save(); s.translate(W * 0.585, H * 0.5); s.rotate(-0.04);
  rrect(s, -780, -425, 1560, 850, 60); s.lineWidth = 30; s.strokeStyle = RL_PAL.match; s.stroke();
  rrect(s, -742, -387, 1484, 774, 40); s.lineWidth = 10; s.stroke();
  caps(s, "MATCH", 0, 6, 690, 1340, RL_PAL.match, { spacing: 0.05 });
  s.restore();
  s.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 900; i++) { s.fillStyle = `rgba(0,0,0,${0.35 + 0.6 * hs(i, 7)})`; s.beginPath(); s.arc(hs(i, 8) * W, hs(i, 9) * H, 2 + 7 * hs(i, 10) ** 2, 0, 6.3); s.fill(); }
  for (let i = 0; i < 26; i++) { s.lineWidth = 3 + 5 * hs(i, 11); s.strokeStyle = "rgba(0,0,0,0.5)"; s.beginPath(); const x = hs(i, 12) * W, y = hs(i, 13) * H; s.moveTo(x, y); s.lineTo(x + 120 * (hs(i, 14) - 0.5), y + 60 * (hs(i, 15) - 0.5)); s.stroke(); }
  g.globalAlpha = 0.94; g.drawImage(cv, 0, 0); g.globalAlpha = 1;
  // the big drawn GREEN CHECK (ink outline, a highlight), overlapping the stamp's left edge
  g.save(); g.translate(30, 150); g.scale(0.64, 0.8);
  const chk = (lw: number, col: string) => { g.beginPath(); g.moveTo(110, 520); g.quadraticCurveTo(200, 600, 290, 760); g.quadraticCurveTo(420, 420, 640, 150); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); };
  chk(150, INK); chk(106, RL_PAL.check);
  g.beginPath(); g.moveTo(140, 515); g.quadraticCurveTo(205, 570, 262, 660); g.lineWidth = 22; g.strokeStyle = "rgba(255,255,255,0.55)"; g.stroke();
  g.restore();
}));
/** THE MATCH TAG (local origin = the card centre; the stake (behind the card's left part, x = sx) runs down to its point at y -(h/2 + stake)) */
export const matchTag = () => {
  const grp = new THREE.Group(), B = new Batch(0.25), { w, h, stake, sx } = MATCH;
  B.add(rbox(w, h, 0.01, 0.028, 3), "#e6d8b8", "paint");
  B.add(beam([sx, -h / 2 + 0.05, -0.012], [sx, -h / 2 - stake + 0.03, -0.012], 0.026, 0.014), "#c89a5a", "paint");
  B.add(rod3([sx, -h / 2 - stake + 0.032, -0.012], [sx, -h / 2 - stake, -0.012], 0.009, 8, 0.001), "#a87a42", "paint");
  B.build(grp, true);
  const face = mk(new THREE.PlaneGeometry(w, h), paintMat(matchTex(), { glow: 0.3, alphaTest: 0.5 }), false); face.position.z = 0.0062; grp.add(face);
  grp.traverse((o) => { o.frustumCulled = false; });
  return grp;
};

// ============================================================ THE SHOE (his kicked-off right sneaker)
/** local: origin on the grass under the shoe, lying on its side (the sole toward the viewer-left), length ~0.26 */
export const shoe = () => {
  const grp = new THREE.Group(), inner = new THREE.Group(), B = new Batch(0.24); grp.add(inner);
  // side profile (x = length: heel -0.13 .. toe +0.13, y up), extruded across the width (z)
  const sole = new THREE.Shape();
  sole.moveTo(-0.128, 0.012); sole.quadraticCurveTo(-0.134, -0.004, -0.11, -0.004); sole.lineTo(0.1, -0.004); sole.quadraticCurveTo(0.138, -0.002, 0.14, 0.03);
  sole.lineTo(0.128, 0.034); sole.quadraticCurveTo(0.11, 0.02, 0.06, 0.026); sole.lineTo(-0.128, 0.03); sole.closePath();
  const sg = new THREE.ExtrudeGeometry(sole, { depth: 0.092, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 10 }); sg.translate(0, 0, -0.046);
  B.add(sg, "#fbf8f0", "paint");
  const up = new THREE.Shape();
  up.moveTo(-0.122, 0.026); up.lineTo(-0.124, 0.086); up.quadraticCurveTo(-0.12, 0.1, -0.1, 0.098); up.quadraticCurveTo(-0.06, 0.08, -0.03, 0.084);
  up.quadraticCurveTo(0.04, 0.074, 0.09, 0.056); up.quadraticCurveTo(0.132, 0.044, 0.128, 0.03); up.closePath();
  const ug = new THREE.ExtrudeGeometry(up, { depth: 0.076, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 3, curveSegments: 12 }); ug.translate(0, 0, -0.038);
  B.add(ug, RL_PAL.shoe, "paint");
  B.add(sph(0.05, 0.105, 0.04, 0, 0.62, 0.36, 0.9, 18), "#fbf8f0", "paint");                               // the rubber toe cap
  B.add(sph(0.036, -0.075, 0.098, 0, 1.25, 0.28, 0.95, 18), "#1e1a2a", "matte");                           // the collar opening
  B.add(rbox(0.03, 0.034, 0.016, 0.006).translate(-0.128, 0.085, 0), "#e0403a", "paint");                  // the heel tab
  for (let i = 0; i < 4; i++) { const x = -0.03 + i * 0.026, y = 0.088 - i * 0.008; B.add(rod3([x, y, -0.04], [x + 0.006, y + 0.004, 0.04], 0.0055, 8), "#ffffff", "paint"); }
  B.add(rod3([0.052, 0.07, 0.0], [0.07, 0.03, 0.05], 0.004, 8), "#ffffff", "paint");                       // a loose lace end
  B.build(inner, true);
  inner.rotation.set(-1.32, 0, 0.0); inner.position.y = 0.052;                                             // on its side, sole to the viewer-back
  grp.traverse((o) => { o.frustumCulled = false; });
  return grp;
};

// ============================================================ THE EASEL + PARCHMENT + RIBBON
/** easel geometry (local: origin = the easel's floor centre, the board facing +z): the parchment centre sits at PARCH (story PARCH_L -
 *  EASEL_L), its board just behind it */
export const EASEL = { top: 1.86, ledgeY: 0.8, footX: 0.36, backZ: -0.52, gripY: 0.95 };
/** the front leg's x at height y (left leg = -1) */
export const legX = (side: -1 | 1, y: number) => side * (EASEL.footX - (EASEL.footX - 0.05) * (y / EASEL.top));
export const easel = (parch: V3, pw: number, ph: number) => {
  const grp = new THREE.Group(), B = new Batch(0.22), wood = "#c8945a", woodDk = "#9a6a3a", E = EASEL;
  for (const s of [-1, 1] as const) B.add(beam([s * E.footX, 0, 0], [legX(s, E.top), E.top, 0], 0.034, 0.024), wood);   // the front legs
  B.add(beam([0, 0.02, E.backZ], [0, E.top - 0.12, -0.03], 0.03, 0.022), woodDk);                                         // the back leg
  B.add(beam([-0.2, 0.62, -0.02], [0.2, 0.62, -0.02], 0.024, 0.02), woodDk);                                              // the spreader
  B.add(beam([0, 0.62, -0.02], [0, 0.68, E.backZ * 0.62], 0.02, 0.016), woodDk);                                         // the back brace
  B.add(rbox(pw + 0.14, 0.03, 0.09, 0.008).translate(parch[0], E.ledgeY, parch[2] + 0.02), wood);                         // the ledge
  B.add(rbox(pw + 0.14, 0.018, 0.012, 0.004).translate(parch[0], E.ledgeY + 0.022, parch[2] + 0.06), woodDk);            // its lip
  B.add(rbox(pw + 0.05, ph + 0.05, 0.016, 0.006).translate(parch[0], parch[1], parch[2] - 0.012), "#d8b88a");             // the board
  B.add(rbox(0.16, 0.05, 0.05, 0.01).translate(parch[0], parch[1] + ph / 2 + 0.04, parch[2] - 0.004), wood);              // the top clamp
  B.add(cylZ(0.016, 0.03, parch[0], parch[1] + ph / 2 + 0.04, parch[2] + 0.03, 12), RL_PAL.brass, "brass");             // its wing nut
  B.add(rbox(0.05, 0.01, 0.002, 0.002).translate(parch[0], parch[1] + ph / 2 + 0.04, parch[2] + 0.046), RL_PAL.brass, "brass");
  for (const s of [-1, 1]) B.add(cylZ(0.012, 0.012, legX(s as -1 | 1, 1.15), 1.15, 0.016, 10), RL_PAL.brass, "brass");   // leg bolts
  // pencils on the ledge (a red and a sepia one) + a rag
  B.add(cylX(0.006, 0.17, parch[0] + 0.12, E.ledgeY + 0.022, parch[2] + 0.035, 8), "#e0403a", "paint");
  B.add(cylX(0.006, 0.15, parch[0] - 0.15, E.ledgeY + 0.022, parch[2] + 0.04, 8), RL_PAL.sepia, "paint");
  B.add(sph(0.04, parch[0] + 0.3, E.ledgeY + 0.03, parch[2] + 0.03, 1.2, 0.5, 0.8, 12), "#7ab0e0", "matte");
  // tacks at the parchment corners
  for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) B.add(sph(0.011, parch[0] + sx * (pw / 2 - 0.035), parch[1] + sy * (ph / 2 - 0.035), parch[2] + 0.006, 1, 1, 0.6, 10), "#e0403a", "gloss");
  B.build(grp, true);
  grp.traverse((o) => { o.frustumCulled = false; });
  return grp;
};

type P2 = [number, number];
/** THE SKETCH strokes (parchment UV px of a 1024 x 1288 canvas): drawn IN ORDER, each a polyline (bezier-sampled); our style:
 *  a square + a circle, BEAN in his T-pose (bean head, messy tuft, nose, smile, striped tee hint, legs apart), measuring ticks + arrows */
const SK = (() => {
  const S: { p: P2[]; w: number; a: number }[] = [];
  const cx = 512, cy = 720, sq = 600, R = 400;
  const line = (a: P2, b: P2, w = 7, al = 1) => S.push({ p: [a, b], w, a: al });
  const poly = (p: P2[], w = 7, al = 1) => S.push({ p, w, a: al });
  const arc = (x: number, y: number, rx: number, ry: number, a0: number, a1: number, n = 48, w = 7, al = 1) => { const p: P2[] = []; for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; p.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } poly(p, w, al); };
  // the square (four sure strokes, slightly overshooting corners like a pencil)
  const x0 = cx - sq / 2, x1 = cx + sq / 2, yb = cy + sq / 2 - 40, yt = yb - sq;
  line([x0 - 14, yb], [x1 + 12, yb + 2]); line([x1, yb + 10], [x1 + 2, yt - 12]); line([x1 + 10, yt], [x0 - 12, yt - 2]); line([x0, yt - 10], [x0 - 1, yb + 12]);
  // the circle (centred lower: the navel)
  arc(cx, yb - R + 6, R, R, -Math.PI / 2, (Math.PI * 3) / 2, 90, 6);
  // BEAN: the bean head, the tuft, the eyes, the nose, the smile
  const hx = cx, hy = yt + 95;
  arc(hx, hy, 62, 74, 0, Math.PI * 2, 40, 7);
  poly([[hx - 30, hy - 66], [hx - 14, hy - 96], [hx - 4, hy - 70], [hx + 10, hy - 100], [hx + 16, hy - 70], [hx + 36, hy - 88], [hx + 34, hy - 62]], 6);
  arc(hx - 22, hy - 6, 11, 13, 0, Math.PI * 2, 14, 5); arc(hx + 22, hy - 6, 11, 13, 0, Math.PI * 2, 14, 5);
  arc(hx, hy + 14, 10, 9, 0, Math.PI * 2, 12, 6);
  arc(hx, hy + 30, 26, 16, 0.25, Math.PI - 0.25, 14, 5);
  // the body (a bean torso), the T-pose arms out to the square's sides, the hands
  const sy = hy + 82, ay = sy + 18;
  poly([[hx - 52, sy], [hx - 58, sy + 120], [hx - 48, sy + 190], [hx + 48, sy + 190], [hx + 58, sy + 120], [hx + 52, sy]], 7);
  for (const k of [0, 1, 2]) line([hx - 54, sy + 40 + k * 44], [hx + 54, sy + 40 + k * 44], 4, 0.6);
  poly([[hx - 52, ay - 18], [x0 + 40, ay - 14], [x0 + 8, ay - 22]], 7); poly([[hx - 54, ay + 18], [x0 + 40, ay + 14], [x0 + 8, ay + 22]], 7);
  poly([[hx + 52, ay - 18], [x1 - 40, ay - 14], [x1 - 8, ay - 22]], 7); poly([[hx + 54, ay + 18], [x1 - 40, ay + 14], [x1 - 8, ay + 22]], 7);
  arc(x0 + 18, ay, 14, 24, Math.PI * 0.5, Math.PI * 1.5, 12, 6); arc(x1 - 18, ay, 14, 24, -Math.PI * 0.5, Math.PI * 0.5, 12, 6);
  // the legs apart to the square's bottom + the shoes
  poly([[hx - 30, sy + 190], [hx - 78, yb - 30], [hx - 120, yb - 4]], 7); poly([[hx + 30, sy + 190], [hx + 78, yb - 30], [hx + 120, yb - 4]], 7);
  poly([[hx - 8, sy + 190], [hx - 40, yb - 30], [hx - 60, yb - 4]], 6); poly([[hx + 8, sy + 190], [hx + 40, yb - 30], [hx + 60, yb - 4]], 6);
  // measuring: arm span arrow above the arms, a height arrow at the right, little ticks along the bottom + left
  line([x0 + 12, ay - 70], [x1 - 12, ay - 70], 5); for (const s of [-1, 1]) { const ex = s < 0 ? x0 + 12 : x1 - 12; poly([[ex - s * 26, ay - 86], [ex, ay - 70], [ex - s * 26, ay - 54]], 5); }
  line([x1 + 56, yt + 10], [x1 + 56, yb - 10], 5); for (const s of [-1, 1]) { const ey = s < 0 ? yt + 10 : yb - 10; poly([[x1 + 40, ey - s * 26], [x1 + 56, ey], [x1 + 72, ey - s * 26]], 5); }
  for (let i = 1; i < 10; i++) { line([x0 + (sq * i) / 10, yb + 6], [x0 + (sq * i) / 10, yb + (i % 5 ? 24 : 40)], 4, 0.8); line([x0 - 6, yb - (sq * i) / 10], [x0 - (i % 5 ? 24 : 40), yb - (sq * i) / 10], 4, 0.8); }
  return S;
})();
const SK_LEN = SK.map((s) => { let L = 0; for (let i = 1; i < s.p.length; i++) L += Math.hypot(s.p[i][0] - s.p[i - 1][0], s.p[i][1] - s.p[i - 1][1]); return Math.max(1, L); });
const SK_TOTAL = SK_LEN.reduce((a, b) => a + b, 0);
/** the parchment paper (deckled, foxed: drawn once into a cached canvas) */
const PARCH_PX = { w: 1024, h: 1288 };
let paperCv: HTMLCanvasElement | null = null;
const paper = () => {
  if (paperCv) return paperCv;
  const cv = document.createElement("canvas"); cv.width = PARCH_PX.w; cv.height = PARCH_PX.h; const g = cv.getContext("2d")!, W = PARCH_PX.w, H = PARCH_PX.h;
  // the deckled outline
  g.beginPath(); const n = 160;
  for (let i = 0; i <= n; i++) { const u = i / n; g.lineTo(14 + u * (W - 28), 12 + 9 * hs(i, 1)); }
  for (let i = 0; i <= n; i++) { const u = i / n; g.lineTo(W - 12 - 9 * hs(i, 2), 14 + u * (H - 28)); }
  for (let i = 0; i <= n; i++) { const u = i / n; g.lineTo(W - 14 - u * (W - 28), H - 12 - 9 * hs(i, 3)); }
  for (let i = 0; i <= n; i++) { const u = i / n; g.lineTo(12 + 9 * hs(i, 4), H - 14 - u * (H - 28)); }
  g.closePath();
  const gr = g.createRadialGradient(W * 0.45, H * 0.42, 80, W / 2, H / 2, W * 0.85);
  gr.addColorStop(0, "#f8ecc8"); gr.addColorStop(0.65, RL_PAL.parchment); gr.addColorStop(1, "#d8b880");
  g.fillStyle = gr; g.fill(); g.save(); g.clip();
  for (let i = 0; i < 70; i++) { const x = hs(i, 5) * W, y = hs(i, 6) * H, r = 6 + 26 * hs(i, 7) ** 2; const fg = g.createRadialGradient(x, y, 0, x, y, r); fg.addColorStop(0, "rgba(170,110,50,0.22)"); fg.addColorStop(1, "rgba(170,110,50,0)"); g.fillStyle = fg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(160,120,70,0.08)"; g.lineWidth = 2; g.beginPath(); const y = hs(i, 8) * H; g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 20 * (hs(i, 9) - 0.5), W * 0.7, y - 20 * (hs(i, 10) - 0.5), W, y + 10 * (hs(i, 11) - 0.5)); g.stroke(); }
  const eg = g.createLinearGradient(0, 0, 0, H); eg.addColorStop(0, "rgba(150,100,50,0.18)"); eg.addColorStop(0.08, "rgba(150,100,50,0)"); eg.addColorStop(0.92, "rgba(150,100,50,0)"); eg.addColorStop(1, "rgba(150,100,50,0.2)"); g.fillStyle = eg; g.fillRect(0, 0, W, H);
  g.restore();
  g.strokeStyle = "rgba(120,80,40,0.55)"; g.lineWidth = 4; g.stroke();
  paperCv = cv; return cv;
};
/** THE PARCHMENT: a dynamic canvas (redrawn only when the sketch progress changes, quantised) on a gently curled sheet */
export class Parchment {
  mesh: THREE.Mesh; private cv = document.createElement("canvas"); private tex: THREE.CanvasTexture; private key = -1;
  constructor(parent: THREE.Object3D, pw: number, ph: number) {
    this.cv.width = PARCH_PX.w; this.cv.height = PARCH_PX.h;
    this.tex = clampT(new THREE.CanvasTexture(this.cv)); this.tex.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.PlaneGeometry(pw, ph, 12, 14), p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) / (pw / 2), y = p.getY(i) / (ph / 2); p.setZ(i, 0.004 + 0.012 * Math.max(0, -y - 0.55) ** 2 * (1 + 0.5 * Math.abs(x)) + 0.006 * Math.max(0, Math.abs(x) - 0.8) * Math.max(0, y - 0.5)); }
    geo.computeVertexNormals();
    this.mesh = mk(geo, paintMat(this.tex, { glow: 0.3, alphaTest: 0.5, key: "parch" }), false); this.mesh.receiveShadow = true; parent.add(this.mesh);
    this.draw(0);
  }
  /** u = the sketch progress 0..1 (only grows) */
  draw(u: number) {
    const q = Math.round(Math.max(0, Math.min(1, u)) * 240);
    if (q === this.key) return;
    this.key = q;
    const g = this.cv.getContext("2d")!; g.clearRect(0, 0, PARCH_PX.w, PARCH_PX.h); g.drawImage(paper(), 0, 0);
    let left = (q / 240) * SK_TOTAL;
    g.lineCap = "round"; g.lineJoin = "round";
    for (let i = 0; i < SK.length && left > 0; i++) {
      const s = SK[i], take = Math.min(left, SK_LEN[i]); left -= take;
      g.strokeStyle = `rgba(110,62,32,${0.88 * s.a})`; g.lineWidth = s.w; g.beginPath(); g.moveTo(s.p[0][0], s.p[0][1]);
      let d = 0;
      for (let k = 1; k < s.p.length; k++) {
        const a = s.p[k - 1], b = s.p[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (d + l >= take) { const f = (take - d) / Math.max(1e-6, l); g.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); break; }
        g.lineTo(b[0], b[1]); d += l;
      }
      g.stroke();
      // a faint second pass (a pencil's double line) once the stroke is complete
      if (take >= SK_LEN[i] && s.w > 5) { g.strokeStyle = `rgba(110,62,32,${0.22 * s.a})`; g.lineWidth = s.w * 0.5; g.beginPath(); s.p.forEach((p, k) => (k ? g.lineTo(p[0] + 3, p[1] + 2) : g.moveTo(p[0] + 3, p[1] + 2))); g.stroke(); }
    }
    this.tex.needsUpdate = true;
  }
}
/** THE "500 YEARS" RIBBON (local origin = its centre, facing +z): unfurls from the centre (the letters are revealed, never squashed),
 *  two paper rolls at the unrolling ends, a gentle static wave */
/** (cam pass) h 0.27 -> 0.31 + caps 300 -> 320 px: "500 YEARS" caps >= 6 % of the frame height in C3parch */
export const RIBBON = { w: 1.04, h: 0.31 };
const ribbonTex = () => clampT(ctex("rl_ribbon2", 2048, 532, (g) => {
  const W = 2048, H = 532, t = 70, b = H - 70;
  g.clearRect(0, 0, W, H);
  // the forked tails (behind, darker)
  for (const s of [-1, 1]) {
    const x = s < 0 ? 0 : W, i = s < 0 ? 300 : W - 300;
    g.beginPath(); g.moveTo(i, t + 60); g.lineTo(x - s * 6, t + 60); g.lineTo(x - s * 110, (t + b) / 2 + 30); g.lineTo(x - s * 6, b + 50); g.lineTo(i, b + 50); g.closePath();
    g.fillStyle = "#e8cf98"; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  }
  // the main band (slightly arched)
  g.beginPath(); g.moveTo(190, t + 10); g.quadraticCurveTo(W / 2, t - 40, W - 190, t + 10); g.lineTo(W - 190, b - 10); g.quadraticCurveTo(W / 2, b - 60, 190, b - 10); g.closePath();
  const gr = g.createLinearGradient(0, t, 0, b); gr.addColorStop(0, "#fff8e4"); gr.addColorStop(0.5, RL_PAL.tag); gr.addColorStop(1, "#efd9a8");
  g.fillStyle = gr; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.save(); g.clip(); g.strokeStyle = "rgba(160,110,60,0.35)"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(200, t + 40); g.quadraticCurveTo(W / 2, t - 6, W - 200, t + 40); g.stroke(); g.beginPath(); g.moveTo(200, b - 40); g.quadraticCurveTo(W / 2, b - 86, W - 200, b - 40); g.stroke(); g.restore();
  caps(g, "500 YEARS", W / 2, (t + b) / 2 - 24, 320, W - 520, INK, { spacing: 0.06 });
}));
export class Ribbon {
  grp = new THREE.Group(); private geo: THREE.BufferGeometry; private rolls: THREE.Mesh[] = []; private nx = 32;
  constructor(parent: THREE.Object3D) {
    this.geo = new THREE.PlaneGeometry(RIBBON.w, RIBBON.h, this.nx, 2);
    const m = mk(this.geo, paintMat(ribbonTex(), { glow: 0.32, alphaTest: 0.5, side: THREE.DoubleSide }), true); this.grp.add(m);
    const B = new Batch(0.25); B.add(cylY(1, RIBBON.h * 0.62, 0, 0, 0, 18), "#f4e4bc", "paint");
    const proto = B.build(new THREE.Group(), true)[0];
    for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(proto.geometry, proto.material); r.castShadow = true; r.frustumCulled = false; this.rolls.push(r); this.grp.add(r); }
    parent.add(this.grp); this.set(0);
  }
  /** r = the unfurl 0..1 */
  set(r: number) {
    const k = Math.max(0, Math.min(1, r)), p = this.geo.attributes.position as THREE.BufferAttribute, uv = this.geo.attributes.uv as THREE.BufferAttribute;
    this.grp.visible = k > 0.002;
    const n = this.nx + 1;
    for (let i = 0; i < p.count; i++) {
      const ix = i % n, u = ix / this.nx, uu = 0.5 + (u - 0.5) * k, x = (uu - 0.5) * RIBBON.w;
      p.setX(i, x); p.setZ(i, 0.018 * Math.sin(uu * Math.PI * 3.2 + 0.6) * (0.4 + 0.6 * k)); uv.setX(i, uu);
    }
    p.needsUpdate = true; uv.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
    const rad = 0.034 * (1 - k) + 0.0004;
    this.rolls.forEach((m, i) => { const s = i ? 1 : -1, uu = 0.5 + s * 0.5 * k; m.visible = k < 0.985; m.scale.set(rad, 1, rad); m.position.set((uu - 0.5) * RIBBON.w + s * rad * 0.6, 0, 0.018 * Math.sin(uu * Math.PI * 3.2 + 0.6) + rad * 0.5); });
  }
}

// ============================================================ THE DECKCHAIR
/** local: origin = DECK_L (the floor centre), facing +z. The sling hangs from the TOP bar (back, high) to the FRONT bar; its low point
 *  sits at the seat (story DECK_SEAT_L - DECK_L = (-0.03, 0.36, 0.15)) */
export const DECK = { hw: 0.3, top: [1.0, -0.42] as [number, number], front: [0.47, 0.44] as [number, number], ctrl: [0.12, 0.06] as [number, number] };
const deckClothTex = () => clampT(ctex("rl_deckcloth", 512, 256, (g) => {
  const cols = [RL_PAL.deckCloth, "#fff4dc", "#ffcf5a", "#fff4dc", RL_PAL.deckCloth, "#fff4dc", "#5ac8c0", "#fff4dc", RL_PAL.deckCloth];
  const n = cols.length, sw = 512 / n;
  cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * sw, 0, sw + 1, 256); });
  g.fillStyle = "rgba(36,23,38,0.55)"; for (let i = 1; i < n; i++) g.fillRect(i * sw - 1.5, 0, 3, 256);
  g.fillStyle = "rgba(255,255,255,0.08)"; for (let y = 0; y < 256; y += 6) g.fillRect(0, y, 512, 2);
  g.fillStyle = "rgba(120,60,40,0.5)"; g.fillRect(0, 0, 10, 256); g.fillRect(502, 0, 10, 256);
}));
export class Deckchair {
  grp = new THREE.Group(); private geo: THREE.BufferGeometry; private na = 22; private nx = 8;
  constructor(parent: THREE.Object3D) {
    const B = new Batch(0.24), wood = RL_PAL.deck, woodDk = "#2a8a80", D = DECK, hw = D.hw;
    const T: V3 = [0, D.top[0], D.top[1]], F: V3 = [0, D.front[0], D.front[1]];
    for (const s of [-1, 1]) {
      const x = s * hw, xo = s * (hw + 0.035);
      B.add(beam([x, 0, F[2] + 0.03], [x, F[1] + 0.03, F[2]], 0.026, 0.044), wood);                 // the front leg
      B.add(beam([x, F[1] - 0.02, F[2] + 0.02], [x, T[1] + 0.04, T[2] - 0.02], 0.026, 0.044), wood); // the long rail: front -> top
      B.add(beam([xo, 0, -0.62], [xo, 0.76, 0.0], 0.026, 0.04), woodDk);                           // the rear leg -> the rail's middle
      B.add(cylX(0.016, 0.03, s * (hw + 0.018), 0.755, 0.0, 10), "#c8ccd4", "chrome");             // the pivot bolt
    }
    B.add(cylX(0.022, 2 * hw + 0.04, 0, T[1], T[2], 12), wood);                                     // the top bar
    B.add(cylX(0.022, 2 * hw + 0.04, 0, F[1], F[2], 12), wood);                                     // the front bar
    B.add(cylX(0.018, 2 * hw + 0.1, 0, 0.12, -0.5, 10), woodDk);                                    // the rear foot bar
    B.build(this.grp, true);
    this.geo = new THREE.PlaneGeometry(1, 1, this.nx, this.na);
    const cloth = mk(this.geo, paintMat(deckClothTex(), { glow: 0.22, side: THREE.DoubleSide, key: "deck" }), true); this.grp.add(cloth);
    this.grp.traverse((o) => { o.frustumCulled = false; });
    parent.add(this.grp); this.set(0);
  }
  /** sag = extra depth (m, + = deeper), applied with the sling's shape (0 at the bars) */
  set(sag: number) {
    const D = DECK, p = this.geo.attributes.position as THREE.BufferAttribute, uv = this.geo.attributes.uv as THREE.BufferAttribute, n = this.nx + 1;
    for (let i = 0; i < p.count; i++) {
      const ix = i % n, ia = Math.floor(i / n), a = ia / this.na, xu = ix / this.nx, x = (xu - 0.5) * 2 * (D.hw - 0.025);
      // quadratic Bezier front bar (a = 0) -> top bar (a = 1) through the low control point
      const b0 = (1 - a) * (1 - a), b1 = 2 * a * (1 - a), b2 = a * a, cy = D.ctrl[0] - sag * 1.6;
      const y = b0 * D.front[0] + b1 * cy + b2 * D.top[0] - 0.03 * (1 - (2 * xu - 1) ** 2) * Math.sin(a * Math.PI) + 0.022, z = b0 * D.front[1] + b1 * D.ctrl[1] + b2 * D.top[1];
      p.setXYZ(i, x, y, z); uv.setXY(i, xu, a);
    }
    p.needsUpdate = true; uv.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
  }
}
