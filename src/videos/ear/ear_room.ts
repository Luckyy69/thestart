// OWNER: interior agent. The cosy dressing of the middle-ear ROOM (EAR-local coordinates, floor y 0): a teal velvet
// ARMCHAIR with a doily, a tasselled standing LAMP, a COAT RACK (bowler hat, striped scarf, umbrella), a potted snake
// PLANT, swinging framed PICTURES, and the three OSSICLES made literal: a carpenter's HAMMER (handle glued to the drum),
// a blacksmith's ANVIL hanging from a beam, a riding STIRRUP pressing on the OVAL WINDOW hatch, each with a museum label.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { NOINK } from "../bridge/ink";
import { V3 } from "./story";
import { emat, mesh, merge, rodGeo, tubeGeo, C, TAU, h1 } from "./ear_kit";
import { labelTex } from "./ear_tex";

const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const rbox = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3));
let _soft: THREE.Texture | null = null;
export const softTex = () => {
  if (_soft) return _soft;
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const g = cv.getContext("2d")!, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.3, "rgba(255,255,255,0.45)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  _soft = new THREE.CanvasTexture(cv); return _soft;
};
export const halo = (col: THREE.Color, size: number, op = 0.7) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: op }));
  s.scale.setScalar(size); s.layers.set(NOINK); s.renderOrder = 5; s.frustumCulled = false; return s;
};
/** a flat textured card (labels, pictures) with an unlit-ish painted look */
export const card = (tex: THREE.Texture, w: number, h: number, transparent = false) => {
  const m = emat("plain", { map: tex, spec: 0.05, shin: 10, alphaTest: transparent ? 0.4 : 0, rim: [0.1, 0.08, 0.08] });
  return mesh(new THREE.PlaneGeometry(w, h), m, 0, 0, 0, false);
};

export const buildArmchair = (G: THREE.Group, x: number, z: number, yaw: number) => {
  const A = new THREE.Group(); A.position.set(x, 0, z); A.rotation.y = yaw; G.add(A);
  const vel = emat("velvet", { color: "#2a9a92", spec: 0.15, shin: 20, rim: [0.2, 0.3, 0.3] });
  A.add(mesh(rbox(0.74, 0.2, 0.66, 0.08), vel, 0, 0.32, 0));                       // seat base
  A.add(mesh(rbox(0.56, 0.12, 0.56, 0.06), vel, 0, 0.46, 0.04));                     // cushion
  A.add(mesh(rbox(0.74, 0.62, 0.18, 0.09), vel, 0, 0.7, -0.26));                     // back
  for (const sx of [-1, 1]) A.add(mesh(rbox(0.15, 0.3, 0.64, 0.07), vel, sx * 0.33, 0.52, 0));
  const wood = emat("wood", { color: "#7a4a2a", spec: 0.3 });
  const legs: THREE.BufferGeometry[] = [];
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) legs.push(rodGeo(v3(sx * 0.3, 0, sz * 0.26), v3(sx * 0.3, 0.24, sz * 0.26), 0.025, 8, 0.035));
  A.add(mesh(merge(legs), wood));
  // a lace doily draped over the back + a little cushion with an ear on it
  const doily = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 24), emat("plain", { color: "#fff8ee", spec: 0.1 }), 0, 0.98, -0.25);
  doily.rotation.x = 0.25; A.add(doily);
  const pil = mesh(rbox(0.3, 0.26, 0.1, 0.05), emat("plain", { color: "#ff8a9a", spec: 0.15 }), 0.08, 0.64, -0.13);
  pil.rotation.set(-0.3, 0.2, 0.15); A.add(pil);
  return A;
};

