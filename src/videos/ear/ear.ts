// OWNER: interior agent. INSIDE BEAN's EAR (shots 2 + 4), EAR = (1000,0,0): a VERTICAL CUTAWAY DIORAMA with an open
// front (the cut face at z +CUT_Z, painted like a cake slice: pink lining / speckled bone / cream cartilage / pink skin,
// ink lines between the layers). Top: the EAR CANAL ("outside": a fleshy half-pipe running left to the glowing outer-ear
// OPENING, ear-hair reeds, a jar of EAR WAX on a ledge). Middle: the EARDRUM, a pearly translucent DRUM SKIN lying
// horizontal as the room's ceiling skylight, stretched in a real brass drum shell (lugs, tension rods, an "EARDRUM CO."
// badge), backlit, BULGING UP like a balloon on drumBulge (glossy, hot pink, the fibres stretch, the shell creaks, a
// BOING wobble on "balloon"). Below: the cosy MIDDLE-EAR ROOM (ear-pattern wallpaper, plum wainscot, honey floorboards,
// a braided rug, beams, a teal armchair, a tasselled lamp, a coat rack, a snake plant, pictures that swing as the plane
// climbs) and the three OSSICLES made literal (a carpenter's HAMMER whose handle is glued to the drum and rocks with it,
// an ANVIL hanging from a beam, a riding STIRRUP on the OVAL WINDOW hatch; museum tags). The SECRET TUNNEL MOUTH on the
// back wall: a pair of fleshy LIPS in a brass porthole, pursed shut (pinched tighter on "squeezed", trembling on the
// yawn, gulping), that SNAP open into a round mouth; behind it the TUBE: a pink ribbed water slide with rushing slide
// water and two STRING LIGHT strands that switch on in a chase on the snap, a "THROAT" sign partway down.
// (The molecules + the GUARD = cast cards; the map, altimeter, sign, spirit level = props.)
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SHOTS, EAR, V3, W, DRUM_L, DOOR_L, earAt, balAt } from "./story";
import { EU, emat, drumMat, tubeMat, waterMat, cutMat, CUT_NP, refreshTint, tubeGeo, merge, rodGeo, mesh, C, TAU, lerp, sm, cl01, spr, wig, h1 } from "./ear_kit";
import { wallpaperTex, floorTex, rugTex, wainTex, badgeTex, stencilTex, throatTex, hatchTex, samplerTex, portraitTex, planePicTex, waxTex, labelTex } from "./ear_tex";
import { buildArmchair, buildLamp, buildCoatRack, buildPlant, buildPicture, buildOssicles, Lamp, Ossicles, halo, card } from "./ear_room";

const Ea = (x: number, y: number, z: number): V3 => [EAR[0] + x, EAR[1] + y, EAR[2] + z];
// ---------------- CONTRACTS (world metres; LOCAL = relative to EAR) ----------------
/** the middle-ear ROOM (local): floor y 0, ceiling y ROOM.h (the drum skylight sits in it), side walls x0/x1, back wall
 *  front face z0, the open CUT front z1 (the cameras stand at z > z1 or inside the room, never in a wall) */
export const ROOM = { x0: -2.0, x1: 2.0, z0: -1.78, z1: 1.2, h: 2.6 };
export const CUT_Z = ROOM.z1;
/** the ear CANAL above the drum (local y range) and the outer-ear OPENING (world; a bright elliptical glow up-left: the
 *  outside world / cabin light; the outside molecules drift away toward it on earAt.thin) */
export const CANAL = { y0: 2.6, y1: 4.6, x0: -2.6, x1: 1.8, z0: -1.6, z1: 0.6 };
export const OPENING_AT: V3 = Ea(-2.4, 4.2, -0.6);
/** the EARDRUM: membrane centre (world, == EAR + story DRUM_L exactly), radius; drumBulge = how far the membrane centre
 *  rises (m, up into the canal) at (id,t): 0 flat -> 0.55 domed (earAt.bulge), a small damped wobble when the air
 *  rushes out and in "balanced" (shot 4) */
export const DRUM_AT: V3 = Ea(...DRUM_L);
export const DRUM_R = 1.05;
export const drumBulge = (id: number, t: number) => {
  if (id === 2) return 0.55 * earAt(id, t).bulge;
  if (id === 4) return 0.04 * Math.sin(t * 9) * (1 - balAt(id, t).calm);
  return 0;
};
/** the drum membrane's centre point at (id,t) (top of the dome): molecules bounce on / press against it */
export const drumTop = (id: number, t: number): V3 => [DRUM_AT[0], DRUM_AT[1] + drumBulge(id, t), DRUM_AT[2]];
/** the secret TUNNEL MOUTH (world centre, == EAR + story DOOR_L exactly; faces +z) + radius; doorOpen 0 = squeezed shut
 *  (pursed lips), 1 = a round open tunnel (snap with a rubbery overshoot) */
export const DOOR_AT: V3 = Ea(...DOOR_L);
export const DOOR_R = 0.45;
export const doorOpen = (id: number, t: number) => { const o = earAt(id, t).open; return o <= 0 ? 0 : o + 0.18 * Math.sin(o * Math.PI) * (1 - o); };
/** the TUBE (the slide): control points (world) from the mouth back + down toward the throat, and its inner radius.
 *  The slide itself follows a smooth Catmull-Rom curve through these points (ribs never closer than 0.41 m to it; the
 *  string-light bulbs ~0.37 m). The RUSH camera ride follows it to ~y -0.1. tubeAt(u) = a point ON THAT SMOOTH
 *  CENTRELINE (u 0..1 by arc length, mouth -> the last control point): the cast's sliding molecules ride it. */
export const TUBE_PATH: V3[] = [Ea(1.05, 0.62, -1.78), Ea(1.05, 0.56, -2.3), Ea(1.05, 0.05, -2.75), Ea(1.05, -1.0, -3.2), Ea(1.05, -2.5, -3.6)];
export const TUBE_R = 0.42;
// the smooth centreline (world), extended past the last control point so the slide runs on out of sight
const TUBE_EXT: V3 = Ea(1.05, -3.6, -3.85);
const CURVE = new THREE.CatmullRomCurve3([...TUBE_PATH, TUBE_EXT].map((p) => new THREE.Vector3(...p)), false, "centripetal");
const U_LAST = (TUBE_PATH.length - 1) / TUBE_PATH.length; // curve parameter of the last control point
const ARC = (() => {
  const n = 600, P: THREE.Vector3[] = [], L: number[] = [0];
  for (let i = 0; i <= n; i++) P.push(CURVE.getPoint((i / n) * U_LAST));
  for (let i = 1; i <= n; i++) L.push(L[i - 1] + P[i].distanceTo(P[i - 1]));
  return { P, L, len: L[n] };
})();
export const tubeAt = (u: number): V3 => {
  const s = cl01(u) * ARC.len, L = ARC.L;
  let lo = 0, hi = L.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] < s) lo = m; else hi = m; }
  const k = (s - L[lo]) / Math.max(1e-9, L[hi] - L[lo]), a = ARC.P[lo], b = ARC.P[hi];
  return [a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k];
};
/** where the molecules live (world boxes): INSIDE = the room under the drum, OUTSIDE = the canal above it */
export const IN_BOX = { x0: Ea(-1.6, 0, 0)[0], x1: Ea(1.5, 0, 0)[0], y0: 0, y1: 2.35, z0: Ea(0, 0, -1.3)[2], z1: Ea(0, 0, 0.6)[2] };
export const OUT_BOX = { x0: Ea(-2.0, 0, 0)[0], x1: Ea(1.4, 0, 0)[0], y0: 2.85, y1: 4.3, z0: Ea(0, 0, -1.2)[2], z1: Ea(0, 0, 0.3)[2] };
/** the GUARD's soles (the muscle bouncer beside the tunnel mouth; cast draws him) */
export const GUARD_AT: V3 = Ea(1.72, 0, -1.35);

