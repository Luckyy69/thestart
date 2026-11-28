// OWNER: interior agent. The SPA dressing of the synovial spa (JOINT-local coordinates, deck top y DECK_Y): the
// lifeguard's tall white CHAIR (red cross, striped parasol), the chrome pool LADDER, a stack of fluffy TOWELS on a teak
// side table, a striped LOUNGER, the inflatable RING floating in the pool, the "SYNOVIAL SPA" sign, the yellow
// "CAUTION: VERY SLIPPERY" A-frame, spa CANDLES, potted palms, and the fleshy LIGAMENT pillars holding up the capsule.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { NOINK } from "../bridge/ink";
import { V3 } from "./story";
import { jmat, tubeGeo, rodGeo, merge, tint, C, h1, lerp, sm, TAU, softTex, spaSignTex, slipTex, crossTex, stripeTex } from "./joint_kit";

const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o;
};
const rbox = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3));

export type Flame = { s: THREE.Sprite; core: THREE.Mesh; base: THREE.Vector3; ph: number };

/** the lifeguard chair at local (cx, cz), seat TOP at seatY, facing yaw (front = +z rotated by yaw) */
export const buildChair = (G: THREE.Group, cx: number, cz: number, deckY: number, seatY: number, yaw: number) => {
  const C0 = new THREE.Group(); C0.position.set(cx, 0, cz); C0.rotation.y = yaw; G.add(C0);
  const white: THREE.BufferGeometry[] = [];
  const legs: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  for (const [sx, sz] of legs) white.push(rodGeo(v3(0.4 * sx, deckY, 0.34 * sz), v3(0.29 * sx, seatY - 0.04, 0.23 * sz), 0.04, 10));
  white.push(new THREE.BoxGeometry(0.68, 0.06, 0.52).translate(0, seatY - 0.03, 0));                      // seat (top = seatY)
  for (const y of [0.5, 0.85, 1.2]) { const k = (y - deckY) / (seatY - deckY); const hx = lerp(0.4, 0.29, k), hz = lerp(0.34, 0.23, k); white.push(rodGeo(v3(-hx, y, hz), v3(hx, y, hz), 0.032, 8)); } // ladder rungs
  for (const y of [0.7]) { const k = (y - deckY) / (seatY - deckY); const hx = lerp(0.4, 0.29, k), hz = lerp(0.34, 0.23, k); white.push(rodGeo(v3(-hx, y, -hz), v3(hx, y, -hz), 0.028, 8), rodGeo(v3(-hx, y, -hz), v3(-hx, y, hz), 0.028, 8), rodGeo(v3(hx, y, -hz), v3(hx, y, hz), 0.028, 8)); }
  for (const sx of [-1, 1]) {
    white.push(rodGeo(v3(0.29 * sx, seatY - 0.04, -0.23), v3(0.3 * sx, seatY + 0.85, -0.3), 0.035, 10));  // back posts
    white.push(rodGeo(v3(0.3 * sx, seatY, 0.2), v3(0.3 * sx, seatY + 0.32, 0.2), 0.03, 8));                // arm posts
    white.push(rodGeo(v3(0.3 * sx, seatY + 0.32, 0.24), v3(0.3 * sx, seatY + 0.4, -0.29), 0.03, 8));        // arm rails
  }
  white.push(new THREE.BoxGeometry(0.66, 0.06, 0.05).translate(0, seatY + 0.86, -0.3));
  C0.add(mesh(merge(white), jmat("wood", { color: "#fbf7f0", spec: 0.35, shin: 40, rim: [0.25, 0.2, 0.2] })));
  // the red-cross board on the back
  const face = jmat("plain", { map: crossTex(), spec: 0.1, shin: 20, caus: 0.3 }), wb = jmat("plain", { color: "#fbf7f0", spec: 0.3 });
  const board = mesh(new THREE.BoxGeometry(0.48, 0.42, 0.035), [wb, wb, wb, wb, face, wb], 0, seatY + 0.58, -0.3);
  board.rotation.x = -0.12; C0.add(board);
  // the parasol: pole + striped gores + a knob
  const pole = new THREE.Group(); pole.position.set(0.22, seatY + 0.3, -0.33); pole.rotation.set(0.16, 0, -0.1); C0.add(pole);
  pole.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.9, 8), jmat("chrome", { color: "#c8c8d0", spec: 0.9, shin: 90, caus: 0.2 }), 0, 0.85, 0));
  const can = new THREE.ConeGeometry(0.95, 0.38, 16, 1, true);
  const cm = jmat("plain", { map: stripeTex("para", "#ff4a5c", "#fff6ea", 16), spec: 0.15, shin: 20, side: THREE.DoubleSide, caus: 0 });
  pole.add(mesh(can, cm, 0, 1.78, 0));
  pole.add(mesh(new THREE.SphereGeometry(0.05, 10, 8), jmat("plain", { color: "#ff4a5c", spec: 0.5 }), 0, 1.99, 0));
  // scalloped valance (little balls round the rim)
  const sc: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU; sc.push(new THREE.SphereGeometry(0.06, 8, 6).scale(1, 0.7, 1).translate(Math.cos(a) * 0.93, 1.57, Math.sin(a) * 0.93)); }
  pole.add(mesh(merge(sc), jmat("plain", { color: "#ff4a5c", spec: 0.3 })));
  // a life ring hanging off the arm rail (gag + colour)
  const lr = mesh(new THREE.TorusGeometry(0.16, 0.055, 10, 24), jmat("plain", { map: stripeTex("lring", "#ff5a4a", "#ffffff", 8), spec: 0.4, shin: 40 }), -0.36, seatY + 0.12, 0.05);
  lr.rotation.y = Math.PI / 2; C0.add(lr);
  return C0;
};