export type Lamp = { G: THREE.Group; glow: THREE.Sprite; tassel: THREE.Group };
export const buildLamp = (G: THREE.Group, x: number, z: number): Lamp => {
  const L = new THREE.Group(); L.position.set(x, 0, z); G.add(L);
  const brass = emat("brass", { color: "#d8a040", spec: 0.9, shin: 80 });
  L.add(mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.04, 24), brass, 0, 0.02, 0));
  L.add(mesh(rodGeo(v3(0, 0.03, 0), v3(0, 1.42, 0), 0.016, 10), brass));
  // the shade: a mustard frustum with a scalloped fringe
  L.add(mesh(new THREE.CylinderGeometry(0.12, 0.23, 0.26, 28, 1, true), emat("plain", { color: "#f2c44a", spec: 0.1, side: THREE.DoubleSide, emissive: new THREE.Color(0.35, 0.22, 0.05) }), 0, 1.5, 0));
  const fr: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 22; k++) { const a = (k / 22) * TAU; fr.push(new THREE.SphereGeometry(0.022, 8, 6).scale(1, 1.6, 1).translate(Math.cos(a) * 0.23, 1.35, Math.sin(a) * 0.23)); }
  L.add(mesh(merge(fr), emat("plain", { color: "#e8506a", spec: 0.2 })));
  L.add(mesh(new THREE.SphereGeometry(0.06, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.25, 0.7) }), 0, 1.42, 0, false));
  const glow = halo(new THREE.Color(1.0, 0.7, 0.35), 0.9, 0.55); glow.position.set(0, 1.44, 0); L.add(glow);
  // pull chain with a bead (swings on the tilt)
  const tassel = new THREE.Group(); tassel.position.set(0.08, 1.38, 0.08); L.add(tassel);
  tassel.add(mesh(rodGeo(v3(0, 0, 0), v3(0, -0.16, 0), 0.004, 4), brass, 0, 0, 0, false));
  tassel.add(mesh(new THREE.SphereGeometry(0.016, 8, 6), brass, 0, -0.17, 0, false));
  return { G: L, glow, tassel };
};

export const buildCoatRack = (G: THREE.Group, x: number, z: number) => {
  const R = new THREE.Group(); R.position.set(x, 0, z); G.add(R);
  const wood = emat("wood", { color: "#6a3a1e", spec: 0.35, shin: 40 });
  const g: THREE.BufferGeometry[] = [rodGeo(v3(0, 0.05, 0), v3(0, 1.68, 0), 0.026, 10, 0.022)];
  for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.4; g.push(rodGeo(v3(0, 0.22, 0), v3(Math.cos(a) * 0.26, 0.0, Math.sin(a) * 0.26), 0.02, 8)); }
  for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU + 0.8; g.push(rodGeo(v3(0, 1.52, 0), v3(Math.cos(a) * 0.15, 1.62, Math.sin(a) * 0.15), 0.014, 6)); }
  g.push(new THREE.SphereGeometry(0.04, 12, 8).translate(0, 1.7, 0));
  R.add(mesh(merge(g), wood));
  // a bowler hat on a hook
  const hat = new THREE.Group(); hat.position.set(0.12, 1.66, 0.06); hat.rotation.z = -0.3; R.add(hat);
  const blk = emat("plain", { color: "#2a2230", spec: 0.5, shin: 60 });
  hat.add(mesh(new THREE.SphereGeometry(0.1, 18, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.95, 1), blk));
  hat.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.012, 24), blk, 0, 0.0, 0));
  hat.add(mesh(new THREE.CylinderGeometry(0.102, 0.102, 0.025, 24), emat("plain", { color: "#c83a4a" }), 0, 0.02, 0));
  // a striped scarf hanging off another hook
  const sc: V3[] = []; for (let i = 0; i <= 24; i++) { const u = i / 24; sc.push([-0.12 + 0.02 * Math.sin(u * 3), 1.6 - 0.75 * u + 0.05 * Math.sin(u * Math.PI), -0.06 + 0.07 * Math.sin(u * 5)]); }
  const scarf = tubeGeo(sc, () => 0.035, 10, (u) => (Math.floor(u * 12) % 2 ? C("#f2c44a") : C("#3a7ab8")));
  scarf.scale(1, 1, 1);
  R.add(mesh(scarf, emat("plain", { vc: true, spec: 0.1 })));
  // an umbrella leaning on it
  const um = new THREE.Group(); um.position.set(0.1, 0, 0.16); um.rotation.set(0.1, 0, -0.12); R.add(um);
  um.add(mesh(new THREE.ConeGeometry(0.06, 0.62, 12).translate(0, 0.5, 0), emat("plain", { color: "#e8506a", spec: 0.3 })));
  um.add(mesh(rodGeo(v3(0, 0, 0), v3(0, 0.22, 0), 0.008, 6), wood));
  um.add(mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 14, Math.PI).rotateZ(Math.PI).translate(0.035, 0.82, 0), wood));
  return R;
};

