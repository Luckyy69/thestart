// OWNER: props/fx agent. 3D props that MOVE or carry text: (kitchen, shots 1, 3, 6) the chunky CUTTING BOARD (end grain,
// knife scars, a handle hole), a TOMATO KITCHEN TIMER beside it whose top twists + wobbles in sync with the onion's tick
// (gag), the open COOKBOOK on its little stand ("FRENCH ONION SOUP / Step 1: chop the onion" + a crying chef: readable
// in the button), a TISSUE box (one tissue sticking up: BEAN pulls it at 1032, the next one rises), a pair of SWIM
// GOGGLES on a hook on the back wall with an "ONION GOGGLES" tag (never used: gag); (the onion cell, shot 2) the round
// "DO NOT MIX" hazard PLAQUE on the dividing wall (the portal 0 landing: PLAQUE_AT), the two hanging NAMEPLATES
// "ENZYME" / "SULFUR" (light up on plateGlow), the roof STATUS scoreboard that split-flaps "WHOLE ✓" -> "CUT!" (flashing:
// two cached faces swapped, never redrawn); (the eye room, shot 4) the PANIC console (a domed red button under a flip-up
// guard, "PANIC (in case of onion)"), three brass ALARM BELLS (clappers swing on bellRing), two red rotating BEACONS, the
// "TEAR DUCT" valve wheel, the ceiling SPRINKLER heads, two FIREHOSE stands + reels + brass nozzles (aimed along
// NOZZLES.dir), the FLOOD water surface (glossy aqua ripples, transparent, depthWrite off, NOINK, hidden below 1 cm) with
// a rubber duck, a mug and a clipboard bobbing on it; (the garden, shot 5) the hand-painted "BEWARE OF THE ONION" sign.
// fx.ts holds the effect CARDS. Everything is a pure function of (id, t); canvases are drawn once (cached).
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { SHOTS, KITCHEN, ONION, EYE, FIELD, V3, PLAQUE_L, PLAQUE_D, FPS, W, BEAT, smooth, hookAt, cellAt, eyeAt } from "./story";
import { COUNTER } from "./sets";
import * as X from "./props_tex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** kitchen: the cutting board (top centre, w x d; the onion card stands on it), the tomato TIMER (base centre) +
 *  timerTick (its dial angle, rad: wobbles in sync with hookAt.tick), the cookbook stand (page centre, facing +z, tilted
 *  back), the tissue box (top centre), the swim goggles on the back wall (centre) */
export const BOARD_AT: V3 = at(KITCHEN, 0, COUNTER.top + 0.015, 0.06);
export const BOARD_SIZE: [number, number] = [0.44, 0.3];
export const TIMER_AT: V3 = at(KITCHEN, -0.38, COUNTER.top, 0.12);
export const timerTick = (id: number, t: number) => (id === 1 ? 0.12 * hookAt(id, t).tick * Math.sin(t * Math.PI * 4) : 0);
/** (props) moved in from x -0.75 (off frame in every kitchen camera) to behind the board's right end, so it reads in the
 *  button two-shot */
export const RECIPE_AT: V3 = at(KITCHEN, 0.31, COUNTER.top + 0.085, -0.19);
export const TISSUE_AT: V3 = at(KITCHEN, 0.95, COUNTER.top + 0.1, 0.1);
export const GOGGLES_AT: V3 = at(KITCHEN, 1.3, 1.5, -1.48);
/** cell: the round "DO NOT MIX" plaque (centre == ONION + story PLAQUE_L exactly, facing +z) + radius; the two
 *  NAMEPLATES (centres, facing +z, on the cut face over each flat) + plateGlow 0..1; the roof STATUS board (centre,
 *  facing +z) + statusFlip 0 = "WHOLE" (green), 1 = "CUT!" (red) */
export const PLAQUE_AT: V3 = at(ONION, ...PLAQUE_L);
export const PLAQUE_R = PLAQUE_D / 2;
export const NAME_ENZ_AT: V3 = at(ONION, -1.25, 2.12, 1.03), NAME_SUL_AT: V3 = at(ONION, 1.25, 2.12, 1.03);
export const plateGlow = (id: number, t: number) => cellAt(id, t).plates;
/** (props) moved off the blade's plane x = 0 (was x 0: the giant blade dropped straight through the board) */
export const STATUS_AT: V3 = at(ONION, 0.85, 3.0, 0.7);
export const STATUS_SIZE: [number, number] = [1.0, 0.36];
export const statusFlip = (id: number, t: number) => (id === 2 ? cellAt(id, t).blade : 0);
/** eye room: the PANIC console (button top centre) + panicPress 0..1; the ALARM BELLS (wall centres) + bellRing (clapper
 *  swing, rad); the red BEACONS (lamp centres; lightfx spins their glow on eyeAt.alarm); the TEAR DUCT valve wheel
 *  (centre, facing +x on the left wall) + valveTurn (rad); the SPRINKLERS (ceiling heads); the firehose NOZZLES (tip +
 *  aim direction: fx shoots the jets); floodY = the water surface's world y (0 dry .. ~0.75) */
