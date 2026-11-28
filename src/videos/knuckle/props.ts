// OWNER: props/fx agent. 3D props that MOVE or carry text: (shot 2) the brass PRESSURE GAUGE on its post whose needle
// plunges (with a wobble at the bottom), the RUBBER DUCK perched on the cartilage dome that skids down it on "slippery"
// (spinning) and glides out onto the pool; (shot 4) the "IT'S A BUBBLE!" birth BANNER that unrolls downward from the
// capsule roof (a real roll), the "CLOSED - BACK IN 20 MIN" SIGN lowered on two ropes from the roof with a damped
// bounce + sway, its tomato-red kitchen-TIMER on top (the shot 4 -> 5 portal: DIAL_AT; 2048 face + a 3D hand and hub so
// it stays crisp at 0.28 m) winding to 20 with a ratchet stutter, then ticking back; (shot 5) the tear-off CALENDAR
// (ONE canvas, redrawn only when the year changes), the GLASS CASE ("DO NOT CRACK") round the right hand (transparent
// NOINK panes, depthWrite off, brass edges), the two X-RAY FILMS (invisible until the lightbox flickers on); (shot 6)
// the IG NOBEL TROPHY (a generic, handmade-looking golden bent knuckle + a glass bubble on a walnut plinth) riding
// trophyAt, and the PAPER AIRPLANES (instanced, thrown from the house, they glide in and land on the deck: they stay).
// fx.ts holds the effect CARDS. Everything is a pure function of (id, t).
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { SHOTS, JOINT, STUDY, STAGE, V3, DIAL_L, BEAT, FPS, W, smooth, clamp01, jointAt, refillAt, studyAt, stageAt, yearAt } from "./story";
import { LIGHTBOX_AT, lightboxOn } from "./sets";
import { gapAt, HEAD_R, AXIS_Y, CAPSULE_R, headTopY, FLUID_Y } from "./joint";
import * as X from "./props_tex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const T = (f: number) => f / FPS;
// ---------------- CONTRACTS (world metres) ----------------
/** joint: the pressure gauge face centre (facing +z, radius GAUGE_R) on its post beside the lifeguard chair */
export const GAUGE_AT: V3 = at(JOINT, -2.1, 1.45, -2.25);
export const GAUGE_R = 0.34;
/** the gauge needle angle (rad, 0 = straight up; +0.9 = HIGH at rest, -2.2 = LOW after the drop): a smooth plunge on
 *  jointAt.gauge with a damped wobble at the bottom; in shot 4 it creeps back up a little as the joint refills */
export const gaugeNeedle = (id: number, t: number) => {
  if (id === 2) {
    const g = jointAt(id, t).gauge, s = t - (W.fast + 0.15);
    return 0.9 - 3.1 * g + (s > 0 ? 0.16 * Math.sin(s * 17) * Math.exp(-s * 4) : 0) + 0.015 * Math.sin(t * 23) * (1 - g);
  }
  if (id === 4) return 0.9 - 3.1 * (1 - 0.35 * refillAt(id, t).close);
  return 0.9;
};
/** joint: the CLOSED sign (board centre, 0.9 x 0.42, facing +z) hangs on two ropes from the capsule roof over the
 *  channel front; its round TIMER DIAL (radius DIAL_R, centre = story DIAL_L exactly: the portal) sits on the board's
 *  top centre */
export const DIAL_AT: V3 = at(JOINT, ...DIAL_L);
export const DIAL_R = 0.2;
export const SIGN_AT: V3 = at(JOINT, 0, 1.7, 1.22);
export const SIGN_SIZE: [number, number] = [0.9, 0.42];
/** the sign's swing angle (rad about the x axis through its roof pivot) for (id,t): a damped sway after it is lowered in
 *  on refillAt.sign (BEAT.sign); exactly 0 from ~496 on (the portal starts 506) */
export const signSwing = (id: number, t: number) => {
  if (id !== 4) return 0;
  const u = t - T(BEAT.sign);
  return u <= 0 ? 0 : 0.05 * Math.exp(-3 * u) * Math.sin(9 * u) * (1 - smooth((u - 1.3) / 0.4));
};
/** how far (m) the sign + timer still hang ABOVE their rest (lowered on two ropes: drops in, bounces once, settles) */
const signDrop = (id: number, t: number) => {
  if (id !== 4) return 3.2;
  const u = t - T(BEAT.sign);
  return u <= 0 ? 3.2 : 3.2 * Math.exp(-5 * u) * Math.cos(7 * u) * (1 - smooth((u - 1.3) / 0.4));
};
/** joint: the birth banner (centre when fully unfurled, 2.4 x 0.5, facing +z) */
export const BANNER_J: V3 = at(JOINT, 0, 3.4, -0.6);
/** joint: the rubber duck's position (base) for (id,t): perched on the metacarpal's cartilage dome, skids down it on
 *  "slippery" (jointAt.slip), glides out onto the pool and bobs there (shot 4 too) */