export const buildPlant = (G: THREE.Group, x: number, z: number) => {
  const P = new THREE.Group(); P.position.set(x, 0, z); G.add(P);
  P.add(mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.3, 20), emat("plain", { color: "#d8683a", spec: 0.2 }), 0, 0.15, 0));
  P.add(mesh(new THREE.TorusGeometry(0.17, 0.025, 8, 24).rotateX(Math.PI / 2), emat("plain", { color: "#e8784a", spec: 0.2 }), 0, 0.3, 0));
  P.add(mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.02, 20), emat("plain", { color: "#5a3a2a" }), 0, 0.29, 0));
  const lv: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 9; k++) {
    const a = (k / 9) * TAU + h1(k) * 0.6, r = 0.05 + 0.06 * h1(k + 3), h = 0.55 + 0.45 * h1(k + 7);
    const g = new THREE.ConeGeometry(0.045, h, 6, 4).scale(1, 1, 0.35);
    const pos = g.getAttribute("position");
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) + h / 2; pos.setX(i, pos.getX(i) + 0.08 * (y / h) ** 2); }
    g.computeVertexNormals();
    g.rotateZ(-0.12 - 0.15 * h1(k + 11)).rotateY(a).translate(Math.cos(a) * r, 0.3 + h / 2, Math.sin(a) * r);
    lv.push(tint(g, k % 2 ? "#3a9a4a" : "#2a8a3a"));
  }
  P.add(mesh(merge(lv, true), emat("plain", { vc: true, spec: 0.3, shin: 30 })));
  return P;
};
const tint = (g: THREE.BufferGeometry, hex: string) => {
  const c = C(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const y = g.getAttribute("position").getY(i); const k = 0.85 + 0.25 * Math.sin(y * 40); a[i * 3] = c.r * k; a[i * 3 + 1] = c.g * k; a[i * 3 + 2] = c.b * k; }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};

/** a framed picture hanging from a nail at (x,y,z) on a wall whose normal is n ('+x' | '-x' | '+z'); returns the
 *  swing pivot (rotate it about the wall normal) */