// ---------------- layout (LOCAL) ----------------
const CEIL = 2.5, CFL = 2.66;                  // the room's ceiling underside / the canal floor top (the slab between)
const DX = DRUM_L[0], DY = DRUM_L[1], DZ = DRUM_L[2];
const HOLE_R = 1.09, BAND_Y0 = 2.35 - DY, BAND_Y1 = 2.69 - DY, BAND_R = 1.062; // drum shell (hoop-local y)
const XL = -2.45, XR = 1.9, ZB = -1.6, RC = 0.15, RR = 0.7; // canal ends, back wall, corner radii
const canF = (x: number) => CFL + 0.74 * sm((-1.4 - x) / 1.05);   // canal floor (rises toward the opening)
const canR = (x: number) => 4.5 + 0.5 * sm((-1.0 - x) / 1.45);    // canal roof
const OPEN_C = { z: -0.6, y: 4.2, rz: 0.62, ry: 0.55 };            // the outer-ear opening on the left cap
const ANVIL_PIV: V3 = [1.55, 2.38, -0.35];
const HAMMER_H: V3 = [1.25, 2.08, -0.35];                         // the hammer head (rests on the anvil horn)
/** TEMP debug camera for stills (MUST be null when reporting): [pos, look, fov] local */
const DEBUG_CAM: [V3, V3, number] | null = null;

/** the canal cross-section (z, y) at x, from the floor-back corner round to the roof front edge */
const canProf = (x: number): [number, number][] => {
  const F = canF(x), Rf = canR(x), out: [number, number][] = [];
  for (let k = 0; k <= 6; k++) { const a = 1.5 * Math.PI - (k / 6) * (Math.PI / 2); out.push([ZB + RC + RC * Math.cos(a), F + RC + RC * Math.sin(a)]); }
  for (let k = 0; k <= 12; k++) { const a = Math.PI - (k / 12) * (Math.PI / 2); out.push([ZB + RR + RR * Math.cos(a), Rf - RR + RR * Math.sin(a)]); }
  for (let k = 1; k <= 8; k++) out.push([lerp(ZB + RR, CUT_Z, k / 8), Rf]);
  return out;
};
const setUV = (g: THREE.BufferGeometry, f: (x: number, y: number, z: number) => [number, number]) => {
  const p = g.getAttribute("position"), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const [u, v] = f(p.getX(i), p.getY(i), p.getZ(i)); uv[i * 2] = u; uv[i * 2 + 1] = v; }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g;
};
const shell = (g: THREE.BufferGeometry, m: THREE.Material) => mesh(g, m, 0, 0, 0, false);

type Pic = { p: THREE.Group; sgn: number };
export class Ear {
  root = new THREE.Group();
  private hoop = new THREE.Group();
  private memb!: THREE.Mesh; private membU!: Record<string, THREE.IUniform>; private mR!: Float32Array; private lastB = "";
  private mouth!: THREE.Mesh; private mA!: Float32Array; private mS!: Float32Array; private lastM = ""; private mC0!: Float32Array; private mC1!: Float32Array;
  private tubeU!: Record<string, THREE.IUniform>; private waterU!: Record<string, THREE.IUniform>;
  private bulbs!: THREE.InstancedMesh; private bulbS: number[] = []; private bulbHalos: THREE.Sprite[] = [];
  private oss!: Ossicles; private lamp!: Lamp; private pics: Pic[] = []; private hairs: THREE.Group[] = [];

  constructor() {
    const R = this.root;
    R.position.set(...EAR);
    R.visible = false;
    this.buildRoom();
    this.buildCanal();
    this.buildCut();
    this.buildDrum();
    this.buildMouth();
    this.buildTube();
    this.buildDressing();
    R.traverse((o) => { o.frustumCulled = false; });
  }

