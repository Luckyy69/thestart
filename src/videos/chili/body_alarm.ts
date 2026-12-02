// OWNER: agent b (interior). THE HEAT-ALARM BOX (shot 2): one builder for the HERO box (scale 1, crisp 2048 lamp Dyn) and the
// FIELD boxes (scale ~0.6, lamp textures shared from a state cache). Local frame: origin = the box's base centre on the
// tongue, facing +z; the lamp dome centre at y ALARMP_L[1] (0.98), the padlock body centre at LOCK_L - ALARM_BOX_L.
//   a cream enamel box with big rounded corners, two stubby rounded feet sunk in the tongue, corner rivets, a hazard stripe
//   band, a round speaker grille (upper-left), a little dial window (upper-right: the needle swings into the red on the
//   CLICK), a raised door panel with a chrome hasp; the big brass PADLOCK engraved "43°C" + a keyhole (its chrome shackle
//   pops up + swings open on tongueAt.click); on top a neck + a round lamp housing with the glass DOME facing +z (planar UV:
//   seen from the front it is exactly fx_port drawAlarmLamp, the rim ring painted with the same drawing's chrome rim).
import * as THREE from "three";
import { ALARM_PAL, ALARM_C, ALARM_BOX_L, LOCK_L, ALARMP_L, ALARMP_D } from "./story";
import { Batch, tmat, sph, cylZ, cylY, boxG } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { Dyn } from "./props_tex";
import { drawAlarmLamp } from "./fx_port";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

type G = CanvasRenderingContext2D;
const INK = "#241726";
const FONT = "'Arial Black', 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif";
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
};

// ---------------- local layout (metres, hero scale) ----------------
export const LAMP_R = ALARMP_D / 2;                        // the dome radius (= the portal face's half width)
export const RIM_K = 1.25;                                 // the rim ring spans LAMP_R .. RIM_K * LAMP_R (drawAlarmLamp's rim lives in 1.0 .. 1.14 R)
const LAMP_Y = ALARMP_L[1] - ALARM_BOX_L[1];               // 0.98
const LAMP_Z0 = -0.02;                                     // the dome's base plane (local z): the dome straddles the face plane z 0
const BODY_W = 0.56, BODY_D = 0.4, BODY_Y0 = 0.08, BODY_Y1 = 0.78;
const FRONT = BODY_D / 2;                                  // the box front (local z)
export const LOCK_C: [number, number, number] = [LOCK_L[0] - ALARM_BOX_L[0], LOCK_L[1] - ALARM_BOX_L[1], LOCK_L[2] - ALARM_BOX_L[2]];   // (0, 0.42, 0.23)
const LOCK_W = 0.3, LOCK_H = 0.245, LOCK_D = 0.065;
const SHK_R = 0.082, SHK_T = 0.021;                        // the shackle's arc radius + bar radius
const DIAL_C: [number, number] = [0.18, 0.655], DIAL_R = 0.058;
const GRILLE_C: [number, number] = [-0.18, 0.655], GRILLE_R = 0.062;