export const buildPicture = (G: THREE.Group, tex: THREE.Texture, at: V3, w: number, h: number, n: "+x" | "-x", frameCol: string, oval = false) => {
  const pivot = new THREE.Group(); pivot.position.set(...at); G.add(pivot);
  const face = new THREE.Group(); face.rotation.y = n === "+x" ? Math.PI / 2 : -Math.PI / 2; pivot.add(face);
  const gold = emat("brass", { color: frameCol, spec: 0.7, shin: 60 });
  const cy = -0.07 - h / 2;
  if (oval) {
    const e: V3[] = []; for (let k = 0; k <= 64; k++) { const a = (k / 64) * TAU; e.push([Math.cos(a) * (w / 2 + 0.015), cy + Math.sin(a) * (h / 2 + 0.015), 0.02]); }
    face.add(mesh(tubeGeo(e, () => 0.028, 8), gold, 0, 0, 0, true));
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.5, 48).scale(w, h, 1), emat("plain", { map: tex, spec: 0.05 }));
    disc.position.set(0, cy, 0.015); disc.frustumCulled = false; face.add(disc);
    face.add(mesh(new THREE.CircleGeometry(0.5, 48).scale(w + 0.05, h + 0.05, 1), emat("plain", { color: "#3a2020" }), 0, cy, 0.008, false));
  } else {
    const fr: THREE.BufferGeometry[] = [];
    const t = 0.045;
    fr.push(new THREE.BoxGeometry(w + 2 * t, t, 0.035).translate(0, cy + h / 2 + t / 2, 0.02), new THREE.BoxGeometry(w + 2 * t, t, 0.035).translate(0, cy - h / 2 - t / 2, 0.02));
    fr.push(new THREE.BoxGeometry(t, h, 0.035).translate(-w / 2 - t / 2, cy, 0.02), new THREE.BoxGeometry(t, h, 0.035).translate(w / 2 + t / 2, cy, 0.02));
    face.add(mesh(merge(fr), gold));
    const c = card(tex, w, h); c.position.set(0, cy, 0.012); face.add(c);
    face.add(mesh(new THREE.PlaneGeometry(w, h), emat("plain", { color: "#2a1a1a" }), 0, cy, 0.006, false));
  }
  // the string up to the nail
  const str = emat("plain", { color: "#3a2a20" });
  face.add(mesh(rodGeo(v3(-w * 0.3, cy + h / 2 + 0.02, 0.02), v3(0, 0, 0.02), 0.005, 4), str, 0, 0, 0, false));
  face.add(mesh(rodGeo(v3(w * 0.3, cy + h / 2 + 0.02, 0.02), v3(0, 0, 0.02), 0.005, 4), str, 0, 0, 0, false));
  face.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), emat("brass", { color: "#c8a040" }), 0, 0, 0.02, false));
  return pivot;
};

