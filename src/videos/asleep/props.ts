// OWNER: props/fx agent. 3D props that MOVE or carry text/screens: (the living room, shots 1, 3, 5) the chunky retro TV
// on its stand (an orange rounded case, cream bezel, speaker grille + knobs, rabbit-ear antenna, a CRT back; its SCREEN at
// TV_AT facing TV_YAW: SOCK QUEST pixel-art game (3 drawings at ~4 Hz) -> the IT SUPPORT video call -> a CRT collapse to a
// line + dot on "off" -> back on -> "CONTINUE? > YES" after a two-frame channel flip), the game console on the rug (a
// glowing ring; a cable running back under BEAN), a bowl of cheese puffs, the "DO NOT DISTURB: GAMING" door hanger on the
// sofa arm (gag); (BRAIN HQ, shot 2) the switchboard LAMP BOARD (a wood panel, brass-rimmed glass lamps with engraved
// label plates + patch jacks: "L FOOT" (LAMPS[0], where the cable plugs in), "R FOOT", "KNEES", ...; lampOn drives them: a
// calm twinkle, the FOOT lamp lights on "brain" (212), goes dark on the crush, ALL flash at random in the static with
// 3-frame holds), the body-map CHALKBOARD in a wooden frame + chalk tray (the foot wiped off step by step, "???"), the
// MISSING: FOOT poster above it, the brain TV (a test card -> animated static, 3 noise drawings at 3-frame holds, + NO
// SIGNAL); (the IT help desk, shot 4) the WALL SCREEN (a deep-blue monitor: header, the LOADING SPINNER = 8 dots round the
// round IT badge, centred EXACTLY on SPIN_AT: the portal 1 landing; the segmented "REBOOTING... nn%" bar under it, 37 % on
// "rebooting"), the chunky green DIAGNOSTIC CRT on the desk ("NERVE DIAGNOSTIC... scanning" -> "DAMAGE: NONE ✓"), the
// round FOOT POWER button on its wall plate (red -> lights GREEN on itAt.reach; its face centred EXACTLY on POWER_AT: the
// portal 2 out face) + its brass "FOOT" plate. fx.ts holds the effect CARDS. Pure functions of (id, t); screen canvases
// redraw only when their content changes.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { SHOTS, ROOM, IT, V3, TV_L, TV_N, SPIN_L, SPIN_D, POWER_L, POWER_D, FOOT_LAMP_B, BEAT, FPS, W, smooth, brainAt, itAt, endAt } from "./story";
import { BRAIN_AT } from "./brain";
import * as X from "./props_tex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the room TV: screen centre (== ROOM + story TV_L), unit normal (story TV_N), screen size; tvMode = what it shows */
export const TV_AT: V3 = at(ROOM, ...TV_L);
export const TV_YAW = Math.atan2(TV_N[0], TV_N[2]);
export const TV_SIZE: [number, number] = [0.62, 0.36];
export type TvMode = "game" | "call" | "dark" | "cont";
export const tvMode = (id: number, t: number): TvMode => {
  if (id !== 5) return "game";
  const e = endAt(id, t);
  return e.off > 0.5 ? "dark" : e.cont > 0.5 ? "cont" : e.call > 0.5 ? "call" : "game";
};
/** the game console (top centre, on the rug left of the TV stand, in front of the foot) + the snack bowl on the rug (base
 *  centre) */
export const CONSOLE_AT: V3 = at(ROOM, 0.3, 0.06, -0.1);
export const SNACK_AT: V3 = at(ROOM, -0.75, 0.02, -0.45);
/** BRAIN HQ: the switchboard LAMP BOARD (centre, size; its face 2 cm off the back wall, facing +z), its lamps (centres +
 *  labels; [0] = the FOOT lamp == BRAIN_AT + story FOOT_LAMP_B exactly, where the cable plugs in) and lampOn(id,t,i) 0..1 */
