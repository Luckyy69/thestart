// OWNER: interior agent. The two flats inside the onion cell (ONION-local coordinates, floor y 0; the visible zone of
// the shot 2 cameras is |x| < ~1.5, so the dressing hugs the dividing wall). LEFT = the ENZYME's tidy little LAB: a
// lab bench (flasks with lavender + green liquids, a test-tube rack, a bunsen burner), the CHALKBOARD of formulas, the
// framed DIPLOMA "ALLIINASE, PhD", a wall clock (its hand ticks), a pot plant, a fluorescent lab lamp. RIGHT = SULFUR's
// slobby bachelor pad: a saggy yellow SOFA (a rubber duck on it), a stack of pizza boxes, a LAVA LAMP (blobs rise), the
// "EAU DE SULFUR" poster, a desk FAN (blades spin) blowing green stink lines, a bare bulb.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { imat, rbox, rodGeo, merge, at, mesh, v3, TAU, C } from "./cell_kit";
const v2 = (x: number, y: number) => new THREE.Vector2(x, y);
import { chalkTex, diplomaTex, clockTex, posterTex, pizzaTex } from "./cell_tex";

/** a flat textured card (pictures, boards) */
const card = (tex: THREE.Texture, w: number, h: number) => mesh(new THREE.PlaneGeometry(w, h), imat("plain", { map: tex, spec: 0.08, shin: 12, glow: 0.12 }), 0, 0, 0, false);