const DUCK_N0 = new THREE.Vector3(0.45, 0.75, 0.48).normalize(), DUCK_N1 = new THREE.Vector3(0.6, -0.46, 0.65).normalize();
const DUCK_GLIDE = new THREE.Vector3(-0.3, 0, 1).normalize();
const duckState = (id: number, t: number) => {
  // the dome centre at rest (the skid happens before the pull: the gap is still closed)
  const C = new THREE.Vector3(JOINT[0] - gapAt(2, id === 2 ? Math.min(t, W.pull - 0.1) : W.pull - 0.1) - HEAD_R, JOINT[1] + AXIS_Y, JOINT[2]);
  const slip = id === 2 ? jointAt(id, t).slip : 1;
  const n = DUCK_N0.clone().lerp(DUCK_N1, slip).normalize();
  const P = C.clone().addScaledVector(n, HEAD_R + 0.03 * (1 - slip));
  const end = C.clone().addScaledVector(DUCK_N1, HEAD_R);
  let up = n.clone(), fwd = new THREE.Vector3(0.55, 0, 0.8).normalize(), spin = slip * Math.PI * 3;
  const s = id === 2 ? t - (W.slippery + 0.4) : 9;
  if (slip >= 1 || id === 4) {
    const g = 1.0 * (1 - Math.exp(-Math.max(0, s) / 0.45));
    P.copy(end).addScaledVector(DUCK_GLIDE, g); P.y = JOINT[1] + 0.02 * Math.sin(t * 2.6);
    up = new THREE.Vector3(0.06 * Math.sin(t * 2.1), 1, 0.05 * Math.cos(t * 1.7)).normalize();
    fwd = DUCK_GLIDE.clone(); spin = Math.PI * 3 + 0.9 * (1 - Math.exp(-Math.max(0, s) / 0.5)) + 0.15 * Math.sin(t * 0.9);
  } else if (slip <= 0) P.addScaledVector(n, 0.004 * Math.sin(t * 3));
  // (cam pass) ride joint's REAL head surface (a dome squashed to ~0.72 in y, not a sphere of HEAD_R): on the bone's
  // footprint sit the duck on headTopY, off it on the fluid, so the skid never floats above or cuts into the bone
  if (!(slip >= 1 || id === 4)) { const hy = headTopY(2, id === 2 ? t : W.pull - 0.1, P.x, P.z); P.y = Math.max(JOINT[1] + FLUID_Y + 0.02, hy > 0 ? hy + 0.01 : 0); }
  return { P, up, fwd, spin };
};
export const duckAt = (id: number, t: number): V3 => { const d = duckState(id, t).P; return [d.x, d.y, d.z]; };
/** study: the tear-off calendar (face centre, 0.4 x 0.55, facing +z) on the back wall right of the lightbox */
export const CAL_AT: V3 = at(STUDY, 1.15, 1.75, -2.07);
export const CAL_SIZE: [number, number] = [0.4, 0.55];
/** study: the glass case round the doctor's RIGHT hand (base centre on the desk, w x h x d) */
export const CASE_AT: V3 = at(STUDY, -0.36, 0.76, -0.92);
export const CASE_SIZE: V3 = [0.32, 0.26, 0.26];
/** study: the two x-ray films on the lightbox (centres, 0.5 x 0.52, facing +z): [0] = LEFT hand (screen-left), [1] = RIGHT */
export const FILMS: V3[] = [[LIGHTBOX_AT[0] - 0.32, LIGHTBOX_AT[1], LIGHTBOX_AT[2] + 0.012], [LIGHTBOX_AT[0] + 0.32, LIGHTBOX_AT[1], LIGHTBOX_AT[2] + 0.012]];
/** stage: the trophy's base centre for (id,t). It FOLLOWS cast's handAt(id,t,"trophy") grip path (mirrored here, not
 *  imported: cast.ts reads CASE_AT at module load, so importing cast from props would be circular): presenter's hands
 *  (TROPHY_FROM) -> the doctor's LEFT hand (TROPHY_TO) -> raised high -> cradled in his right arm for the thumbs-up.
 *  The hand grips the plinth: base = grip - GRIP_DY. */