export const PANIC_AT: V3 = at(EYE, 1.35, 0.8, -0.7); // (qa2) lowered from 1.02 so the 0.86 m chief can SLAM it (602)
export const panicPress = (id: number, t: number) => eyeAt(id, t).slam;
export const BELLS: V3[] = [at(EYE, -2.15, 2.15, -1.2), at(EYE, 2.15, 2.15, -1.2), at(EYE, -2.15, 2.15, 1.0)];
export const bellRing = (id: number, t: number) => { const e = eyeAt(id, t); return 0.5 * e.alarm * (1 - e.cheer) * Math.sin(t * 40); };
export const BEACONS: V3[] = [at(EYE, -1.2, 2.62, -1.0), at(EYE, 1.2, 2.62, -1.0)];
export const VALVE_AT: V3 = at(EYE, -2.15, 0.88, -0.5); // (qa2) lowered from 1.25: in reach of the 0.86 m valve nerve
export const valveTurn = (id: number, t: number) => eyeAt(id, t).valve * Math.PI * 3;
export const SPRINKLERS: V3[] = [at(EYE, -1.0, 2.66, -0.6), at(EYE, 0, 2.66, 0.2), at(EYE, 1.0, 2.66, -0.6)];
// (qa2) the left nozzle moved in from x -1.6: it sat across the valve nerve's face (626-650)
export const NOZZLES: { at: V3; dir: V3 }[] = [{ at: at(EYE, -1.35, 1.0, -0.3), dir: [0.5, 0.25, -0.8] }, { at: at(EYE, 1.6, 1.0, -0.3), dir: [-0.55, 0.25, -0.8] }];
export const floodY = (id: number, t: number) => EYE[1] + 0.75 * eyeAt(id, t).flood;
/** garden: the little sign (board centre, facing +z). (props) moved back to z 0.35 (was z 0.9: inside the rabbit's
 *  flee path) */
export const SIGN_F_AT: V3 = at(FIELD, 1.95, 0.72, 0.35);

// ---------------- helpers ----------------
const lam = (c: string, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ color: c, ...o }));
const pho = (c: string, sh = 60, spec = "#ffffff", o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: c, specular: spec, shininess: sh, ...o }));
const texM = (t: THREE.Texture, emi = 0, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ map: t, emissive: emi ? "#ffffff" : "#000000", emissiveMap: emi ? t : null, emissiveIntensity: emi, ...o }));
const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const beam = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material, seg = 8) => {
  const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m, false);
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o;
};
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const tube = (pts: THREE.Vector3[], r: number, m: THREE.Material) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, r, 10, false), m, false);
/** a rounded-rectangle shape (w x h, corner r) centred at the origin, with optional round holes */
const rrShape = (w: number, h: number, r: number, holes: [number, number, number][] = []) => {
  const s = new THREE.Shape(), x0 = -w / 2, y0 = -h / 2;
  s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r); s.lineTo(x0 + w, y0 + h - r);
  s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); s.lineTo(x0 + r, y0 + h); s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r);
  s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  for (const [hx, hy, hr] of holes) { const p = new THREE.Path(); p.absarc(hx, hy, hr, 0, Math.PI * 2, true); s.holes.push(p); }
  return s;
};

export class Props {
  root = new THREE.Group();
  private kit = new THREE.Group(); private cel = new THREE.Group(); private eye = new THREE.Group(); private fld = new THREE.Group();
  private timerTop = new THREE.Group(); private timer = new THREE.Group(); private tissue: THREE.Mesh;
  private plateMats: THREE.MeshLambertMaterial[] = []; private plateBulbs: THREE.MeshPhongMaterial[] = [];
  private flap = new THREE.Group(); private flapBack: THREE.MeshBasicMaterial; private statusFront!: THREE.MeshBasicMaterial; private statusG = new THREE.Group(); private cutTex: THREE.Texture[] = [];
  private button = new THREE.Group(); private guard = new THREE.Group();
  private clappers: THREE.Group[] = []; private bells: THREE.Group[] = [];
  private beaconSpin: THREE.Group[] = []; private beaconMats: THREE.MeshPhongMaterial[] = [];
  private valve = new THREE.Group(); private nozzles: THREE.Group[] = [];
  private water = new THREE.Group(); private waterTex: THREE.Texture[] = []; private floaters: THREE.Group[] = [];