export const LAMP_BOARD = { c: at(BRAIN_AT, 0.35, 1.4, -1.48), w: 1.9, h: 1.2 };
const LABELS = ["L FOOT", "R FOOT", "KNEES", "TUMMY", "NOSE", "ITCH DEPT.", "BUM", "ELBOWS", "EARS", "TOES", "BELLY BUTTON", "HAIR (?)"];
export const LAMPS: { at: V3; label: string }[] = LABELS.map((label, i) => ({
  label, at: i === 0 ? at(BRAIN_AT, ...FOOT_LAMP_B) : at(BRAIN_AT, -0.4 + 0.5 * (i % 4), 1.1 + 0.35 * Math.floor(i / 4), FOOT_LAMP_B[2]),
}));
export const lampOn = (id: number, t: number, i: number) => {
  if (id !== 2) return 0;
  const b = brainAt(id, t), f = Math.round(t * FPS);
  if (b.chaos > 0.3) { const n = Math.floor(f / 3 + i * 0.37); return X.rnd(37 + i, n) > 0.42 ? 1 : 0.12; } // the static: every lamp flashing at random (3-frame holds, never per-frame)
  if (i === 0) return smooth((t - W.brain + 0.05) / 0.1) * (1 - b.dark);       // the FOOT lamp: lights as the lead messenger arrives ("brain"), dark from the crush
  return (Math.floor(f / 12 + i * 2.3) % 5) === 0 ? 1 : 0.6;                   // the normal gentle twinkle of an office switchboard
};
/** the body-map CHALKBOARD (face centre, size) + chartErase(id,t) 0..1 (the foot wiped off with a sponge); CHART_FOOT_AT
 *  = the chalk foot on it (fx puts the chalk dust there); the MISSING poster (centre, above the chalkboard, facing +z) */
export const CHART_AT: V3 = at(BRAIN_AT, -1.25, 1.45, -1.475);
export const CHART_SIZE: [number, number] = [0.95, 1.25];
export const chartErase = (id: number, t: number) => brainAt(id, t).erase;
export const CHART_FOOT_AT: V3 = [CHART_AT[0] + (X.CHART_FOOT_UV[0] - 0.5) * CHART_SIZE[0], CHART_AT[1] + (0.5 - X.CHART_FOOT_UV[1]) * CHART_SIZE[1], CHART_AT[2]];
export const POSTER_AT: V3 = at(BRAIN_AT, -1.2, 2.5, -1.485);
/** the big brain TV over the lamp board (screen centre, size, facing +z; a 6 cm deep wall set) + staticK(id,t) 0..1 */
export const BSCREEN_AT: V3 = at(BRAIN_AT, 0.35, 2.45, -1.438);
export const BSCREEN_SIZE: [number, number] = [1.2, 0.66];
export const staticK = (id: number, t: number) => brainAt(id, t).static;
/** IT room: the big WALL SCREEN (screen centre, size; its bezel 4 cm round it), the LOADING SPINNER on it (== IT + story
 *  SPIN_L, SPIN_D across: portal 1 landing, crisp at fov 52 from ~0.08 m: the round IT badge fills the frame), barPct(id,t)
 *  0..1 (the "REBOOTING..." bar under the spinner), the DIAGNOSTIC monitor on the desk (screen centre, turned toward the
 *  room) + diagOk 0..1, the FOOT POWER button (== IT + story POWER_L, POWER_D across, facing +z: portal 2 out face) */
export const WALL_AT: V3 = at(IT, 0.06, 1.45, -1.5745); // (props) its left edge x -0.6 stays clear of the right server rack
export const WALL_SIZE: [number, number] = [1.32, 0.86];
export const SPIN_AT: V3 = at(IT, ...SPIN_L);
export const SPIN_R = SPIN_D / 2;
export const barPct = (id: number, t: number) => itAt(id, t).bar;
export const DIAG_AT: V3 = at(IT, 1.4, 1.0, -0.95);
export const DIAG_YAW = -0.3;
export const diagOk = (id: number, t: number) => itAt(id, t).diag;
export const POWER_AT: V3 = at(IT, ...POWER_L);
export const POWER_R = POWER_D / 2;