  // ---------------- the room shell ----------------
  private buildRoom() {
    const R = this.root, Rm = ROOM;
    const wp = emat("plain", { map: wallpaperTex(), spec: 0.08, shin: 12, rim: [0.18, 0.1, 0.1] });
    // back wall with the round hole for the mouth
    const bw = new THREE.Shape([new THREE.Vector2(Rm.x0, 0), new THREE.Vector2(Rm.x1, 0), new THREE.Vector2(Rm.x1, CEIL), new THREE.Vector2(Rm.x0, CEIL)]);
    const hole = new THREE.Path(); hole.absarc(DOOR_L[0], DOOR_L[1], 0.5, 0, TAU, true); bw.holes.push(hole);
    const bg = new THREE.ShapeGeometry(bw, 48).translate(0, 0, Rm.z0);
    R.add(shell(setUV(bg, (x, y) => [x / 0.5, y / 0.5]), wp));
    // side walls
    for (const s of [-1, 1]) {
      const g = new THREE.PlaneGeometry(Rm.z1 - Rm.z0, CEIL).rotateY(-s * Math.PI / 2).translate(s * Rm.x1, CEIL / 2, (Rm.z0 + Rm.z1) / 2);
      R.add(shell(setUV(g, (_x, y, z) => [z / 0.5, y / 0.5]), wp));
    }
    // floor + rug
    const fl = new THREE.PlaneGeometry(Rm.x1 - Rm.x0, Rm.z1 - Rm.z0).rotateX(-Math.PI / 2).translate(0, 0, (Rm.z0 + Rm.z1) / 2);
    R.add(shell(setUV(fl, (x, _y, z) => [x / 1.2, z / 1.2]), emat("wood", { map: floorTex(), spec: 0.35, shin: 50, rim: [0.2, 0.12, 0.08] })));
    const rug = mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.018, 64), [emat("plain", { color: "#c83a4a" }), emat("plain", { map: rugTex(), spec: 0.05 }), emat("plain", { color: "#c83a4a" })], -0.05, 0.009, -0.3, false);
    rug.scale.set(1, 1, 0.82); R.add(rug);
    // the wainscot (plum panels) + the dado rail, along the side walls and the back wall (clear of the mouth)
    const wt = wainTex();
    const wain = (n: number) => { const t = wt.clone(); t.repeat.set(n, 1); t.needsUpdate = true; return emat("plain", { map: t, spec: 0.25, shin: 30 }); };
    const WH = 0.78, rails: THREE.BufferGeometry[] = [];
    const piece = (x0: number, x1: number, z0: number, z1: number, alongX: boolean) => {
      const L = alongX ? x1 - x0 : z1 - z0, n = Math.max(1, Math.round(L / 0.5));
      const g = alongX ? new THREE.BoxGeometry(L, WH, 0.03) : new THREE.BoxGeometry(0.03, WH, L);
      R.add(mesh(g, wain(n), (x0 + x1) / 2, WH / 2, (z0 + z1) / 2, false));
      rails.push(alongX ? new THREE.BoxGeometry(L, 0.045, 0.05).translate((x0 + x1) / 2, WH + 0.01, (z0 + z1) / 2 + 0.01) : new THREE.BoxGeometry(0.05, 0.045, L).translate((x0 + x1) / 2 + (x0 < 0 ? 0.01 : -0.01), WH + 0.01, (z0 + z1) / 2));
    };
    piece(Rm.x0, Rm.x0 + 0.03, Rm.z0 + 0.03, Rm.z1, false);
    piece(Rm.x1 - 0.03, Rm.x1, Rm.z0 + 0.03, Rm.z1, false);
    piece(Rm.x0, 0.5, Rm.z0, Rm.z0 + 0.03, true);
    piece(1.62, Rm.x1, Rm.z0, Rm.z0 + 0.03, true);
    R.add(mesh(merge(rails), emat("wood", { color: "#6a2a3a", spec: 0.4, shin: 40 }), 0, 0, 0, false));
    // the ceiling underside (fleshy, veiny) with the drum hole + the hole's wall + two attic beams
    const cs = new THREE.Shape([new THREE.Vector2(Rm.x0, Rm.z0), new THREE.Vector2(Rm.x1, Rm.z0), new THREE.Vector2(Rm.x1, Rm.z1), new THREE.Vector2(Rm.x0, Rm.z1)]);
    const ch = new THREE.Path(); ch.absarc(DX, DZ, HOLE_R, 0, TAU, true); cs.holes.push(ch);
    R.add(shell(new THREE.ShapeGeometry(cs, 64).rotateX(Math.PI / 2).translate(0, CEIL, 0), emat("flesh", { color: "#f08a96", spec: 0.35, shin: 30, side: THREE.DoubleSide })));
    R.add(shell(new THREE.CylinderGeometry(HOLE_R, HOLE_R, CFL - CEIL, 64, 1, true).translate(DX, (CEIL + CFL) / 2, DZ), emat("flesh", { color: "#c85a6a", side: THREE.DoubleSide })));
    const beams: THREE.BufferGeometry[] = [];
    for (const x of [-1.55, 1.55]) beams.push(new THREE.BoxGeometry(0.15, 0.13, Rm.z1 - Rm.z0 - 0.01).translate(x, CEIL - 0.065, (Rm.z0 + Rm.z1) / 2 - 0.005));
    beams.push(new THREE.BoxGeometry(Rm.x1 - Rm.x0 - 0.01, 0.1, 0.12).translate(0, CEIL - 0.05, Rm.z0 + 0.06));
    R.add(mesh(merge(beams), emat("wood", { color: "#8a5030", spec: 0.3, shin: 30 }), 0, 0, 0, true));
  }

  // ---------------- the ear canal ----------------
  private buildCanal() {
    const R = this.root;
    const fleshM = emat("flesh", { vc: true, spec: 0.45, shin: 34, rim: [0.4, 0.16, 0.2], side: THREE.DoubleSide, veins: 0.45 });
    // the sweep (back wall + roof), x from the opening cap to the right end
    const NX = 90, NP = canProf(0).length;
    const P: number[] = [], Cc: number[] = [], idx: number[] = [];
    const cA = C("#f49aa0"), cB = C("#e66a82"), tc = new THREE.Color();
    for (let i = 0; i <= NX; i++) {
      const x = lerp(XL, XR, i / NX), pr = canProf(x);
      pr.forEach(([z, y], j) => {
        const bump = 0.03 * Math.sin(x * 7 + j * 0.9) * Math.sin(j * 0.6) * (i > 0 && i < NX ? 1 : 0);
        P.push(x, y + (j > 6 ? bump : 0), z + (j > 6 && j < 19 ? bump : 0));
        tc.copy(cB).lerp(cA, sm((y - CFL) / 1.6) * 0.8).multiplyScalar(0.94 + 0.12 * h1(i * 13 + j * 7)); Cc.push(tc.r, tc.g, tc.b);
      });
    }
    for (let i = 0; i < NX; i++) for (let j = 0; j < NP - 1; j++) { const a = i * NP + j, b = a + 1, c = a + NP, d = c + 1; idx.push(a, c, b, b, c, d); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); sg.setAttribute("color", new THREE.Float32BufferAttribute(Cc, 3)); sg.setIndex(idx); sg.computeVertexNormals();
    R.add(shell(sg, fleshM));
    // the flat floor round the drum (shape y = -z) + the rising floor toward the opening
    const fs = new THREE.Shape([new THREE.Vector2(-1.4, -CUT_Z), new THREE.Vector2(XR, -CUT_Z), new THREE.Vector2(XR, -ZB), new THREE.Vector2(-1.4, -ZB)]);
    const fh = new THREE.Path(); fh.absarc(DX, -DZ, HOLE_R, 0, TAU, true); fs.holes.push(fh);
    const flM = emat("flesh", { color: "#ec7a8a", spec: 0.45, shin: 34, rim: [0.4, 0.16, 0.2], side: THREE.DoubleSide });
    R.add(shell(new THREE.ShapeGeometry(fs, 64).rotateX(-Math.PI / 2).translate(0, CFL, 0), flM));
    const rf = new THREE.PlaneGeometry(1, 1, 24, 16), rp = rf.getAttribute("position");
    for (let i = 0; i < rp.count; i++) { const x = lerp(XL, -1.4, rp.getX(i) + 0.5), z = lerp(ZB, CUT_Z, rp.getY(i) + 0.5); rp.setXYZ(i, x, canF(x), z); }
    rf.computeVertexNormals(); R.add(shell(rf, flM));
    // the end caps: the right end (closed) and the left one with the OPENING
    const capShape = (x: number, withHole: boolean) => {
      const pr = canProf(x), F = canF(x);
      const s = new THREE.Shape(); s.moveTo(CUT_Z, F); s.lineTo(pr[0][0], F);
      for (const [z, y] of pr) s.lineTo(z, y);
      s.lineTo(CUT_Z, canR(x)); s.closePath();
      if (withHole) { const h = new THREE.Path(); h.absellipse(OPEN_C.z, OPEN_C.y, OPEN_C.rz, OPEN_C.ry, 0, TAU, true, 0); s.holes.push(h); }
      const g = new THREE.ShapeGeometry(s, 40), p = g.getAttribute("position");
      for (let i = 0; i < p.count; i++) p.setXYZ(i, x, p.getY(i), p.getX(i));
      g.computeVertexNormals(); return g;
    };
    R.add(shell(capShape(XR, false), flM));
    R.add(shell(capShape(XL, true), flM));
    // the OPENING: a fleshy rim + the bright outside beyond (warm cabin light)
    const rim: V3[] = []; for (let k = 0; k <= 72; k++) { const a = (k / 72) * TAU; rim.push([XL + 0.01, OPEN_C.y + Math.sin(a) * (OPEN_C.ry + 0.04), OPEN_C.z + Math.cos(a) * (OPEN_C.rz + 0.04)]); }
    R.add(mesh(tubeGeo(rim, (u) => 0.075 * (1 + 0.15 * Math.sin(u * TAU * 5)), 12, (u) => C("#e85a74").lerp(C("#ffa0a0"), 0.5 + 0.5 * Math.sin(u * TAU * 7))), emat("flesh", { vc: true, spec: 0.5, shin: 40, veins: 0.3 }), 0, 0, 0, false));
    const gl = document.createElement("canvas"); gl.width = gl.height = 256;
    { const g = gl.getContext("2d")!, gr = g.createRadialGradient(150, 110, 10, 128, 128, 180); gr.addColorStop(0, "#fffbe8"); gr.addColorStop(0.4, "#ffe6a8"); gr.addColorStop(1, "#ffb070"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }
    const gt = new THREE.CanvasTexture(gl); gt.colorSpace = THREE.SRGBColorSpace;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 40).scale(0.95, 0.85, 1), new THREE.MeshBasicMaterial({ map: gt, color: new THREE.Color(1.35, 1.2, 1.05), fog: false }));
    disc.rotation.y = Math.PI / 2; disc.position.set(XL - 0.25, OPEN_C.y, OPEN_C.z); disc.layers.set(NOINK); R.add(disc);
    const hz = halo(new THREE.Color(1.0, 0.8, 0.5), 2.2, 0.5); hz.position.set(XL + 0.15, OPEN_C.y, OPEN_C.z); R.add(hz);
  }

  // ---------------- the cut face (the cake slice) ----------------
  private buildCut() {
    const R = this.root;
    const room = [new THREE.Vector2(ROOM.x0, 0), new THREE.Vector2(ROOM.x1, 0), new THREE.Vector2(ROOM.x1, CEIL), new THREE.Vector2(ROOM.x0, CEIL)];
    const NC = (CUT_NP - room.length) / 2, canal: THREE.Vector2[] = [];
    for (let i = 0; i < NC; i++) { const x = lerp(XL, XR, i / (NC - 1)); canal.push(new THREE.Vector2(x, canF(x))); }
    for (let i = 0; i < NC; i++) { const x = lerp(XR, XL, i / (NC - 1)); canal.push(new THREE.Vector2(x, canR(x))); }
    const box = new THREE.Vector4(-0.2, 2.3, 3.3, 3.45), rad = 1.3;
    const outer = new THREE.Shape(), x0 = box.x - box.z, x1 = box.x + box.z, y0 = box.y - box.w, y1 = box.y + box.w;
    outer.moveTo(x0 + rad, y0); outer.lineTo(x1 - rad, y0); outer.absarc(x1 - rad, y0 + rad, rad, -Math.PI / 2, 0, false);
    outer.lineTo(x1, y1 - rad); outer.absarc(x1 - rad, y1 - rad, rad, 0, Math.PI / 2, false);
    outer.lineTo(x0 + rad, y1); outer.absarc(x0 + rad, y1 - rad, rad, Math.PI / 2, Math.PI, false);
    outer.lineTo(x0, y0 + rad); outer.absarc(x0 + rad, y0 + rad, rad, Math.PI, 1.5 * Math.PI, false);
    outer.holes.push(new THREE.Path(room.slice().reverse()), new THREE.Path(canal.slice().reverse()));
    const g = new THREE.ShapeGeometry(outer, 24).translate(0, 0, CUT_Z);
    R.add(shell(g, cutMat([...room, ...canal], room.length, box, rad)));
    // the slice's outer side (its thickness, seen at grazing angles)
    const pts = outer.getPoints(24), P: number[] = [], idx: number[] = [];
    pts.forEach((p) => P.push(p.x, p.y, CUT_Z, p.x, p.y, CUT_Z - 0.9));
    for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); sg.setIndex(idx); sg.computeVertexNormals();
    R.add(shell(sg, emat("flesh", { color: "#ff9a8c", spec: 0.3, side: THREE.DoubleSide, veins: 0.3 })));
  }

  // ---------------- the eardrum ----------------
  private buildDrum() {
    const R = this.root, H = this.hoop;
    H.position.set(DX, DY, DZ); R.add(H);
    // the membrane: a polar grid (rings x angles), displaced per frame
    const NR = 40, NA = 128, P: number[] = [], aR: number[] = [], aA: number[] = [], idx: number[] = [];
    for (let i = 0; i <= NR; i++) for (let j = 0; j <= NA; j++) {
      const r = (i / NR) * DRUM_R, a = (j / NA) * TAU;
      P.push(r * Math.cos(a), 0, r * Math.sin(a)); aR.push(i / NR); aA.push(a);
    }
    for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aR", new THREE.Float32BufferAttribute(aR, 1)); g.setAttribute("aA", new THREE.Float32BufferAttribute(aA, 1));
    g.setIndex(idx); g.computeVertexNormals();
    this.mR = new Float32Array(aR);
    const m = drumMat(); this.membU = m.uniforms;
    this.memb = mesh(g, m, 0, 0, 0, false); H.add(this.memb);
    // the drum SHELL: a brass band, beads top + bottom, lugs + tension rods, the maker's badge
    const brass = emat("brass", { color: "#e0a83a", spec: 1.0, shin: 90, rim: [0.4, 0.3, 0.1] });
    H.add(mesh(new THREE.CylinderGeometry(BAND_R, BAND_R, BAND_Y1 - BAND_Y0, 96, 1, true).translate(0, (BAND_Y0 + BAND_Y1) / 2, 0), emat("brass", { color: "#e0a83a", spec: 1.0, shin: 90, side: THREE.DoubleSide }), 0, 0, 0, false));
    H.add(mesh(new THREE.TorusGeometry(BAND_R, 0.024, 10, 96).rotateX(Math.PI / 2), brass, 0, BAND_Y0, 0, false));
    H.add(mesh(new THREE.TorusGeometry(BAND_R, 0.03, 10, 96).rotateX(Math.PI / 2), brass, 0, BAND_Y1, 0, false));
    const lugs: THREE.BufferGeometry[] = [], rods: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU + 0.26;
      if (Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))) < 0.3) continue; // the level hangs at the front
      if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.2) continue; // the hammer handle passes out at +x
      const c = Math.cos(a), s = Math.sin(a), r = BAND_R + 0.03;
      lugs.push(new THREE.BoxGeometry(0.05, 0.08, 0.04).rotateY(-a).translate(c * r, BAND_Y0 + 0.07, s * r));
      rods.push(rodGeo(new THREE.Vector3(c * (BAND_R + 0.035), BAND_Y0 - 0.005, s * (BAND_R + 0.035)), new THREE.Vector3(c * (BAND_R + 0.035), CEIL - DY - 0.01, s * (BAND_R + 0.035)), 0.009, 6));
      rods.push(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 8).translate(c * (BAND_R + 0.035), BAND_Y0 - 0.02, s * (BAND_R + 0.035)));
    }
    H.add(mesh(merge(lugs), emat("brass", { color: "#c8c8d0", spec: 0.9, shin: 80 }), 0, 0, 0, false));
    H.add(mesh(merge(rods), brass, 0, 0, 0, false));
    const ba = Math.PI / 2 + 0.62, bc = card(badgeTex(), 0.22, 0.11);
    bc.position.set(Math.cos(ba) * (BAND_R + 0.006), BAND_Y0 + 0.08, Math.sin(ba) * (BAND_R + 0.006)); bc.rotation.y = Math.PI / 2 - ba; H.add(bc);
  }

  // ---------------- the tunnel mouth (lips in a brass porthole) ----------------
  private buildMouth() {
    const R = this.root, G = new THREE.Group(); G.position.set(...DOOR_L); R.add(G);
    const NS = 14, NK = 3, NA = 96, rows = NS + 1 + NK;
    const n = rows * (NA + 1), P = new Float32Array(n * 3), Cc = new Float32Array(n * 3), Cc1 = new Float32Array(n * 3), idx: number[] = [];
    this.mA = new Float32Array(n); this.mS = new Float32Array(n);
    const seam = C("#6a1424"), lip = C("#e8506a"), lipHi = C("#f47a8a"), skin = C("#f4a0a2"), deep = C("#4a0c1c"), tc = new THREE.Color();
    for (let r = 0; r < rows; r++) for (let j = 0; j <= NA; j++) {
      const v = r * (NA + 1) + j, s = r < NK ? -(NK - r) : (r - NK) / NS;
      this.mA[v] = (j / NA) * TAU; this.mS[v] = s;
      if (s < 0) tc.copy(deep);
      else if (s < 0.05) tc.copy(seam).lerp(lip, s / 0.05);
      else if (s < 0.5) tc.copy(lip).lerp(lipHi, Math.exp(-(((s - 0.22) / 0.12) ** 2)) * 0.7);
      else tc.copy(lip).lerp(skin, sm((s - 0.5) / 0.18));
      Cc[v * 3] = tc.r; Cc[v * 3 + 1] = tc.g; Cc[v * 3 + 2] = tc.b;
      // open: the inner lip edge rolls into the pink tube lining (no dark seam)
      if (s < 0) tc.copy(C("#e8788c"));
      else if (s < 0.05) tc.copy(C("#d8506a")).lerp(lip, s / 0.05);
      Cc1[v * 3] = tc.r; Cc1[v * 3 + 1] = tc.g; Cc1[v * 3 + 2] = tc.b;
    }
    this.mC0 = Cc.slice(); this.mC1 = Cc1;
    for (let r = 0; r < rows - 1; r++) for (let j = 0; j < NA; j++) { const a = r * (NA + 1) + j, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("color", new THREE.BufferAttribute(Cc, 3)); g.setIndex(idx);
    this.mouth = mesh(g, emat("flesh", { vc: true, spec: 0.6, shin: 50, rim: [0.45, 0.2, 0.22], side: THREE.DoubleSide, veins: 0.15 }), 0, 0, 0, true);
    G.add(this.mouth);
    this.poseMouth(0, 0, 0, 0, 0);
    // the brass porthole: flange, ring, rivets
    const brass = emat("brass", { color: "#e0a83a", spec: 1.0, shin: 90, rim: [0.4, 0.3, 0.1] });
    G.add(mesh(new THREE.RingGeometry(0.46, 0.6, 64), brass, 0, 0, 0.006, false));
    G.add(mesh(new THREE.TorusGeometry(0.49, 0.04, 12, 64), brass, 0, 0, 0.03, true));
    const rv: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU + 0.2; rv.push(new THREE.SphereGeometry(0.016, 8, 6).scale(1, 1, 0.6).translate(Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0.012)); }
    G.add(mesh(merge(rv), brass, 0, 0, 0, false));
    // the stencil "SECRET TUNNEL (shhh)" above the sign
    const st = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.2), new THREE.MeshBasicMaterial({ map: stencilTex(), transparent: true, depthWrite: false, color: new THREE.Color(0.85, 0.75, 0.75) }));
    st.position.set(0, 0.85, 0.004); st.layers.set(NOINK); st.renderOrder = 2; G.add(st);
  }
  /** lips: sq squeeze, oo open (may overshoot past 1), yw yawn tremble, gp gulp, t time */
  private poseMouth(sq: number, oo: number, yw: number, gp: number, t: number) {
    const g = this.mouth.geometry, P = (g.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    const ok = Math.min(1, oo), ro = Math.min(0.465, 0.4 * Math.max(oo, 0));
    const Wd = (0.76 - 0.2 * sq - 0.06 * gp) / 2, hc = 0.012 * (1 - ok);
    const Zc = 0.1 + 0.07 * sq + 0.03 * gp;
    const n = this.mA.length;
    for (let v = 0; v < n; v++) {
      const a = this.mA[v], s = this.mS[v], ca = Math.cos(a), sa = Math.sin(a);
      const tremble = 0.02 * yw * Math.sin(t * 40 + a * 3);
      // the inner edge: a pursed slit -> a round O
      const ix = lerp(Wd * ca, ro * ca, ok), iy = lerp(hc * sa, ro * sa, ok);
      const zI = lerp(Zc, -0.04, ok) + tremble;
      if (s < 0) {
        const r = Math.round(-s) - 1, k = [1, 0.75, 0.4][r], rr = 0.415;
        P[v * 3] = lerp(ix, rr * ca, k); P[v * 3 + 1] = lerp(iy, rr * sa, k); P[v * 3 + 2] = zI - [0.3, 0.14, 0.05][r] - (0.03 + 0.06 * gp) * (1 - ok); // (qa1) the dark throat rings stay BEHIND the pursed lips (on the GULP 548 they poked through the squeeze ripples as dark blotches)
        continue;
      }
      const q = Math.pow(s, 0.85), ox = 0.5 * ca, oy = 0.5 * sa;
      const zc = Zc * Math.pow(1 - s, 1.3) + 0.04 * Math.exp(-(((s - 0.24) / 0.13) ** 2)) + 0.012 * sq * Math.cos(a * 18) * (1 - s) * sm(s / 0.1);
      const zo = 0.075 * Math.sin(Math.PI * Math.min(1, s / 0.55)) - 0.04 * Math.pow(1 - s, 4);
      const z = lerp(zc, zo, ok) * (1 - sm((s - 0.8) / 0.2)) + tremble * (1 - s);
      P[v * 3] = lerp(ix, ox, q); P[v * 3 + 1] = lerp(iy, oy, q); P[v * 3 + 2] = z;
    }
    (g.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    g.computeVertexNormals();
    if (this.mC0) {
      const ca = g.getAttribute("color") as THREE.BufferAttribute, A = ca.array as Float32Array, k = sm(ok * 1.4);
      for (let i = 0; i < A.length; i++) A[i] = this.mC0[i] + (this.mC1[i] - this.mC0[i]) * k;
      ca.needsUpdate = true;
    }
  }

  // ---------------- the tube (the water slide) ----------------
  private buildTube() {
    const R = this.root, E = new THREE.Vector3(...EAR);
    const total = CURVE.getLength(), ds = 0.03, NSg = Math.ceil(total / ds), NA = 48;
    const frames: { c: THREE.Vector3; t: THREE.Vector3; top: THREE.Vector3; side: THREE.Vector3; s: number }[] = [];
    for (let i = 0; i <= NSg; i++) {
      const u = CURVE.getUtoTmapping(i / NSg, 0), c = CURVE.getPoint(u).sub(E), t = CURVE.getTangent(u).normalize();
      const bot = new THREE.Vector3(0, -1, 0).addScaledVector(t, t.y).normalize(), top = bot.clone().negate(), side = new THREE.Vector3().crossVectors(t, top);
      frames.push({ c, t, top, side, s: (i / NSg) * total });
    }
    const ring = (rad: (s: number, a: number) => number, a0: number, a1: number, na: number, col?: (s: number, a: number) => THREE.Color, s0 = 0) => {
      const P: number[] = [], S: number[] = [], A: number[] = [], Cc: number[] = [], idx: number[] = [];
      const F = frames.filter((f) => f.s >= s0);
      F.forEach((f) => {
        for (let j = 0; j <= na; j++) {
          const a = lerp(a0, a1, j / na), r = rad(f.s, a);
          const p = f.c.clone().addScaledVector(f.top, Math.cos(a) * r).addScaledVector(f.side, Math.sin(a) * r);
          P.push(p.x, p.y, p.z); S.push(f.s); A.push(a);
          const c = col ? col(f.s, a) : C("#ffffff"); Cc.push(c.r, c.g, c.b);
        }
      });
      for (let i = 0; i < F.length - 1; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + 1, c = a + na + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aS", new THREE.Float32BufferAttribute(S, 1)); g.setAttribute("aAng", new THREE.Float32BufferAttribute(A, 1));
      g.setAttribute("color", new THREE.Float32BufferAttribute(Cc, 3)); g.setIndex(idx); g.computeVertexNormals();
      return g;
    };
    const rib = (s: number) => Math.pow(0.5 + 0.5 * Math.cos((TAU * s) / 0.3), 6);
    const tm = tubeMat(); this.tubeU = tm.uniforms;
    R.add(mesh(ring((s) => 0.445 - 0.018 * rib(s), -Math.PI, Math.PI, NA, (s) => C("#e8788c").lerp(C("#ffb0b4"), rib(s) * 0.7)), tm, 0, 0, 0, false));
    const wm = waterMat(); this.waterU = wm.uniforms;
    R.add(mesh(ring(() => 0.405, Math.PI - 0.85, Math.PI, 8, undefined, 0.22), wm, 0, 0, 0, false));
    R.add(mesh(ring(() => 0.405, -Math.PI, -Math.PI + 0.85, 8, undefined, 0.22), wm, 0, 0, 0, false));
    // the far end: a dim warm glow (the throat, far below)
    const fe = frames[frames.length - 1];
    const endDisc = new THREE.Mesh(new THREE.CircleGeometry(0.47, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 0.12, 0.14) }));
    endDisc.position.copy(fe.c); endDisc.lookAt(fe.c.clone().sub(fe.t)); R.add(endDisc); // (looked at before parenting: local == world)
    // the string lights: two strands (cable with clips, sagging) + bulbs every 0.24 m
    const SP = 0.24, ANG = 1.05, cables: THREE.BufferGeometry[] = [], bulbP: THREE.Vector3[] = [];
    const at = (s: number) => { const i = Math.min(frames.length - 2, Math.max(0, Math.floor(s / ds))), k = (s - frames[i].s) / ds, A = frames[i], B = frames[i + 1];
      return { c: A.c.clone().lerp(B.c, k), t: A.t.clone().lerp(B.t, k).normalize(), top: A.top.clone().lerp(B.top, k).normalize(), side: A.side.clone().lerp(B.side, k).normalize() }; };
    const strandPt = (s: number, sg: number, dr: number) => {
      const f = at(s), ph = ((s - 0.08) / (2 * SP)) % 1, r = 0.41 - 0.03 * Math.sin(Math.PI * ph) - dr, a = sg * ANG;
      return f.c.clone().addScaledVector(f.top, Math.cos(a) * r).addScaledVector(f.side, Math.sin(a) * r);
    };
    for (const sg of [-1, 1]) {
      const pts: V3[] = [];
      for (let s = 0.08; s < total - 0.1; s += 0.03) { const p = strandPt(s, sg, 0); pts.push([p.x, p.y, p.z]); }
      cables.push(tubeGeo(pts, () => 0.007, 5));
      for (let s = 0.08 + SP / 2; s < total - 0.15; s += SP) { bulbP.push(strandPt(s, sg, 0.022)); this.bulbS.push(s); }
    }
    R.add(mesh(merge(cables), emat("plain", { color: "#2a3a2a", spec: 0.3 }), 0, 0, 0, false));
    this.bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 10, 8).scale(1, 1.3, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), bulbP.length);
    const m4 = new THREE.Matrix4();
    bulbP.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); this.bulbs.setMatrixAt(i, m4); this.bulbs.setColorAt(i, C("#806860")); });
    this.bulbs.castShadow = false; this.bulbs.frustumCulled = false; R.add(this.bulbs);
    bulbP.forEach((p) => { const h = halo(new THREE.Color(1, 0.7, 0.4), 0.2, 0); h.position.copy(p); h.visible = false; R.add(h); this.bulbHalos.push(h); });
    // the "THROAT" sign partway down (tilted toward the riders, its inner edge >= 0.32 m from the centreline)
    const f = at(1.95), n = f.side.clone().multiplyScalar(-0.65).addScaledVector(f.t, -0.76).normalize();
    const sign = card(throatTex(), 0.24, 0.18);
    sign.position.copy(f.c).addScaledVector(f.side, 0.405).addScaledVector(f.top, 0.06); sign.up.copy(f.top); sign.lookAt(sign.position.clone().add(n));
    R.add(sign);
  }

  // ---------------- the dressing ----------------
  private buildDressing() {
    const R = this.root;
    buildArmchair(R, -1.56, 0.78, 1.05);
    this.lamp = buildLamp(R, -1.72, -1.42);
    buildCoatRack(R, 1.72, 0.82);
    buildPlant(R, -1.74, -0.5);
    this.pics.push({ p: buildPicture(R, samplerTex(), [-1.995, 2.12, 0.3], 0.46, 0.34, "+x", "#c89a40"), sgn: 1 });
    this.pics.push({ p: buildPicture(R, portraitTex(), [-1.995, 2.2, -0.85], 0.3, 0.4, "+x", "#d8a840", true), sgn: 1 });
    this.pics.push({ p: buildPicture(R, planePicTex(), [1.995, 2.0, 0.5], 0.4, 0.3, "-x", "#5a3a2a"), sgn: -1 });
    // the OVAL WINDOW hatch on the right wall + its plate + the STAPES museum plaque
    const hatch = new THREE.Group(); hatch.position.set(1.992, 1.88, -0.35); hatch.rotation.y = -Math.PI / 2; R.add(hatch);
    hatch.add(mesh(new THREE.CircleGeometry(1, 40).scale(0.16, 0.12, 1), emat("wood", { color: "#8a5030", spec: 0.3 }), 0, 0, 0.002, false));
    const ov: V3[] = []; for (let k = 0; k <= 48; k++) { const a = (k / 48) * TAU; ov.push([Math.cos(a) * 0.165, Math.sin(a) * 0.125, 0.008]); }
    hatch.add(mesh(tubeGeo(ov, () => 0.014, 6), emat("brass", { color: "#e0a83a", spec: 0.9, shin: 80 }), 0, 0, 0, false));
    hatch.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), emat("brass", { color: "#e0a83a" }), -0.11, 0, 0.012, false));
    const hp = card(hatchTex(), 0.26, 0.13); hp.position.set(0, -0.22, 0.004); hatch.add(hp);
    const sp = card(labelTex("S", "STAPES", "smallest bone in your body"), 0.34, 0.1275); sp.position.set(0, -0.42, 0.004); hatch.add(sp);
    this.oss = buildOssicles(R, ANVIL_PIV);
    // canal: ear-hair reeds + the EAR WAX jar on a ledge
    const hairM = emat("plain", { color: "#5a3a2a", spec: 0.4, shin: 40, rim: [0.2, 0.15, 0.1] });
    for (const [x, z, h, lean] of [[-1.55, -1.25, 1.0, 0.3], [-1.85, 0.55, 1.15, -0.2], [-2.15, -0.9, 0.9, 0.5], [1.62, -1.32, 0.8, -0.35], [-2.25, 0.2, 0.75, 0.2]] as [number, number, number, number][]) {
      const H = new THREE.Group(); H.position.set(x, canF(x) - 0.02, z); R.add(H); this.hairs.push(H);
      const pts: V3[] = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([lean * 0.35 * u * u, h * u, -0.1 * lean * u * u]); }
      H.add(mesh(tubeGeo(pts, (u) => 0.022 * (1 - 0.85 * u), 6), hairM));
    }
    const ledge = new THREE.Group(); ledge.position.set(-1.0, 3.2, ZB); R.add(ledge);
    const wood = emat("wood", { color: "#8a5030", spec: 0.3 });
    ledge.add(mesh(new THREE.BoxGeometry(0.5, 0.035, 0.2), wood, 0, 0, 0.1));
    for (const x of [-0.18, 0.18]) ledge.add(mesh(new THREE.BoxGeometry(0.03, 0.1, 0.12).translate(0, -0.06, 0.06), wood, x, 0, 0));
    const jar = new THREE.Group(); jar.position.set(-0.06, 0.018, 0.1); ledge.add(jar);
    jar.add(mesh(new THREE.CylinderGeometry(0.075, 0.07, 0.15, 24), emat("plain", { color: "#f2a81a", spec: 0.9, shin: 90, emissive: new THREE.Color(0.35, 0.18, 0.0), rim: [0.5, 0.35, 0.1] }), 0, 0.075, 0));
    jar.add(mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.02, 24), emat("plain", { color: "#d83a3a" }), 0, 0.16, 0));
    jar.add(mesh(new THREE.SphereGeometry(0.06, 12, 8, 0, TAU, 0, Math.PI / 2), emat("plain", { color: "#d83a3a" }), 0, 0.165, 0));
    const lb = card(waxTex(), 0.12, 0.06); lb.position.set(0, 0.07, 0.077); jar.add(lb);
    jar.add(mesh(rodGeo(new THREE.Vector3(0.12, 0, 0.0), new THREE.Vector3(0.2, 0.2, 0.0), 0.008, 6), wood));
    jar.add(mesh(new THREE.SphereGeometry(0.022, 10, 8).scale(1, 1.3, 1), emat("plain", { color: "#f2a81a", spec: 0.9, shin: 80 }), 0.125, 0.01, 0));
    ledge.add(mesh(new THREE.SphereGeometry(0.018, 10, 8).scale(1, 2.2, 1), emat("plain", { color: "#f2a81a", spec: 0.9, shin: 80, emissive: new THREE.Color(0.3, 0.15, 0) }), 0.1, -0.05, 0.19, false));
  }

  // ============================== per frame ==============================
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const R = this.root;
    R.visible = SHOTS[id - 1].place === "ear";
    if (!R.visible) return;
    if (DEBUG_CAM) { const [p, l, fv] = DEBUG_CAM; _cam.position.set(EAR[0] + p[0], p[1], p[2]); _cam.lookAt(EAR[0] + l[0], l[1], l[2]); _cam.fov = fv; _cam.updateProjectionMatrix(); _cam.updateMatrixWorld(); }
    const e = earAt(id, t), bal = balAt(id, t);
    EU.uT.value = t; refreshTint();
    // ---------- the drum ----------
    const bN = cl01(drumBulge(id, t) / 0.55);
    let B = drumBulge(id, t), rip = 0;
    if (id === 2) {
      B += 0.07 * bN * wig(t - W.balloon + 0.03, 15, 0.35) + 0.03 * wig(t - W.swallow + 0.03, 20, 0.25) + 0.05 * wig(t - W.air3, 11, 0.45) * sm((t - W.snaps) / 0.2);
      rip = 0.014 * 4 * e.bulge * (1 - e.bulge);
    }
    B = Math.max(-0.03, B);
    const key = `${id}|${B.toFixed(4)}|${rip > 1e-4 ? t.toFixed(3) : 0}`;
    if (key !== this.lastB) {
      this.lastB = key;
      const g = this.memb.geometry, P = (g.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
      const aB = Math.abs(B), Rs = aB > 1e-4 ? (DRUM_R * DRUM_R + aB * aB) / (2 * aB) : 0, sg = Math.sign(B);
      for (let v = 0; v < this.mR.length; v++) {
        const x = this.mR[v], r = x * DRUM_R;
        let h = 0;
        if (aB > 1e-4) h = sg * (0.5 * (Math.sqrt(Math.max(0, Rs * Rs - r * r)) - (Rs - aB)) + 0.5 * aB * Math.pow(Math.max(0, 1 - x * x), 0.65));
        h += rip * Math.sin(Math.PI * x * 5 - t * 18) * Math.sin(Math.PI * x);
        P[v * 3 + 1] = h;
      }
      (g.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; g.computeVertexNormals();
    }
    this.membU.uT.value = t; (this.membU.uB.value as THREE.Vector4).set(Math.max(bN, id === 2 ? e.bulge : 0), id === 2 ? 1 - Math.max(0, Math.min(1, (t * 30 - 146) / 22)) : 0, 0, 0); // y: (cam) the peachy portal-0 landing glow, fades 146-168
    this.hoop.rotation.set(0.009 * bN * Math.sin(t * 6.3), 0, 0.009 * bN * Math.cos(t * 5.1) + (id === 2 ? 0.006 * wig(t - W.swallow, 14, 0.3) : 0));
    // ---------- the ossicles: the hammer handle glued to the umbo, rocking on the anvil ----------
    {
      const O = this.oss, U = new THREE.Vector3(DX, DY + B - 0.012, DZ), H = new THREE.Vector3(...HAMMER_H);
      const d = U.clone().sub(H), L = d.length();
      O.hammer.position.copy(H); O.hammer.rotation.set(0, 0, Math.atan2(d.y, d.x));
      O.handle.scale.set(L - 0.03, 1, 1);
      O.glue.position.copy(U);
      const nudge = id === 2 ? 0.035 * wig(t - W.balloon + 0.03, 12, 0.4) * bN + 0.02 * wig(t - W.swallow, 16, 0.3) : 0;
      O.anvil.rotation.z = 0.04 * bN + nudge;
      O.stirrup.rotation.z = -0.04 * bN - nudge * 0.8;
      const mid = H.clone().lerp(U, 0.45);
      O.tagM.position.set(mid.x, mid.y - 0.03, mid.z + 0.05); O.tagM.rotation.z = 0.04 * Math.sin(t * 2.1);
      O.tagI.position.set(ANVIL_PIV[0] + 0.02, ANVIL_PIV[1] - 0.72, ANVIL_PIV[2] + 0.07); O.tagI.rotation.z = 0.05 * Math.sin(t * 1.7 + 1);
    }
    // ---------- the mouth ----------
    let on = 0;
    {
      let sq = 0, oo = 0, yw = 0, gp = 0;
      if (id === 2) {
        sq = e.squeeze + 0.3 * wig(t - W.squeezed + 0.06, 24, 0.22);
        const tS = W.snaps - 0.03; oo = t > tS ? Math.max(0, spr(t - tS, 6, 22)) : 0;
        yw = e.yawn; gp = e.gulp;
        on = sm((t - W.snaps + 0.02) / 0.12);
      } else if (id === 4) { oo = 1; on = 1; }
      sq *= 1 - cl01(oo);
      const mk = `${id}|${sq.toFixed(3)}|${oo.toFixed(3)}|${yw > 0.001 ? t.toFixed(3) : 0}|${gp.toFixed(3)}`;
      if (mk !== this.lastM) { this.lastM = mk; this.poseMouth(sq, oo, yw, gp, t); }
    }
    // ---------- the string lights (chase on from the mouth on the snap) ----------
    const head = id === 2 ? (t - W.snaps) * 7 : 99;
    this.tubeU.uT.value = t; (this.tubeU.uO.value as THREE.Vector4).set(on, head, 0.24, 1.05);
    this.waterU.uT.value = t; (this.waterU.uO.value as THREE.Vector4).set(on, 0, 0, 0);
    const cols = [new THREE.Color(1.7, 1.2, 0.55), new THREE.Color(1.7, 0.8, 1.0), new THREE.Color(0.9, 1.4, 1.7)], off = C("#7a6058"), tc = new THREE.Color();
    this.bulbS.forEach((s, i) => {
      const k = on * sm((head - s) / 0.25) * (0.88 + 0.12 * Math.sin(t * 7 + i * 1.7));
      tc.copy(off).lerp(cols[i % 3], k); this.bulbs.setColorAt(i, tc);
      const hl = this.bulbHalos[i]; hl.visible = k > 0.01; hl.material.opacity = 0.75 * k; hl.material.color.copy(cols[i % 3]).multiplyScalar(0.55);
    });
    if (this.bulbs.instanceColor) this.bulbs.instanceColor.needsUpdate = true;
    // ---------- the room: pictures swing on the climb, the lamp chain, ear hairs sway ----------
    const tilt = id === 2 ? e.tilt : id === 4 ? 1 - bal.calm * 0.6 : 0;
    this.pics.forEach((P, i) => {
      let a = 0.11 * tilt * (i === 1 ? -0.8 : 1);
      if (id === 2) a += 0.05 * wig(t - W.plane - 0.1 - 0.05 * i, 4.2, 0.9) + 0.035 * wig(t - W.swallow, 9, 0.4) + 0.02 * wig(t - W.snaps, 10, 0.35);
      P.p.rotation.x = P.sgn * a;
    });
    this.lamp.tassel.rotation.set(0.15 * tilt + 0.06 * Math.sin(t * 2.3), 0, 0.08 * Math.sin(t * 1.9 + 1));
    this.hairs.forEach((Hh, i) => { Hh.rotation.set(0.05 * Math.sin(t * 1.3 + i), 0, 0.06 * Math.sin(t * 1.1 + i * 2) + (id === 2 ? 0.12 * e.thin * Math.sin(t * 3 + i) * (1 - e.rush) : 0)); });
    this.lamp.glow.material.opacity = 0.5 + 0.03 * Math.sin(t * 3);
    // ---------- fake lights (EAR-local) ----------
    {
      const P = EU.uPLp.value, Cc = EU.uPLc.value, Rr = EU.uPLr.value;
      const hot = id === 2 ? e.bulge : 0;
      P[0].set(DX, DY - 0.5 + B * 0.4, DZ); Cc[0].set(1.0, 0.78, 0.6).lerp(new THREE.Vector3(1.0, 0.45, 0.6), hot).multiplyScalar(0.85 + 0.5 * hot); Rr[0] = 1.9;
      P[1].set(XL + 0.5, OPEN_C.y - 0.2, OPEN_C.z); Cc[1].set(1.0, 0.85, 0.62).multiplyScalar(0.9); Rr[1] = 2.2;
      P[2].set(-1.72, 1.44, -1.42); Cc[2].set(1.0, 0.65, 0.3).multiplyScalar(0.75); Rr[2] = 0.95;
      P[3].set(DOOR_L[0], DOOR_L[1], DOOR_L[2] + 0.25); Cc[3].set(1.0, 0.62, 0.42).multiplyScalar(0.9 * on); Rr[3] = 1.1;
      EU.uS.value.set(hot, on, id === 2 ? e.rush : 0, 0);
    }
  }
}