// ============================== the ossicles ==============================
export type Ossicles = { hammer: THREE.Group; handle: THREE.Mesh; anvil: THREE.Group; stirrup: THREE.Group; tagM: THREE.Group; tagI: THREE.Group; glue: THREE.Mesh };
/** builds the three bones; ear.ts poses them per frame (hammer origin = its head, local +x = along the handle to the umbo) */
export const buildOssicles = (G: THREE.Group, anvilPivot: V3): Ossicles => {
  const steel = emat("brass", { color: "#a8b0c0", spec: 0.9, shin: 90, rim: [0.25, 0.28, 0.35] });
  const iron = emat("plain", { color: "#4a4a58", spec: 0.6, shin: 60, rim: [0.2, 0.2, 0.3] });
  const wood = emat("wood", { color: "#c8884a", spec: 0.3, shin: 40 });
  // ---- the HAMMER (malleus) ----
  const hammer = new THREE.Group(); G.add(hammer);
  const handle = mesh(new THREE.CylinderGeometry(0.028, 0.036, 1, 12).rotateZ(-Math.PI / 2).translate(0.5, 0, 0), wood);
  hammer.add(handle);
  // the head: perpendicular to the handle, striking face down (-y local), a claw up
  const head = new THREE.Group(); head.rotation.x = Math.PI; hammer.add(head); // flipped: the face points along local +y
  head.add(mesh(rbox(0.1, 0.16, 0.1, 0.015), steel, 0, -0.03, 0));
  head.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.04, 16), steel, 0, -0.12, 0));
  for (const s of [-1, 1]) { const cl = mesh(new THREE.ConeGeometry(0.028, 0.16, 8).translate(0, 0.08, 0), steel, 0, 0.04, s * 0.025); cl.rotation.z = -0.5; head.add(cl); }
  head.add(mesh(new THREE.TorusGeometry(0.04, 0.012, 6, 16).rotateY(Math.PI / 2), iron, 0.06, 0.0, 0));
  const glue = mesh(new THREE.SphereGeometry(0.07, 40, 12).scale(1, 0.45, 1), emat("plain", { color: "#ffe9a0", spec: 0.8, shin: 80, rim: [0.3, 0.3, 0.2] }), 0, 0, 0, false);
  G.add(glue);
  // ---- the ANVIL (incus), hanging from the beam on a chain ----
  const anvil = new THREE.Group(); anvil.position.set(...anvilPivot); G.add(anvil);
  const chain: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 4; k++) chain.push(new THREE.TorusGeometry(0.028, 0.008, 6, 12).rotateY(k % 2 ? Math.PI / 2 : 0).translate(0, -0.035 - k * 0.045, 0));
  anvil.add(mesh(merge(chain), iron));
  const ay = -0.3; // the body's centre (local)
  const shape = new THREE.Shape();
  // side profile (x right, y up): face top from the horn tip (left) to the heel (right), waist, foot
  shape.moveTo(-0.37, ay + 0.07); shape.quadraticCurveTo(-0.22, ay + 0.1, -0.12, ay + 0.1); shape.lineTo(0.2, ay + 0.1); shape.lineTo(0.2, ay + 0.02);
  shape.quadraticCurveTo(0.08, ay + 0.0, 0.07, ay - 0.09); shape.lineTo(0.15, ay - 0.15); shape.lineTo(0.15, ay - 0.2); shape.lineTo(-0.15, ay - 0.2); shape.lineTo(-0.15, ay - 0.15);
  shape.lineTo(-0.07, ay - 0.09); shape.quadraticCurveTo(-0.1, ay + 0.02, -0.2, ay + 0.03); shape.quadraticCurveTo(-0.3, ay + 0.04, -0.37, ay + 0.07);
  const ag = new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -0.06);
  anvil.add(mesh(ag, iron));
  anvil.add(mesh(new THREE.TorusGeometry(0.03, 0.009, 6, 12), iron, 0, ay + 0.12, 0)); // the eye the chain hooks into
  anvil.add(mesh(rodGeo(v3(0, -0.035 - 3 * 0.045, 0), v3(0, ay + 0.14, 0), 0.008, 6), iron));
  // ---- the STIRRUP (stapes), hung sideways off the anvil heel, its tread on the hatch ----
  const stirrup = new THREE.Group(); stirrup.position.set(0.215, ay + 0.0, 0); anvil.add(stirrup);
  const arch: V3[] = []; for (let k = 0; k <= 32; k++) { const a = Math.PI / 2 + (k / 32) * Math.PI; arch.push([0.16 + 0.16 * Math.cos(a), 0.1 * Math.sin(a), 0]); }
  stirrup.add(mesh(tubeGeo(arch, () => 0.017, 8), steel));
  stirrup.add(mesh(rbox(0.026, 0.23, 0.13, 0.008), steel, 0.165, 0, 0));
  stirrup.add(mesh(new THREE.BoxGeometry(0.01, 0.2, 0.1), emat("plain", { color: "#2a2a30" }), 0.175, 0, 0));
  stirrup.add(mesh(new THREE.TorusGeometry(0.025, 0.008, 6, 12).rotateY(Math.PI / 2), steel, -0.01, 0, 0));
  stirrup.add(mesh(rodGeo(v3(-0.03, 0, 0), v3(-0.015, 0, 0), 0.02, 8), emat("plain", { color: "#6a3a1e" })));
  // ---- museum tags (hang plumb; ear.ts places them) ----
  const tag = (key: string, title: string, sub: string, w: number) => {
    const T = new THREE.Group(); G.add(T);
    const c = card(labelTex(key, title, sub), w, w * 0.375); c.position.set(0, -0.12 - w * 0.19, 0.0); T.add(c);
    T.add(mesh(rodGeo(v3(0, 0, 0), v3(0, -0.12, 0), 0.004, 4), emat("plain", { color: "#3a2a20" }), 0, 0, 0, false));
    return T;
  };
  const tagM = tag("M", "MALLEUS", "(the hammer)", 0.3);
  const tagI = tag("I", "INCUS", "(the anvil)", 0.26);
  return { hammer, handle, anvil, stirrup, tagM, tagI, glue };
};
