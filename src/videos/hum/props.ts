// OWNER: agent b (interior / props). The PROPS of "Nose Hum" (pure functions of (id, t); world coordinates; frustumCulled = false):
//   HOME (1-3, 8, 9):
//     THE HERO CLOTHES-PEG (pegSt / pegPose; props_peg PegRig, 0.18 m: two pale-wood jaws, a steel spring coil, ink): at frame 0 it clips
//       THE TOWEL's corner on the line at PEG_HOME_L (tips down, upright); it JIGGLES (14-20: anticipation, growing), LAUNCHES (20) and
//       flies an arc, tumbling two turns (20-32), its jaws OPEN (24-28, held), SNAPS onto BEAN's nose (32: the tips EXACTLY at beanNose,
//       the peg sticking up-forward out of his face, the jaws biting across his nose; a ringing jaw shudder after the snap), rides his nose
//       (32-77) as he turns to the lens, is PLUCKED (77-80: pulled off forward, the jaws squeezed open by his fingers at pegSt().grip),
//       FLICKED (80-92: two tumbling turns back in an arc, jaws opening to receive the line 86-91) and CLIPS the line again (92: a damped
//       rock): from 92 to 935 it is exactly where it was at frame 0 (THE LOOP).
//     THE TOWEL: a striped teal beach towel (a 14 x 18 cloth grid) pinned by the hero peg (left) + a plain dressing peg (right); a gentle
//       breeze sway (periods 78 + 36: they divide 936); while the hero peg is away its left corner DROPS and swings from the right peg
//       (21-86, a damped pendulum), and is scooped back up by the landing peg (86-92).
//     dressing: a watering can, a little stool with a potted cactus WEARING a spare peg (a background gag), a pair of fluffy slippers.
//   HEAD (4-7):
//     THE NOSE STUDIO kit: THE MEGAPHONE (a brass horn on a stand, its bell at MEGA_AT aimed down into a brass speaking tube through the
//       floor to the nostrils: the nose's voice), a little mixing desk with knobs + faders (no words), a vintage desk MIC, spare headphones
//       on a hook, THE SHUTTER CORD (a red-and-white rope from a ceiling pulley over to the shutters' latch, its wooden pull-handle at
//       cordAt().handle: the rope's stripes run through the pulley on the yank), THE "ON AIR" LAMP (ONAIR_AT: a red box lamp, "ON AIR" in
//       white, inked; unlit dull -> lit HDR red on turnAt.onAir).
//     the voice-box stage kit (a little mic stand beside the singer + a brass footlight), a welcome mat (no words) on the ledge under the
//     nostrils, a coat hook in the nose corridor with a spare striped scarf (a background gag for the cold).
//   OVERLAYS (screen space, Hum.tsx composes them): ov_prompt.tsx + ov_bubble.tsx.
import * as THREE from "three";
import {
  SHOTS, HOME, HEAD, V3, Place, FPS, PEG_HOME_L, MEGA_L, STUDIO_L, VOX_L, NOSTRIL_L, GERM_LEDGE_Y, HM_PAL, homeAt, turnAt,
  beanNose, inHome, smooth, clamp01,
} from "./story";
import { Batch, cylY, cylZ, boxG, sph, tmat } from "./body_mat";
import { rbox, rodGeo, spr } from "./body_kit";
import { ctex } from "../bridge/paint";
import { PegRig, PEG_PIVOT } from "./props_peg";
import { SHUTTER_RAIL_Y, SHUTTER_WIN } from "./sets_layout";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const INK = "#241726";

