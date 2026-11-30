// OWNER: agent b (interior). THE HEART PUMP-HOUSE props (local to BODY): the heart-shaped red-enamel PUMP tank (rivets, a
// painted "PROPERTY OF BEAN" stencil, two aorta pipes with hand-wheel valves + dials, a BPM meter, a TURBO lever box), its
// big hand CRANK (flywheel + handle; crankAng / crankHand), the RETURNS inlet (a manifold bell + a conveyor belt into the
// pump: beltAt), steam puffs in TURBO. The pump squishes "lub-dub" with the beat (heartBeat).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { HEART_L, HEART_W, HEART_DECK, CRANK_L, INLET_L, W, neckAt, bodyAt } from "./story";
import { Batch, tmat, pmat, boxG, cylY, cylZ, cylX, torusZ, sph, rod3, sweep } from "./body_mat";
import * as X from "./body_tex";
import { cl01, TAU, hash } from "./body_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const CRANK_RADIUS = 0.32;
/** beat phase (turns) = integral of bpm/60: id 2 steady 70 bpm; id 4 speeds up to 140 in TURBO */
const bc = new Map<string, number>();
export const beatPhase = (id: number, t: number) => {
  if (id !== 4) return (t * 70) / 60;
  const k = `${Math.round(t * 120)}`; const hit = bc.get(k); if (hit !== undefined) return hit;
  const t0 = W.heart2 - 0.15; let acc = 0;
  for (let u = t0; u < t; u += 1 / 60) acc += neckAt(4, u).turbo / 60;
  const v = (t * 70) / 60 + (70 / 60) * acc; bc.set(k, v); return v;
};
const bump = (x: number, c: number, w: number) => Math.exp(-(((x - c) / w) ** 2));
/** the pump's "lub-dub" squish (0..1) */
export const heartBeat = (id: number, t: number) => { const p = beatPhase(id, t), x = p - Math.floor(p); return Math.max(bump(x, 0.06, 0.07), 0.65 * bump(x, 0.3, 0.07)); };
/** the RETURNS conveyor centreline (LOCAL to BODY): from the bell mouth down onto the belt, along it into the pump's intake port */
export const BELT: [THREE.Vector3, THREE.Vector3] = [V(1.36, 5.46, -1.6), V(0.64, 5.84, -1.6)];
export const beltAt = (s: number): THREE.Vector3 => BELT[0].clone().lerp(BELT[1], cl01(s));