/** chrome pool ladder at the pool edge angle `ang` (radius R of the pool circle), facing the pool centre */
export const buildLadder = (G: THREE.Group, R: number, ang: number, deckY: number) => {
  const L = new THREE.Group(); L.rotation.y = -ang; G.add(L); // local +x points outward along the radius
  const geos: THREE.BufferGeometry[] = [];
  for (const s of [-0.27, 0.27]) {
    const pts: V3[] = [];
    for (let i = 0; i <= 30; i++) {
      const u = i / 30, a = Math.PI * u;              // a hairpin arc over the coping, then down into the pool
      const x = R + 0.05 + 0.3 * Math.cos(a), y = deckY + 0.08 + 0.85 * Math.sin(a) * (u < 0.5 ? 1 : 1);
      pts.push([x, y, s]);
    }
    for (let i = 1; i <= 10; i++) pts.push([R + 0.05 - 0.3 - 0.02 * i, deckY + 0.08 - 0.09 * i, s]);
    geos.push(tubeGeo(pts, () => 0.035, 10));
  }
  for (const y of [-0.15, -0.42]) geos.push(rodGeo(v3(R - 0.27 - 0.2 * (-y), y, -0.27), v3(R - 0.27 - 0.2 * (-y), y, 0.27), 0.03, 8));
  for (const s of [-0.27, 0.27]) geos.push(new THREE.CylinderGeometry(0.06, 0.07, 0.04, 14).translate(R + 0.35, deckY + 0.02, s));
  const geo = merge(geos);
  L.add(mesh(geo, jmat("chrome", { color: "#d8dde6", spec: 1.0, shin: 110, rim: [0.4, 0.35, 0.4], caus: 0.6 })));
};