// ---------------- THE HERO PEG ----------------
/** the hero peg's length (m) */
export const PEG_LEN = 0.22;
/** the jaws' pose while biting his nose (rad, each jaw) */
const NOSE_BITE = 0.1;
export const PEG_AT: V3 = at(HOME, ...PEG_HOME_L);
const UP = V(0, 1, 0);
const basis = (ax: THREE.Vector3, ay: THREE.Vector3) => {
  const x = ax.clone().normalize(), z = new THREE.Vector3().crossVectors(x, ay).normalize(), y = new THREE.Vector3().crossVectors(z, x);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
};
/** on the line: the axis UP (tips down on the line), the jaws front / back (z), the spring along the line (x) */
const Q_HOME = basis(V(0, 1, 0), V(0, 0, 1));
/** on his nose: the axis up-forward out of his face (40 deg above his facing direction), the jaws left / right of his nose */
const qNose = (phi: number) => {
  const d = V(Math.cos(phi), 0, Math.sin(phi));
  return basis(d.clone().multiplyScalar(Math.cos(0.7)).addScaledVector(UP, Math.sin(0.7)), new THREE.Vector3().crossVectors(UP, d));
};
/** his facing angle on the balcony (0 = 3/4 profile facing +x, PI/2 = the lens) */
const facePhi = (id: number, t: number) => (Math.PI / 2) * (inHome(id) ? homeAt(id, t).turn : 1);
const spin = (axis: THREE.Vector3, a: number) => new THREE.Quaternion().setFromAxisAngle(axis.clone().normalize(), a);
/** the full pose of the hero peg: P = the jaw tips' centre (world), q = orientation (local +x = the axis tips -> tail), open (0..1),
 *  bite (rad: something held in the jaws), phase flags */
export const pegPose = (id: number, t: number): { P: V3; q: THREE.Quaternion; open: number; bite: number; home: number; onNose: number } => {
  const f = t * FPS;
  const home = { P: PEG_AT, q: Q_HOME.clone(), open: 0, bite: 0.04, home: 1, onNose: 0 };
  if (!inHome(id) || f < 14) return home;
  if (f < 20) { // the JIGGLE: a growing rock about the line (anticipation)
    const a = (0.05 + 0.13 * ((f - 14) / 6)) * Math.sin((Math.PI * 2 * (f - 14)) / 4);
    return { ...home, q: Q_HOME.clone().multiply(spin(V(0, 0, 1), a)), open: 0.08 * Math.abs(Math.sin((Math.PI * (f - 14)) / 2)) };
  }
  const nose = beanNose(id, t);
  if (f < 32) { // THE FLIGHT: an arc + two tumbling turns, the jaws open 24-28
    const u = homeAt(id, t).pegFly, P = lerp3(PEG_AT, nose, u);
    P[1] += 0.32 * Math.sin(Math.PI * u);
    const d = V(nose[0] - PEG_AT[0], nose[1] - PEG_AT[1], nose[2] - PEG_AT[2]), n = new THREE.Vector3().crossVectors(d, UP);
    const q = spin(n, -4 * Math.PI * u).multiply(Q_HOME.clone().slerp(qNose(facePhi(id, t)), u));
    return { P, q, open: smooth((f - 24) / 4), bite: 0.04, home: 0, onNose: 0 };
  }
  if (f < 77) { // ON HIS NOSE: a ringing shudder after the SNAP
    const ring = f < 44 ? 0.3 * Math.exp(-(f - 32) / 3) * Math.cos((f - 32) * 1.9) : 0;
    return { P: nose, q: qNose(facePhi(id, t)), open: ring, bite: NOSE_BITE, home: 0, onNose: 1 };
  }
  const phi = facePhi(id, t), d = V(Math.cos(phi), 0, Math.sin(phi));
  const pull = (k: number): V3 => [nose[0] + d.x * 0.13 * k + 0.06 * k, nose[1] + 0.05 * k, nose[2] + d.z * 0.13 * k];
  const qP = (k: number) => qNose(phi).multiply(spin(V(0, 0, 1), -0.35 * k));
  if (f < 80) { const k = smooth((f - 77) / 3); return { P: pull(k), q: qP(k), open: 0.55 * k, bite: NOSE_BITE * (1 - k), home: 0, onNose: 0 }; }
  if (f < 92) { // THE FLICK back to the line: fast out, a soft landing, two tumbling turns
    const x = (f - 80) / 12, u = 1 - Math.pow(1 - x, 2.2), A = pull(1), P = lerp3(A, PEG_AT, u);
    P[1] += 0.36 * Math.sin(Math.PI * u);
    const dd = V(PEG_AT[0] - A[0], PEG_AT[1] - A[1], PEG_AT[2] - A[2]), n = new THREE.Vector3().crossVectors(dd, UP);
    const q = spin(n, 4 * Math.PI * u).multiply(qP(1).slerp(Q_HOME, u));
    return { P, q, open: 0.55 + 0.45 * smooth((f - 85) / 3), bite: 0.0, home: 0, onNose: 0 };
  }
  // CLIPPED back on the line (92): a damped rock
  const a = f < 118 ? 0.32 * Math.exp(-(f - 92) / 4) * Math.sin((f - 92) * 1.5) : 0;
  return { ...home, q: Q_HOME.clone().multiply(spin(V(0, 0, 1), a)) };
};
/** THE HERO PEG (balcony): P = the centre of its JAW TIPS (world: on the line at PEG_HOME_L, or on BEAN's nose = beanNose), spin (rad,
 *  its tumble in flight), open (0..1 jaws), home (1 = clipped on the line), onNose (1 = on his nose), grip (world: its SPRING, where
 *  BEAN's fingers hold it at the pluck), on (drawn). THE LOOP: frame 0 == 92..935 (clipped on the line). */