const DOC_ST: V3 = at(STAGE, 0.25, 0.8, -0.7), PRES_ST: V3 = at(STAGE, -0.55, 0.8, -0.7), GRIP_DY = 0.05;
// (qa2) mirrors cast.ts trophyGrip: chest-height receive, out-then-up raise, down-then-across cradle (never over his face)
const G_PRES = at(PRES_ST, 0.13, 1.0, 0.06), G_RECV = at(DOC_ST, 0.02, 0.76, 0.06), G_RAISE = at(DOC_ST, 0.3, 1.55, 0.06), G_CRADLE = at(DOC_ST, -0.1, 0.72, 0.08);
export const TROPHY_FROM: V3 = at(G_PRES, 0, -GRIP_DY, 0), TROPHY_TO: V3 = at(G_RECV, 0, -GRIP_DY, 0);
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const trophyAt = (id: number, t: number): V3 => {
  const s = stageAt(id, t), cradle = smooth((t - (T(BEAT.thumbs) - 0.4)) / 0.3);
  const A = lerp3(G_PRES, G_RECV, s.hand), ux = smooth(s.raise / 0.45), uy = smooth((s.raise - 0.35) / 0.65);
  const B: V3 = [A[0] + (G_RAISE[0] - A[0]) * ux, A[1] + (G_RAISE[1] - A[1]) * uy, A[2] + (G_RAISE[2] - A[2]) * ux];
  const cy = smooth(cradle / 0.45), cx = smooth((cradle - 0.35) / 0.65);
  const g: V3 = [B[0] + (G_CRADLE[0] - B[0]) * cx, B[1] + (G_CRADLE[1] - B[1]) * cy, B[2] + (G_CRADLE[2] - B[2]) * cx];
  return [g[0], g[1] - GRIP_DY, g[2]];
};
/** the films' backlight 0..1 (cam pass: = sets.lightboxOn, so the lightbox face, the films and lightfx's spill flicker in step) */
const filmGlow = (id: number, t: number) => lightboxOn(id, t);

// ---------------- helpers ----------------
const lam = (c: string) => twoTone(new THREE.MeshLambertMaterial({ color: c }));
const pho = (c: string, sh = 60, spec = "#ffffff") => twoTone(new THREE.MeshPhongMaterial({ color: c, specular: spec, shininess: sh }));
const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const rope = (len: number, r = 0.012) => { const g = new THREE.CylinderGeometry(r, r, len, 8); g.translate(0, len / 2, 0); return g; };
/** a beam between two points (cylinder) */
const beam = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material) => {
  const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), m);
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o;
};
const ROOF_Y = (x: number, z: number) => Math.sqrt(Math.max(0, CAPSULE_R * CAPSULE_R - x * x - z * z));

// ---------------- paper airplanes ----------------
const NPLANE = 16;
const planeGeo = () => {
  const N = [0, 0, 0.15], L = [-0.1, 0.012, -0.11], R = [0.1, 0.012, -0.11], K = [0, -0.035, -0.11], C = [0, 0.004, -0.11];
  const v = [...N, ...C, ...L, ...N, ...R, ...C, ...N, ...K, ...C, ...N, ...C, ...K];
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
};
const prnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const planeAt = (i: number, t: number) => {
  const sx = i % 2 ? 1 : -1, tl = T(BEAT.applause) + 0.2 + i * 0.27, dur = 1.8 + 0.8 * prnd(i, 6);
  const A = new THREE.Vector3(STAGE[0] + sx * (1.3 + 2.0 * prnd(i, 1)), 1.05 + 0.3 * prnd(i, 2), STAGE[2] + 2.4 + 2.4 * prnd(i, 3));
  const E = new THREE.Vector3(STAGE[0] + sx * (1.15 + 2.5 * prnd(i, 4)), 0.815, STAGE[2] + 0.1 + 0.8 * prnd(i, 5));
  const pos = (u: number) => { const p = A.clone().lerp(E, u); p.y += 0.9 * Math.sin(Math.PI * u) * (1 - 0.25 * u); p.x += sx * 0.15 * Math.sin(2 * Math.PI * u); return p; };
  const u = (t - tl) / dur;
  if (u <= 0) return null;
  if (u < 1) {
    const p = pos(u), d = pos(Math.min(1, u + 0.02)).sub(pos(Math.max(0, u - 0.02))).normalize();
    return { p, d, bank: -sx * 0.5 * Math.cos(2 * Math.PI * u), k: smooth(u / 0.06), flat: false };
  }
  const d = pos(1).sub(pos(0.97)); d.y = 0; d.normalize();
  const p = E.clone().addScaledVector(d, 0.12 * (1 - Math.exp(-(t - tl - dur) * 6)));
  return { p, d, bank: 0, k: 1, flat: true };
};

