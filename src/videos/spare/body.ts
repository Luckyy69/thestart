// OWNER: agent b (interior / props). The GAG MACHINES of "Spare Part", pure functions of (id, t) keyed off story nameAt / swingAt / turnAt
// / cordStateAt / fixAt. Built (helpers: body_sp_tex canvases, body_sp_cord THE CORD + the hammock math, body_sp_vine THE VINE):
//   THE LABEL STAND (shot 1, PARK; LABEL_L, LABEL_Y, LABEL_TILT, nameAt.rise): a museum exhibit label: a heavy round brass foot, a brass post,
//     a slanted DEEP-GREEN enamel PLAQUE in a brass frame (two brass finials) reading EXACTLY "PALMARIS" / "LONGUS" (cream serif capitals,
//     each line ~7 % of the frame height in C1name), a tiny red velvet rope swag to a mini stanchion on its RIGHT (away from BEAN). Fully
//     UNDER THE LAWN (hidden) until 306, then SPRINGS UP (rise: the story spring, an overshoot hop) + a churned DIRT RING that grows round
//     its foot + turf clods flying out and shrinking away as they land; it wobbles to rest. The plaque is offset a little screen-right of
//     the post so it clears BEAN's head.
//   THE VINE (shot 3): body_sp_vine VineRig (pivot -> swingAt.grip, trailing bow, twisted strands, leaves, the short tuft behind the ape).
//   THE ROLLER DOOR + THE BUTTON (shot 4): a ribbed steel roller door in front of the opening (window panes at 2/3 height glowing warm from
//     the sun outside, a hazard-striped bottom rail + a chunky handle bar), guide rails, a drum housing above + a motor box with a conduit
//     running down to THE BUTTON (a big red mushroom cap in a chrome collar on a yellow box with a hazard rim): the cap pushes in on the slap
//     and LIGHTS (emissive + an additive glow) from 585. The door rolls UP 586-604 (the slats wrap into the drum: the visible panel shrinks
//     from the top, the print stays glued to the bottom edge), a little bounce at the top; the bottom bar stays as a lip under the drum.
//   THE SPARE PARTS SHELF + SIGN + THE HAMMOCK (shot 4): a blue steel shelf (uprights, lipped shelves, a back X-brace) stocked with cartoon
//     spare bits (icon boxes, jars of springs / bolts / coiled gold cords, a spare red clown nose in a dish, a tray of spare buttons, a tiny
//     spare tyre, a spare striped sock: no letters, nothing anatomical); THE SIGN "SPARE PARTS" (red enamel, cream capitals) hanging on two
//     chains from wall hooks; THE HAMMOCK (striped bed, wooden spreader bars, ropes to two brass hooks under the shelf above, a tiny pillow)
//     swaying gently, tipping when the cord is lifted out, swinging back after.
//   THE CORD (shot 4): body_sp_cord CordRig (cordPose: hammock -> ends held -> carried -> laced criss-cross over the sock -> the bow).
// Rules: nothing pops (scale / ease in); text spelled exactly; nothing in the watermark corner; nothing over faces; the crew's hands meet
// the cord ends EXACTLY (cordAt.ends).
import * as THREE from "three";
import {
  SHOTS, PARK, JUNGLE, GARAGE, V3, Place, SP_PAL, FPS, LABEL_L, LABEL_Y, LABEL_TILT, VINE_PIVOT, DOOR_X, DOOR_W, DOOR_H, GAR_BACK_Z,
  BUTTON_L, SHELF_L, SHELF_W, SHELF_D, SHELF_YS, SIGN_L, SIGN_W, SIGN_H, HAMMOCK_L, HAMMOCK_SPAN, nameAt, swingAt, turnAt, cordStateAt,
  smooth, clamp01, wob, grow,
} from "./story";
import { Batch, pmat, cylY, cylZ, cylX, sph, boxG, rod3, torusZ, glassMesh, glowSprite } from "./body_mat";
import { rbox, tint, merge } from "./body_kit";
import { paintMat } from "./props_rl";
import { plaqueTex, signTex, doorTex, doorGlowTex, stripeHamTex, boxTex, clampT, INK } from "./body_sp_tex";
import { CordRig, cordPose, hamAngles, hamToWorld, hamBed, HAM_END, HAM_W, HOOK_X, HOOK_Y, ANKLE_AXIS, ANKLE_R, knotAt, laceFrame } from "./body_sp_cord";
import { VineRig } from "./body_sp_vine";