  constructor() {
    this.root.add(this.kit, this.cel, this.eye, this.fld);
    const brass = pho("#d8a848", 70, "#fff0c0"), chrome = pho("#c8ccd8", 90, "#ffffff");
    // ================= KITCHEN =================
    {
      const K = this.kit;
      // the CUTTING BOARD: an extruded rounded slab with a handle hole at its right end; top = the painted end grain
      const [bw, bd] = BOARD_SIZE, th = 0.03;
      const geo = new THREE.ExtrudeGeometry(rrShape(bw, bd, 0.03, [[bw / 2 - 0.045, 0, 0.018]]), { depth: th, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 16 });
      geo.rotateX(-Math.PI / 2);
      const bt = X.boardTex().clone(); bt.needsUpdate = true; bt.repeat.set(1 / bw, 1 / bd); bt.offset.set(0.5, 0.5);
      const board = mesh(geo, [texM(bt), lam("#c48a52")]);
      board.position.set(BOARD_AT[0], BOARD_AT[1] - th - 0.004, BOARD_AT[2]); K.add(board);
      // the TOMATO TIMER: a fixed lower half with the pointer, a twisting top half (dial band, leaf crown, stem knob)
      const T = this.timer, red = pho("#e8402a", 70, "#ffd8c8"), r = 0.055;
      const low = mesh(new THREE.SphereGeometry(r, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), red); low.scale.y = 0.8; T.add(low);
      const ptr = mesh(new THREE.ConeGeometry(0.008, 0.016, 4), lam("#241726"), false); ptr.rotation.x = Math.PI; ptr.position.set(0, 0.008, r + 0.003); T.add(ptr);
      const up = this.timerTop;
      const hi = mesh(new THREE.SphereGeometry(r, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), red); hi.scale.y = 0.8; up.add(hi);
      const band = mesh(new THREE.CylinderGeometry(r + 0.002, r + 0.002, 0.014, 40, 1, true), texM(X.timerTex(), 0.2), false); band.position.y = 0.007; up.add(band);
      const leaf = lam("#4aa83a");
      for (let i = 0; i < 5; i++) { const l = mesh(new THREE.ConeGeometry(0.012, 0.04, 4), leaf, false); const a = (i / 5) * Math.PI * 2; l.rotation.set(Math.PI / 2 - 0.35, 0, 0); l.rotation.order = "YXZ"; l.rotation.y = a; l.position.set(Math.sin(a) * 0.016, r * 0.8 - 0.002, Math.cos(a) * 0.016); up.add(l); }
      const knob = mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.022, 10), leaf, false); knob.position.y = r * 0.8 + 0.01; up.add(knob);
      T.add(up); T.position.set(TIMER_AT[0], TIMER_AT[1] + r * 0.8, TIMER_AT[2]); T.rotation.y = -0.35; K.add(T);
      // the COOKBOOK on a little wire stand, open, tilted back ~25 deg
      const B = new THREE.Group(), pw = 0.24, ph = 0.165, tilt = -0.42;
      const pages = mesh(new THREE.PlaneGeometry(pw, ph, 16, 1), texM(X.recipeTex(), 0.25), false);
      const pp = pages.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pp.count; i++) { const u = Math.abs(pp.getX(i)) / (pw / 2); pp.setZ(i, 0.012 * Math.sin(Math.min(1, u) * Math.PI * 0.9) * (u < 0.08 ? u / 0.08 : 1)); }
      pages.geometry.computeVertexNormals(); B.add(pages);
      const cover = mesh(new THREE.BoxGeometry(pw + 0.016, ph + 0.012, 0.006), lam("#2a6a5a")); cover.position.z = -0.004; B.add(cover);
      B.rotation.x = tilt; B.position.set(...RECIPE_AT); K.add(B);
      const wire = pho("#3a3a42", 50);
      const foot = RECIPE_AT[1] - COUNTER.top;
      for (const s of [-1, 1]) { K.add(beam(V(RECIPE_AT[0] + s * 0.08, COUNTER.top, RECIPE_AT[2] - 0.08), V(RECIPE_AT[0] + s * 0.08, RECIPE_AT[1] + 0.02, RECIPE_AT[2] - 0.012), 0.003, wire)); }
      K.add(beam(V(RECIPE_AT[0] - 0.13, COUNTER.top + foot * 0.12, RECIPE_AT[2] + 0.045), V(RECIPE_AT[0] + 0.13, COUNTER.top + foot * 0.12, RECIPE_AT[2] + 0.045), 0.004, wire));
      // the TISSUE box + the tissue sticking up
      const tb = new THREE.Group(), side = texM(X.tissueTex(), 0.1), topM = lam("#d8ecfa");
      const box = mesh(new THREE.BoxGeometry(0.2, 0.1, 0.11), [side, side, topM, topM, side, side]); box.position.y = -0.05; tb.add(box);
      const slot = mesh(new THREE.PlaneGeometry(0.11, 0.022), lam("#5a7a9a"), false); slot.rotation.x = -Math.PI / 2; slot.position.y = 0.0015; tb.add(slot);
      const tg = new THREE.PlaneGeometry(0.1, 0.09, 8, 6); tg.translate(0, 0.045, 0);
      const tp = tg.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i); tp.setZ(i, 0.018 * Math.sin(x * 40) * (y / 0.09) + 0.02 * (y / 0.09) ** 2); tp.setX(i, x * (1 - 0.3 * (1 - y / 0.09))); }
      tg.computeVertexNormals();
      this.tissue = mesh(tg, lam("#ffffff", { side: THREE.DoubleSide }), false); tb.add(this.tissue);
      tb.position.set(...TISSUE_AT); tb.rotation.y = -0.3; K.add(tb);
      // the SWIM GOGGLES on a hook + the "ONION GOGGLES" tag (on the back wall, never used)
      const Gg = new THREE.Group(), wallZ = -1.5 - GOGGLES_AT[2];
      const hook = mesh(new THREE.CylinderGeometry(0.006, 0.006, -wallZ + 0.03, 8), brass, false); hook.rotation.x = Math.PI / 2; hook.position.set(0, 0.1, (wallZ + 0.03) / 2); Gg.add(hook);
      const strap = mesh(new THREE.TorusGeometry(0.075, 0.008, 8, 32), lam("#2a5ab0"), false); strap.scale.set(1, 1.15, 0.3); strap.position.set(0, 0.02, 0.01); Gg.add(strap);
      for (const s of [-1, 1]) {
        const cup = mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.02, 20), lam("#2a5ab0"), false); cup.rotation.x = Math.PI / 2; cup.position.set(s * 0.036, -0.05, 0.022); Gg.add(cup);
        const lens = mesh(new THREE.CircleGeometry(0.024, 24), pho("#7ad0f0", 100, "#ffffff", { emissive: "#1a4a6a" }), false); lens.position.set(s * 0.036, -0.05, 0.0335); Gg.add(lens);
      }
      const bridge = mesh(new THREE.BoxGeometry(0.02, 0.006, 0.006), lam("#2a5ab0"), false); bridge.position.set(0, -0.05, 0.026); Gg.add(bridge);
      const tag = mesh(new THREE.PlaneGeometry(0.15, 0.056), texM(X.gogglesTagTex(), 0.2, { alphaTest: 0.5 }), false); tag.position.set(0.0, -0.13, 0.012); tag.rotation.z = -0.06; Gg.add(tag);
      Gg.position.set(...GOGGLES_AT); K.add(Gg);
    }
    // ================= THE ONION CELL =================
    {
      const C = this.cel, P = PLAQUE_AT, wallFront = P[2] - 0.02;
      // the PLAQUE: a 2 cm steel puck on the wall's cut face + the painted face (centred EXACTLY on PLAQUE_AT) + a bezel
      const puck = mesh(new THREE.CylinderGeometry(PLAQUE_R + 0.012, PLAQUE_R + 0.012, 0.017, 64), pho("#5a5660", 50)); puck.rotation.x = Math.PI / 2; puck.position.set(P[0], P[1], wallFront + 0.0095); C.add(puck);
      const face = mesh(new THREE.CircleGeometry(PLAQUE_R, 96), texM(X.plaqueTex(), 0.4), false); face.position.set(...P); C.add(face);
      const bez = mesh(new THREE.TorusGeometry(PLAQUE_R + 0.006, 0.01, 10, 96), chrome, false); bez.position.set(P[0], P[1], P[2] + 0.002); C.add(bez);
      // the NAMEPLATES: hanging shop signs on two short rods from the ceiling edge + a doorbell lamp each
      const rod = pho("#3a3440", 40);
      [NAME_ENZ_AT, NAME_SUL_AT].forEach((N, i) => {
        const G = new THREE.Group(), w = 0.62, h = 0.16;
        const back = mesh(new THREE.BoxGeometry(w + 0.03, h + 0.03, 0.02), lam(i ? "#8a6a2a" : "#4a3a6a")); back.position.z = -0.012; G.add(back);
        const m = twoTone(new THREE.MeshLambertMaterial({ map: X.plateTex(i === 0), emissive: "#ffffff", emissiveMap: X.plateTex(i === 0), emissiveIntensity: 0.15 }));
        this.plateMats.push(m);
        const f = mesh(new THREE.PlaneGeometry(w, h), m, false); f.position.z = 0.0005; G.add(f);
        for (const s of [-1, 1]) G.add(beam(V(s * 0.24, h / 2 + 0.015, -0.012), V(s * 0.24, 2.4 - N[1] + 0.05, -0.012), 0.006, rod));
        const bm = pho("#fff2b0", 60, "#ffffff", { emissive: "#ffcc40", emissiveIntensity: 0 }); this.plateBulbs.push(bm);
        const bulb = mesh(new THREE.SphereGeometry(0.022, 16, 10), bm, false); bulb.position.set(w / 2 + 0.03, 0, 0.0); G.add(bulb);
        G.position.set(...N); C.add(G);
      });
      // the STATUS scoreboard on two posts on the roof; its face split-flaps WHOLE -> CUT! about a horizontal axle
      const S = this.statusG, [sw, sh] = STATUS_SIZE, roofTop = 2.65 - STATUS_AT[1];
      const frame = mesh(new THREE.BoxGeometry(sw + 0.08, sh + 0.08, 0.06), pho("#2a2a36", 40)); frame.position.z = -0.04; S.add(frame);
      for (const s of [-1, 1]) S.add(beam(V(s * sw * 0.35, -sh / 2 - 0.04, -0.04), V(s * sw * 0.35, roofTop - 0.05, -0.04), 0.018, pho("#4a4a56", 40)));
      this.statusFront = new THREE.MeshBasicMaterial({ map: X.statusTex(0) });
      const front = mesh(new THREE.PlaneGeometry(sw, sh), this.statusFront, false); front.position.z = 0.004; this.flap.add(front);
      this.cutTex = [X.statusTex(1), X.statusTex(2)];
      this.flapBack = new THREE.MeshBasicMaterial({ map: this.cutTex[0] });
      const backF = mesh(new THREE.PlaneGeometry(sw, sh), this.flapBack, false); backF.rotation.x = Math.PI; backF.position.z = -0.004; this.flap.add(backF);
      const core = mesh(new THREE.BoxGeometry(sw, sh, 0.006), new THREE.MeshBasicMaterial({ color: "#1c1a24" }), false); this.flap.add(core);
      this.flap.position.z = 0.03; S.add(this.flap);
      S.position.set(...STATUS_AT); C.add(S);
    }
    // ================= THE EYE ROOM =================
    {
      const E = this.eye, steel = pho("#6a7a8e", 50, "#e0e8ff"), dark = pho("#2a2e3a", 40);
      // the PANIC console: a slanted pedestal, the label, a chrome ring + domed red button, a flip-up clear guard
      const P = PANIC_AT, ped = new THREE.Group(), h = P[1] - 0.06;
      const body = mesh(new THREE.BoxGeometry(0.5, h, 0.4), steel); body.position.y = h / 2; ped.add(body);
      const lab = mesh(new THREE.PlaneGeometry(0.44, 0.11), texM(X.panicTex(), 0.25), false); lab.position.set(0, h - 0.16, 0.2015); ped.add(lab);
      const stripe = mesh(new THREE.BoxGeometry(0.52, 0.05, 0.42), lam("#ffd23a")); stripe.position.y = 0.06; ped.add(stripe);
      const top = mesh(new THREE.BoxGeometry(0.46, 0.04, 0.36), dark); top.position.y = h + 0.02; ped.add(top);
      const ring = mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.03, 32), chrome); ring.position.y = h + 0.055; ped.add(ring);
      ped.position.set(P[0], 0, P[2]); E.add(ped);
      const dome = mesh(new THREE.SphereGeometry(0.095, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), pho("#e8202a", 90, "#ffd0d0", { emissive: "#600000" })); dome.scale.y = 0.6;
      this.button.add(dome); this.button.position.set(P[0], h + 0.06, P[2]); E.add(this.button);
      const gm = new THREE.MeshPhongMaterial({ color: "#c8f0ff", transparent: true, opacity: 0.35, depthWrite: false, shininess: 100, specular: "#ffffff" });
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.26), gm); lid.position.set(0, 0.05, 0.13); lid.layers.set(NOINK); lid.frustumCulled = false; lid.renderOrder = 3; this.guard.add(lid);
      const hinge = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.3, 8), chrome, false); hinge.rotation.z = Math.PI / 2; this.guard.add(hinge);
      this.guard.position.set(P[0], h + 0.04, P[2] - 0.14); E.add(this.guard);
      // three brass ALARM BELLS on wall brackets: a dome facing into the room + a swinging clapper
      const bellProfile = [V(0.001, 0.0, 0), V(0.05, 0.004, 0), V(0.1, 0.02, 0), V(0.115, 0.05, 0), V(0.11, 0.06, 0)].map((v) => new THREE.Vector2(v.x, v.y));
      for (const Bp of BELLS) {
        const s = Bp[0] < EYE[0] ? 1 : -1, G = new THREE.Group(), bell = new THREE.Group();
        const plate = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 20), dark); plate.rotation.z = Math.PI / 2; plate.position.x = -s * 0.04; G.add(plate);
        const dm = mesh(new THREE.LatheGeometry(bellProfile, 28), brass); dm.rotation.z = -s * Math.PI / 2; dm.position.x = -s * 0.03; bell.add(dm);
        const nub = mesh(new THREE.SphereGeometry(0.015, 10, 8), brass, false); nub.position.x = s * 0.035; bell.add(nub);
        G.add(bell); this.bells.push(bell);
        const cl = new THREE.Group(), arm = beam(V(0, 0, 0), V(0, -0.12, 0), 0.006, dark); cl.add(arm);
        const ball = mesh(new THREE.SphereGeometry(0.02, 12, 8), dark, false); ball.position.y = -0.12; cl.add(ball);
        cl.position.set(s * 0.06, 0.11, 0); G.add(cl); this.clappers.push(cl);
        G.position.set(...Bp); E.add(G);
      }
      // two red rotating BEACONS hanging from the ceiling: a base, a red translucent dome, a spinning mirror inside
      for (const Bc of BEACONS) {
        const G = new THREE.Group();
        const base = mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 20), dark); base.position.y = 0.055; G.add(base);
        const spin = new THREE.Group(), mir = mesh(new THREE.BoxGeometry(0.08, 0.05, 0.008), chrome, false); spin.add(mir);
        const bulb = mesh(new THREE.SphereGeometry(0.018, 10, 8), new THREE.MeshBasicMaterial({ color: "#fff0e0" }), false); spin.add(bulb);
        G.add(spin); this.beaconSpin.push(spin);
        const dm = new THREE.MeshPhongMaterial({ color: "#e8202a", emissive: "#ff2010", emissiveIntensity: 0.15, transparent: true, opacity: 0.75, shininess: 90, depthWrite: false }); this.beaconMats.push(dm);
        const domeB = new THREE.Mesh(new THREE.SphereGeometry(0.065, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), dm); domeB.scale.y = 1.2; domeB.position.y = 0.03; domeB.layers.set(NOINK); domeB.renderOrder = 3; domeB.frustumCulled = false; G.add(domeB);
        G.position.set(...Bc); E.add(G);
      }
      // the TEAR DUCT valve: a pipe up the left wall into a junction, the red spoked wheel (turns about +x), a brass plate
      const V0 = VALVE_AT, pipeM = pho("#8a9aa8", 60);
      E.add(beam(V(V0[0] - 0.05, 0.0, V0[2] - 0.25), V(V0[0] - 0.05, 2.7, V0[2] - 0.25), 0.035, pipeM, 14));
      E.add(beam(V(V0[0] - 0.05, V0[1], V0[2] - 0.25), V(V0[0] - 0.05, V0[1], V0[2]), 0.03, pipeM, 14));
      E.add(beam(V(V0[0] - 0.05, V0[1], V0[2]), V(V0[0] + 0.01, V0[1], V0[2]), 0.034, pipeM, 14));
      const W0 = this.valve, red = pho("#d8202a", 60);
      const rim = mesh(new THREE.TorusGeometry(0.19, 0.022, 10, 36), red); rim.rotation.y = Math.PI / 2; W0.add(rim);
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; W0.add(beam(V(0, 0, 0), V(0, Math.sin(a) * 0.19, Math.cos(a) * 0.19), 0.012, red)); }
      const hub = mesh(new THREE.SphereGeometry(0.035, 14, 10), brass, false); hub.scale.x = 0.7; W0.add(hub);
      const knob = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.08, 10), lam("#2a1a1a"), false); knob.rotation.z = Math.PI / 2; knob.position.set(0.04, 0.19, 0); W0.add(knob);
      W0.position.set(V0[0] + 0.035, V0[1], V0[2]); E.add(W0);
      const plate = mesh(new THREE.PlaneGeometry(0.36, 0.09), texM(X.brassTex("on_tearduct", "TEAR DUCT"), 0.25), false); plate.rotation.y = Math.PI / 2; plate.position.set(EYE[0] - 2.193, V0[1] + 0.33, V0[2]); E.add(plate);
      // the SPRINKLER heads: a short brass drop from the ceiling, a frame, a deflector, a red glass bulb
      for (const S of SPRINKLERS) {
        const G = new THREE.Group();
        G.add(beam(V(0, 0.04, 0), V(0, -0.02, 0), 0.014, brass));
        const defl = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.004, 16), brass, false); defl.position.y = -0.045; G.add(defl);
        for (const s of [-1, 1]) G.add(beam(V(s * 0.012, -0.02, 0), V(s * 0.006, -0.043, 0), 0.003, brass));
        const bulb = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.018, 6), pho("#ff4040", 90, "#ffffff", { emissive: "#600000" }), false); bulb.position.y = -0.03; G.add(bulb);
        G.position.set(...S); E.add(G);
      }
      // the FIREHOSE stands: a tripod + a red hose reel by the wall, the hose looping up to a brass nozzle aimed along dir
      const hoseM = lam("#c8302a");
      NOZZLES.forEach((N) => {
        const s = N.at[0] < EYE[0] ? -1 : 1, d = new THREE.Vector3(...N.dir).normalize(), tip = V(...N.at);
        const G = new THREE.Group();
        const noz = mesh(new THREE.CylinderGeometry(0.016, 0.034, 0.22, 16), brass); noz.quaternion.setFromUnitVectors(V(0, 1, 0), d); noz.position.copy(d.clone().multiplyScalar(-0.11)); G.add(noz);
        const collar = mesh(new THREE.TorusGeometry(0.036, 0.008, 8, 20), brass, false); collar.quaternion.setFromUnitVectors(V(0, 0, 1), d); collar.position.copy(d.clone().multiplyScalar(-0.2)); G.add(collar);
        G.position.copy(tip); E.add(G); this.nozzles.push(G);
        const back = tip.clone().addScaledVector(d, -0.22);
        for (const a of [0, 2.1, 4.2]) E.add(beam(V(back.x + Math.cos(a) * 0.22, 0, back.z + Math.sin(a) * 0.22), V(back.x, back.y - 0.05, back.z), 0.012, dark));
        const reelC = V(EYE[0] + s * 2.05, 0.55, N.at[2] + 0.5);
        const reel = mesh(new THREE.TorusGeometry(0.16, 0.05, 10, 28), hoseM); reel.rotation.y = Math.PI / 2; reel.position.copy(reelC); E.add(reel);
        const hubR = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 20), pho("#b8b8c0", 60)); hubR.rotation.z = Math.PI / 2; hubR.position.copy(reelC); E.add(hubR);
        E.add(beam(V(EYE[0] + s * 2.2, 0.55, reelC.z), V(reelC.x, 0.55, reelC.z), 0.025, dark));
        E.add(tube([V(reelC.x - s * 0.02, 0.4, reelC.z), V(reelC.x - s * 0.2, 0.08, reelC.z - 0.1), V(back.x + s * 0.1, 0.12, back.z + 0.15), V(back.x, back.y - 0.25, back.z + 0.05), back.clone().addScaledVector(d, -0.02)], 0.028, hoseM));
      });
      // the FLOOD: two drifting ripple layers (transparent, NOINK, never written to depth) + floating props
      const wg = new THREE.PlaneGeometry(4.4, 5.4); wg.rotateX(-Math.PI / 2);
      for (let i = 0; i < 2; i++) {
        const t = X.waterTex().clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(i ? 2.2 : 1.6, i ? 2.7 : 2.0); this.waterTex.push(t);
        const m = new THREE.MeshBasicMaterial({ map: t, color: i ? "#ffffff" : "#bfefff", transparent: true, opacity: i ? 0.35 : 0.8, depthWrite: false });
        const w = new THREE.Mesh(wg, m); w.position.y = i * 0.006; w.layers.set(NOINK); w.renderOrder = 2 + i; w.frustumCulled = false; this.water.add(w);
      }
      this.water.position.set(EYE[0], 0, EYE[2] + 0.7); E.add(this.water);
      const duck = new THREE.Group(), yel = pho("#ffd23a", 70, undefined, { emissive: "#8a6400" }); // (qa2) self-lit a touch: the aqua flood light turned it olive-black
      const db = mesh(new THREE.SphereGeometry(0.07, 18, 12), yel); db.scale.set(1.2, 0.75, 1); duck.add(db);
      const dh = mesh(new THREE.SphereGeometry(0.045, 16, 10), yel); dh.position.set(0.055, 0.07, 0); duck.add(dh);
      const beak = mesh(new THREE.ConeGeometry(0.016, 0.04, 8), lam("#ff8a1a"), false); beak.rotation.z = -Math.PI / 2; beak.position.set(0.11, 0.065, 0); duck.add(beak);
      for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.008, 8, 6), lam("#241726"), false); e.position.set(0.085, 0.085, s * 0.025); duck.add(e); }
      const mug = new THREE.Group();
      const mb = mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.09, 18), lam("#f4f0e8")); mb.rotation.z = 1.2; mug.add(mb);
      const mh = mesh(new THREE.TorusGeometry(0.025, 0.008, 8, 14), lam("#f4f0e8"), false); mh.rotation.z = 1.2; mh.position.set(0.03, 0.05, 0); mug.add(mh);
      const clip = new THREE.Group();
      const cb = mesh(new THREE.BoxGeometry(0.2, 0.012, 0.27), lam("#a8784a")); clip.add(cb);
      const paper = mesh(new THREE.PlaneGeometry(0.17, 0.22), lam("#ffffff"), false); paper.rotation.x = -Math.PI / 2; paper.position.y = 0.007; clip.add(paper);
      const cl = mesh(new THREE.BoxGeometry(0.06, 0.014, 0.025), chrome, false); cl.position.set(0, 0.01, -0.12); clip.add(cl);
      this.floaters.push(duck, mug, clip);
      for (const fl of this.floaters) { fl.visible = false; E.add(fl); }
    }
    // ================= THE GARDEN =================
    {
      const G = new THREE.Group(), wood = lam("#8a6a44");
      const post = mesh(new THREE.BoxGeometry(0.05, SIGN_F_AT[1] + 0.05, 0.05), wood); post.position.set(0, -(SIGN_F_AT[1] + 0.05) / 2 + 0.05, -0.03); G.add(post);
      const board = mesh(new THREE.BoxGeometry(0.52, 0.26, 0.025), [wood, wood, wood, wood, texM(X.signTex(), 0.18), wood]); G.add(board);
      G.position.set(...SIGN_F_AT); G.rotation.set(0, -0.25, 0.05); this.fld.add(G);
    }
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    this.kit.visible = place === "kitchen"; this.cel.visible = place === "onion"; this.eye.visible = place === "eye"; this.fld.visible = place === "field";
    if (place === "kitchen") {
      // the timer's top twists back and forth with the tick + the whole timer jiggles a little
      const k = timerTick(id, t);
      this.timerTop.rotation.y = k * 2.2; this.timer.rotation.z = 0.25 * k; this.timer.rotation.x = 0.12 * k;
      // the tissue: BEAN pulls it (1032 -> 1036) and the next one rises (1038 -> 1044)
      const out = id === 6 ? smooth((f - BEAT.sniff) / 4) * (1 - smooth((f - BEAT.sniff - 6) / 6)) : 0;
      this.tissue.scale.set(1, Math.max(0.01, 1 - 0.9 * out), 1);
    }
    if (place === "onion") {
      const g = plateGlow(id, t);
      this.plateMats.forEach((m) => (m.emissiveIntensity = 0.15 + 0.6 * g));
      this.plateBulbs.forEach((m, i) => (m.emissiveIntensity = 1.6 * smooth((g - 0.1 - 0.15 * i) / 0.3)));
      // split-flap WHOLE -> CUT! (a half turn about the horizontal axle + a damped swing), then the CUT! face flashes
      const k = statusFlip(id, t), s = t - W.cut;
      this.flap.rotation.x = -Math.PI * k + (s > 0 ? -0.25 * Math.exp(-6 * s) * Math.sin(16 * s) : 0);
      // (qa1) the board is switched OFF (dim) until "whole" (246): it lights up with a smug little hop on the bloop
      const ws = t - (W.whole - 0.12), lit = smooth(ws / 0.18), dim = 0.3 + 0.7 * lit;
      this.statusFront.color.setRGB(dim, dim, dim);
      this.statusG.position.set(STATUS_AT[0], STATUS_AT[1] + (ws > 0 ? 0.07 * Math.exp(-5 * ws) * Math.abs(Math.sin(13 * ws)) : 0), STATUS_AT[2]);
      const flash = k > 0.5 && Math.floor((f - BEAT.cut) / 5) % 2 === 1 ? 1 : 0;
      if (this.flapBack.map !== this.cutTex[flash]) { this.flapBack.map = this.cutTex[flash]; this.flapBack.needsUpdate = true; }
    }
    if (place === "eye") {
      const e = eyeAt(id, t);
      // the guard flips up just before the slam (584 -> 598), the button dips on panicPress
      const gk = smooth((t - (W.panic - 0.55)) / 0.35);
      this.guard.rotation.x = -1.9 * gk;
      this.button.position.y = PANIC_AT[1] - 0.035 * panicPress(id, t);
      // bells: clappers swing, domes buzz
      this.clappers.forEach((c, i) => (c.rotation.z = bellRing(id, t + i * 0.013) * 1.2));
      this.bells.forEach((b, i) => { const j = 0.004 * e.alarm * (1 - e.cheer) * Math.sin(t * 90 + i); b.position.set(j, j * 0.5, 0); });
      // beacons spin + glow on the alarm
      this.beaconSpin.forEach((s, i) => (s.rotation.y = e.alarm * (t - 18.5) * 9 + i * 1.6));
      this.beaconMats.forEach((m, i) => (m.emissiveIntensity = 0.15 + 1.6 * e.alarm * (1 - e.cheer * 0.7) * (0.65 + 0.35 * Math.sin(t * 9 + i * 1.6))));
      this.valve.rotation.x = valveTurn(id, t);
      // the nozzles kick back a touch while blasting
      this.nozzles.forEach((n, i) => { const k = e.hoses * (1 - smooth((f - 686) / 9)); n.rotation.set(0.02 * k * Math.sin(t * 37 + i), 0, 0.02 * k * Math.sin(t * 29 + i * 2)); });
      // the flood
      const y = floodY(id, t), wet = y > EYE[1] + 0.01;
      this.water.visible = wet; this.water.position.y = y;
      this.waterTex.forEach((tx, i) => tx.offset.set((i ? -0.05 : 0.04) * t, (i ? 0.03 : 0.06) * t));
      const fk = smooth((e.flood - 0.12) / 0.2);
      const spots: [number, number][] = [[-0.9, 0.6], [0.7, 0.9], [0.2, 1.6]];
      this.floaters.forEach((fl, i) => {
        fl.visible = wet && fk > 0.01;
        const [x0, z0] = spots[i];
        fl.position.set(EYE[0] + x0 + 0.08 * Math.sin(t * 0.7 + i), y + 0.012 * Math.sin(t * 3 + i * 2) + (i === 2 ? 0.004 : 0.02), EYE[2] + z0 + 0.06 * Math.cos(t * 0.5 + i));
        fl.rotation.set(0.08 * Math.sin(t * 2.3 + i), 0.5 * i + 0.2 * Math.sin(t * 0.6 + i), 0.08 * Math.cos(t * 2.1 + i));
        fl.scale.setScalar(Math.max(0.01, fk));
      });
    }
  }
}