// ---------------- textures ----------------
/** the rim ring's picture: the housing colour, then the full lamp drawing (only its rim shows on the ring mesh) */
const RIMS = 1024;
const rimTex = () => clampT(ctex("ch_lamprim", RIMS, RIMS, (g) => {
  g.fillStyle = "#3a3440"; g.fillRect(0, 0, RIMS, RIMS);
  drawAlarmLamp(g, RIMS / 2, RIMS / 2, RIMS / 2 / (RIM_K + 0.04), { k: 0, spin: 0 });
}));
export { rimTex as lampRimTex };
/** the lamp dome picture: drawAlarmLamp filling the canvas (R = half the canvas), darkened while off */
export const drawLampState = (g: G, S: number, on: number, red: number, spin: number) => {
  g.clearRect(0, 0, S, S);
  g.fillStyle = "#3a3440"; g.fillRect(0, 0, S, S);
  drawAlarmLamp(g, S / 2, S / 2, S / 2, { k: red, spin });
  if (on < 0.999) {
    // OFF: a dark smoky glass (the ribs still read), fading out as the lamp blinks on
    g.save(); g.beginPath(); g.arc(S / 2, S / 2, S / 2, 0, TAU); g.clip();
    g.fillStyle = `rgba(28,36,40,${0.62 * (1 - on)})`; g.fillRect(0, 0, S, S);
    g.fillStyle = `rgba(255,255,255,${0.22 * (1 - on)})`; g.beginPath(); g.ellipse(S * 0.36, S * 0.3, S * 0.14, S * 0.07, -0.6, 0, TAU); g.fill();
    g.restore();
  }
};
const LAMPS = new Map<string, THREE.CanvasTexture>();
/** a field lamp state texture (512), cached per quantised state */
export const fieldLampTex = (on: number, red: number, spin: number) => {
  const q = (v: number, n: number) => Math.round(v * n) / n;
  const o = q(on, 6), r = q(red, 6), s = red > 0.001 ? q((((spin / TAU) % 1) + 1) % 1, 12) : 0;
  const key = `${o}_${r}_${s}`;
  let t = LAMPS.get(key);
  if (!t) { t = clampT(ctex(`ch_flamp_${key}`, 512, 512, (g) => drawLampState(g, 512, o, r, s * TAU))); LAMPS.set(key, t); }
  return t;
};
/** the padlock's front: polished brass, "43°C" engraved BIG (dark digits + a light emboss lip) + a keyhole */
const lockTex = () => clampT(ctex("ch_lockface", 1024, 866, (g) => {
  const W = 1024, H = 866;
  const gr = g.createLinearGradient(0, 0, W * 0.3, H);
  gr.addColorStop(0, "#ffe9a0"); gr.addColorStop(0.35, "#f0c450"); gr.addColorStop(0.7, ALARM_PAL.brass); gr.addColorStop(1, "#a8761c");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // brushed streaks
  for (let i = 0; i < 70; i++) { const y = (i / 70) * H + 4 * Math.sin(i * 7.1); g.fillStyle = `rgba(255,250,220,${0.04 + 0.05 * ((i * 37) % 5) / 5})`; g.fillRect(0, y, W, 3); }
  // the engraved plate (a slightly darker recessed panel)
  rr(g, 60, 70, W - 60, 520, 60); g.fillStyle = "rgba(120,70,10,0.16)"; g.fill(); g.lineWidth = 10; g.strokeStyle = "rgba(110,64,10,0.55)"; g.stroke();
  g.save(); g.font = `900 400px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  const s = `${ALARM_C}°C`, x = W / 2, y = 300, mw = W - 170;
  g.fillStyle = "rgba(255,250,220,0.85)"; g.fillText(s, x + 8, y + 10, mw);          // the emboss lip (light, lower-right)
  g.fillStyle = "#3a1e06"; g.fillText(s, x, y, mw);                                 // the engraving (deep, dark)
  g.restore();
  // the keyhole: a dark round + slot in a chrome escutcheon
  g.fillStyle = "#e8eaf0"; g.beginPath(); g.ellipse(W / 2, 680, 120, 130, 0, 0, TAU); g.fill(); g.lineWidth = 12; g.strokeStyle = "#8a7a5a"; g.stroke();
  g.fillStyle = "#1a1014"; g.beginPath(); g.arc(W / 2, 648, 40, 0, TAU); g.fill(); g.beginPath(); g.moveTo(W / 2 - 22, 660); g.lineTo(W / 2 + 22, 660); g.lineTo(W / 2 + 34, 760); g.lineTo(W / 2 - 34, 760); g.closePath(); g.fill();
  // a dark ink outline round the whole face
  g.lineWidth = 22; g.strokeStyle = INK; rr(g, 11, 11, W - 11, H - 11, 90); g.stroke();
}));
/** the little dial face: cream, a green "cool" arc -> a red "hot" arc, ticks, a flame pip at the red end (no words) */
export const DIAL_A0 = -2.3, DIAL_A1 = 2.3;
const dialTex = () => clampT(ctex("ch_alarmdial", 512, 512, (g) => {
  const c = 256, R = 236;
  g.fillStyle = "#fff8e8"; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  const arc = (a0: number, a1: number, col: string) => { g.strokeStyle = col; g.lineWidth = 46; g.beginPath(); g.arc(c, c, R - 58, a0 - Math.PI / 2, a1 - Math.PI / 2); g.stroke(); };
  arc(DIAL_A0, 0.6, "#5ad06a"); arc(0.6, DIAL_A1, "#ff2a1a");
  for (let k = 0; k <= 10; k++) { const a = DIAL_A0 + (DIAL_A1 - DIAL_A0) * (k / 10) - Math.PI / 2; g.strokeStyle = INK; g.lineWidth = k % 5 ? 8 : 14; g.beginPath(); g.moveTo(c + Math.cos(a) * (R - 18), c + Math.sin(a) * (R - 18)); g.lineTo(c + Math.cos(a) * (R - 92), c + Math.sin(a) * (R - 92)); g.stroke(); }
  // a flame pip at the hot end, a snowflake-ish dot at the cool end
  const fa = DIAL_A1 - Math.PI / 2 + 0.05, fx = c + Math.cos(fa) * (R - 150), fy = c + Math.sin(fa) * (R - 150);
  g.fillStyle = "#ff6a1a"; g.beginPath(); g.moveTo(fx, fy - 46); g.quadraticCurveTo(fx + 40, fy + 10, fx, fy + 34); g.quadraticCurveTo(fx - 40, fy + 10, fx, fy - 46); g.fill();
  g.fillStyle = "#3a9ad8"; g.beginPath(); g.arc(c + Math.cos(DIAL_A0 - Math.PI / 2) * (R - 150), c + Math.sin(DIAL_A0 - Math.PI / 2) * (R - 150), 22, 0, TAU); g.fill();
  g.lineWidth = 16; g.strokeStyle = INK; g.beginPath(); g.arc(c, c, R, 0, TAU); g.stroke();
}));
/** hazard stripes (tiling) */
export const hazardTex = () => { const t = ctex("ch_hazard", 256, 256, (g) => {
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#1d1a20"; for (let k = -4; k < 12; k++) { const c = k * 64; g.beginPath(); g.moveTo(c, 0); g.lineTo(c + 32, 0); g.lineTo(c + 32 - 256, 256); g.lineTo(c - 256, 256); g.closePath(); g.fill(); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

// ---------------- geometry ----------------
/** the lamp dome: a front hemisphere (pole +z), depth-squashed, planar UV (seen from the front = the flat lamp drawing) */
export const domeGeo = (r: number, depth: number) => {
  const g = new THREE.SphereGeometry(r, 72, 24, 0, TAU, 0, Math.PI / 2);
  g.rotateX(Math.PI / 2); g.scale(1, 1, depth / r);
  const P = g.getAttribute("position"), U = g.getAttribute("uv");
  for (let i = 0; i < P.count; i++) U.setXY(i, 0.5 + P.getX(i) / (2 * r), 0.5 + P.getY(i) / (2 * r));
  U.needsUpdate = true; g.computeVertexNormals(); return g;
};
/** a bulging ring r0..r1 facing +z with planar UV mapped so radius R0 sits at the canvas edge / (k) */
export const rimGeo = (r0: number, r1: number, bulge: number, uvR: number, na = 128, nr = 6) => {
  const P: number[] = [], U: number[] = [], I: number[] = [];
  for (let i = 0; i <= nr; i++) {
    const u = i / nr, r = r0 + (r1 - r0) * u, z = bulge * Math.sin(Math.PI * Math.min(1, u * 1.1)) + 0.002;
    for (let j = 0; j <= na; j++) { const a = (j / na) * TAU, x = Math.cos(a) * r, y = Math.sin(a) * r; P.push(x, y, z); U.push(0.5 + x / (2 * uvR), 0.5 + y / (2 * uvR)); }
  }
  for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + 1, c = a + na + 1, d = c + 1; I.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
/** the padlock shackle: an arch (half torus) with two legs, built about its LEFT leg (the hinge) at x 0 */
const shackleGeo = () => {
  const arc = new THREE.TorusGeometry(SHK_R, SHK_T, 12, 28, Math.PI); arc.translate(SHK_R, 0, 0);
  const legL = new THREE.CylinderGeometry(SHK_T, SHK_T, 0.07, 12); legL.translate(0, -0.035, 0);
  const legR = new THREE.CylinderGeometry(SHK_T, SHK_T, 0.07, 12); legR.translate(2 * SHK_R, -0.035, 0);
  return [arc, legL, legR];
};

export type AlarmBox = { root: THREE.Group; lampMat: THREE.MeshBasicMaterial; shackle: THREE.Group; needle: THREE.Group; lockGrp: THREE.Group };
/** build one alarm box (local frame, scale 1 = hero). The lamp material's map is set by the caller. */
export const buildAlarmBox = (hero: boolean): AlarmBox => {
  const root = new THREE.Group(), B = new Batch(0.2);
  const cream = "#e2d6b8", creamDk = "#c8b896";
  // feet (stubby, rounded, sunk 2 cm into the tongue)
  for (const sx of [-1, 1]) B.add(sph(0.085, sx * 0.17, 0.045, 0.03, 1.05, 0.75, 1.5, 18), creamDk, "gloss");
  // the body
  B.add(rbox(BODY_W, BODY_Y1 - BODY_Y0, BODY_D, 0.075, 4).translate(0, (BODY_Y0 + BODY_Y1) / 2, 0), cream, "paint");
  // a darker plinth band + a top cap band (enamel trim)
  B.add(rbox(BODY_W + 0.012, 0.05, BODY_D + 0.012, 0.024, 3).translate(0, BODY_Y0 + 0.02, 0), "#c43a2a", "gloss");
  B.add(rbox(BODY_W + 0.012, 0.04, BODY_D + 0.012, 0.02, 3).translate(0, BODY_Y1 - 0.025, 0), "#c43a2a", "gloss");
  // the door panel round the lock (raised 1.2 cm)
  B.add(rbox(0.38, 0.34, 0.024, 0.04, 3).translate(0, LOCK_C[1] + 0.005, FRONT), "#efe4c8", "paint");
  // corner rivets
  for (const [x, y] of [[-0.215, 0.165], [0.215, 0.165], [-0.215, 0.565], [0.215, 0.565]]) B.add(sph(0.014, x, y, FRONT + 0.006, 1, 1, 0.6, 10), "#cfd4de", "chrome");
  // the speaker grille: a chrome bezel + dark slots
  B.add(cylZ(GRILLE_R + 0.012, 0.012, GRILLE_C[0], GRILLE_C[1], FRONT + 0.004, 32), "#cfd4de", "chrome");
  B.add(cylZ(GRILLE_R, 0.012, GRILLE_C[0], GRILLE_C[1], FRONT + 0.006, 32), "#2a2228", "matte");
  for (let k = -2; k <= 2; k++) { const y = GRILLE_C[1] + k * 0.022, w = 2 * Math.sqrt(Math.max(0, GRILLE_R * GRILLE_R - (k * 0.022) ** 2)) * 0.9; B.add(boxG(w, 0.009, 0.01, GRILLE_C[0], y, FRONT + 0.013), "#cfd4de", "chrome"); }
  // the dial window bezel
  B.add(new THREE.TorusGeometry(DIAL_R + 0.006, 0.011, 10, 40).translate(DIAL_C[0], DIAL_C[1], FRONT + 0.008), "#cfd4de", "chrome");
  // the hasp: a chrome plate + a staple eye above the lock (the shackle runs through it)
  B.add(rbox(0.07, 0.09, 0.012, 0.01, 2).translate(0, LOCK_C[1] + LOCK_H / 2 + 0.06, FRONT + 0.008), "#cfd4de", "chrome");
  // the neck + the lamp housing (a drum along z) on top
  B.add(cylY(0.07, 0.07, 0, BODY_Y1 + 0.03, -0.04, 24), "#8a8290", "chrome");
  B.add(cylZ(LAMP_R * RIM_K + 0.012, 0.13, 0, LAMP_Y, LAMP_Z0 - 0.065, 64), "#3a3440", "gloss");
  B.build(root);
  // hazard band on the front (below the door panel)
  const hz = hazardTex().clone(); hz.needsUpdate = true; hz.repeat.set(1.6, 0.25); hz.wrapS = hz.wrapT = THREE.RepeatWrapping;
  const band = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.06), tmat(hz, "matte", 0.3)); band.position.set(0, 0.2, FRONT + 0.002); root.add(band);
  // the dial face + needle
  const df = new THREE.Mesh(new THREE.CircleGeometry(DIAL_R, 40), tmat(dialTex(), "matte", 0.35)); df.position.set(DIAL_C[0], DIAL_C[1], FRONT + 0.003); root.add(df);
  const Bn = new Batch(0.3); Bn.add(boxG(0.006, DIAL_R * 0.85, 0.004, 0, DIAL_R * 0.38, 0), "#e8242c", "gloss"); Bn.add(sph(0.009, 0, 0, 0.002, 1, 1, 0.5, 10), INK, "gloss");
  const needle = new THREE.Group(); Bn.build(needle); needle.position.set(DIAL_C[0], DIAL_C[1], FRONT + 0.008); root.add(needle);
  // the padlock: brass body (rounded), its engraved face, the shackle (pivots about its left leg)
  const lockGrp = new THREE.Group(); lockGrp.position.set(LOCK_C[0], LOCK_C[1], LOCK_C[2]); root.add(lockGrp);
  const Bl = new Batch(0.36);
  Bl.add(rbox(LOCK_W, LOCK_H, LOCK_D, 0.035, 4), ALARM_PAL.brass, "brass");
  Bl.build(lockGrp);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(LOCK_W - 0.012, LOCK_H - 0.012), tmat(lockTex(), "matte", 0.3)); face.position.z = LOCK_D / 2 + 0.0015; lockGrp.add(face);
  const shackle = new THREE.Group(), Bs = new Batch(0.4);
  for (const g of shackleGeo()) Bs.add(g, "#dfe4ee", "chrome");
  Bs.build(shackle);
  shackle.position.set(-SHK_R, LOCK_H / 2 + 0.03, 0); lockGrp.add(shackle);
  // the lamp: the rim ring (the drawing's chrome rim) + the glass dome (the state picture)
  const rim = new THREE.Mesh(rimGeo(LAMP_R * 0.995, LAMP_R * RIM_K, 0.012, LAMP_R * (RIM_K + 0.04)), tmat(rimTex(), "gloss", 0.45));
  rim.position.set(0, LAMP_Y, LAMP_Z0); root.add(rim);
  const lampMat = new THREE.MeshBasicMaterial({ toneMapped: false, fog: false });
  const dome = new THREE.Mesh(domeGeo(LAMP_R, 0.075), lampMat); dome.position.set(0, LAMP_Y, LAMP_Z0); root.add(dome);
  // a soft glass sheen over the dome (NOINK: no ink line through the glass)
  if (hero) {
    const sh = new THREE.Mesh(domeGeo(LAMP_R * 1.003, 0.077), new THREE.MeshBasicMaterial({ map: sheenTex(), transparent: true, depthWrite: false, toneMapped: false, fog: false }));
    sh.position.copy(dome.position); sh.layers.set(NOINK); sh.renderOrder = 3; root.add(sh);
  }
  root.traverse((o) => { o.frustumCulled = false; if ((o as THREE.Mesh).isMesh) { (o as THREE.Mesh).castShadow = true; (o as THREE.Mesh).receiveShadow = true; } });
  dome.castShadow = false;
  return { root, lampMat, shackle, needle, lockGrp };
};
const sheenTex = () => clampT(ctex("ch_lampsheen", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,255,255,0.28)"; g.beginPath(); g.ellipse(92, 76, 46, 20, -0.6, 0, TAU); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.arc(128, 128, 112, Math.PI * 1.1, Math.PI * 1.38); g.stroke();
}));
/** the hero lamp's crisp state picture */
export class HeroLamp {
  dyn = new Dyn(2048, 2048);
  set(on: number, red: number, spin: number) {
    const q = (v: number, n: number) => Math.round(v * n) / n;
    const st = { o: q(on, 20), r: q(red, 30), s: red > 0.001 ? q(spin, 200) : 0 };
    this.dyn.set(JSON.stringify(st), (g) => drawLampState(g, 2048, st.o, st.r, st.s));
  }
}
/** the shackle + needle pose for a click value: tau = seconds since the CLICK (187) */
export const posePadlock = (A: AlarmBox, tau: number, spr: (t: number, z?: number, w?: number) => number) => {
  const rise = tau > 0 ? 0.055 * spr(tau, 7, 30) : 0, swing = tau > 0.04 ? -2.75 * spr(tau - 0.04, 6, 18) : 0;
  A.shackle.position.y = LOCK_H / 2 + 0.03 + rise; A.shackle.rotation.y = swing;
  A.needle.rotation.z = -(DIAL_A0 + 0.35 + (tau > 0 ? (DIAL_A1 - 0.3 - DIAL_A0 - 0.35) * spr(tau, 5, 24) : 0));
};