export type LabParts = { G: THREE.Group; hand: THREE.Mesh; liquids: THREE.Mesh[] };
export const buildLab = (G0: THREE.Group, backZ: number): LabParts => {
  const G = new THREE.Group(); G0.add(G);
  // the lab BENCH: white cabinets, a black resin top, little steel handles (x -2.3 .. -0.9 against the back wall)
  const white = imat("plain", { color: "#f2f0ea", spec: 0.3, glow: 0.1 }), black = imat("plain", { color: "#3a3446", spec: 0.6, shin: 60 });
  const bx0 = -2.3, bx1 = -0.92, bz = backZ + 0.3;
  G.add(mesh(rbox(bx1 - bx0, 0.8, 0.56, 0.03), white, (bx0 + bx1) / 2, 0.4, bz));
  G.add(mesh(rbox(bx1 - bx0 + 0.06, 0.06, 0.62, 0.02), black, (bx0 + bx1) / 2, 0.83, bz + 0.02));
  const steel = imat("metal", { color: "#9aa4b0", spec: 0.8, shin: 80 });
  const hs: THREE.BufferGeometry[] = [];
  for (const x of [-2.05, -1.6, -1.15]) hs.push(at(rbox(0.16, 0.025, 0.03, 0.01), x, 0.66, bz + 0.29));
  G.add(mesh(merge(hs), steel));
  // cabinet door seams (thin dark grooves)
  const seams: THREE.BufferGeometry[] = [];
  for (const x of [-1.83, -1.38]) seams.push(at(new THREE.BoxGeometry(0.012, 0.7, 0.01), x, 0.4, bz + 0.282));
  G.add(mesh(merge(seams), imat("plain", { color: "#8a8a96" })));
  // glassware: an Erlenmeyer (lavender), a round flask (green), a beaker, a test-tube rack
  const glass = imat("plain", { color: "#e8f4ff", spec: 0.9, shin: 90, glow: 0.25 });
  const liquids: THREE.Mesh[] = [];
  const erl = new THREE.LatheGeometry([v2(0, 0), v2(0.11, 0), v2(0.115, 0.02), v2(0.04, 0.2), v2(0.035, 0.29), v2(0.045, 0.3)], 20);
  G.add(mesh(erl, glass, -1.12, 0.86, bz - 0.05));
  const liq1 = mesh(new THREE.LatheGeometry([v2(0, 0), v2(0.103, 0), v2(0.108, 0.02), v2(0.075, 0.1), v2(0, 0.1)], 20), imat("plain", { color: "#b48aff", glow: 0.8, spec: 0.5 }), -1.12, 0.865, bz - 0.05);
  G.add(liq1); liquids.push(liq1);
  const fl = new THREE.LatheGeometry([v2(0, 0), v2(0.06, 0.005), v2(0.1, 0.06), v2(0.1, 0.12), v2(0.06, 0.17), v2(0.03, 0.2), v2(0.03, 0.33), v2(0.04, 0.34)], 20);
  G.add(mesh(fl, glass, -1.48, 0.86, bz - 0.08));
  const liq2 = mesh(new THREE.SphereGeometry(0.088, 18, 12, 0, TAU, Math.PI * 0.42, Math.PI * 0.58), imat("plain", { color: "#7ae05a", glow: 0.8, spec: 0.5 }), -1.48, 0.95, bz - 0.08);
  G.add(liq2); liquids.push(liq2);
  G.add(mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.14, 16, 1, true), imat("plain", { color: "#e8f4ff", spec: 0.9, shin: 90, glow: 0.25, side: THREE.DoubleSide }), -1.85, 0.93, bz + 0.02));
  G.add(mesh(new THREE.CylinderGeometry(0.056, 0.052, 0.06, 16), imat("plain", { color: "#ff9ac0", glow: 0.7 }), -1.85, 0.89, bz + 0.02));
  // test-tube rack (wood) + 4 tubes with candy liquids
  const rack = imat("wood", { color: "#c08a52" });
  G.add(mesh(rbox(0.3, 0.03, 0.09, 0.01), rack, -2.12, 0.98, bz - 0.12));
  G.add(mesh(rbox(0.3, 0.02, 0.09, 0.01), rack, -2.12, 0.875, bz - 0.12));
  const tubes: THREE.BufferGeometry[] = [], tl: THREE.BufferGeometry[] = [];
  ["#ff7a9a", "#ffd23a", "#7ad0ff", "#b48aff"].forEach((_, i) => { const x = -2.23 + i * 0.075; tubes.push(at(new THREE.CylinderGeometry(0.016, 0.016, 0.2, 10), x, 0.99, bz - 0.12)); tl.push(at(new THREE.CylinderGeometry(0.014, 0.014, 0.08 + 0.02 * i, 10), x, 0.93 + 0.01 * i, bz - 0.12)); });
  G.add(mesh(merge(tubes), glass));
  const tlm = merge(tl); const tcol: number[] = []; const cols = ["#ff7a9a", "#ffd23a", "#7ad0ff", "#b48aff"].map(C);
  { const per = tlm.getAttribute("position").count / 4; for (let i = 0; i < tlm.getAttribute("position").count; i++) { const c = cols[Math.floor(i / per)]; tcol.push(c.r, c.g, c.b); } }
  tlm.setAttribute("color", new THREE.Float32BufferAttribute(tcol, 3));
  G.add(mesh(tlm, imat("plain", { vc: true, glow: 0.8 })));
  // bunsen burner
  G.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.02, 14), steel, -1.68, 0.87, bz + 0.1));
  G.add(mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.16, 10), steel, -1.68, 0.96, bz + 0.1));
  // CHALKBOARD + DIPLOMA + CLOCK on the back wall
  const cb = card(chalkTex(), 0.92, 0.575); cb.position.set(-1.62, 1.42, backZ + 0.012); G.add(cb);
  const dp = card(diplomaTex(), 0.36, 0.274); dp.position.set(-0.62, 1.56, backZ + 0.012); dp.rotation.z = 0.04; G.add(dp);
  const ck = card(clockTex(), 0.26, 0.26); ck.position.set(-0.62, 1.95, backZ + 0.03); G.add(ck);
  G.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 28), imat("plain", { color: "#c83a3a", spec: 0.4 }), -0.62, 1.95, backZ + 0.013).rotateX(Math.PI / 2));
  const hand = mesh(at(new THREE.BoxGeometry(0.012, 0.09, 0.006), 0, 0.04, 0), imat("plain", { color: "#1c1420" }), -0.62, 1.95, backZ + 0.036, false);
  G.add(hand);
  // a POT PLANT on the floor (terracotta pot, a fat round leafy bush)
  const pot = imat("plain", { color: "#d0703a", spec: 0.15 });
  G.add(mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.26, 18), pot, -1.42, 0.13, 0.62));
  G.add(mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.05, 18), pot, -1.42, 0.27, 0.62));
  const leaf = imat("plain", { color: "#5ab04a", spec: 0.2, glow: 0.12 });
  const lv: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU, t = 0.5 + 0.35 * Math.sin(i * 2.3); lv.push(at(new THREE.SphereGeometry(0.075, 10, 8).scale(0.55, 1.6, 0.35), Math.cos(a) * 0.08, 0.42 + 0.06 * Math.sin(i), Math.sin(a) * 0.08, Math.sin(a) * t, 0, -Math.cos(a) * t)); }
  G.add(mesh(merge(lv), leaf, -1.42, 0, 0.62));
  // the fluorescent LAB LAMP hanging from the ceiling
  G.add(mesh(rbox(0.7, 0.05, 0.16, 0.02), imat("plain", { color: "#e8eaf0", spec: 0.4 }), -1.2, 2.18, -0.35));
  G.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.62, 10).rotateZ(Math.PI / 2), imat("plain", { color: "#f4fbff", emissive: new THREE.Color(1.4, 1.5, 1.6) }), -1.2, 2.14, -0.35, false));
  for (const x of [-1.45, -0.95]) G.add(mesh(rodGeo(v3(x, 2.2, -0.35), v3(x, 2.4, -0.35), 0.006, 6), imat("plain", { color: "#3a3446" })));
  return { G, hand, liquids };
};