export const pegSt = (id: number, t: number): { P: V3; spin: number; open: number; home: number; onNose: number; grip: V3; on: boolean } => {
  const S = pegPose(id, t), g = V(PEG_PIVOT * PEG_LEN, 0, 0).applyQuaternion(S.q), f = t * FPS;
  const spinA = inHome(id) && f >= 20 && f < 32 ? -4 * Math.PI * homeAt(id, t).pegFly : inHome(id) && f >= 80 && f < 92 ? 4 * Math.PI * (1 - Math.pow(1 - (f - 80) / 12, 2.2)) : 0;
  return { P: S.P, spin: spinA, open: clamp01(S.open), home: S.home, onNose: S.onNose, grip: [S.P[0] + g.x, S.P[1] + g.y, S.P[2] + g.z], on: true };
};

// ---------------- THE TOWEL ----------------
const TW = 0.56, TH = 0.7, TNX = 14, TNY = 18;
const TOWEL_X0 = PEG_AT[0] - 0.03, TOWEL_Y = PEG_AT[1] + 0.03, TOWEL_Z = PEG_AT[2] + 0.012;
/** the towel's left-corner droop (rad about the right peg) while the hero peg is away */
const droopAt = (id: number, t: number) => {
  const f = t * FPS;
  if (!inHome(id) || f < 21 || f >= 92) return 0;
  const a = 0.9 * spr((f - 21) / 30, 3.2, 9);
  return f < 86 ? a : a * (1 - smooth((f - 86) / 6));
};
const towelTex = () => ctex("hm_towel", 512, 512, (g) => {
  g.fillStyle = HM_PAL.towel; g.fillRect(0, 0, 512, 512);
  const S: [number, number, string][] = [[40, 26, "#fff6e8"], [78, 12, "#ff8a6a"], [430, 26, "#fff6e8"], [470, 12, "#ff8a6a"], [250, 14, "#fff6e8"]];
  for (const [y, h, c] of S) { g.fillStyle = c; g.fillRect(0, y, 512, h); }
  for (let y = 4; y < 512; y += 8) for (let x = (y / 8) % 2 ? 4 : 0; x < 512; x += 8) { g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(x, y, 3, 3); }
  g.fillStyle = "rgba(36,23,38,0.25)"; for (let x = 0; x < 512; x += 16) g.fillRect(x, 504, 8, 8); // the fringe
});