/** teak side table with a stack of fluffy folded towels + two rolled ones on top */
export const buildTowels = (G: THREE.Group, x: number, z: number, deckY: number, yaw: number) => {
  const T = new THREE.Group(); T.position.set(x, deckY, z); T.rotation.y = yaw; G.add(T);
  const teak: THREE.BufferGeometry[] = [];
  teak.push(new THREE.BoxGeometry(0.8, 0.05, 0.55).translate(0, 0.46, 0));
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) teak.push(new THREE.BoxGeometry(0.05, 0.44, 0.05).translate(0.34 * sx, 0.22, 0.23 * sz));
  teak.push(new THREE.BoxGeometry(0.72, 0.03, 0.47).translate(0, 0.12, 0));
  T.add(mesh(merge(teak), jmat("wood", { color: "#a86a3a", spec: 0.2, shin: 20 })));
  const cols = ["#ffffff", "#ff9ab8", "#9ae8d8", "#ffffff", "#ffd27a"];
  const tw: THREE.BufferGeometry[] = [];
  let y = 0.485;
  cols.forEach((c, i) => {
    const h = 0.085, w = 0.62 - 0.02 * (i % 2), d = 0.44;
    const g = rbox(w, h, d, 0.04).translate(0.01 * Math.sin(i * 2.1), y + h / 2, 0.012 * Math.cos(i * 1.7));
    g.rotateY(0.04 * Math.sin(i * 3.3));
    tw.push(tint(g, c)); y += h - 0.004;
    // a contrasting stripe band near the fold
    tw.push(tint(new THREE.BoxGeometry(w * 0.98, h * 0.32, 0.02).translate(0.01 * Math.sin(i * 2.1), y - h / 2, d / 2 + 0.004), i % 2 ? "#ffffff" : "#ff6a8a"));
  });
  for (const k of [0, 1]) tw.push(tint(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 18).rotateZ(Math.PI / 2).translate(0, y + 0.075, -0.09 + 0.17 * k), k ? "#9ae8d8" : "#ff9ab8"));
  T.add(mesh(merge(tw, true), jmat("plain", { vc: true, spec: 0.05, shin: 8, rim: [0.35, 0.3, 0.32] })));
  // a cucumber-water jug + glass (spa!)
  T.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.2, 16), jmat("chrome", { color: "#c8f0e0", spec: 0.9, shin: 90, caus: 0.2 }), 0.3, 0.6, 0.15));
};

/** a striped lounger (frame + cushion, raised back) */
export const buildLounger = (G: THREE.Group, x: number, z: number, deckY: number, yaw: number) => {
  const L = new THREE.Group(); L.position.set(x, deckY, z); L.rotation.y = yaw; G.add(L);
  const fr: THREE.BufferGeometry[] = [];
  fr.push(rbox(0.62, 0.06, 1.2, 0.03).translate(0, 0.3, 0.2));
  const back = rbox(0.62, 0.06, 0.7, 0.03).translate(0, 0, 0.35).rotateX(-0.75).translate(0, 0.3, -0.42);
  fr.push(back);
  for (const [sx, sz] of [[-1, 0.7], [1, 0.7], [-1, -0.35], [1, -0.35]]) fr.push(new THREE.BoxGeometry(0.05, 0.3, 0.05).translate(0.27 * sx, 0.15, sz));
  for (const sx of [-1, 1]) fr.push(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 14).rotateZ(Math.PI / 2).translate(0.3 * sx, 0.06, 0.72));
  L.add(mesh(merge(fr), jmat("wood", { color: "#fff8ee", spec: 0.3 })));
  const cush = jmat("plain", { map: stripeTex("loung", "#ff7a9a", "#fff4e8", 10), spec: 0.08, shin: 10 });
  L.add(mesh(rbox(0.56, 0.08, 1.12, 0.035).translate(0, 0.37, 0.2), cush));
  L.add(mesh(rbox(0.56, 0.08, 0.66, 0.035).translate(0, 0.07, 0.33).rotateX(-0.75).translate(0, 0.3, -0.42), cush));
  // a little pillow + sunglasses left behind
  L.add(mesh(rbox(0.4, 0.1, 0.18, 0.05).rotateX(-0.75).translate(0, 0.7, -0.6), jmat("plain", { color: "#fff4e8", spec: 0.05 })));
};