export type PadParts = { G: THREE.Group; fan: THREE.Group; blobs: THREE.Mesh[]; stink: THREE.Mesh[] };
export const buildPad = (G0: THREE.Group, backZ: number): PadParts => {
  const G = new THREE.Group(); G0.add(G);
  // the saggy yellow SOFA against the back wall (x 0.9 .. 2.3): a sagging seat, fat arms, a dent where he sits
  const vel = imat("plain", { color: "#f0c63a", spec: 0.12, shin: 14, glow: 0.08 });
  const sx = 1.6, sz = backZ + 0.36;
  G.add(mesh(rbox(1.45, 0.3, 0.62, 0.1), vel, sx, 0.25, sz));
  const seat = rbox(1.2, 0.16, 0.52, 0.07, 4);
  { const p = seat.getAttribute("position"); for (let i = 0; i < p.count; i++) { const x = p.getX(i); if (p.getY(i) > 0) p.setY(i, p.getY(i) - 0.07 * Math.exp(-((x + 0.25) ** 2) / 0.08)); } seat.computeVertexNormals(); }
  G.add(mesh(seat, vel, sx, 0.44, sz + 0.04));
  G.add(mesh(rbox(1.45, 0.5, 0.18, 0.09), vel, sx, 0.62, backZ + 0.11));
  for (const s of [-1, 1]) G.add(mesh(rbox(0.2, 0.42, 0.62, 0.09), vel, sx + s * 0.68, 0.45, sz));
  const legs: THREE.BufferGeometry[] = [];
  for (const [ax, az] of [[-0.62, -0.25], [0.62, -0.25], [-0.62, 0.25], [0.62, 0.25]]) legs.push(rodGeo(v3(sx + ax, 0, sz + az), v3(sx + ax, 0.1, sz + az), 0.025, 8, 0.035));
  G.add(mesh(merge(legs), imat("wood", { color: "#6a3a1a" })));
  // a lumpy cushion + the RUBBER DUCK on the sofa arm
  const cu = mesh(rbox(0.34, 0.28, 0.12, 0.06), imat("plain", { color: "#8ad0a8", spec: 0.1 }), sx + 0.42, 0.62, backZ + 0.25); cu.rotation.set(-0.25, 0.1, -0.2); G.add(cu);
  const duck = imat("plain", { color: "#ffd21a", spec: 0.5, shin: 40, glow: 0.15 });
  const D = new THREE.Group(); D.position.set(sx + 0.68, 0.66, sz + 0.05); D.rotation.y = -0.5; G.add(D);
  D.add(mesh(new THREE.SphereGeometry(0.07, 14, 10).scale(1.3, 0.85, 1), duck, 0, 0.05, 0));
  D.add(mesh(new THREE.SphereGeometry(0.045, 12, 10), duck, 0.05, 0.12, 0));
  D.add(mesh(new THREE.ConeGeometry(0.022, 0.05, 8).rotateZ(-Math.PI / 2), imat("plain", { color: "#ff7a1a" }), 0.11, 0.115, 0));
  D.add(mesh(new THREE.SphereGeometry(0.009, 8, 6), imat("plain", { color: "#1c1420" }), 0.08, 0.135, 0.03));
  // the POSTER above the sofa
  const po = card(posterTex(), 0.46, 0.64); po.position.set(1.32, 1.42, backZ + 0.012); po.rotation.z = -0.05; G.add(po);
  // a stack of PIZZA BOXES on the floor (front right, out of the running lane)
  const box = imat("plain", { color: "#d8b07a", spec: 0.08 });
  for (let i = 0; i < 3; i++) { const b = mesh(rbox(0.38, 0.05, 0.38, 0.01), box, 1.5, 0.026 + i * 0.052, 0.72); b.rotation.y = 0.2 * Math.sin(i * 2.1); G.add(b); }
  const lid = mesh(new THREE.PlaneGeometry(0.36, 0.36), imat("plain", { map: pizzaTex(), spec: 0.05 }), 0, 0, 0, false);
  lid.rotation.set(-Math.PI / 2, 0, 0.2 * Math.sin(4.2)); lid.position.set(1.5, 0.158, 0.72); G.add(lid);
  // the LAVA LAMP on a little crate (front right): a chrome cone base + a glowing orange glass with rising blobs
  G.add(mesh(rbox(0.3, 0.3, 0.3, 0.02), imat("wood", { color: "#b07a42" }), 1.52, 0.15, 0.25));
  const chrome = imat("metal", { color: "#c0c8d4", spec: 0.9, shin: 90 });
  G.add(mesh(new THREE.CylinderGeometry(0.045, 0.085, 0.12, 18), chrome, 1.52, 0.36, 0.25));
  G.add(mesh(new THREE.LatheGeometry([v2(0.042, 0), v2(0.07, 0.12), v2(0.045, 0.3), v2(0.0, 0.3)], 20), imat("plain", { color: "#ff8a3a", glow: 1.4, spec: 0.7, shin: 70 }), 1.52, 0.42, 0.25));
  G.add(mesh(new THREE.CylinderGeometry(0.02, 0.045, 0.06, 18), chrome, 1.52, 0.75, 0.25));
  const blobs: THREE.Mesh[] = [];
  const bm = imat("plain", { color: "#ff3a6a", glow: 1.2 });
  for (let i = 0; i < 3; i++) { const b = mesh(new THREE.SphereGeometry(0.03, 12, 10), bm, 1.52, 0.5, 0.25, false); blobs.push(b); G.add(b); }
  // the desk FAN on the floor (front-left of the pad, blowing at the dividing wall)
  const fan = new THREE.Group(); fan.position.set(0.78, 0, 0.62); fan.rotation.y = -Math.PI / 2 - 0.35; G.add(fan);
  const fanM = imat("plain", { color: "#7ab8d8", spec: 0.4 });
  fan.add(mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.04, 18), fanM, 0, 0.02, 0));
  fan.add(mesh(rodGeo(v3(0, 0.04, 0), v3(0, 0.38, 0), 0.016, 8), chrome));
  fan.add(mesh(new THREE.SphereGeometry(0.05, 12, 10).scale(1, 1, 1.4), fanM, 0, 0.4, -0.04));
  const cage = new THREE.TorusGeometry(0.15, 0.008, 6, 32);
  fan.add(mesh(cage, chrome, 0, 0.4, 0.05));
  const blades = new THREE.Group(); blades.position.set(0, 0.4, 0.05); fan.add(blades);
  const bl: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 3; i++) bl.push(at(new THREE.SphereGeometry(0.06, 10, 6).scale(0.55, 1.15, 0.12), 0, 0.07, 0, 0, 0.3, 0).rotateZ((i / 3) * TAU));
  blades.add(mesh(merge(bl), imat("plain", { color: "#e8f4ff", spec: 0.5, glow: 0.1 }), 0, 0, 0, false));
  // stink lines (green wavy ribbons streaming from the fan + from the sofa): NOINK, animated phase in update
  const stink: THREE.Mesh[] = [];
  const sm2 = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.45, 0.85, 0.2), transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide });
  for (let i = 0; i < 3; i++) {
    const g = new THREE.PlaneGeometry(0.5, 0.018, 24, 1);
    const m = new THREE.Mesh(g, sm2); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 3; G.add(m); stink.push(m);
  }
  // the bare BULB on a cord
  G.add(mesh(rodGeo(v3(0.95, 2.4, -0.35), v3(0.95, 2.12, -0.35), 0.006, 6), imat("plain", { color: "#3a3446" })));
  G.add(mesh(new THREE.SphereGeometry(0.05, 14, 10), imat("plain", { color: "#fff0b0", emissive: new THREE.Color(1.8, 1.4, 0.6) }), 0.95, 2.07, -0.35, false));
  return { G, fan: blades, blobs, stink };
};