// ---------------- helpers ----------------
const lam = (c: string, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ color: c, ...o }));
const pho = (c: string, sh = 60, spec = "#ffffff", o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: c, specular: spec, shininess: sh, ...o }));
const texM = (t: THREE.Texture, emi = 0, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ map: t, emissive: emi ? "#ffffff" : "#000000", emissiveMap: emi ? t : null, emissiveIntensity: emi, ...o }));
const basic = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ toneMapped: true, ...o });
const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const beam = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material, seg = 8) => {
  const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m, false);
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o;
};
const tube = (pts: THREE.Vector3[], r: number, m: THREE.Material) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 8, false), m, false);
/** a rounded-rectangle shape (w x h, corner r) centred at the origin, with optional rounded-rect holes [w, h, r] */
const rrShape = (w: number, h: number, r: number, hole?: [number, number, number]) => {
  const path = (P: THREE.Shape | THREE.Path, w2: number, h2: number, r2: number) => {
    const x0 = -w2 / 2, y0 = -h2 / 2;
    P.moveTo(x0 + r2, y0); P.lineTo(x0 + w2 - r2, y0); P.quadraticCurveTo(x0 + w2, y0, x0 + w2, y0 + r2); P.lineTo(x0 + w2, y0 + h2 - r2);
    P.quadraticCurveTo(x0 + w2, y0 + h2, x0 + w2 - r2, y0 + h2); P.lineTo(x0 + r2, y0 + h2); P.quadraticCurveTo(x0, y0 + h2, x0, y0 + h2 - r2);
    P.lineTo(x0, y0 + r2); P.quadraticCurveTo(x0, y0, x0 + r2, y0);
  };
  const s = new THREE.Shape(); path(s, w, h, r);
  if (hole) { const p = new THREE.Path(); path(p, hole[0], hole[1], hole[2]); s.holes.push(p); }
  return s;
};
/** an extruded rounded slab: front face at z = 0, back at z = -d (bevelled) */
const slab = (w: number, h: number, d: number, r: number, m: THREE.Material | THREE.Material[], hole?: [number, number, number], bev = 0.006) => {
  const g = new THREE.ExtrudeGeometry(rrShape(w - 2 * bev, h - 2 * bev, Math.max(0.001, r - bev), hole), { depth: d - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, 0, -d + bev);
  return mesh(g, m);
};

export class Props {
  root = new THREE.Group();
  private room = new THREE.Group(); private brain = new THREE.Group(); private it = new THREE.Group();
  private tvDyn = new X.Dyn(X.TVW, X.TVH); private tvImg: THREE.Mesh; private tvMat: THREE.MeshBasicMaterial; private ringMat: THREE.MeshBasicMaterial;
  private lamps: THREE.MeshBasicMaterial[] = [];
  private chartDyn = new X.Dyn(1024, 1348);
  private staticMat: THREE.MeshBasicMaterial; private noSigMat: THREE.MeshBasicMaterial; private staticTex: THREE.Texture[] = [];
  private barDyn = new X.Dyn(X.BARW, X.BARH); private diagDyn = new X.Dyn(1024, 768);
  private dots = new THREE.Group(); private greenMat: THREE.MeshBasicMaterial; private haloMat: THREE.MeshBasicMaterial;

  constructor() {
    this.root.add(this.room, this.brain, this.it);
    const ink = lam("#241726"), chrome = pho("#c8ccd8", 90, "#ffffff"), brass = pho("#d8a848", 70, "#fff0c0");
    // ================= THE LIVING ROOM =================
    {
      const R = this.room;
      // the TV: a group on the screen centre, local +z = the screen normal
      const tv = new THREE.Group(); tv.position.set(...TV_AT); tv.rotation.y = TV_YAW; R.add(tv);
      const [sw, sh] = TV_SIZE, caseW = 0.8, caseH = 0.56, cy = -0.038; // the case: the screen sits high, the speaker strip below
      const body = slab(caseW, caseH, 0.34, 0.07, pho("#e8743a", 40, "#ffe0c8")); body.position.set(0, cy, -0.012); tv.add(body);
      const bez = slab(sw + 0.07, sh + 0.07, 0.03, 0.035, pho("#f4e8cc", 30), [sw - 0.004, sh - 0.004, 0.022], 0.004); bez.position.set(0, 0, 0.018); tv.add(bez);
      const back = slab(0.5, 0.36, 0.2, 0.08, pho("#c8602a", 30)); back.position.set(0, cy + 0.02, -0.35); tv.add(back);
      // speaker grille + knobs on the strip under the screen
      const grille = mesh(new THREE.PlaneGeometry(0.34, 0.06), lam("#5a2a14"), false); grille.position.set(-0.12, -0.255, -0.0105); tv.add(grille);
      for (let i = 0; i < 5; i++) { const sl = mesh(new THREE.BoxGeometry(0.3, 0.006, 0.004), lam("#f4e8cc"), false); sl.position.set(-0.12, -0.279 + i * 0.012, -0.008); tv.add(sl); }
      for (const [x, c] of [[0.17, "#f4e8cc"], [0.27, "#f4e8cc"]] as [number, string][]) {
        const k = mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.03, 18), pho(c, 50), false); k.rotation.x = Math.PI / 2; k.position.set(x, -0.255, 0.003); tv.add(k);
        const n = mesh(new THREE.BoxGeometry(0.006, 0.03, 0.006), ink, false); n.position.set(x, -0.25, 0.019); n.rotation.z = x > 0.2 ? 0.6 : -0.4; tv.add(n);
      }
      // the power LED on the case (red: on with the TV)
      this.ringMat = basic({ color: new THREE.Color(2.2, 0.4, 0.3) });
      const led = mesh(new THREE.CircleGeometry(0.008, 12), this.ringMat, false); led.position.set(0.345, -0.255, -0.0105); tv.add(led);
      // rabbit-ear antenna
      const ant = new THREE.Group(); ant.position.set(0, cy + caseH / 2 - 0.004, -0.17); tv.add(ant);
      const baseA = mesh(new THREE.SphereGeometry(0.045, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), pho("#3a3440", 40)); ant.add(baseA);
      for (const s of [-1, 1]) {
        const tip = V(s * 0.16, 0.34, -0.02);
        ant.add(beam(V(0, 0.03, 0), tip, 0.004, chrome));
        const ball = mesh(new THREE.SphereGeometry(0.011, 10, 8), chrome, false); ball.position.copy(tip); ant.add(ball);
      }
      // (the case's bottom sits 2 mm over the stand top, world y 0.3)
      // the screen: dark glass behind, the image plane on top (it collapses to a line on "off")
      const glass = mesh(new THREE.PlaneGeometry(sw, sh), basic({ map: (() => { const d = new X.Dyn(256, 148); d.set("dark", (g) => { g.scale(256 / X.TVW, 148 / X.TVH); X.drawDark(g); }); return d.tex; })() }), false); glass.position.z = -0.002; tv.add(glass);
      this.tvMat = basic({ map: this.tvDyn.tex });
      this.tvImg = mesh(new THREE.PlaneGeometry(sw, sh), this.tvMat, false); tv.add(this.tvImg);
      // the game console on the rug: a rounded slab, a glowing ring on top, a cable back under BEAN
      const con = new THREE.Group(); con.position.set(...CONSOLE_AT); con.rotation.y = -0.35; R.add(con);
      const cb = slab(0.24, 0.17, 0.05, 0.04, pho("#2a2c36", 60, "#8a8ca0")); cb.rotation.x = -Math.PI / 2; con.add(cb);
      const ringM = basic({ color: new THREE.Color(0.4, 1.6, 2.0) });
      const ring = mesh(new THREE.TorusGeometry(0.045, 0.006, 8, 32), ringM, false); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.002; con.add(ring);
      this.consoleRing = ringM;
      const pad = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.004, 24), pho("#3a3c48", 80), false); pad.position.y = 0.001; con.add(pad);
      R.add(tube([V(CONSOLE_AT[0] - 0.06, 0.03, CONSOLE_AT[2] - 0.06), V(0.33, 0.022, -0.3), V(0.35, 0.022, -0.58), V(0.12, 0.022, -0.66), V(-0.15, 0.022, -0.72)], 0.008, lam("#2a2c36")));
      // the cheese-puff bowl (a lathe bowl + a heap of puffs, seeded)
      const S = new THREE.Group(); S.position.set(...SNACK_AT); R.add(S);
      const prof = [[0.0, 0.0], [0.07, 0.0], [0.11, 0.03], [0.13, 0.075], [0.125, 0.08], [0.105, 0.035], [0.0, 0.012]].map(([x, y]) => new THREE.Vector2(x, y));
      S.add(mesh(new THREE.LatheGeometry(prof, 28), pho("#3a8ad8", 60)));
      const puffM = lam("#ff9a2a"), pg = new THREE.CapsuleGeometry(0.012, 0.022, 4, 8);
      const puffs = new THREE.InstancedMesh(pg, puffM, 26); puffs.castShadow = true; puffs.receiveShadow = true; puffs.frustumCulled = false;
      const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), e = new THREE.Euler();
      for (let i = 0; i < 26; i++) {
        const a = X.rnd(61, i) * Math.PI * 2, r = 0.095 * Math.sqrt(X.rnd(62, i)), h = 0.045 + 0.05 * (1 - r / 0.1) * X.rnd(63, i) + (i > 18 ? 0.025 : 0);
        e.set(X.rnd(64, i) * 3, X.rnd(65, i) * 3, X.rnd(66, i) * 3); qq.setFromEuler(e);
        m4.compose(V(Math.cos(a) * r, h, Math.sin(a) * r), qq, V(1, 1, 1)); puffs.setMatrixAt(i, m4);
      }
      S.add(puffs);
      // the DO NOT DISTURB hanger on the sofa's right arm (front face)
      const hg = mesh(new THREE.PlaneGeometry(0.12, 0.3), texM(X.hangerTex(), 0.15, { alphaTest: 0.5, side: THREE.DoubleSide }), false);
      hg.position.set(0.9, 0.42, -1.1); hg.rotation.set(0, -0.08, 0.06); R.add(hg);
    }
    // ================= BRAIN HQ =================
    {
      const B = this.brain, { c, w, h } = LAMP_BOARD, wood = lam("#6a4022");
      // the lamp board: a wood panel (2.5 cm), its painted face on the front
      const lampUV = LAMPS.map((l, i) => ({ u: (l.at[0] - (c[0] - w / 2)) / w, v: 1 - (l.at[1] - (c[1] - h / 2)) / h, label: l.label, foot: i === 0 }));
      const panel = mesh(new THREE.BoxGeometry(w, h, 0.025), [wood, wood, wood, wood, texM(X.lampBoardTex(lampUV), 0.12), wood]); panel.position.set(c[0], c[1], c[2] - 0.0125); B.add(panel);
      // the lamps: a brass rim + a glass dome each (dome = MeshBasic: lampOn sets its glow)
      const domeG = new THREE.SphereGeometry(0.055, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2); domeG.rotateX(Math.PI / 2);
      const rimG = new THREE.TorusGeometry(0.062, 0.012, 10, 32);
      LAMPS.forEach((l) => {
        const m = basic({ color: "#ffd060" }); this.lamps.push(m);
        const d = mesh(domeG, m, false); d.position.set(l.at[0], l.at[1], c[2] - 0.004); d.scale.z = 0.75; B.add(d);
        const r = mesh(rimG, brass, false); r.position.set(l.at[0], l.at[1], c[2] + 0.004); B.add(r);
      });
      // the CHALKBOARD: the face + a wooden frame + a chalk tray with chalk sticks
      const [cw, ch] = CHART_SIZE, C = CHART_AT;
      this.chartDyn.set("x", (g) => X.drawChart(g, 0));
      const face = mesh(new THREE.PlaneGeometry(cw, ch), texM(this.chartDyn.tex, 0.12), false); face.position.set(...C); B.add(face);
      const frameM = lam("#9a6a3a"), fz = C[2] - 0.005;
      for (const [x, y, fw2, fh2] of [[0, ch / 2 + 0.025, cw + 0.1, 0.05], [0, -ch / 2 - 0.025, cw + 0.1, 0.05], [-cw / 2 - 0.025, 0, 0.05, ch], [cw / 2 + 0.025, 0, 0.05, ch]]) {
        const fr = mesh(new THREE.BoxGeometry(fw2, fh2, 0.04), frameM); fr.position.set(C[0] + x, C[1] + y, fz); B.add(fr);
      }
      const tray = mesh(new THREE.BoxGeometry(cw * 0.9, 0.02, 0.07), frameM); tray.position.set(C[0], C[1] - ch / 2 - 0.06, C[2] + 0.03); B.add(tray);
      for (const [x, cc] of [[-0.25, "#ffffff"], [-0.18, "#ffe08a"], [0.2, "#ffb0c8"]] as [number, string][]) { const st = mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.07, 8), lam(cc), false); st.rotation.z = Math.PI / 2; st.position.set(C[0] + x, C[1] - ch / 2 - 0.042, C[2] + 0.03); B.add(st); }
      // the MISSING poster (a little curled sheet, taped)
      const pg = new THREE.PlaneGeometry(0.4, 0.5, 8, 1), pp = pg.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pp.count; i++) { const x = pp.getX(i); pp.setZ(i, 0.01 * (x / 0.2) ** 2); }
      pg.computeVertexNormals();
      const poster = mesh(pg, texM(X.posterTex(), 0.12), false); poster.position.set(...POSTER_AT); poster.rotation.z = 0.04; B.add(poster);
      // the brain TV: a slim wall set (6 cm), the test card, the static overlay + NO SIGNAL on top
      const [bw, bh] = BSCREEN_SIZE, S0 = BSCREEN_AT;
      const set = slab(bw + 0.1, bh + 0.1, 0.06, 0.03, pho("#2a2834", 50, "#9a98b0")); set.position.set(S0[0], S0[1], S0[2] - 0.003); B.add(set);
      const test = mesh(new THREE.PlaneGeometry(bw, bh), basic({ map: X.brainTestTex() }), false); test.position.set(...S0); B.add(test);
      this.staticTex = [0, 1, 2].map((v) => X.brainStaticTex(v));
      this.staticMat = basic({ map: this.staticTex[0], transparent: true, opacity: 0, depthWrite: false });
      const st = mesh(new THREE.PlaneGeometry(bw, bh), this.staticMat, false); st.position.set(S0[0], S0[1], S0[2] + 0.001); st.layers.set(NOINK); st.renderOrder = 2; B.add(st);
      this.noSigMat = basic({ map: X.noSignalTex(), transparent: true, opacity: 0, depthWrite: false });
      const ns = mesh(new THREE.PlaneGeometry(bw * 0.8, bw * 0.2), this.noSigMat, false); ns.position.set(S0[0], S0[1] - 0.04, S0[2] + 0.002); ns.layers.set(NOINK); ns.renderOrder = 3; B.add(ns);
      // a little "BRAIN TV" antenna on the set (gag)
      B.add(beam(V(S0[0] + 0.4, S0[1] + bh / 2 + 0.04, S0[2] - 0.02), V(S0[0] + 0.55, S0[1] + bh / 2 + 0.25, S0[2] - 0.02), 0.005, chrome));
    }
    // ================= THE IT ROOM =================
    {
      const I = this.it, [ww, wh] = WALL_SIZE, Wc = WALL_AT, wallZ = IT[2] - 1.6;
      // the WALL SCREEN: a bezel slab (wall face -> 2.4 cm proud), the deep-blue screen, the bar, the spinner
      const bez = slab(ww + 0.08, wh + 0.08, Wc[2] - wallZ - 0.0015, 0.03, pho("#1a1c26", 60, "#8a90a8")); bez.position.set(Wc[0], Wc[1], Wc[2] - 0.0015); I.add(bez);
      const scr = mesh(new THREE.PlaneGeometry(ww, wh), basic({ map: X.wallTex(2048, Math.round((2048 * wh) / ww)) }), false); scr.position.set(...Wc); I.add(scr);
      const bar = mesh(new THREE.PlaneGeometry(1.1, 1.1 * (X.BARH / X.BARW)), basic({ map: this.barDyn.tex, transparent: true }), false); bar.position.set(SPIN_AT[0] + 0.04, IT[1] + 1.27, Wc[2] + 0.0015); I.add(bar);
      // the spinner: a navy disc (EXACTLY at SPIN_AT, SPIN_D across) + a thin rim, the IT badge dead centre, 8 dots
      const disc = mesh(new THREE.CircleGeometry(SPIN_R, 64), basic({ color: "#0a1838" }), false); disc.position.set(...SPIN_AT); I.add(disc);
      const rim = mesh(new THREE.RingGeometry(SPIN_R - 0.008, SPIN_R, 64), basic({ color: "#5aa8ff" }), false); rim.position.set(SPIN_AT[0], SPIN_AT[1], SPIN_AT[2] + 0.0001); I.add(rim);
      const badge = mesh(new THREE.CircleGeometry(0.056, 64), basic({ map: X.badgeTex(), transparent: true }), false); badge.position.set(SPIN_AT[0], SPIN_AT[1], SPIN_AT[2] + 0.0002); I.add(badge);
      for (let i = 0; i < 8; i++) {
        const k = 1 - i / 8, a = (i / 8) * Math.PI * 2;
        const d = mesh(new THREE.CircleGeometry(0.019 * (0.6 + 0.4 * k), 24), basic({ color: new THREE.Color(0.35 + 1.4 * k * k, 0.6 + 1.3 * k * k, 1.0 + 1.0 * k * k) }), false);
        d.position.set(Math.sin(a) * 0.096, Math.cos(a) * 0.096, 0); this.dots.add(d);
      }
      this.dots.position.set(SPIN_AT[0], SPIN_AT[1], SPIN_AT[2] + 0.0003); I.add(this.dots);
      // the DIAGNOSTIC CRT on the desk, turned toward the room
      const dg = new THREE.Group(); dg.position.set(...DIAG_AT); dg.rotation.y = DIAG_YAW; I.add(dg);
      const dcase = slab(0.48, 0.4, 0.3, 0.05, pho("#d8d2c0", 40)); dcase.position.set(0, -0.01, -0.01); dg.add(dcase);
      const dback = slab(0.32, 0.28, 0.12, 0.05, pho("#c8c0aa", 30)); dback.position.set(0, 0.0, -0.31); dg.add(dback);
      const dbez = slab(0.4, 0.31, 0.02, 0.03, pho("#3a3a40", 30), [0.36 - 0.004, 0.27 - 0.004, 0.02], 0.003); dbez.position.z = 0.014; dg.add(dbez);
      const dscr = mesh(new THREE.PlaneGeometry(0.36, 0.27), basic({ map: this.diagDyn.tex }), false); dg.add(dscr);
      const foot = mesh(new THREE.CylinderGeometry(0.09, 0.11, DIAG_AT[1] - 0.21 - 0.74 + 0.01, 20), pho("#c8c0aa", 30)); foot.position.set(0, -0.21 - (DIAG_AT[1] - 0.21 - 0.74) / 2, -0.12); dg.add(foot);
      const dled = mesh(new THREE.CircleGeometry(0.007, 12), basic({ color: new THREE.Color(0.4, 2.0, 0.6) }), false); dled.position.set(0.19, -0.17, 0.001); dg.add(dled);
      // the FOOT POWER button: a wall plate, a glow halo, a chunky ring, the button with its face EXACTLY at POWER_AT
      const P = POWER_AT;
      const plate = slab(0.3, 0.42, P[2] - wallZ - 0.016, 0.04, pho("#3a3e4c", 50, "#a8b0c8")); plate.position.set(P[0], P[1] - 0.07, P[2] - 0.016); I.add(plate);
      this.haloMat = basic({ color: new THREE.Color(0.9, 0.12, 0.08) });
      const halo = mesh(new THREE.RingGeometry(POWER_R + 0.006, POWER_R + 0.022, 64), this.haloMat, false); halo.position.set(P[0], P[1], P[2] - 0.0155); I.add(halo);
      const ringB = mesh(new THREE.TorusGeometry(POWER_R + 0.004, 0.009, 12, 64), chrome, false); ringB.position.set(P[0], P[1], P[2] - 0.008); I.add(ringB);
      const btn = mesh(new THREE.CylinderGeometry(POWER_R, POWER_R, 0.014, 64, 1, true), pho("#a81a14", 80)); btn.rotation.x = Math.PI / 2; btn.position.set(P[0], P[1], P[2] - 0.0072); I.add(btn);
      const faceB = mesh(new THREE.CircleGeometry(POWER_R, 96), basic({ map: X.powerTex(false) }), false); faceB.position.set(...P); I.add(faceB);
      this.greenMat = basic({ map: X.powerTex(true), transparent: true, opacity: 0, depthWrite: false });
      const faceG = mesh(new THREE.CircleGeometry(POWER_R, 96), this.greenMat, false); faceG.position.set(P[0], P[1], P[2] + 0.0002); faceG.layers.set(NOINK); faceG.renderOrder = 2; I.add(faceG);
      const fp = mesh(new THREE.PlaneGeometry(0.15, 0.047), texM(X.footPlateTex(), 0.2), false); fp.position.set(P[0], P[1] - 0.15, P[2] - 0.0155); I.add(fp);
      const cap = mesh(new THREE.PlaneGeometry(0.24, 0.045), basic({ map: X.powerCapTex(), transparent: true }), false); cap.position.set(P[0], P[1] - 0.225, P[2] - 0.0155); I.add(cap);
    }
  }
  private consoleRing!: THREE.MeshBasicMaterial;

  /** the room TV at frame f: which image, its collapse scale (CRT off / on), brightness */
  private tv(id: number, t: number) {
    const f = Math.round(t * FPS), m = tvMode(id, t);
    let img = m === "dark" ? "dark" : m, sx = 1, sy = 1, br = 1;
    if (id !== 5) img = `game${Math.floor(f / 7.5) % 3}`;
    else {
      const off = BEAT.off, on = BEAT.on;
      if (f >= off && f < off + 3) { img = "call"; sy = [0.35, 0.03, 0.02][f - off]; sx = [1, 1, 0.08][f - off]; br = [1.3, 2.2, 2.4][f - off]; }
      else if (f >= off + 3 && f < on) img = "dark";
      else if (f >= on && f < on + 3) { img = "call"; sy = [0.02, 0.04, 0.5][f - on]; sx = [0.08, 1, 1][f - on]; br = [2.4, 2.0, 1.3][f - on]; }
      else if (f >= BEAT.cont - 1 && f < BEAT.cont + 1) img = `flip${f - BEAT.cont + 1}`;
      else if (f >= BEAT.call - 4 && f < BEAT.call - 2) img = `flip${f - BEAT.call + 4}`;
      else if (m === "cont" || f >= BEAT.cont + 1) img = `cont${Math.floor(f / 12) % 2}`;
      else if (m === "call") img = `call${Math.floor(f / 15) % 2}`;
      else img = `game${Math.floor(f / 7.5) % 3}`;
      if (img === "call") img = "call1";
    }
    return { img, sx, sy, br };
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = Math.round(t * FPS);
    this.room.visible = place === "room"; this.brain.visible = place === "line"; this.it.visible = place === "it";
    if (place === "room") {
      const s = this.tv(id, t), e = endAt(id, t);
      this.tvDyn.set(s.img, (g) => {
        const k = s.img;
        if (k.startsWith("game")) X.drawGame(g, Number(k.slice(4)));
        else if (k.startsWith("call")) X.drawCall(g, Number(k.slice(4)));
        else if (k.startsWith("cont")) X.drawCont(g, Number(k.slice(4)));
        else if (k.startsWith("flip")) X.drawFlip(g, Number(k.slice(4)));
        else X.drawDark(g);
      });
      const dark = s.img === "dark";
      this.tvImg.visible = !dark; this.tvImg.scale.set(s.sx, Math.max(0.01, s.sy), 1); this.tvMat.color.setScalar(s.br);
      const pw = 1 - e.off;
      this.ringMat.color.setRGB(0.25 + 1.95 * pw, 0.1 + 0.3 * pw, 0.08 + 0.22 * pw);
      this.consoleRing.color.setRGB(0.1 + 0.15 * pw, 0.15 + 0.85 * pw * (0.85 + 0.15 * Math.sin(t * 3)), 0.2 + 1.1 * pw * (0.85 + 0.15 * Math.sin(t * 3)));
    }
    if (place === "line") {
      this.lamps.forEach((m, i) => { const k = lampOn(id, t, i); m.color.setRGB(0.22 + 2.0 * k, 0.12 + 1.55 * k, 0.05 + 0.5 * k); });
      const e = chartErase(id, t), ek = Math.round(e * 12) / 12;
      this.chartDyn.set(`e${ek}`, (g) => X.drawChart(g, ek));
      const sk = staticK(id, t);
      this.staticMat.opacity = sk; this.staticMat.map = this.staticTex[Math.floor(f / 3) % 3];
      this.noSigMat.opacity = smooth((sk - 0.4) / 0.4) * (Math.floor(f / 18) % 4 === 3 ? 0.75 : 1);
    }
    if (place === "it") {
      const s = itAt(id, t);
      this.dots.rotation.z = -t * Math.PI * 2 * 0.85;
      const p = Math.round(barPct(id, t) * 100) / 100;
      this.barDyn.set(`b${p}`, (g) => X.drawBar(g, p));
      const ok = diagOk(id, t) > 0.5 ? 1 : 0, ph = Math.floor(f / 5) % 4;
      this.diagDyn.set(ok ? "ok" : `scan${ph}`, (g) => X.drawDiag(g, ok, ph));
      this.greenMat.opacity = s.reach;
      const r = s.reach, pulse = 0.85 + 0.15 * Math.sin(t * 6);
      this.haloMat.color.setRGB((0.9 * (1 - r) + 0.2 * r) * pulse, (0.12 * (1 - r) + 2.2 * r) * pulse, (0.08 * (1 - r) + 0.6 * r) * pulse);
    }
  }
}