/** the "SYNOVIAL SPA - NO RUNNING" sign on two posts */
export const buildSpaSign = (G: THREE.Group, x: number, z: number, deckY: number, yaw: number) => {
  const S = new THREE.Group(); S.position.set(x, deckY, z); S.rotation.y = yaw; G.add(S);
  const wood = jmat("wood", { color: "#8a5a34", spec: 0.15, shin: 18 });
  for (const sx of [-1.05, 1.05]) { S.add(mesh(new THREE.CylinderGeometry(0.06, 0.075, 3.0, 10), wood, sx, 1.5, -0.04)); S.add(mesh(new THREE.SphereGeometry(0.09, 10, 8), jmat("plain", { color: "#ffcf4a", spec: 0.8, shin: 80 }), sx, 3.04, -0.04)); }
  const face = jmat("plain", { map: spaSignTex(), spec: 0.12, shin: 30, rim: [0.12, 0.1, 0.1], caus: 0.2 }), bk = jmat("plain", { color: "#e8d8c8", spec: 0.3 });
  S.add(mesh(new THREE.BoxGeometry(2.3, 1.15, 0.06), [bk, bk, bk, bk, face, bk], 0, 2.25, 0));
  // a string of warm bulbs along the top edge (emissive, NOINK halos)
  const bulbs: THREE.Vector3[] = [];
  for (let k = 0; k <= 8; k++) { const u = k / 8; bulbs.push(v3(-1.05 + 2.1 * u, 2.95 - 0.12 * Math.sin(Math.PI * u), 0.06)); }
  return { S, bulbs };
};

/** the yellow wet-floor A-frame sign */
export const buildSlipSign = (G: THREE.Group, x: number, z: number, deckY: number, yaw: number) => {
  const S = new THREE.Group(); S.position.set(x, deckY, z); S.rotation.y = yaw; G.add(S);
  const face = jmat("plain", { map: slipTex(), spec: 0.25, shin: 40, rim: [0.12, 0.1, 0.05], caus: 0.4 }), y = jmat("plain", { color: "#ffd21e", spec: 0.3 });
  for (const s of [1, -1]) {
    const p = mesh(new THREE.BoxGeometry(0.46, 0.92, 0.025), [y, y, y, y, s > 0 ? face : y, s > 0 ? y : face], 0, 0, 0);
    p.geometry.translate(0, 0.46, 0); p.rotation.x = -0.2 * s; p.position.set(0, 0, 0.0); S.add(p);
  }
};

/** the inflatable ring (floats; returned so the caller can bob it) */
export const buildRing = (G: THREE.Group) => {
  const g = new THREE.TorusGeometry(0.33, 0.13, 16, 40);
  const r = mesh(g, jmat("plain", { map: stripeTex("ring", "#ff4a6a", "#fff8f0", 12), spec: 0.75, shin: 70, rim: [0.4, 0.25, 0.25], caus: 1.2 }));
  r.rotation.x = -Math.PI / 2; G.add(r); return r;
};