// ---------------- THE STUDIO (head) ----------------
/** THE SHUTTER CORD's pull-handle (world, the nose studio) at (id, t): the nose bean's hand is drawn ON it 538-546 */
export const CORD_AT: V3 = at(HEAD, 1.97, 3.9, -1.08);   // hangs from the shutter rail (SHUTTER_RAIL_Y) in front of the right window
export const cordAt = (id: number, t: number): { handle: V3 } => ({ handle: at(CORD_AT, 0, -0.25 * Math.max(0, turnAt(id, t).yank), 0) });
/** THE MEGAPHONE's mouth (world) + THE ON AIR lamp (world centre, lit 0..1) */
export const MEGA_AT: V3 = at(HEAD, ...MEGA_L);
export const ONAIR_AT: V3 = at(HEAD, 1.67, 4.32, -1.12);   // above the shutter rail, clear of both windows
export const onAirAt = (id: number, t: number) => ({ c: ONAIR_AT, lit: turnAt(id, t).onAir });
const ONAIR_W = 0.5, ONAIR_H = 0.184;
const onAirTex = () => {
  const t = ctex("hm_onair", 1024, 376, (g) => {
    const w = 1024, h = 376;
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#ff5a5a"); gr.addColorStop(0.5, "#ff2a3a"); gr.addColorStop(1, "#c8142a");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = INK; g.lineWidth = 22; g.strokeRect(11, 11, w - 22, h - 22);
    g.strokeStyle = "rgba(255,220,220,0.55)"; g.lineWidth = 6; g.strokeRect(34, 34, w - 68, h - 68);
    g.font = "900 250px 'Inter Display', 'Inter', 'DejaVu Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.lineJoin = "round"; g.lineWidth = 26; g.strokeStyle = INK; g.strokeText("ON AIR", w / 2, h / 2 + 12);
    g.fillStyle = "#ffffff"; g.fillText("ON AIR", w / 2, h / 2 + 12);
    g.fillStyle = "rgba(255,255,255,0.16)"; g.beginPath(); g.ellipse(w * 0.3, h * 0.2, w * 0.28, h * 0.1, -0.08, 0, Math.PI * 2); g.fill();
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
};
const ropeTex = () => {
  const t = ctex("hm_rope", 64, 256, (g) => {
    g.fillStyle = "#fff4e8"; g.fillRect(0, 0, 64, 256);
    g.fillStyle = "#e0303a";
    for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, k * 64); g.lineTo(64, k * 64 + 32); g.lineTo(64, k * 64 + 64); g.lineTo(0, k * 64 + 32); g.closePath(); g.fill(); }
    g.strokeStyle = "rgba(36,23,38,0.25)"; g.lineWidth = 2; for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(0, k * 32); g.lineTo(64, k * 32 + 32); g.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
};
const matTex = () => ctex("hm_welcomemat", 256, 192, (g) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 256, 192);
  for (let y = 0; y < 192; y += 6) { g.fillStyle = y % 12 ? "rgba(120,70,30,0.18)" : "rgba(255,230,180,0.18)"; g.fillRect(0, y, 256, 3); }
  g.strokeStyle = "#8a3a2a"; g.lineWidth = 14; g.strokeRect(16, 16, 224, 160);
  g.fillStyle = "#e0404a"; g.beginPath(); g.moveTo(128, 120); g.bezierCurveTo(90, 92, 98, 62, 128, 78); g.bezierCurveTo(158, 62, 166, 92, 128, 120); g.fill();
  g.fillStyle = "#8a3a2a"; for (const x of [62, 194]) { g.beginPath(); g.arc(x, 96, 10, 0, Math.PI * 2); g.fill(); }
});
const scarfTex = () => {
  const t = ctex("hm_scarf", 128, 512, (g) => {
    for (let y = 0; y < 512; y += 32) { g.fillStyle = (y / 32) % 2 ? "#fff4e8" : "#e0404a"; g.fillRect(0, y, 128, 32); }
    for (let y = 0; y < 512; y += 8) for (let x = 0; x < 128; x += 12) { g.fillStyle = "rgba(36,23,38,0.1)"; g.fillRect(x + ((y / 8) % 2) * 6, y, 5, 4); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), head: new THREE.Group() };
  private peg = new PegRig(PEG_LEN, 0.14);
  private towel: THREE.Mesh; private tBase: Float32Array;
  private rope: THREE.Mesh; private ropeT: THREE.Texture; private handle = new THREE.Group();
  private lamp: THREE.MeshBasicMaterial;
  private pulley: V3;
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    // ================= THE BALCONY =================
    G.home.add(this.peg.root);
    // THE TOWEL (a cloth grid; vertices rewritten per frame)
    const tg = new THREE.PlaneGeometry(TW, TH, TNX, TNY); tg.translate(TW / 2, -TH / 2, 0);
    this.tBase = (tg.attributes.position.array as Float32Array).slice();
    this.towel = new THREE.Mesh(tg, tmat(towelTex(), "matte", 0.1, { side: THREE.DoubleSide })); this.towel.castShadow = true; this.towel.receiveShadow = true;
    this.towel.position.set(TOWEL_X0, TOWEL_Y, TOWEL_Z); G.home.add(this.towel);
    // the plain dressing peg pinning the towel's right corner
    const p2 = new PegRig(PEG_LEN, 0.14); p2.set(0, 0.04); p2.root.position.set(TOWEL_X0 + TW - 0.03, PEG_AT[1], PEG_AT[2]); p2.root.quaternion.copy(Q_HOME); G.home.add(p2.root);
    // dressing: a watering can (left, by the rail), a stool + a potted cactus WEARING a spare peg (right, under the line), slippers
    const D = new Batch(0.18);
    const wx = HOME[0] - 0.68, wz = HOME[2] - 0.62;
    D.add(cylY(0.1, 0.2, wx, 0.1, wz, 22, 0.09), "#5aa88a", "gloss");
    D.add(cylY(0.092, 0.012, wx, 0.205, wz, 22), "#3a8a6a", "paint");
    D.add(rodGeo(V(wx + 0.07, 0.07, wz), V(wx + 0.24, 0.26, wz), 0.018, 10, 0.012), "#5aa88a", "gloss");
    D.add(cylY(0.03, 0.03, 0, 0, 0, 12, 0.036).rotateZ(-0.7).translate(wx + 0.25, 0.27, wz), "#3a8a6a", "paint");
    D.add(new THREE.TorusGeometry(0.075, 0.013, 8, 20, Math.PI).translate(wx - 0.02, 0.2, wz), "#3a8a6a", "paint");
    const sx = HOME[0] + 1.42, sz = HOME[2] - 0.42;
    D.add(cylY(0.17, 0.04, sx, 0.4, sz, 24), "#e08a4a", "paint");
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.4; D.add(rodGeo(V(sx + 0.12 * Math.cos(a), 0.39, sz + 0.12 * Math.sin(a)), V(sx + 0.16 * Math.cos(a), 0.0, sz + 0.16 * Math.sin(a)), 0.016, 8), "#c86a3a", "paint"); }
    D.add(cylY(0.07, 0.1, sx, 0.47, sz, 18, 0.055), "#c8603a", "paint");
    D.add(cylY(0.075, 0.018, sx, 0.52, sz, 18), "#d87048", "paint");
    D.add(sph(0.045, sx, 0.6, sz, 0.85, 1.6, 0.85, 14), "#3aa05a", "paint");
    D.add(sph(0.022, sx + 0.05, 0.62, sz, 1, 1.5, 1, 10), "#3aa05a", "paint");
    D.add(rodGeo(V(sx + 0.035, 0.585, sz), V(sx + 0.058, 0.6, sz), 0.016, 8), "#3aa05a", "paint");
    D.add(sph(0.012, sx, 0.675, sz, 1, 1, 1, 8), "#ff6a8a", "paint");
    for (const dx of [-0.06, 0.06]) { // fluffy slippers (pink, pom-poms)
      const x = HOME[0] - 0.52 + dx, z = HOME[2] + 0.12 + (dx > 0 ? 0.03 : 0);
      D.add(sph(0.05, x, 0.03, z, 0.9, 0.55, 2.0, 14), "#ff9ab8", "matte");
      D.add(sph(0.022, x, 0.07, z + 0.06, 1, 1, 1, 10), "#fff4f8", "matte");
    }
    D.build(G.home);
    const p3 = new PegRig(0.11, 0.14); p3.set(0, 0.12);                                     // the spare peg biting the cactus's arm
    p3.root.position.set(sx + 0.062, 0.6, sz); p3.root.quaternion.copy(basis(V(0.55, 0.85, 0.2), V(0, 0, 1))); G.home.add(p3.root);
    // ================= THE HEAD: the studio kit =================
    const H = new Batch(0.3), Hb = new Batch(0.3);
    const BR = HM_PAL.brass, WOOD = "#b8844a", WOOD_DK = "#8a5a2a";
    // THE MEGAPHONE: mouthpiece up-left by the nose bean's mouth, the bell at MEGA_AT aimed down into the speaking tube
    const mA = V(...at(MEGA_AT, -0.15, 0.2, 0.06)), mB = V(...MEGA_AT), axis = mB.clone().sub(mA), L = axis.length();
    const prof: THREE.Vector2[] = [];
    for (let i = 0; i <= 16; i++) { const u = i / 16; prof.push(new THREE.Vector2(0.026 + 0.085 * Math.pow(u, 2.2), u * L)); }
    const qa = new THREE.Quaternion().setFromUnitVectors(UP, axis.clone().normalize());
    const horn = new THREE.LatheGeometry(prof, 28); horn.applyQuaternion(qa); horn.translate(mA.x, mA.y, mA.z);
    Hb.add(horn, BR, "brass", THREE.DoubleSide);
    const rim = new THREE.TorusGeometry(0.111, 0.012, 8, 28).rotateX(Math.PI / 2); rim.applyQuaternion(qa); rim.translate(mB.x, mB.y, mB.z);
    H.add(rim, "#b8862a", "brass");
    H.add(sph(0.03, mA.x, mA.y, mA.z, 1, 1, 1, 12), "#3a2a30", "rubber");                       // the mouthpiece
    const tube = V(...at(HEAD, NOSTRIL_L[0] - 0.08, STUDIO_L[1], NOSTRIL_L[2]));
    H.add(cylY(0.075, 0.05, tube.x, tube.y + 0.012, tube.z, 22), "#b8862a", "brass");           // the speaking tube's floor flange
    H.add(cylY(0.05, 0.08, tube.x, tube.y - 0.02, tube.z, 18), BR, "brass");                    // a short stub (the long tube down to the nostrils inked across the match cut's nostrils, QA A2)
    H.add(rodGeo(V(mA.x + 0.05, STUDIO_L[1], mA.z - 0.05), V(mA.x + 0.08, mA.y - 0.08, mA.z - 0.03), 0.012, 8), "#5a4a50", "chrome"); // its stand
    H.add(cylY(0.06, 0.02, mA.x + 0.05, STUDIO_L[1] + 0.01, mA.z - 0.05, 16), "#3a2a30", "paint");
    // the mixing desk (back of the studio) + knobs + faders + a vintage desk mic (no words)
    const S0 = at(HEAD, ...STUDIO_L), dx = S0[0] + 0.18, dz = S0[2] - 0.42, dy = S0[1];
    H.add(rbox(0.38, 0.2, 0.24, 0.02).translate(dx, dy + 0.1, dz), WOOD, "paint");
    H.add(rbox(0.36, 0.03, 0.2, 0.01).rotateX(0.35).translate(dx, dy + 0.215, dz + 0.01), "#3a3448", "paint");
    for (let i = 0; i < 5; i++) {
      H.add(cylY(0.012, 0.02, dx - 0.13 + i * 0.065, dy + 0.24, dz - 0.03, 10), ["#ff5a5a", "#ffd84a", "#5ab8ff", "#5ad06a", "#ff9ab0"][i], "gloss");
      H.add(boxG(0.014, 0.012, 0.05, dx - 0.13 + i * 0.065, dy + 0.215, dz + 0.05), "#f4ece0", "paint");
    }
    H.add(rodGeo(V(dx - 0.1, dy + 0.2, dz - 0.05), V(dx - 0.12, dy + 0.36, dz + 0.02), 0.008, 8), "#5a4a50", "chrome");
    H.add(rbox(0.06, 0.09, 0.05, 0.02).translate(dx - 0.12, dy + 0.4, dz + 0.03), "#c8ccd8", "chrome");
    for (let i = 0; i < 4; i++) H.add(boxG(0.062, 0.006, 0.052, dx - 0.12, dy + 0.375 + i * 0.016, dz + 0.03), "#5a5a68", "paint");
    // spare headphones on a hook (back wall, left)
    const hx = S0[0] - 0.22, hy = S0[1] + 0.42, hz = S0[2] - 0.66;
    H.add(cylZ(0.008, 0.06, hx, hy + 0.06, hz + 0.02, 8), "#5a4a50", "chrome");
    H.add(new THREE.TorusGeometry(0.07, 0.012, 8, 20, Math.PI).translate(hx, hy - 0.01, hz + 0.05), "#3a3448", "paint");
    for (const s of [-1, 1]) H.add(sph(0.032, hx + s * 0.07, hy - 0.03, hz + 0.05, 0.6, 1, 1, 12), "#ff5a5a", "gloss");
    // THE CORD: a ceiling pulley above the handle, the upper run over to the shutters' latch (static); the hanging run = this.rope
    this.pulley = [CORD_AT[0], HEAD[1] + SHUTTER_RAIL_Y + 0.02, CORD_AT[2]];
    const latch = at(HEAD, (SHUTTER_WIN[0].x + SHUTTER_WIN[1].x) / 2, SHUTTER_RAIL_Y + 0.02, CORD_AT[2] - HEAD[2]);
    H.add(new THREE.TorusGeometry(0.04, 0.014, 8, 20).translate(this.pulley[0], this.pulley[1], this.pulley[2]), "#5a4a50", "chrome");
    H.add(cylZ(0.012, 0.05, this.pulley[0], this.pulley[1], this.pulley[2], 8), "#3a2a30", "paint");
    H.add(rodGeo(V(this.pulley[0], this.pulley[1] + 0.04, this.pulley[2]), V(this.pulley[0], this.pulley[1] + 0.12, this.pulley[2]), 0.01, 6), "#5a4a50", "chrome");
    const ropeM = tmat(ropeTex(), "paint", 0.2);
    const upr = new THREE.Mesh(rodGeo(V(this.pulley[0] - 0.04, this.pulley[1], this.pulley[2]), V(...latch), 0.012, 8), ropeM); upr.castShadow = true; G.head.add(upr);
    H.add(sph(0.025, latch[0], latch[1], latch[2], 1, 1, 1, 10), "#5a4a50", "chrome");
    this.ropeT = ropeTex().clone(); this.ropeT.wrapS = this.ropeT.wrapT = THREE.RepeatWrapping; this.ropeT.needsUpdate = true;
    this.rope = new THREE.Mesh(cylY(0.013, 1, 0, 0.5, 0, 10), tmat(this.ropeT, "paint", 0.2)); this.rope.castShadow = true; G.head.add(this.rope);
    const Hd = new Batch(0.25);                                                               // the pull-handle (a fat wooden toggle)
    const hp = ([[0.0, -0.07], [0.03, -0.065], [0.042, -0.03], [0.04, 0.02], [0.022, 0.055], [0.012, 0.07], [0.0, 0.072]] as [number, number][]).map(([r, y]) => new THREE.Vector2(r, y));
    Hd.add(new THREE.LatheGeometry(hp, 20), "#c8945a", "gloss");
    Hd.add(new THREE.TorusGeometry(0.043, 0.008, 6, 20).rotateX(Math.PI / 2).translate(0, -0.005, 0), "#e0303a", "paint");
    Hd.build(this.handle); G.head.add(this.handle);
    // THE ON AIR LAMP: a red box lamp on the studio's back wall (face = unlit MeshBasic: dull -> HDR lit)
    const O = ONAIR_AT;
    H.add(rbox(ONAIR_W + 0.06, ONAIR_H + 0.06, 0.09, 0.03).translate(O[0], O[1], O[2]), "#5a1a24", "paint");
    for (const s of [-1, 1]) H.add(rodGeo(V(O[0] + s * 0.15, O[1] + ONAIR_H / 2 + 0.03, O[2]), V(O[0] + s * 0.15, O[1] + ONAIR_H / 2 + 0.09, O[2] - 0.03), 0.008, 6), "#5a4a50", "chrome");
    this.lamp = new THREE.MeshBasicMaterial({ map: onAirTex(), color: new THREE.Color(0.1, 0.03, 0.04) });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(ONAIR_W, ONAIR_H), this.lamp); face.position.set(O[0], O[1], O[2] + 0.047); G.head.add(face);
    // the voice-box stage kit: a little mic stand beside the singer (his left side of frame, never over his face) + a brass footlight
    const Vx = HEAD[0] + VOX_L[0], Vy = HEAD[1] + VOX_L[1], Vz = HEAD[2] + VOX_L[2];
    H.add(cylY(0.05, 0.015, Vx + 0.24, Vy + 0.008, Vz + 0.12, 16), "#3a2a30", "paint");
    H.add(rodGeo(V(Vx + 0.24, Vy, Vz + 0.12), V(Vx + 0.24, Vy + 0.36, Vz + 0.12), 0.008, 8), "#5a4a50", "chrome");
    H.add(rodGeo(V(Vx + 0.24, Vy + 0.36, Vz + 0.12), V(Vx + 0.2, Vy + 0.4, Vz + 0.12), 0.007, 8), "#5a4a50", "chrome");
    H.add(sph(0.026, Vx + 0.195, Vy + 0.41, Vz + 0.12, 1, 1.3, 1, 12), "#c8ccd8", "chrome");
    const fl = Vx - 0.3;
    H.add(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(-0.6).translate(fl, Vy + 0.05, Vz + 0.16), BR, "brass");
    H.add(boxG(0.1, 0.02, 0.08, fl, Vy + 0.01, Vz + 0.16), "#3a2a30", "paint");
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 0.9) })); b.position.set(fl + 0.03, Vy + 0.05, Vz + 0.19); G.head.add(b);
    // the welcome mat on the ledge under the nostrils (outside), the coat hook + a spare striped scarf in the nose corridor
    const mat = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.3), tmat(matTex(), "matte", 0.15)); mat.rotation.x = -Math.PI / 2;
    mat.position.set(HEAD[0] + NOSTRIL_L[0] + 0.32, HEAD[1] + GERM_LEDGE_Y + 0.008, HEAD[2] + NOSTRIL_L[2] + 0.05); mat.receiveShadow = true; G.head.add(mat);
    const kx = HEAD[0] + 0.8, ky = HEAD[1] + 3.42, kz = HEAD[2] - 1.16;
    H.add(rbox(0.1, 0.05, 0.02, 0.008).translate(kx, ky + 0.02, kz), WOOD_DK, "paint");
    H.add(rodGeo(V(kx, ky, kz + 0.01), V(kx, ky - 0.005, kz + 0.07), 0.009, 8), "#b8862a", "brass");
    H.build(G.head); Hb.build(G.head);
    const sc = tmat(scarfTex(), "matte", 0.15, { side: THREE.DoubleSide });
    for (const [ox, len, lean] of [[-0.035, 0.34, 0.06], [0.04, 0.27, -0.05]] as [number, number, number][]) {
      const g = new THREE.PlaneGeometry(0.075, len, 1, 6); g.translate(0, -len / 2, 0);
      const p = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, 0.06 - 0.02 * Math.sin(-y * 9)); p.setX(i, p.getX(i) + lean * -y); }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, sc); m.position.set(kx + ox, ky - 0.005, kz); m.castShadow = true; G.head.add(m);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (id === 4 && f < 264) this.groups.head.visible = false; // the match cut (251-263) looks up through the nostrils from outside: the studio kit inked through the plate (QA A2)
    if (place === "home") {
      const S = pegPose(id, t);
      this.peg.root.position.set(...S.P); this.peg.root.quaternion.copy(S.q); this.peg.set(S.open, S.bite);
      // the towel: rest (pinned both corners) + the breeze, rotated about the right peg by the droop
      const p = this.towel.geometry.attributes.position.array as Float32Array, B = this.tBase, a = droopAt(id, t);
      const ph = (Math.PI * 2 * f) / 78, ph2 = (Math.PI * 2 * f) / 36;
      for (let i = 0; i < p.length; i += 3) {
        const x = B[i], y = B[i + 1], u = x / TW, v = -y / TH;
        let X = x, Y = y - 0.012 * Math.sin(Math.PI * u);
        if (a > 0) { // about the right pin (TW, 0); the far cloth lags a little (a gentle curve)
          const rx = X - TW, ry = Y, aa = a * Math.min(1, 0.55 + 0.6 * (1 - u));
          X = TW + rx * Math.cos(aa) - ry * Math.sin(aa); Y = rx * Math.sin(aa) + ry * Math.cos(aa);
        }
        p[i] = X; p[i + 1] = Y;
        p[i + 2] = v * (0.026 * Math.sin(ph + u * 2.2 - v * 1.4) + 0.009 * Math.sin(ph2 + u * 5.1)) + 0.03 * a * v * Math.sin(u * 3);
      }
      this.towel.geometry.attributes.position.needsUpdate = true; this.towel.geometry.computeVertexNormals();
    }
    if (place === "head") {
      const h = cordAt(id, t).handle, P = this.pulley, len = P[1] - 0.04 - (h[1] + 0.07), T = turnAt(id, t);
      this.rope.position.set(h[0], h[1] + 0.07, h[2]); this.rope.scale.set(1, Math.max(0.01, len), 1);
      this.ropeT.repeat.set(1, len * 9); this.ropeT.offset.y = -(CORD_AT[1] - h[1]) * 9;              // the stripes run through the pulley
      this.handle.position.set(...h); this.handle.rotation.z = 0.12 * Math.max(0, T.yank) * (1 - T.grin);
      const lit = onAirAt(id, t).lit;
      this.lamp.color.setRGB(0.1 + 1.7 * lit, 0.03 + 1.17 * lit, 0.04 + 1.16 * lit); // unlit: a dark red where the white letters ~ the box, "ON AIR" unreadable until THE TURN (QA B10)
    }
  }
}