export class Props {
  root = new THREE.Group();
  private gauge = new THREE.Group(); private needle = new THREE.Group();
  private duck = new THREE.Group();
  private bannerG = new THREE.Group(); private cloth: THREE.Mesh; private clothTex: THREE.Texture; private roll: THREE.Mesh;
  private signPivot = new THREE.Group(); private signBody = new THREE.Group(); private ropes: THREE.Mesh[] = []; private hand = new THREE.Group();
  private calG = new THREE.Group(); private calYear = -1; private calCv: HTMLCanvasElement; private calTex: THREE.CanvasTexture;
  private caseG = new THREE.Group();
  private films: THREE.Mesh[] = []; private filmG = new THREE.Group();
  private trophy = new THREE.Group();
  private planes: THREE.InstancedMesh;
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private sc = new THREE.Vector3();

  constructor() {
    const R = this.root;
    const brass = pho("#d8a848", 70, "#fff0c0"), ink = lam("#241726");
    // ================= the GAUGE (shot 2/4) =================
    {
      const G = this.gauge, r = GAUGE_R;
      const caseM = mesh(new THREE.CylinderGeometry(r + 0.05, r + 0.06, 0.1, 40), brass); caseM.rotation.x = Math.PI / 2; caseM.position.z = -0.05; G.add(caseM);
      const bez = mesh(new THREE.TorusGeometry(r + 0.03, 0.03, 10, 40), brass); bez.position.z = 0.004; G.add(bez);
      const face = mesh(new THREE.CircleGeometry(r + 0.005, 48), twoTone(new THREE.MeshLambertMaterial({ map: X.gaugeTex() })), false); face.position.z = 0.002; G.add(face);
      // needle: a red lance + counterweight, pivot hub
      const nm = pho("#e0302a", 40);
      const lance = mesh(new THREE.ConeGeometry(0.022, r * 0.92, 4), nm, false); lance.position.set(0, r * 0.46, 0); lance.scale.z = 0.3; this.needle.add(lance);
      const tail = mesh(new THREE.BoxGeometry(0.035, 0.09, 0.008), nm, false); tail.position.set(0, -0.05, 0); this.needle.add(tail);
      this.needle.position.z = 0.018; G.add(this.needle);
      const hub = mesh(new THREE.SphereGeometry(0.03, 14, 10), brass, false); hub.position.z = 0.02; hub.scale.z = 0.6; G.add(hub);
      // glass glint (NOINK, additive)
      const glass = new THREE.Mesh(new THREE.CircleGeometry(r + 0.01, 40), new THREE.MeshBasicMaterial({ map: X.streakTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55 }));
      glass.position.z = 0.04; glass.layers.set(NOINK); glass.frustumCulled = false; G.add(glass);
      // the post down into the pool + a brass collar
      const postH = GAUGE_AT[1] - JOINT[1] + 0.6 - r;
      const post = mesh(new THREE.CylinderGeometry(0.035, 0.045, postH, 12), pho("#c8c8d8", 50)); post.position.set(0, -r - postH / 2, -0.06); G.add(post);
      const coll = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 14), brass); coll.position.set(0, -r - 0.03, -0.06); G.add(coll);
      G.position.set(...GAUGE_AT); G.rotation.y = 0.3; R.add(G);
    }
    // ================= the RUBBER DUCK =================
    {
      const yel = pho("#ffd23a", 70), org = pho("#ff8a2a", 40);
      const body = mesh(new THREE.SphereGeometry(0.15, 22, 16), yel); body.scale.set(1, 0.72, 1.28); body.position.y = 0.11; this.duck.add(body);
      const tailM = mesh(new THREE.ConeGeometry(0.06, 0.12, 12), yel); tailM.position.set(0, 0.19, -0.18); tailM.rotation.x = -2.2; this.duck.add(tailM);
      const head = mesh(new THREE.SphereGeometry(0.1, 20, 14), yel); head.position.set(0, 0.28, 0.1); this.duck.add(head);
      const beak = mesh(new THREE.SphereGeometry(0.055, 14, 8), org); beak.scale.set(1.2, 0.45, 1.2); beak.position.set(0, 0.26, 0.2); this.duck.add(beak);
      for (const sd of [-1, 1]) {
        const eye = mesh(new THREE.SphereGeometry(0.022, 10, 8), ink, false); eye.position.set(sd * 0.055, 0.31, 0.18); this.duck.add(eye);
        const wing = mesh(new THREE.SphereGeometry(0.07, 12, 8), yel); wing.scale.set(0.35, 0.6, 1); wing.position.set(sd * 0.14, 0.13, -0.01); this.duck.add(wing);
      }
      this.duck.scale.setScalar(1.4); // reads from the wide spa camera
      R.add(this.duck);
    }
    // ================= the BIRTH BANNER (shot 4) =================
    {
      const top = BANNER_J[1] + 0.25;
      this.clothTex = X.srgb(X.bannerTex().clone()); this.clothTex.needsUpdate = true;
      this.clothTex.wrapS = this.clothTex.wrapT = THREE.ClampToEdgeWrapping;
      const cg = new THREE.PlaneGeometry(2.4, 0.5); cg.translate(0, -0.25, 0); // hangs from its top edge
      this.cloth = mesh(cg, twoTone(new THREE.MeshLambertMaterial({ map: this.clothTex, alphaTest: 0.5, side: THREE.DoubleSide })), false);
      this.bannerG.add(this.cloth);
      const wood = lam("#a8743e");
      const rod = mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.56, 12), wood); rod.rotation.z = Math.PI / 2; rod.position.z = -0.035; this.bannerG.add(rod);
      for (const sd of [-1, 1]) { const k = mesh(new THREE.SphereGeometry(0.045, 12, 10), pho("#ffd23a", 60)); k.position.set(sd * 1.3, 0, -0.035); this.bannerG.add(k); }
      this.roll = mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.42, 16), lam("#bfe6ff")); this.roll.rotation.z = Math.PI / 2; this.bannerG.add(this.roll);
      // two cords from the rod ends up into the capsule roof
      for (const sd of [-1, 1]) { const x = sd * 1.15, len = ROOF_Y(x, BANNER_J[2] - JOINT[2]) - top + 0.2; const c = mesh(rope(len, 0.01), ink, false); c.position.set(x, 0, -0.035); this.bannerG.add(c); }
      this.bannerG.position.set(BANNER_J[0], top, BANNER_J[2]); R.add(this.bannerG);
    }
    // ================= the CLOSED SIGN + TIMER (shot 4; the portal) =================
    {
      const [sw, shh] = SIGN_SIZE, roofY = JOINT[1] + ROOF_Y(0, SIGN_AT[2] - JOINT[2]);
      const B = this.signBody, wood = lam("#a8743e");
      const board = mesh(new THREE.BoxGeometry(sw, shh, 0.024), [wood, wood, wood, wood, twoTone(new THREE.MeshLambertMaterial({ map: X.signTex() })), lam("#8a5a2e")]);
      B.add(board); // board centre = body origin
      // the timer: tomato body + green stalk + leaves, cream face at DIAL_AT, chrome bezel, 3D hand + hub
      const dx = DIAL_AT[0] - SIGN_AT[0], dy = DIAL_AT[1] - SIGN_AT[1], dz = DIAL_AT[2] - SIGN_AT[2];
      const tom = pho("#e8302a", 80, "#ffd0c0");
      // a lathed tomato drum: it bulges behind the face, its front rim meets the face plane (never in front of it)
      const prof = [[0.001, -0.17], [0.12, -0.165], [0.2, -0.14], [0.245, -0.095], [0.252, -0.05], [0.242, -0.02], [0.218, -0.002]].map(([x, y]) => new THREE.Vector2(x, y));
      const bg = new THREE.LatheGeometry(prof, 48); bg.rotateX(Math.PI / 2);
      const body = mesh(bg, tom); body.position.set(dx, dy, dz - 0.002); B.add(body);
      const face = mesh(new THREE.CircleGeometry(DIAL_R, 64), twoTone(new THREE.MeshLambertMaterial({ map: X.timerTex() })), false); face.position.set(dx, dy, dz); B.add(face);
      const bez = mesh(new THREE.TorusGeometry(DIAL_R + 0.008, 0.014, 10, 64), pho("#e8e8f0", 90)); bez.position.set(dx, dy, dz + 0.004); B.add(bez);
      const stalk = mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.07, 10), lam("#3a8a3a")); stalk.position.set(dx, dy + 0.27, dz - 0.09); B.add(stalk);
      for (let i = 0; i < 5; i++) { const lf = mesh(new THREE.SphereGeometry(0.05, 10, 6), lam("#4ab04a")); lf.scale.set(0.45, 0.18, 1); const a = (i / 5) * Math.PI * 2; lf.position.set(dx + Math.cos(a) * 0.05, dy + 0.245, dz - 0.09 + Math.sin(a) * 0.05); lf.rotation.y = -a + Math.PI / 2; B.add(lf); }
      const red = pho("#e8243a", 50);
      const lance = mesh(new THREE.BoxGeometry(0.016, DIAL_R * 0.78, 0.006), red, false); lance.position.set(0, DIAL_R * 0.36, 0); this.hand.add(lance);
      const tip = mesh(new THREE.ConeGeometry(0.016, 0.04, 4), red, false); tip.position.set(0, DIAL_R * 0.77, 0); tip.scale.z = 0.4; this.hand.add(tip);
      const hub = mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.016, 24), pho("#241726", 40), false); hub.rotation.x = Math.PI / 2; hub.position.z = 0.006; this.hand.add(hub);
      const cap = mesh(new THREE.SphereGeometry(0.012, 12, 8), pho("#f0f0f8", 90), false); cap.position.z = 0.016; this.hand.add(cap);
      this.hand.position.set(dx, dy, dz + 0.008); B.add(this.hand);
      // ropes from the board's top corners up into the roof (length set per frame)
      for (const sd of [-1, 1]) { const rp = mesh(rope(1, 0.012), lam("#e8d8b0"), false); rp.position.set(sd * (sw / 2 - 0.08), shh / 2, -0.005); B.add(rp); this.ropes.push(rp); }
      this.signPivot.position.set(SIGN_AT[0], roofY, SIGN_AT[2]); this.signPivot.add(B);
      this.signPivot.userData.len = roofY - SIGN_AT[1];
      R.add(this.signPivot);
    }
    // ================= the CALENDAR (shot 5): ONE canvas, redrawn when the year changes =================
    {
      this.calCv = document.createElement("canvas"); this.calCv.width = 512; this.calCv.height = 704;
      this.calTex = new THREE.CanvasTexture(this.calCv); X.srgb(this.calTex);
      const [cw, ch] = CAL_SIZE, C = this.calG, wallZ = -2.1;
      const back = mesh(new THREE.BoxGeometry(cw + 0.05, ch + 0.16, 0.01), lam("#b8302a")); back.position.set(0, 0.055, wallZ + 0.007 - CAL_AT[2]); C.add(back);
      const pad = mesh(new THREE.BoxGeometry(cw, ch, 0.013), lam("#f4ead0")); pad.position.set(0, 0, -0.0085); C.add(pad);
      const face = mesh(new THREE.PlaneGeometry(cw, ch), twoTone(new THREE.MeshLambertMaterial({ map: this.calTex })), false); C.add(face);
      for (const sd of [-1, 1]) { const ring = mesh(new THREE.TorusGeometry(0.018, 0.005, 6, 16), brass); ring.position.set(sd * 0.1, ch / 2 + 0.005, -0.008); C.add(ring); }
      const nail = mesh(new THREE.SphereGeometry(0.012, 10, 8), brass); nail.position.set(0, ch / 2 + 0.11, wallZ + 0.014 - CAL_AT[2]); C.add(nail);
      C.position.set(...CAL_AT); R.add(C);
    }
    // ================= the GLASS CASE (shot 5) =================
    {
      const [w, h, d] = CASE_SIZE, G = this.caseG, b = 0.032;
      const base = mesh(new THREE.BoxGeometry(w + 0.05, b, d + 0.05), pho("#5a3418", 30)); base.position.y = b / 2; G.add(base);
      const plate = mesh(new THREE.PlaneGeometry(0.2, 0.026), twoTone(new THREE.MeshPhongMaterial({ map: X.plateTex("kn_plate_dnc", "DO NOT CRACK", 60), specular: "#fff4d0", shininess: 50 })), false);
      plate.position.set(0, b / 2, (d + 0.05) / 2 + 0.002); G.add(plate);
      // glass panes (NOINK, transparent, depthWrite off: the hand card inside never z-fights them)
      const gm = new THREE.MeshBasicMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
      const pane = (pw: number, ph: number, x: number, y: number, z: number, ry: number, rx = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), gm); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.layers.set(NOINK); m.renderOrder = 3; m.frustumCulled = false; G.add(m); };
      const y0 = b, hh = h - b, yc = y0 + hh / 2;
      pane(w, hh, 0, yc, d / 2, 0); pane(w, hh, 0, yc, -d / 2, 0); pane(d, hh, w / 2, yc, 0, Math.PI / 2); pane(d, hh, -w / 2, yc, 0, Math.PI / 2); pane(w, d, 0, h, 0, 0, Math.PI / 2);
      const st = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, hh * 0.9), new THREE.MeshBasicMaterial({ map: X.streakTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6 }));
      st.position.set(0, yc, d / 2 + 0.002); st.layers.set(NOINK); st.renderOrder = 4; st.frustumCulled = false; G.add(st);
      // brass edges
      const e = 0.006, cs: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (const [sx, sz] of cs) { const p = mesh(new THREE.BoxGeometry(e * 2, hh, e * 2), brass, false); p.position.set(sx * w / 2, yc, sz * d / 2); G.add(p); }
      for (const yy of [y0 + e, h]) {
        for (const sz of [-1, 1]) { const p = mesh(new THREE.BoxGeometry(w + 2 * e, e * 2, e * 2), brass, false); p.position.set(0, yy, sz * d / 2); G.add(p); }
        for (const sx of [-1, 1]) { const p = mesh(new THREE.BoxGeometry(e * 2, e * 2, d), brass, false); p.position.set(sx * w / 2, yy, 0); G.add(p); }
      }
      const knob = mesh(new THREE.SphereGeometry(0.014, 10, 8), brass, false); knob.position.set(0, h + 0.012, 0); G.add(knob);
      G.position.set(...CASE_AT); R.add(G);
    }
    // ================= the X-RAY FILMS (shot 5) =================
    {
      FILMS.forEach((p, i) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.52), new THREE.MeshBasicMaterial({ map: X.filmTex(i === 1), transparent: true, opacity: 0, depthWrite: false }));
        m.position.set(...p); m.layers.set(NOINK); m.renderOrder = 2; m.frustumCulled = false; this.films.push(m); this.filmG.add(m);
        const clip = mesh(new THREE.BoxGeometry(0.06, 0.028, 0.012), pho("#c8c8d8", 80), false); clip.position.set(p[0], p[1] + 0.26, p[2] + 0.004); this.filmG.add(clip);
      });
      R.add(this.filmG);
    }
    // ================= the IG NOBEL TROPHY (shot 6): generic + handmade-looking =================
    {
      const Tg = this.trophy, gold = pho("#e8b830", 90, "#fff4c0");
      const plinth = mesh(new THREE.BoxGeometry(0.15, 0.07, 0.15), pho("#5a3418", 40)); plinth.position.y = 0.035; Tg.add(plinth);
      const pl = mesh(new THREE.PlaneGeometry(0.12, 0.03), twoTone(new THREE.MeshPhongMaterial({ map: X.plateTex("kn_plate_ig", "KNUCKLE SCIENCE", 46), specular: "#fff4d0", shininess: 50 })), false);
      pl.position.set(0, 0.035, 0.0765); Tg.add(pl);
      const step = mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.025, 20), gold); step.position.y = 0.0825; Tg.add(step);
      // a bent golden finger: metacarpal -> knuckle ball -> phalanx (pointing up-right), slightly lumpy (handmade)
      const a = new THREE.Vector3(0, 0.09, 0), k = new THREE.Vector3(-0.015, 0.2, 0), tipP = new THREE.Vector3(0.06, 0.29, 0.01);
      Tg.add(beam(a, k, 0.024, gold), beam(k, tipP, 0.021, gold));
      const kb = mesh(new THREE.SphereGeometry(0.036, 16, 12), gold); kb.position.copy(k); kb.scale.set(1.1, 0.95, 1); Tg.add(kb);
      const tb = mesh(new THREE.SphereGeometry(0.024, 14, 10), gold); tb.position.copy(tipP); Tg.add(tb);
      // the glass bubble perched over the knuckle (on a little gold wire)
      Tg.add(beam(k.clone().add(new THREE.Vector3(-0.01, 0.03, 0)), new THREE.Vector3(-0.05, 0.3, 0), 0.004, gold));
      const bub = mesh(new THREE.SphereGeometry(0.04, 20, 14), pho("#bff0ff", 120)); bub.position.set(-0.05, 0.335, 0); Tg.add(bub);
      R.add(Tg);
    }
    // ================= PAPER AIRPLANES (shot 6, instanced) =================
    {
      const m = twoTone(new THREE.MeshLambertMaterial({ color: "#fbf7ee", side: THREE.DoubleSide }));
      this.planes = new THREE.InstancedMesh(planeGeo(), m, NPLANE);
      this.planes.castShadow = true; this.planes.receiveShadow = true; this.planes.frustumCulled = false;
      this.planes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      R.add(this.planes);
    }
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    const inJ = place === "joint", inS = place === "study", inG = place === "stage";
    this.gauge.visible = this.duck.visible = inJ;
    this.bannerG.visible = this.signPivot.visible = id === 4;
    this.calG.visible = this.caseG.visible = this.filmG.visible = inS;
    this.trophy.visible = this.planes.visible = inG;
    if (inJ) {
      this.needle.rotation.z = -gaugeNeedle(id, t);
      // duck: up = the surface normal, nose along its travel, spinning through the skid
      const d = duckState(id, t), up = d.up, f0 = d.fwd.clone().applyAxisAngle(up, d.spin);
      const fw = f0.sub(up.clone().multiplyScalar(f0.dot(up))).normalize(), rt = new THREE.Vector3().crossVectors(up, fw).normalize();
      this.m4.makeBasis(rt, up, fw); this.duck.quaternion.setFromRotationMatrix(this.m4); this.duck.position.copy(d.P);
      if (id === 4) {
        const r = refillAt(id, t), b = Math.max(0.002, r.banner);
        // banner: the cloth unrolls downward, the roll travels down + spins; the text is revealed (never squashed)
        this.cloth.visible = r.banner > 0.002;
        this.cloth.scale.y = b; this.clothTex.repeat.set(1, b); this.clothTex.offset.set(0, 1 - b);
        this.roll.position.set(0, -0.5 * r.banner - 0.02, 0.0);
        this.roll.rotation.set(-r.banner * 10, 0, Math.PI / 2);
        const rs = 1 - 0.4 * r.banner; this.roll.scale.set(rs, 1, rs);
        this.bannerG.rotation.x = 0.04 * Math.sin(t * 1.3) * r.banner;
        // sign: lowered on its ropes with a bounce, damped sway about the roof pivot
        const drop = signDrop(id, t), L = this.signPivot.userData.len as number;
        this.signBody.position.set(0, -L + drop, 0);
        this.signPivot.rotation.x = signSwing(id, t);
        for (const rp of this.ropes) rp.scale.y = Math.max(0.01, L - drop - SIGN_SIZE[1] / 2 + 0.3);
        // the timer hand: winds to 20 with a ratchet stutter (8 clicks), then ticks back on the countdown
        const st = r.timer * 8, fl = Math.floor(st), ratchet = Math.min(8, fl + smooth(clamp01((st - fl) * 3))) / 8;
        const tk = r.tick * 10, tf = Math.floor(tk), back = Math.min(10, tf + smooth(clamp01((tk - tf) * 4))) / 10;
        this.hand.rotation.z = -(ratchet * (20 / 60) - back * (1.5 / 60)) * Math.PI * 2;
      }
    }
    if (inS) {
      const y = yearAt(id, t);
      if (y !== this.calYear) { this.calYear = y; X.drawCalendar(this.calCv.getContext("2d")!, y); this.calTex.needsUpdate = true; }
      const gl = filmGlow(id, t);
      for (const m of this.films) { (m.material as THREE.MeshBasicMaterial).opacity = gl; m.visible = gl > 0.003; }
    }
    if (inG) {
      const p = trophyAt(id, t), s = stageAt(id, t);
      this.trophy.position.set(...p); const cr = smooth((t - (T(BEAT.thumbs) - 0.4)) / 0.3);
      this.trophy.rotation.set(0, -0.25 + 0.25 * s.hand, (-0.12 * s.raise + 0.03 * Math.sin(t * 2) * s.raise) * (1 - cr) + 0.25 * cr);
      for (let i = 0; i < NPLANE; i++) {
        const P = planeAt(i, t);
        if (!P) { this.m4.makeScale(0, 0, 0); this.planes.setMatrixAt(i, this.m4); continue; }
        const fwd = P.d.clone(), rt = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), fwd).normalize(), up = new THREE.Vector3().crossVectors(fwd, rt).normalize();
        this.m4.makeBasis(rt, up, fwd); this.q.setFromRotationMatrix(this.m4);
        if (!P.flat) this.q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), P.bank));
        this.sc.setScalar(P.k); this.m4.compose(P.p, this.q, this.sc); this.planes.setMatrixAt(i, this.m4);
      }
      this.planes.instanceMatrix.needsUpdate = true;
    }
  }
}