const heartShape = () => {
  const k = 0.75 / 16, s = new THREE.Shape();
  for (let i = 0; i <= 360; i += 4) { const t = (i * Math.PI) / 180, x = 16 * Math.sin(t) ** 3 * k, y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2.55) * k; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  return s;
};
export const steamTex = () => ctex("hr_steam", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(0.6, "rgba(255,255,255,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
const streakTex = () => ctex("hr_flystreak", 512, 512, (g, r) => { g.clearRect(0, 0, 512, 512); g.lineCap = "round"; for (let i = 0; i < 40; i++) { const a = r() * TAU, rr = 90 + r() * 140, l = 0.25 + r() * 0.5; g.strokeStyle = `rgba(255,255,255,${0.25 + r() * 0.5})`; g.lineWidth = 3 + r() * 6; g.beginPath(); g.arc(256, 256, rr, a, a + l); g.stroke(); } });

export class HeartProp {
  root = new THREE.Group();
  private pump = new THREE.Group(); private wheel = new THREE.Group(); private bpmNeedle: THREE.Mesh; private miniNeedles: THREE.Mesh[] = []; private lever: THREE.Group;
  private belt: THREE.Mesh; private beltMap: THREE.Texture; private blur: THREE.Mesh; private steam: THREE.Sprite[] = []; private rpm = 0;
  constructor() {
    const R = this.root, B = new Batch(), HL = HEART_L, cz = HL[2];
    this.pump.position.set(HL[0], HL[1], HL[2]);
    // ---- the heart tank: puffy extrusion, enamel front mapped through the shape coords ----
    const geo = new THREE.ExtrudeGeometry(heartShape(), { depth: 0.46, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.14, bevelOffset: -0.14, bevelSegments: 8, curveSegments: 1, steps: 1 });
    geo.translate(0, 0, -0.23);
    const gp = geo.getAttribute("position"), uv = new Float32Array(gp.count * 2);
    for (let i = 0; i < gp.count; i++) { uv[i * 2] = (gp.getX(i) + 0.8) / 1.6; uv[i * 2 + 1] = (gp.getY(i) + 0.8) / 1.6; }
    geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    const hm = new THREE.Mesh(geo, tmat(X.heartEnamelTex(), "gloss", 0.14)); hm.castShadow = hm.receiveShadow = true; hm.frustumCulled = false; this.pump.add(hm);
    R.add(this.pump);
    // ---- pedestal + deck flange ----
    const px = HL[0], py = HL[1];
    B.add(cylY(0.2, 0.08, px, HEART_DECK + 0.04, cz, 24), "#8a6a3a", "brass"); B.add(cylY(0.1, py - 0.68 - HEART_DECK, px, HEART_DECK + (py - 0.68 - HEART_DECK) / 2, cz, 18), "#b8452e", "gloss");
    B.add(cylY(0.15, 0.06, px, py - 0.7, cz, 20), "#d9a63a", "brass");
    for (const sx of [-1, 1]) B.add(rod3([px + sx * 0.5, HEART_DECK + 0.08, cz + 0.05], [px + sx * 0.12, py - 0.6, cz], 0.035, 8), "#d9a63a", "brass");
    // ---- two aorta pipes up from the lobes, flanges, hand-wheel valves ----
    for (const [dx, r, col, wy] of [[-0.36, 0.13, "#c92a3c", 7.55], [0.24, 0.1, "#6d5bd0", 7.9]] as [number, number, string, number][]) {
      const x = px + dx, y0 = py + 0.5, y1 = 8.9;
      B.add(cylY(r, y1 - y0, x, (y0 + y1) / 2, cz, 20), col, "gloss"); B.add(cylY(r * 1.45, 0.07, x, y0 + 0.05, cz, 20), "#d9a63a", "brass"); B.add(cylY(r * 1.45, 0.07, x, y1 - 0.08, cz, 20), "#d9a63a", "brass");
      B.add(cylY(r * 1.3, 0.14, x, wy - 0.12, cz, 18), "#d9a63a", "brass"); B.add(torusZ(0.2, 0.025, x, wy, cz + r + 0.13, 28, 8), "#e8453c", "gloss"); B.add(cylZ(0.03, 0.12, x, wy, cz + r + 0.1, 8), "#d9a63a", "brass");
      for (let k = 0; k < 4; k++) { const a = (k * TAU) / 8; B.add(rod3([x + Math.cos(a) * 0.2, wy + Math.sin(a) * 0.2, cz + r + 0.13], [x - Math.cos(a) * 0.2, wy - Math.sin(a) * 0.2, cz + r + 0.13], 0.014, 6), "#e8453c", "gloss"); }
      B.add(sph(0.045, x, wy, cz + r + 0.17, 1, 1, 1, 8), "#d9a63a", "brass");
    }
    // pressure dials on little brackets on the pipes (needles vibrate)
    for (let i = 0; i < 2; i++) {
      const x = px + (i ? 0.62 : -0.86), y = py + (i ? 1.3 : 1.05), zz = cz + 0.2;
      B.add(cylZ(0.17, 0.06, x, y, zz, 24), "#d9a63a", "brass"); B.add(rod3([x, y - 0.1, zz - 0.05], [x + (i ? -0.3 : 0.3), y - 0.2, cz], 0.02, 6), "#d9a63a", "brass");
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.15, 28), tmat(X.miniDialTex(i), "paint", 0.3)); face.position.set(x, y, zz + 0.032); face.frustumCulled = false; R.add(face);
      const nd = new THREE.Mesh(needleGeo(0.12, 0.008), pmat("matte")); nd.position.set(x, y, zz + 0.04); nd.frustumCulled = false; nd.userData.base = i ? 0.9 : -0.6; this.miniNeedles.push(nd); R.add(nd);
    }
    // ---- the BPM meter on the right lobe (bracket + big dial) ----
    const bx = px + 0.4, by = py + 0.35, bz = cz + 0.42;
    B.add(cylZ(0.23, 0.07, bx, by, bz, 28), "#d9a63a", "brass"); B.add(torusZ(0.225, 0.02, bx, by, bz + 0.035, 28, 8), "#f2d27a", "brass");
    const bf = new THREE.Mesh(new THREE.CircleGeometry(0.2, 36), tmat(X.bpmFaceTex(), "paint", 0.3)); bf.position.set(bx, by, bz + 0.042); bf.frustumCulled = false; R.add(bf);
    this.bpmNeedle = new THREE.Mesh(needleGeo(0.17, 0.012), pmat("matte")); this.bpmNeedle.position.set(bx, by, bz + 0.052); this.bpmNeedle.frustumCulled = false; R.add(this.bpmNeedle);
    B.add(cylZ(0.03, 0.04, bx, by, bz + 0.056, 12), "#d9a63a", "brass");
    // ---- the CRANK: hub, drive shaft into the pump, flywheel (rim + 5 spokes + weight), handle ----
    const CL = CRANK_L;
    B.add(cylX(0.06, 0.62, (CL[0] + px - 0.52) / 2 - 0.02, CL[1] - 0.02, CL[2] - 0.03, 14), "#9aa0ac", "chrome");
    B.add(boxG(0.3, 0.36, 0.26, px - 0.56, CL[1], CL[2] - 0.1), "#d9a63a", "brass"); B.add(cylZ(0.07, 0.3, px - 0.56, CL[1], CL[2] + 0.06, 14), "#9aa0ac", "chrome");
    B.add(cylZ(0.09, 0.18, CL[0], CL[1], CL[2] - 0.08, 16), "#6a6f7c", "chrome"); // the axle block behind the wheel
    B.build(R);
    const wb = new Batch(), wz = 0.0;
    wb.add(torusZ(0.38, 0.05, 0, 0, wz, 48, 12), "#3a3f55", "gloss");
    for (let k = 0; k < 5; k++) { const a = (k * TAU) / 5; wb.add(rod3([0, 0, wz], [Math.cos(a) * 0.37, Math.sin(a) * 0.37, wz], 0.03, 8), "#8a90a2", "chrome"); }
    wb.add(cylZ(0.1, 0.1, 0, 0, wz + 0.02, 18), "#d9a63a", "brass"); wb.add(cylZ(0.05, 0.14, 0, 0, wz + 0.04, 12), "#e8453c", "gloss");
    wb.add(cylZ(0.065, 0.06, -0.3, 0, wz, 14), "#3a3f55", "gloss");
    wb.add(rod3([CRANK_RADIUS, 0, wz], [CRANK_RADIUS, 0, wz + 0.14], 0.022, 8), "#9aa0ac", "chrome"); wb.add(cylZ(0.04, 0.16, CRANK_RADIUS, 0, wz + 0.1, 12), "#e8453c", "gloss");
    wb.build(this.wheel);
    this.wheel.position.set(CL[0], CL[1], CL[2]); R.add(this.wheel);
    this.blur = new THREE.Mesh(new THREE.CircleGeometry(0.46, 40), new THREE.MeshBasicMaterial({ map: streakTex(), transparent: true, opacity: 0, depthWrite: false })); this.blur.layers.set(NOINK); this.blur.frustumCulled = false; this.blur.position.set(0, 0, 0.06); this.wheel.add(this.blur);
    // ---- the TURBO lever box (a post on the deck, right of the pump) ----
    const tb = new Batch(), lx = px + 0.95, ly = HEART_DECK + 0.5, lz = cz + 0.55;
    tb.add(boxG(0.36, 0.6, 0.2, lx, ly, lz), "#32323e", "gloss"); tb.add(cylY(0.03, 0.5, lx, HEART_DECK + 0.25 - 0.28, lz, 8), "#9aa0ac", "chrome");
    tb.add(boxG(0.1, 0.5, 0.1, lx, HEART_DECK + 0.25, lz - 0.1), "#6a6f7c", "paint"); tb.build(R);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.12), tmat(X.turboPlateTex(), "paint", 0.3)); plate.position.set(lx, ly + 0.2, lz + 0.102); plate.frustumCulled = false; R.add(plate);
    this.lever = new THREE.Group(); this.lever.position.set(lx, ly - 0.05, lz + 0.11);
    const lb = new Batch(); lb.add(cylZ(0.04, 0.05, 0, 0, 0, 12), "#9aa0ac", "chrome"); lb.add(rod3([0, 0, 0.02], [0, 0.17, 0.02], 0.014, 6), "#d9a63a", "brass"); lb.add(sph(0.034, 0, 0.19, 0.02, 1, 1, 1, 10), "#e8302a", "gloss"); lb.build(this.lever); R.add(this.lever);
    // ---- the RETURNS inlet: a conveyor from the manifold bell into the pump's lower-right port ----
    const bB = new Batch(), A = BELT[0], Z = BELT[1], len = A.distanceTo(Z), ang = Math.atan2(Z.y - A.y, Z.x - A.x);
    const mid = A.clone().lerp(Z, 0.5);
    const frame = new THREE.Group(); frame.position.copy(mid); frame.rotation.z = ang; R.add(frame);
    const fb = new Batch();
    for (const dz of [-0.15, 0.15]) fb.add(boxG(len + 0.1, 0.07, 0.04, 0, -0.03, dz), "#3a3f55", "gloss");
    for (let i = 0; i < 8; i++) fb.add(cylZ(0.035, 0.3, -len / 2 + 0.03 + (i / 7) * (len - 0.06), 0.0, 0, 10), "#aab0c0", "chrome");
    fb.build(frame);
    this.beltMap = ctex("hr_belt", 256, 64, (g) => { g.fillStyle = "#3b3f4d"; g.fillRect(0, 0, 256, 64); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#4a4f60" : "#2d303c"; g.fillRect(i * 32, 0, 18, 64); } g.fillStyle = "#f7c42a"; g.fillRect(0, 0, 256, 6); g.fillRect(0, 58, 256, 6); }).clone();
    this.beltMap.repeat.set(3, 1); this.beltMap.wrapS = this.beltMap.wrapT = THREE.RepeatWrapping; this.beltMap.needsUpdate = true;
    this.belt = new THREE.Mesh(new THREE.BoxGeometry(len, 0.02, 0.28), [pmat("matte"), pmat("matte"), tmat(this.beltMap, "matte", 0.2), pmat("matte"), pmat("matte"), pmat("matte")]); frame.add(this.belt);
    const bgp = this.belt.geometry; bgp.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(bgp.getAttribute("position").count * 3).fill(0.3), 3));
    this.belt.position.set(0, 0.04, 0); this.belt.frustumCulled = false;
    // the manifold bell mouth that dumps onto the belt, the intake port on the pump
    bB.add(cylY(0.22, 0.06, A.x, A.y + 0.52, A.z, 24), "#d9a63a", "brass"); bB.add(cylY(0.36, 0.27, A.x, A.y + 0.355, A.z, 28, 0.2), "#1c6f9a", "gloss"); bB.add(cylY(0.37, 0.03, A.x, A.y + 0.225, A.z, 28), "#d9a63a", "brass");
    bB.add(cylX(0.17, 0.08, Z.x - 0.02, Z.y + 0.1, Z.z, 18), "#d9a63a", "brass"); bB.add(boxG(0.06, 0.34, 0.34, Z.x - 0.07, Z.y + 0.08, Z.z), "#3a3f55", "gloss");
    for (const sx of [-1, 1]) bB.add(boxG(0.05, 0.4, 0.05, A.x + sx * 0.1, A.y - 0.2, A.z - 0.12), "#6a6f7c", "paint");
    bB.add(boxG(0.05, 0.4, 0.05, Z.x + 0.2, Z.y - 0.2, Z.z + 0.1), "#6a6f7c", "paint"); bB.build(R);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.23), tmat(X.returnsTex(), "paint", 0.28)); sg.position.set(INLET_L[0] + 0.02, INLET_L[1] + 0.58, INLET_L[2] + 0.34); sg.frustumCulled = false; R.add(sg);
    // ---- steam puffs (NOINK sprites), 2 vents x 10 ----
    for (let i = 0; i < 20; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex(), color: "#ffffff", transparent: true, opacity: 0, depthWrite: false, fog: false })); s.layers.set(NOINK); s.frustumCulled = false; s.visible = false; R.add(s); this.steam.push(s); }
  }
  update(id: number, t: number) {
    const N = neckAt(id, t), turbo = N.turbo, HL = HEART_L;
    const b = heartBeat(id, t), a = 1 + 0.35 * turbo;
    this.pump.scale.set(1 + 0.05 * b * a, 1 - 0.07 * b * a, 1 + 0.06 * b * a);
    const j = turbo * 0.012; this.pump.position.set(HL[0] + (hash(Math.floor(t * 30), 1) - 0.5) * j * 2, HL[1] + (hash(Math.floor(t * 30), 2) - 0.5) * j * 2, HL[2]);
    // crank: rotation = crankAng (story crank turns); handle starts at +x
    const turns = id === 2 ? bodyAt(id, t).crank : N.crank; this.wheel.rotation.z = TAU * turns;
    (this.blur.material as THREE.MeshBasicMaterial).opacity = 0.55 * cl01((turbo - 0.15) / 0.5); this.blur.rotation.z = -TAU * turns * 1.3;
    this.bpmNeedle.rotation.z = -(-2.2 + ((N.bpm - 60) / 90) * 4.4) + 0.03 * Math.sin(t * 40) * turbo;
    this.miniNeedles.forEach((m, i) => { m.rotation.z = -((m.userData.base as number) + 0.12 * Math.sin(t * (9 + 5 * i) + i) + 0.35 * turbo * (1 + 0.15 * Math.sin(t * 50))); });
    this.lever.rotation.z = -0.55 * (1 - 2 * turbo); // up (normal) -> thrown down (turbo)
    const flow = 1 - 0.75 * bodyAt(id, t).ret; this.beltMap.offset.x = -(t * 0.35 * (id === 2 ? flow : 1)) % 1;
    // steam: 2 vents on the valve wheels, active in TURBO
    const act = cl01((turbo - 0.05) / 0.3);
    this.steam.forEach((s, i) => {
      const v = i % 2, k = Math.floor(i / 2), ph = ((t * (1.1 + 0.2 * v) + k / 10) % 1), vx = HL[0] + (v ? 0.24 : -0.36), vy = v ? 7.9 : 7.55, on = act > 0.02 && ph < 0.999;
      s.visible = on; if (!on) return;
      s.position.set(vx + (v ? 0.18 : -0.18) * (0.3 + ph) + Math.sin(k * 3.1 + ph * 4) * 0.05, vy + 0.1 + ph * 0.8, HL[2] + 0.28);
      const sc = 0.12 + ph * 0.5; s.scale.set(sc, sc, 1); (s.material as THREE.SpriteMaterial).opacity = 0.7 * act * Math.sin(Math.PI * ph) ** 0.7;
    });
    void HEART_W;
  }
}
/** a thin needle pointing +y from its pivot (origin) with a round hub: for rotation.z */
export const needleGeo = (len: number, w: number) => {
  const sh = new THREE.Shape(); sh.moveTo(-w, -len * 0.18); sh.lineTo(-w * 0.6, len * 0.7); sh.lineTo(0, len); sh.lineTo(w * 0.6, len * 0.7); sh.lineTo(w, -len * 0.18); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: w * 0.8, bevelEnabled: false }); const c = new THREE.Color("#2a1a20"), n = g.getAttribute("position").count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};
void sweep;