export { ANKLE_AXIS, ANKLE_R, knotAt, laceFrame };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- the label stand's dimensions (the plaque is bigger than the skeleton's LABEL_W x LABEL_H: the >= 6 % letters) --------
/** the plaque (m): width, height, its centre's x offset from the post (screen-right, away from BEAN) */
export const PLAQUE_W = 0.78, PLAQUE_H = 0.46, PLAQUE_DX = 0;
const STAND_TOP = LABEL_Y + PLAQUE_H / 2 + 0.06;
// ---------------- CONTRACTS (world metres) ----------------
/** THE LABEL STAND (1): foot (world, on the lawn), C (world: the plaque centre at its current rise), rise (0..1.1; 0 = under the lawn: hidden),
 *  dy (the stand's current vertical offset), w / h (the plaque), tilt (rad, leaned back toward the lens), wobble (rad, the settle wobble) */
export const labelAt = (id: number, t: number) => {
  // it emerges until rise reaches 1; the overshoot past 1 is a STRETCH (the foot stays planted: never a floating stand), then a squash
  const r = nameAt(id, t).rise, f = t * FPS, up = f >= 309.2, dy = up ? 0 : -(1 - Math.min(1, r)) * (STAND_TOP + 0.05), stretch = up ? 1 + 0.55 * (r - 1) : 1;
  return {
    foot: at(PARK, ...LABEL_L), C: at(PARK, LABEL_L[0] + PLAQUE_DX, LABEL_Y * stretch + dy, LABEL_L[2]), rise: r, dy, stretch, w: PLAQUE_W, h: PLAQUE_H, tilt: LABEL_TILT,
    wobble: id === 1 ? 0.05 * wob(f, 311, 1, 9) * Math.sin(Math.max(0, f - 311) * 0.55) : 0,
  };
};
/** THE VINE (3): pivot (world), grip (world: the ape's hands), ang (rad) */
export const vineAt = (id: number, t: number) => { const S = swingAt(id, t); return { pivot: at(JUNGLE, ...VINE_PIVOT), grip: S.grip, ang: S.ang }; };
/** the door's bottom edge rises to DOOR_H - DOOR_LIP when fully open (the bottom bar stays as a lip under the drum) */
export const DOOR_LIP = 0.09;
/** THE ROLLER DOOR (4): open (0..1.04), bottom (world y of its bottom edge), C (world: the opening centre at floor level), w, h */
export const doorAt = (id: number, t: number) => {
  const o = turnAt(id, t).door;
  return { open: o, bottom: GARAGE[1] + o * (DOOR_H - DOOR_LIP), C: at(GARAGE, DOOR_X, 0, GAR_BACK_Z), w: DOOR_W, h: DOOR_H };
};
/** the button box's front face (local z) + the cap */
const BOX_FRONT = GAR_BACK_Z + 0.09, CAP_R = 0.075, CAP_D = 0.05;
/** THE BUTTON (4): C (world: the cap's front centre = the chief's PALM target), press (0..1 the cap pushed in), lit (0..1 the cap glows) */
export const buttonAt = (id: number, t: number) => {
  const T = turnAt(id, t), f = t * FPS, press = Math.min(1, T.slap * 2);
  return { C: at(GARAGE, BUTTON_L[0], BUTTON_L[1], BOX_FRONT + CAP_D - 0.028 * press), press, lit: id === 4 ? smooth((f - 584.5) / 2) : 0 };
};
/** THE HAMMOCK (4): C (world: the sag centre, swaying), span, sway (-1..1 gentle), tip (0..1 tipped by the lift) */
export const hammockAt = (id: number, t: number) => {
  const A = hamAngles(id, t), S = cordStateAt(id, t);
  return { C: hamToWorld(id, t, [0, 0, 0]), span: HAMMOCK_SPAN, sway: A.swayN, tip: smooth(S.lift) * (1 - S.carry) };
};
/** (compat) the crew's nominal hold offsets (soles -> the hand point carrying a cord end): cordAt uses a partner-aware version (a step
 *  TOWARD the other crew member, chest height 0.95, 0.12 toward the lens) */
export const CREW_HOLD: [V3, V3] = [[0.22, 0.95, 0.12], [-0.22, 0.95, 0.12]];
/** THE CORD (4): pts (world polyline, end 0 -> end 1), ends ([V3, V3]: the CHIEF holds end 0, THE NURSE end 1 from grab on: cast's hands go
 *  EXACTLY there; during the lacing they ride just beyond the strand tips over the front of the sock, at the bow they pull the two tails
 *  out sideways), face (world: its tiny face centre), state (= story cordStateAt), laced (0..1), bow (0..1), show (false outside shot 4),
 *  knot (world: the bow's knot on the front of the ankle) */
export const cordAt = (id: number, t: number) => {
  const P = cordPose(id, t);
  return { pts: P.pts, ends: P.ends, face: P.face, state: cordStateAt(id, t), laced: P.laced, bow: P.bow, show: P.show, knot: knotAt() };
};
/** THE SIGN (4, world: the board centre; static) */
export const SIGN_C: V3 = at(GARAGE, ...SIGN_L);