/** potted palm */
export const buildPalm = (G: THREE.Group, x: number, z: number, deckY: number, seed: number, s = 1) => {
  const P = new THREE.Group(); P.position.set(x, deckY, z); P.scale.setScalar(s); G.add(P);
  P.add(mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.42, 18).translate(0, 0.21, 0), jmat("plain", { color: "#f4f0e8", spec: 0.5, shin: 50 })));
  P.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.05, 18).translate(0, 0.42, 0), jmat("plain", { color: "#ff8aa8", spec: 0.3 })));
  const stem: V3[] = []; for (let i = 0; i <= 10; i++) { const u = i / 10; stem.push([0.06 * Math.sin(u * 2 + seed), 0.4 + 1.2 * u, 0.04 * u]); }
  P.add(mesh(tubeGeo(stem, (u) => 0.06 - 0.025 * u, 8, (u) => C("#8a6a3a").lerp(C("#6a8a3a"), u)), jmat("plain", { vc: true, spec: 0.1 })));
  const leaves: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * TAU + seed, droop = 0.6 + 0.3 * h1(k + seed * 7);
    const pts: V3[] = [];
    for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([Math.cos(a) * 0.85 * u, 1.62 + 0.35 * u - droop * u * u, Math.sin(a) * 0.85 * u]); }
    const lg = tubeGeo(pts, (u) => 0.13 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + 0.005, 6, (u, an) => C("#3aa04a").lerp(C("#8ad86a"), 0.5 + 0.5 * Math.cos(an)).multiplyScalar(0.85 + 0.25 * u));
    // flatten the leaf tube into a blade
    const p = lg.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const yy = p.getY(i), row = Math.floor(i / 7), u = Math.min(1, row / 12); const cy = 1.62 + 0.35 * u - droop * u * u; p.setY(i, cy + (yy - cy) * 0.25); }
    lg.computeVertexNormals();
    leaves.push(lg);
  }
  P.add(mesh(merge(leaves, true), jmat("plain", { vc: true, spec: 0.25, shin: 30, rim: [0.2, 0.35, 0.15], side: THREE.DoubleSide })));
};

/** spa candles: little cream pillars with flames (core + NOINK halo sprite) */
export const buildCandles = (G: THREE.Group, spots: V3[], flames: Flame[]) => {
  const wax: THREE.BufferGeometry[] = [];
  const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.1, 0.45) });
  spots.forEach((p, i) => {
    const h = 0.12 + 0.12 * h1(i * 5 + 1), r = 0.05 + 0.025 * h1(i * 3 + 2);
    wax.push(new THREE.CylinderGeometry(r, r, h, 14).translate(p[0], p[1] + h / 2, p[2]));
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6).scale(1, 1.9, 1), flameMat); core.position.set(p[0], p[1] + h + 0.04, p[2]); core.frustumCulled = false; G.add(core);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(1.3, 0.8, 0.35), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    s.position.copy(core.position); s.layers.set(NOINK); s.renderOrder = 5; s.frustumCulled = false; G.add(s);
    flames.push({ s, core, base: core.position.clone(), ph: h1(i * 11) * TAU });
  });
  G.add(mesh(merge(wax), jmat("plain", { color: "#fff2dc", spec: 0.3, shin: 30, rim: [0.4, 0.3, 0.2], emissive: new THREE.Color(0.12, 0.07, 0.03) })));
};

/** a fleshy ligament pillar: a twisted rope column from the deck up into the capsule wall */
export const buildPillar = (G: THREE.Group, pts: V3[], seed: number) => {
  const n = pts.length - 1, sp: V3[] = [];
  const crv = new THREE.CatmullRomCurve3(pts.map((p) => v3(...p)));
  for (let i = 0; i <= 40; i++) { const p = crv.getPoint(i / 40); sp.push([p.x, p.y, p.z]); }
  void n;
  const rad = (u: number, a: number) => (0.5 + 0.38 * Math.exp(-u / 0.08) + 0.3 * sm((u - 0.75) / 0.25) - 0.06 * Math.sin(Math.PI * u)) * (1 + 0.07 * Math.cos(5 * a + u * 14 + seed));
  const g = tubeGeo(sp, rad, 28, (u, a) => {
    const rope = 0.5 + 0.5 * Math.cos(5 * a + u * 14 + seed);
    return C("#c8364e").lerp(C("#ff8a8a"), 0.6 * rope * rope).lerp(C("#ffb0a0"), 0.3 * sm((u - 0.75) / 0.25));
  });
  G.add(mesh(g, jmat("flesh", { vc: true, spec: 0.45, shin: 40, rim: [0.45, 0.18, 0.18], caus: 0.8 })));
};