// ======================================================================================================================
const mk = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const hsh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

/** THE LABEL STAND (local: the foot at the origin) */
const buildStand = (root: THREE.Group) => {
  const B = new Batch(0.12);
  B.add(cylY(0.17, 0.03, 0, 0.015, 0, 32, 0.18), SP_PAL.brassDk, "brass");
  B.add(cylY(0.12, 0.035, 0, 0.045, 0, 32, 0.155), SP_PAL.brass, "brass");
  B.add(cylY(0.05, 0.05, 0, 0.085, 0, 20, 0.07), SP_PAL.brass, "brass");
  const postTop = LABEL_Y - (PLAQUE_H / 2) * Math.cos(LABEL_TILT) + 0.02;
  B.add(cylY(0.021, postTop - 0.1, 0, 0.1 + (postTop - 0.1) / 2, 0, 16), SP_PAL.brass, "brass");
  B.add(sph(0.032, 0, 0.1 + (postTop - 0.1) * 0.5, 0, 1, 0.7, 1), SP_PAL.brass, "brass");             // a collar knob halfway up
  // the mini stanchion + its ball (cam pass: the lectern label: screen-right, OUTSIDE the plaque's right end, low: never across the letters)
  const SX = PLAQUE_W / 2 + 0.2, SH = 0.32;
  B.add(cylY(0.07, 0.022, SX, 0.011, 0.04, 20), SP_PAL.brassDk, "brass");
  B.add(cylY(0.014, SH, SX, SH / 2, 0.04, 12), SP_PAL.brass, "brass");
  B.add(sph(0.03, SX, SH + 0.03, 0.04), SP_PAL.brass, "brass");
  B.build(root, true);
  // the velvet rope swag (post -> stanchion)
  const rope = new THREE.CatmullRomCurve3([new THREE.Vector3(0.025, 0.2, 0.03), new THREE.Vector3(SX * 0.5, 0.11, 0.05), new THREE.Vector3(SX - 0.015, SH + 0.01, 0.04)]);
  root.add(mk(tint(new THREE.TubeGeometry(rope, 20, 0.014, 8, false), SP_PAL.rope), pmat("paint", THREE.FrontSide, 0.15)));
  // the plaque: a brass frame + the enamel face, tilted back about its centre
  const pl = new THREE.Group(); pl.position.set(PLAQUE_DX, LABEL_Y, 0.0); pl.rotation.x = -LABEL_TILT; root.add(pl);
  const F = new Batch(0.12);
  F.add(rbox(PLAQUE_W + 0.05, PLAQUE_H + 0.05, 0.03, 0.012), SP_PAL.brass, "brass");
  F.add(boxG(0.09, 0.06, 0.05, -PLAQUE_DX, -PLAQUE_H / 2 - 0.01, -0.03), SP_PAL.brassDk, "brass");    // the bracket onto the post
  for (const sx of [-1, 1]) F.add(sph(0.025, sx * (PLAQUE_W / 2 + 0.01), PLAQUE_H / 2 + 0.035, 0, 1, 1.15, 1), SP_PAL.brass, "brass");
  F.build(pl, true);
  const face = mk(new THREE.PlaneGeometry(PLAQUE_W, PLAQUE_H), paintMat(plaqueTex(), { glow: 0.22, spec: 0.25, shin: 40 }), false);
  face.position.z = 0.0155; pl.add(face);
  return pl;
};

/** the shelf + its stock (garage-local) */
const buildShelf = (g: THREE.Group) => {
  const [sx, , sz] = SHELF_L, B = new Batch(0.2), top = SHELF_YS[SHELF_YS.length - 1] + 0.06;
  for (const dx of [-1, 1]) for (const dz of [-1, 1]) {
    B.add(boxG(0.04, top, 0.04, sx + dx * (SHELF_W / 2 - 0.02), top / 2, sz + dz * (SHELF_D / 2 - 0.02)), SP_PAL.shelfDk);
    B.add(boxG(0.07, 0.02, 0.07, sx + dx * (SHELF_W / 2 - 0.02), 0.01, sz + dz * (SHELF_D / 2 - 0.02)), INK, "rubber");
  }
  for (const y of SHELF_YS) {
    B.add(boxG(SHELF_W - 0.02, 0.025, SHELF_D - 0.03, sx, y, sz), SP_PAL.shelf);
    B.add(boxG(SHELF_W - 0.02, 0.05, 0.015, sx, y + 0.012, sz + SHELF_D / 2 - 0.02), SP_PAL.shelf);              // the front lip
  }
  // the back X-brace (bottom bay)
  const bz = sz - SHELF_D / 2 + 0.02, xl = sx - SHELF_W / 2 + 0.03, xr = sx + SHELF_W / 2 - 0.03;
  B.add(rod3([xl, 0.06, bz], [xr, SHELF_YS[0] - 0.03, bz], 0.008), SP_PAL.shelfDk);
  B.add(rod3([xr, 0.06, bz], [xl, SHELF_YS[0] - 0.03, bz], 0.008), SP_PAL.shelfDk);
  // ---- the stock ----
  const y0 = SHELF_YS[0] + 0.0125, y1 = SHELF_YS[1] + 0.0125, y2 = SHELF_YS[2] + 0.0125, y3 = SHELF_YS[3] + 0.0125;
  // bottom: a tiny spare tyre lying flat
  B.add(new THREE.TorusGeometry(0.09, 0.04, 10, 24).rotateX(Math.PI / 2).translate(sx + 0.42, y0 + 0.04, sz + 0.04), SP_PAL.tyre, "rubber");
  B.add(cylY(0.055, 0.06, sx + 0.42, y0 + 0.03, sz + 0.04, 16), "#c8ccd4", "chrome");
  // the 1.3 shelf: a dish with the spare red clown nose (the house gag), a tray of spare buttons
  B.add(cylY(0.075, 0.018, sx - 0.42, y2 + 0.009, sz + 0.06, 24, 0.06), "#f4f0e6", "gloss");
  B.add(sph(0.045, sx - 0.42, y2 + 0.055, sz + 0.06), SP_PAL.stripeRed, "gloss");
  B.add(boxG(0.22, 0.03, 0.14, sx + 0.38, y2 + 0.015, sz + 0.05), "#a8743a");
  const bc = ["#e0303a", "#2a8ad8", "#ffc43a", "#3aa86a", "#8a5ad8", "#ff8a3a"];
  for (let i = 0; i < 10; i++) B.add(cylY(0.022, 0.012, sx + 0.3 + (i % 5) * 0.04, y2 + 0.036, sz + 0.02 + Math.floor(i / 5) * 0.055, 14), bc[i % bc.length], "gloss");
  // the top shelf (kept LOW: the sign hangs just above it): a little pile of nuts
  for (let i = 0; i < 5; i++) B.add(cylY(0.016, 0.02, sx - 0.3 + (i % 3) * 0.035, y3 + 0.01, sz - 0.02 + (i % 2) * 0.03, 6), "#b8bcc8", "chrome");
  B.build(g, true);
  // icon boxes (textured front, no letters)
  const boxes: [number, number, number, number, number, string, "gear" | "spring" | "bolt" | "star"][] = [
    [sx - 0.42, y0, 0.2, 0.17, 0.26, "#ff8a3a", "gear"], [sx - 0.15, y0, 0.18, 0.2, 0.26, "#3aa86a", "spring"], [sx + 0.12, y0, 0.16, 0.14, 0.24, "#8a5ad8", "bolt"],
  ];
  for (const [x, y, w, h, d, col, kind] of boxes) {
    const side = pmat("paint", THREE.FrontSide, 0.2), geo = rbox(w, h, d, 0.008, 2); tint(geo, col);
    const o = mk(geo, side); o.position.set(x, y + h / 2, sz + 0.03); g.add(o);
    const fr = mk(new THREE.PlaneGeometry(Math.min(w, h) * 0.86, Math.min(w, h) * 0.86), paintMat(boxTex(kind, col), { glow: 0.2 }), false);
    fr.position.set(x, y + h / 2, sz + 0.03 + d / 2 + 0.002); g.add(fr);
  }
  // the hammock bay's jars (springs left, bolts right) + a jar of coiled gold cords (the cord's cousins) on the 1.3 shelf
  const jar = (x: number, y: number, z: number, h: number, fill: (J: Batch, x: number, y: number, z: number) => void) => {
    const J = new Batch(0.25); fill(J, x, y, z);
    J.add(cylY(0.062, 0.03, x, y + h + 0.015, z, 24), SP_PAL.jarLid, "gloss"); J.build(g, false);
    g.add(glassMesh(cylY(0.06, h, x, y + h / 2, z, 24), "#e8f8ff", 0.08, 0.32));
  };
  jar(sx - 0.49, y1, sz + 0.06, 0.17, (J, x, y, z) => {
    for (let k = 0; k < 4; k++) {
      const pts: THREE.Vector3[] = []; for (let i = 0; i <= 50; i++) { const u = i / 50, a = u * Math.PI * 12; pts.push(new THREE.Vector3(x - 0.02 + (k % 2) * 0.04 + 0.016 * Math.cos(a), y + 0.01 + k * 0.035 + u * 0.03, z - 0.015 + (k >> 1) * 0.03 + 0.016 * Math.sin(a))); }
      J.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.0045, 5), "#e8ecf4", "gloss");
    }
  });
  jar(sx + 0.49, y1, sz + 0.06, 0.15, (J, x, y, z) => {
    for (let k = 0; k < 9; k++) {
      const a = k * 2.4, r = 0.03 * Math.sqrt((k % 5) / 5 + 0.2), yy = y + 0.012 + Math.floor(k / 4) * 0.022;
      J.add(cylY(0.012, 0.016, x + r * Math.cos(a), yy, z + r * Math.sin(a), 6), "#d0d4de", "gloss"); J.add(cylY(0.005, 0.03, x + r * Math.cos(a), yy + 0.018, z + r * Math.sin(a), 6), "#e8ecf4", "gloss");
    }
  });
  jar(sx - 0.15, y2, sz + 0.05, 0.16, (J, x, y, z) => {
    for (let k = 0; k < 3; k++) {
      const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * Math.PI * 4, r = 0.035 - 0.022 * u; pts.push(new THREE.Vector3(x + r * Math.cos(a + k), y + 0.015 + k * 0.045, z + r * Math.sin(a + k))); }
      J.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 50, 0.005, 6), SP_PAL.cord, "gloss");
    }
  });
  // a spare striped sock draped over the top shelf's front lip (the patient's sock's twin)
  const fz = sz + SHELF_D / 2;
  const sock = new THREE.CatmullRomCurve3([new THREE.Vector3(sx + 0.16, y3 + 0.015, fz - 0.06), new THREE.Vector3(sx + 0.165, y3 + 0.03, fz), new THREE.Vector3(sx + 0.17, y3 - 0.05, fz + 0.02),
    new THREE.Vector3(sx + 0.17, y3 - 0.12, fz + 0.02), new THREE.Vector3(sx + 0.19, y3 - 0.16, fz + 0.04), new THREE.Vector3(sx + 0.25, y3 - 0.17, fz + 0.05)]);
  const sg = new THREE.TubeGeometry(sock, 40, 0.026, 10), n = sg.getAttribute("position").count, sc = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const u = Math.floor(i / 11) / 40, c = new THREE.Color(u > 0.78 || u < 0.08 ? SP_PAL.sockStripe : Math.floor(u * 10) % 2 ? SP_PAL.sockStripe : SP_PAL.sock); sc.set([c.r, c.g, c.b], i * 3); }
  sg.setAttribute("color", new THREE.BufferAttribute(sc, 3)); g.add(mk(sg, pmat("matte", THREE.FrontSide, 0.2)));
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), jungle: new THREE.Group(), garage: new THREE.Group() };
  private stand = new THREE.Group(); private dirt: THREE.Mesh; private clods: THREE.Mesh[] = [];
  private vine = new VineRig(); private cord = new CordRig();
  private door: THREE.Mesh; private doorMat: THREE.MeshPhongMaterial; private doorMap: THREE.Texture; private doorGlow: THREE.Texture; private doorBar = new THREE.Group();
  private cap: THREE.Mesh; private capMat: THREE.MeshPhongMaterial; private capGlow: THREE.Sprite;
  private G = new THREE.Group(); private hamOuter = new THREE.Group(); private hamInner = new THREE.Group(); private ropes: THREE.Mesh | null = null;
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g);
    // ---------------- PARK: THE LABEL STAND ----------------
    const p = this.groups.park;
    buildStand(this.stand); this.stand.position.set(...at(PARK, ...LABEL_L)); p.add(this.stand);
    // the churned dirt ring (grows at the spring-up, stays) + turf clods
    const dg: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2 + hsh(i, 1) * 0.3, r = 0.2 + 0.05 * hsh(i, 2);
      dg.push(tint(new THREE.SphereGeometry(0.035 + 0.02 * hsh(i, 3), 8, 5).scale(1.3, 0.45, 1).translate(r * Math.cos(a), 0.004, r * Math.sin(a)), i % 3 ? "#7a5236" : "#5a3a22"));
      if (i % 2) dg.push(tint(new THREE.ConeGeometry(0.012, 0.05, 4).translate((r + 0.03) * Math.cos(a), 0.02, (r + 0.03) * Math.sin(a)), SP_PAL.lawnDk));
    }
    dg.push(tint(new THREE.CircleGeometry(0.25, 28).rotateX(-Math.PI / 2).translate(0, 0.003, 0), "#6a4a2e"));
    this.dirt = mk(merge(dg, true), pmat("matte", THREE.FrontSide, 0.1), false); this.dirt.position.set(...at(PARK, ...LABEL_L)); p.add(this.dirt);
    for (let i = 0; i < 7; i++) {
      const c = mk(tint(new THREE.SphereGeometry(0.028 + 0.01 * hsh(i, 9), 8, 6).scale(1.2, 0.8, 1), i % 2 ? "#6a4a2e" : SP_PAL.lawnDk), pmat("matte", THREE.FrontSide, 0.1), false);
      p.add(c); this.clods.push(c);
    }
    // ---------------- JUNGLE: THE VINE ----------------
    this.groups.jungle.add(this.vine.root);
    // ---------------- GARAGE ----------------
    const g = this.groups.garage, G = this.G; G.position.set(...GARAGE); g.add(G);
    // THE ROLLER DOOR: the panel (its print glued to the bottom edge; the top wraps into the drum)
    this.doorMap = clampT(doorTex().clone()); this.doorMap.needsUpdate = true; this.doorGlow = clampT(doorGlowTex().clone()); this.doorGlow.needsUpdate = true;
    this.doorMat = new THREE.MeshPhongMaterial({ map: this.doorMap, emissiveMap: this.doorGlow, emissive: new THREE.Color(1.6, 1.25, 0.8), specular: new THREE.Color(0.3, 0.3, 0.32), shininess: 40 });
    const dgeo = new THREE.PlaneGeometry(DOOR_W + 0.1, 1); dgeo.translate(0, 0.5, 0);
    this.door = mk(dgeo, this.doorMat); this.door.position.set(DOOR_X, 0, GAR_BACK_Z + 0.035); G.add(this.door);
    // the bottom bar + handle (rides the bottom edge)
    const BB = new Batch(0.15);
    BB.add(rbox(DOOR_W + 0.1, 0.05, 0.05, 0.012), "#5a6070", "chrome");
    BB.add(boxG(DOOR_W + 0.06, 0.018, 0.06, 0, -0.03, 0), INK, "rubber");
    BB.add(rod3([-0.16, 0.0, 0.03], [-0.16, 0.0, 0.085], 0.012), "#c8ccd4", "chrome"); BB.add(rod3([0.16, 0.0, 0.03], [0.16, 0.0, 0.085], 0.012), "#c8ccd4", "chrome");
    BB.add(rod3([-0.17, 0.0, 0.085], [0.17, 0.0, 0.085], 0.016), INK, "rubber");
    BB.build(this.doorBar, true); this.doorBar.position.set(DOOR_X, 0.04, GAR_BACK_Z + 0.04); G.add(this.doorBar);
    // rails + the drum housing + the motor box + the conduit to the button
    const D = new Batch(0.15), rx = DOOR_W / 2 + 0.07;
    for (const s of [-1, 1]) { D.add(boxG(0.08, DOOR_H + 0.05, 0.08, DOOR_X + s * rx, (DOOR_H + 0.05) / 2, GAR_BACK_Z + 0.04), SP_PAL.doorDk, "chrome"); D.add(boxG(0.03, DOOR_H, 0.02, DOOR_X + s * (rx - 0.045), DOOR_H / 2, GAR_BACK_Z + 0.05), INK, "rubber"); }
    D.add(rbox(DOOR_W + 0.34, 0.4, 0.34, 0.12, 4).translate(DOOR_X, DOOR_H + 0.18, GAR_BACK_Z + 0.17), SP_PAL.doorDk, "chrome");
    D.add(cylX(0.035, DOOR_W + 0.4, DOOR_X, DOOR_H + 0.18, GAR_BACK_Z + 0.17, 16), "#5a6070", "chrome");
    D.add(rbox(0.22, 0.22, 0.2, 0.03).translate(DOOR_X + DOOR_W / 2 + 0.33, DOOR_H + 0.18, GAR_BACK_Z + 0.12), "#ffcc1e", "gloss");
    D.add(cylZ(0.05, 0.05, DOOR_X + DOOR_W / 2 + 0.33, DOOR_H + 0.18, GAR_BACK_Z + 0.24, 16), "#5a6070", "chrome");
    const cx = BUTTON_L[0];
    D.add(rod3([cx, BUTTON_L[1] + 0.1, GAR_BACK_Z + 0.03], [cx, DOOR_H + 0.18, GAR_BACK_Z + 0.03], 0.014), "#8a90a0", "chrome");
    D.add(rod3([cx, DOOR_H + 0.18, GAR_BACK_Z + 0.03], [DOOR_X + DOOR_W / 2 + 0.22, DOOR_H + 0.18, GAR_BACK_Z + 0.03], 0.014), "#8a90a0", "chrome");
    for (const y of [1.6, 2.1]) D.add(boxG(0.05, 0.02, 0.03, cx, y, GAR_BACK_Z + 0.02), "#5a6070", "chrome");
    // THE BUTTON box: yellow, a hazard rim (ink blocks round the collar), a chrome collar
    D.add(rbox(0.24, 0.24, 0.09, 0.02).translate(cx, BUTTON_L[1], GAR_BACK_Z + 0.045), SP_PAL.buttonBox, "gloss");
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; D.add(boxG(0.03, 0.03, 0.006).rotateZ(a + Math.PI / 4).translate(cx + 0.1 * Math.cos(a), BUTTON_L[1] + 0.1 * Math.sin(a), BOX_FRONT + 0.001), INK, "paint"); }
    D.add(torusZ(CAP_R + 0.008, 0.012, cx, BUTTON_L[1], BOX_FRONT + 0.004, 32, 10), "#d8dce6", "chrome");
    D.build(G, true);
    this.capMat = new THREE.MeshPhongMaterial({ color: SP_PAL.button, specular: new THREE.Color(0.8, 0.8, 0.8), shininess: 90, emissive: new THREE.Color(0, 0, 0) });
    const capG = new THREE.SphereGeometry(CAP_R, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2); capG.rotateX(Math.PI / 2); capG.scale(1, 1, CAP_D / CAP_R);
    this.cap = mk(capG, this.capMat); G.add(this.cap);
    this.cap.add(mk(cylZ(CAP_R, 0.012, 0, 0, -0.006, 28), this.capMat));
    this.capGlow = glowSprite("sp_capglow", "rgba(255,140,120,0.9)", "rgba(255,40,30,0.35)"); this.capGlow.scale.set(0.5, 0.5, 1); G.add(this.capGlow);
    // THE SHELF + its stock
    buildShelf(G);
    // THE SIGN: a red enamel board hanging on two chains from two wall hooks
    const S = new Batch(0.2), [gx, gy, gz] = SIGN_L, hookY = gy + SIGN_H / 2 + 0.2;
    S.add(rbox(SIGN_W + 0.02, SIGN_H + 0.02, 0.03, 0.02).translate(gx, gy, gz), SP_PAL.sign, "gloss");
    for (const s of [-1, 1]) {
      const hx = gx + s * (SIGN_W / 2 - 0.12);
      S.add(cylZ(0.016, 0.05, hx, hookY, GAR_BACK_Z + 0.025, 12), "#8a90a0", "chrome");
      for (let i = 0; i < 6; i++) { const y = hookY - 0.02 - i * 0.03, tg = new THREE.TorusGeometry(0.012, 0.0035, 6, 12); if (i % 2) tg.rotateY(Math.PI / 2); S.add(tg.translate(hx, y, gz + 0.012), "#b8bcc8", "chrome"); }
      S.add(new THREE.TorusGeometry(0.014, 0.004, 6, 12).translate(hx, gy + SIGN_H / 2 + 0.012, gz + 0.012), "#b8bcc8", "chrome");
    }
    S.build(G, true);
    const sf = mk(new THREE.PlaneGeometry(SIGN_W, SIGN_H), paintMat(signTex(), { glow: 0.28, spec: 0.35, shin: 60 }), false); sf.position.set(gx, gy, gz + 0.0165); G.add(sf);
    // THE HAMMOCK (outer = the sway about the hook line, inner = the roll about its long axis; matches body_sp_cord hamToWorld)
    this.hamOuter.position.set(HAMMOCK_L[0], HAMMOCK_L[1] + HOOK_Y, HAMMOCK_L[2]); G.add(this.hamOuter);
    this.hamInner.position.set(0, 0.04 - HOOK_Y, 0); this.hamOuter.add(this.hamInner);
    const content = new THREE.Group(); content.position.set(0, -0.04, 0); this.hamInner.add(content);
    const nx = 24, nz = 6, pos: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
      const x = -HAMMOCK_SPAN / 2 + (HAMMOCK_SPAN * i) / nx, z = -HAM_W / 2 + (HAM_W * j) / nz;
      pos.push(x, hamBed(x, z), z); uv.push(i / nx, j / nz);
    }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = i * (nz + 1) + j, b = a + 1, c = a + nz + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const bed = new THREE.BufferGeometry(); bed.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); bed.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); bed.setIndex(idx); bed.computeVertexNormals();
    content.add(mk(bed, paintMat(stripeHamTex(), { glow: 0.25, side: THREE.DoubleSide }), false));
    const H = new Batch(0.2);
    for (const s of [-1, 1]) H.add(rod3([(s * HAMMOCK_SPAN) / 2, HAM_END + 0.006, -HAM_W / 2 - 0.02], [(s * HAMMOCK_SPAN) / 2, HAM_END + 0.006, HAM_W / 2 + 0.02], 0.009), "#c8945a", "paint");
    H.add(sph(0.05, -HAMMOCK_SPAN / 2 + 0.07, hamBed(-HAMMOCK_SPAN / 2 + 0.07, 0) + 0.016, 0, 1.0, 0.42, 1.25), "#fff8ec", "matte");    // the tiny pillow
    H.build(content, false);
    // the two brass hooks under the shelf above (static)
    const K = new Batch(0.2);
    for (const s of [-1, 1]) {
      const hx = HAMMOCK_L[0] + s * HOOK_X, hy = HAMMOCK_L[1] + HOOK_Y;
      K.add(cylY(0.006, 0.03, hx, hy, HAMMOCK_L[2], 8), SP_PAL.brass, "brass");
      K.add(new THREE.TorusGeometry(0.014, 0.004, 6, 14, Math.PI * 1.4).rotateY(Math.PI / 2).translate(hx, hy - 0.02, HAMMOCK_L[2]), SP_PAL.brass, "brass");
    }
    K.build(G, false);
    // THE CORD
    g.add(this.cord.root);
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "park") {
      const L = labelAt(id, t);
      this.stand.visible = L.rise > 0.001;
      this.stand.position.set(L.foot[0], L.foot[1] + L.dy, L.foot[2]); this.stand.rotation.z = -L.wobble; this.stand.scale.set(1 / Math.sqrt(L.stretch), L.stretch, 1);
      const dk = id === 1 ? grow(f, 306, 312) : 0;
      this.dirt.visible = dk > 0.001; this.dirt.scale.setScalar(Math.max(1e-3, dk));
      this.clods.forEach((c, i) => {
        const tau = (f - 306.5 - i * 0.4) / FPS, a = (i / 7) * Math.PI * 2 + 0.5, vh = 0.9 + 0.5 * hsh(i, 4), vy = 2.2 + 0.9 * hsh(i, 5);
        const y = vy * tau - 4.9 * tau * tau, life = clamp01(tau / ((2 * vy) / 9.8));
        const vis = id === 1 && tau > 0 && life < 1;
        c.visible = vis;
        if (!vis) return;
        const sz = Math.min(1, tau * 30) * (1 - smooth((life - 0.7) / 0.3));
        c.position.set(L.foot[0] + Math.cos(a) * (0.18 + vh * tau), Math.max(0.02, y), L.foot[2] + Math.sin(a) * (0.18 + vh * tau) * 0.6);
        c.rotation.set(tau * 9 + i, tau * 7, 0); c.scale.setScalar(Math.max(1e-3, sz));
      });
    }
    if (place === "jungle") { const V = vineAt(id, t); this.vine.update(id, t, V.pivot, V.grip); }
    if (place === "garage") {
      const D = doorAt(id, t), Bt = buttonAt(id, t), G = this.G;
      const b = D.bottom - GARAGE[1], vis = Math.max(0.0, DOOR_H - b);
      this.door.visible = vis > 0.005; this.door.position.y = b; this.door.scale.y = Math.max(0.005, vis);
      for (const tx of [this.doorMap, this.doorGlow]) { tx.repeat.set(1, Math.max(0.002, vis / DOOR_H)); tx.offset.set(0, 0); tx.updateMatrix(); }
      this.doorBar.position.y = b + 0.025;
      this.cap.position.set(Bt.C[0] - GARAGE[0], Bt.C[1] - GARAGE[1], Bt.C[2] - GARAGE[2] - CAP_D);
      this.capMat.emissive.setRGB(0.32 + 0.6 * Bt.lit, 0.03 + 0.1 * Bt.lit, 0.03 + 0.06 * Bt.lit);   // a readable red in the dark, glowing once lit
      this.capGlow.position.set(Bt.C[0] - GARAGE[0], Bt.C[1] - GARAGE[1], Bt.C[2] - GARAGE[2] + 0.03);
      (this.capGlow.material as THREE.SpriteMaterial).opacity = Bt.lit * (0.85 + 0.15 * Math.sin(f * 0.25)); this.capGlow.visible = Bt.lit > 0.01;
      this.capGlow.scale.setScalar(0.32 + 0.18 * wob(f, 585, 1, 6));
      // the hammock
      const A = hamAngles(id, t); this.hamOuter.rotation.x = A.sway; this.hamInner.rotation.x = A.tip;
      if (this.ropes) { G.remove(this.ropes); this.ropes.geometry.dispose(); }
      const rg: THREE.BufferGeometry[] = [];
      for (const s of [-1, 1]) for (const zs of [-1, 1]) {
        const e = hamToWorld(id, t, [(s * HAMMOCK_SPAN) / 2, HAM_END + 0.006, zs * (HAM_W / 2 + 0.012)]);
        const hk: V3 = [HAMMOCK_L[0] + s * HOOK_X, HAMMOCK_L[1] + HOOK_Y - 0.03, HAMMOCK_L[2]];
        rg.push(tint(rod3([e[0] - GARAGE[0], e[1] - GARAGE[1], e[2] - GARAGE[2]], hk, 0.0035, 6), "#e8d8b0"));
      }
      this.ropes = mk(merge(rg, true), pmat("matte", THREE.FrontSide, 0.2), false); G.add(this.ropes);
      this.cord.update(id, t);
    }
  }
}
