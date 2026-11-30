// OWNER: agent b (interior). The brain's EDITING ROOM big props (shot 2; local to EDIT, shell = sets EDITD): the flatbed
// editing DESK with the giant upright supply REEL (REEL_AT: its round red hub is the portal 0 landing, crisp at fov 50 from
// ~0.25 m), the endless FILM STRIP (stripAt: off the reel, down onto the roller table, along it, round the corner and through
// the ARCH into forever; its frames are painted scenes of BEAN's day), the giant SCISSORS that SNIP it (CUT_AT), the SCENES
// rail where the cut pieces hang as labelled scenes, the DOOR CLAPPERBOARD (a door-shaped slate with clapper sticks on top:
// CLAP_AT), the giant SAVE button (a floppy-disk cap on a pedestal: SAVE_AT), the MONITOR with the browser window + the
// "GET SPOON" tab (TAB_AT; its X at TAB_X_AT; the window shrinks away on editAt.close) and the giant mouse cursor.
// Story state: story.ts editAt (spin, unroll, snip, scenes, slate, sticks, newroom, press, saved, cursor, close, ghost).
// Contract additions (see the report): PROJ_AT / PROJ_DIR (the flatbed lamp house's lens + beam direction, for lightfx),
// CURSOR_AT(id,t) (the giant cursor's tip, for fx), PIECE_AT(i,id,t) (a scene piece's centre, for fx).
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { SHOTS, EDIT, V3, FPS, W, REEL_L, REEL_D, CUT_L, ARCH_L, CLAP_L, SAVE_L, TAB_L, editAt, clamp01, smooth } from "./story";
import { rbox, rodGeo, v3, at as place, spr, applyDbg, tint } from "./edit_kit";
import { Bag } from "./props_door";
import * as X from "./edit_tex";

const lc = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the giant REEL (the hub face centre == EDIT + story REEL_L, radius, facing +z: portal 0 in face) on the flatbed DESK (top
 *  centre, width, depth) */
export const REEL_AT: V3 = lc(EDIT, ...REEL_L);
export const REEL_R = REEL_D / 2;
export const DESK = { c: lc(EDIT, -2.9, 0.9, -1.15), w: 1.9, d: 0.7 };
/** the FILM STRIP centreline (world), s 0..1, five stages of equal s: the reel's rim -> down onto the desk (0.2) -> the
 *  scissors' cut point (0.4) -> the table's end (0.6) -> the ARCH (0.8) -> away to z -40 ("forever", 1). STRIP_W = its width. */
export const STRIP_W = 0.24;
const PY = 0.95;                                                        // strip height over the table
const RIM: V3 = [-2.9, 1.75, -1.531];                                   // where the strip leaves the reel's film pack (local to EDIT)
const AN: V3[] = [RIM, [-2.4, PY, -1.0], [CUT_L[0], CUT_L[1], CUT_L[2]], [-0.5, PY, -1.0], [ARCH_L[0], PY, ARCH_L[2]], [0, PY, -40]];
const PTS: THREE.Vector3[] = [], LAN: number[] = [];                    // the dense path polyline (local) + the arc length of each anchor
{
  const V = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);
  const bez = (p: number[][], n: number) => new THREE.CubicBezierCurve3(V(p[0]), V(p[1]), V(p[2]), V(p[3])).getPoints(n);
  const segs: THREE.Vector3[][] = [
    bez([AN[0], [-2.9, 1.25, -1.45], [-2.8, PY, -1.15], AN[1]], 26), [V(AN[1]), V(AN[2])], [V(AN[2]), V(AN[3])],
    bez([AN[3], [0.05, PY, -1.0], [0, PY, -1.45], AN[4]], 20), [V(AN[4]), V(AN[5])],
  ];
  let acc = 0;
  segs.forEach((sg, i) => {
    if (i === 0) { PTS.push(sg[0].clone()); LAN.push(0); }
    for (let k = 1; k < sg.length; k++) { acc += PTS[PTS.length - 1].distanceTo(sg[k]); PTS.push(sg[k].clone()); }
    LAN.push(acc);
  });
}
const CUM: number[] = [0]; for (let i = 1; i < PTS.length; i++) CUM.push(CUM[i - 1] + PTS[i].distanceTo(PTS[i - 1]));
const LTOT = CUM[CUM.length - 1];
/** the point + unit tangent (local) at arc length l */
const pathAt = (l: number, p = new THREE.Vector3(), tg = new THREE.Vector3()) => {
  l = Math.max(0, Math.min(LTOT, l)); let lo = 0, hi = CUM.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (CUM[m] <= l) lo = m; else hi = m; }
  const k = (l - CUM[lo]) / Math.max(1e-6, CUM[hi] - CUM[lo]);
  p.copy(PTS[lo]).lerp(PTS[hi], k); tg.copy(PTS[hi]).sub(PTS[lo]).normalize(); return { p, t: tg };
};
export const stripAt = (s: number): V3 => {
  const u = Math.max(0, Math.min(1, s)) * 5, i = Math.min(4, Math.floor(u)), k = u - i, { p } = pathAt(LAN[i] + (LAN[i + 1] - LAN[i]) * k);
  return [EDIT[0] + p.x, EDIT[1] + p.y, EDIT[2] + p.z];
};
/** the SCISSORS' cutting point on the strip (== EDIT + story CUT_L); the SCENES rail (a clothesline across the back wall over
 *  the desk side: y, z, x span; the scene labels in order) */
export const CUT_AT: V3 = lc(EDIT, ...CUT_L);
export const RAIL = { y: 2.45, z: -2.0, x0: lc(EDIT, -2.4, 0, 0)[0], x1: lc(EDIT, 0.4, 0, 0)[0] };
export const SCENE_TEXT = ["SC.1 BED", "SC.2 TOAST", "SC.3 HALLWAY", "SC.4 KITCHEN"];
/** the DOOR CLAPPERBOARD (centre == EDIT + story CLAP_L, size w x h, facing +z) */
export const CLAP_AT: V3 = lc(EDIT, ...CLAP_L);
export const CLAP_SIZE: [number, number] = [0.8, 1.5];
/** the SAVE button (top centre == EDIT + story SAVE_L, radius) */
export const SAVE_AT: V3 = lc(EDIT, ...SAVE_L);
export const SAVE_R = 0.32;
/** the MONITOR (screen centre, size, facing +z), the browser TAB window (== EDIT + story TAB_L), its close X */
export const MONITOR = { c: lc(EDIT, 4.3, 1.9, -2.16), w: 1.8, h: 1.1 };
export const TAB_AT: V3 = lc(EDIT, ...TAB_L);
export const TAB_X_AT: V3 = lc(EDIT, TAB_L[0] + 0.52, TAB_L[1] + 0.36, TAB_L[2] + 0.01);
/** (additions) the flatbed's lamp-house lens (world) + the beam direction; the giant cursor's tip; a scene piece's centre */
export const PROJ_AT: V3 = lc(EDIT, -2.15, 1.65, -1.55);
export const PROJ_DIR: V3 = [0, -0.04, -1];
const CUR0: V3 = [3.72, 1.42, -2.11], CUR1: V3 = [TAB_L[0] + 0.52, TAB_L[1] + 0.36, -2.11];
export const CURSOR_AT = (id: number, t: number): V3 => {
  const u = editAt(id, t).cursor, a = lc(EDIT, ...CUR0), b = lc(EDIT, ...CUR1);
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 0.14 * Math.sin(Math.PI * u), a[2]];
};
const PIECE_X = [-1.9, -1.2, -0.5, 0.2], PIECE_Y = 2.17;
const PITCH = X.FILM_PITCH * X.FILM_FRAMES, GAP = 4 * X.FILM_PITCH, L_G = LAN[2] - GAP / 2;   // the cut-out section: 4 frames centred on the cut
export const PIECE_AT = (i: number, id: number, t: number): V3 => pieceState(i, id, t).p;

// ---------------- the strip + reel motion (pure functions of t) ----------------
const BASE = 0.54, REEL_W = 1.2, IDLE_W = 0.18;                          // crawl speed (m/s), base reel spin (rad/s), the reel's idle turn after the strip stops
const TD0 = () => W.movie + 0.3, TDD = 0.4;                              // the strip brakes from here, over 0.4 s (before the SNIP)
let TAB: { ang: number[]; sc: number[]; a: number } | null = null;
const tab = () => {
  if (TAB) return TAB;
  const a = SHOTS[1].a, n1 = Math.ceil(TD0() * FPS) + 2, ang = [0], sc = [0];
  for (let i = a; i < n1; i++) { const E = editAt(2, i / FPS); ang.push(ang[ang.length - 1] + (REEL_W * E.spin) / FPS); sc.push(sc[sc.length - 1] + (BASE * (1 + 3.5 * E.unroll)) / FPS); }
  return (TAB = { ang, sc, a });
};
const at0 = (arr: number[], a: number, t: number) => { const x = Math.max(0, t * FPS - a), i = Math.min(arr.length - 2, Math.floor(x)), k = Math.min(1, x - i); return arr[i] + (arr[i + 1] - arr[i]) * k; };
/** [reel angle, strip scroll in metres] at time t: runs with the story's spin / unroll, brakes to a stop BEFORE the snip (aligned so the
 *  4 frames cut out of the strip are BED, TOAST, HALLWAY, KITCHEN), then the reel idles */
const motion = (t: number): [number, number] => {
  const T = tab(), t0 = TD0();
  if (t <= t0) return [at0(T.ang, T.a, t), at0(T.sc, T.a, t)];
  const a0 = at0(T.ang, T.a, t0), s0 = at0(T.sc, T.a, t0), E0 = editAt(2, t0), v0 = BASE * (1 + 3.5 * E0.unroll), w0 = REEL_W * E0.spin;
  const u = clamp01((t - t0) / TDD), e = smooth(u), I = u - (u * u * u - (u * u * u * u) / 2);
  const need = ((((L_G - (s0 + (v0 * TDD) / 2)) % PITCH) + PITCH) % PITCH);
  return [a0 + w0 * TDD * I + IDLE_W * Math.max(0, t - t0 - TDD), s0 + v0 * TDD * I + need * e];
};
const pieceState = (i: number, id: number, t: number) => {
  const E = editAt(id, t), sA = clamp01((E.scenes * 1.0 - i * 0.12) / 0.64), s = smooth(sA);
  const a = pathAt(L_G + X.FILM_PITCH * (i + 0.5)).p, sx = EDIT[0] + a.x, sy = EDIT[1] + a.y, sz = EDIT[2] + a.z;
  const ex = EDIT[0] + PIECE_X[i], ey = EDIT[1] + PIECE_Y, ez = EDIT[2] + RAIL.z + 0.05, fl = Math.sin(s * Math.PI);
  const p: V3 = [sx + (ex - sx) * s + 0.25 * fl * Math.sin(i * 2 + 5 * s), sy + (ey - sy) * s + 0.55 * fl, sz + (ez - sz) * s + 0.2 * fl];
  const flutter = fl * 0.5 * Math.sin(10 * s + i * 1.7), sway = s >= 1 ? 0.05 * Math.sin(t * 2.1 + i * 1.9) : 0;
  return { p, s, rotX: (-Math.PI / 2) * (1 - s) + flutter * 0.6, rotZ: flutter + sway, rotY: 0.3 * fl * Math.sin(i + 3 * s), scale: 1 + 0.6 * s };
};

// ---------------- little builders ----------------
const lam = (c: string, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ color: c, ...o }));
const tmat = (map: THREE.Texture, emi = 0.3, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ map, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: emi, ...o }));
const basic = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ toneMapped: true, ...o });
const mk = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, sh = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = true; o.frustumCulled = false; return o; };
const plane = (w: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0) => mk(new THREE.PlaneGeometry(w, h), m, x, y, z, false);
const cylZ = (r: number, len: number, seg = 28, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, len, seg); g.rotateX(Math.PI / 2); return g; };   // axis along z (the r2 end faces +z)
const SAGE = "#6f9f94", CREAM = "#eadcb8", WOOD = "#8a5a3a", WOODD = "#5e3c28", PLUM = "#4a3050", CHROME = "#e6eaf4", STEEL = "#8d96ac", DARK = "#2a2630", RED = "#e8453c", BRASS = "#ffd466";
const decal = (m: THREE.Material) => { (m as THREE.MeshLambertMaterial).polygonOffset = true; (m as THREE.MeshLambertMaterial).polygonOffsetFactor = -2; (m as THREE.MeshLambertMaterial).polygonOffsetUnits = -2; return m; };

/** a flat ribbon along the path between arc lengths l0 and l1 (width STRIP_W), uv u = metres / one atlas tile, v across (1 = back edge) */
const ribbon = (l0: number, l1: number, w = STRIP_W) => {
  const ls: number[] = [l0]; for (let i = 0; i < CUM.length; i++) if (CUM[i] > l0 + 1e-6 && CUM[i] < l1 - 1e-6) ls.push(CUM[i]); ls.push(l1);
  const P: number[] = [], U: number[] = [], I: number[] = [], pp = new THREE.Vector3(), tt = new THREE.Vector3();
  ls.forEach((l, i) => {
    pathAt(l, pp, tt);
    const m = clamp01((Math.hypot(tt.x, tt.z) - 0.15) / 0.3), wx = -tt.z, wz = tt.x, wl = Math.hypot(wx, wz) || 1;
    const vx = (wx / wl) * m, vz = (wz / wl) * m + (1 - m), vl = Math.hypot(vx, vz) || 1, hx = ((vx / vl) * w) / 2, hz = ((vz / vl) * w) / 2;
    P.push(pp.x - hx, pp.y, pp.z - hz, pp.x + hx, pp.y, pp.z + hz); U.push(l / PITCH, 1, l / PITCH, 0);
    if (i) { const a = (i - 1) * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  return g;
};

export class Edit {
  root = new THREE.Group();
  private reelSpin = new THREE.Group(); private stripTex!: THREE.Texture; private stripFull!: THREE.Mesh; private stripA!: THREE.Mesh; private stripB!: THREE.Mesh;
  private pieces: { g: THREE.Group; extras: THREE.Group }[] = [];
  private bladeA = new THREE.Group(); private bladeB = new THREE.Group(); private scissors = new THREE.Group();
  private slate = new THREE.Group(); private slateDyn = new X.Dyn(X.SLATE_W, X.SLATE_H); private stick = new THREE.Group(); private clapBody = new THREE.Group();
  private floppy = new THREE.Group(); private floppyDyn = new X.Dyn(512, 512); private ring!: THREE.MeshBasicMaterial;
  private browserDyn = new X.Dyn(X.BW, X.BH); private cursor = new THREE.Group(); private brGroup = new THREE.Group();
  private lampLed!: THREE.MeshBasicMaterial;
  constructor() {
    const g = this.root; g.position.set(...EDIT);
    this.buildReelAndDesk(g); this.stripBuild(g); this.buildScissors(g); this.buildRail(g); this.buildClapper(g); this.buildSave(g); this.buildMonitor(g);
    g.traverse((o) => { o.frustumCulled = false; });
  }

  // ------------------------------------------------------------------ the reel + the flatbed desk
  private buildReelAndDesk(g: THREE.Group) {
    const B = new Bag(), Br = new Bag(), Ch = new Bag(), dx = -2.9, dz = -1.15;
    B.add(place(rbox(1.84, 0.74, 0.66, 0.03), dx, 0.47, dz), SAGE);                                      // the sage steel cabinet
    B.add(place(rbox(1.9, 0.07, 0.7, 0.025), dx, 0.865, dz), CREAM);                                     // the cream top (surface y 0.9)
    B.add(place(rbox(1.7, 0.1, 0.56, 0.02), dx, 0.05, dz), DARK);
    for (const y of [0.55, 0.27]) for (let i = 0; i < 3; i++) { B.add(place(rbox(0.5, 0.2, 0.022, 0.02), dx + (i - 1) * 0.58, y, dz + 0.335), "#82b4a8"); Ch.add(place(rbox(0.2, 0.03, 0.03, 0.012), dx + (i - 1) * 0.58, y, dz + 0.355), "#e8ecf8"); }
    B.add(place(rbox(0.56, 2.45, 0.24, 0.05), -3.3, 1.225, -1.86), STEEL);                               // the reel tower behind the desk
    B.add(place(rbox(0.7, 0.14, 0.34, 0.04), -3.3, 0.07, -1.86), DARK); B.add(place(rbox(0.22, 0.2, 0.06, 0.02), -3.3, 2.33, -1.7), PLUM);
    Ch.add(place(cylZ(0.06, 0.34), -3.3, 1.75, -1.72), CHROME);
    for (let i = 0; i < 6; i++) Br.add(place(new THREE.CylinderGeometry(0.022, 0.026, 0.03, 12), dx + 0.05 + i * 0.075, 0.925, dz + 0.28), [RED, "#3acf70", "#ffd23a", "#3a6ad0", "#e8ecf8", RED][i]);
    Ch.add(place(new THREE.CylinderGeometry(0.1, 0.11, 0.05, 28), dx + 0.62, 0.925, dz + 0.1), CHROME); Br.add(place(new THREE.CylinderGeometry(0.03, 0.03, 0.07, 14), dx + 0.62, 0.96, dz + 0.1), RED);
    Ch.add(place(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 32), dx - 0.62, 0.91, dz + 0.05), CHROME); B.add(place(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 28), dx - 0.62, 0.925, dz + 0.05), "#2a1a10"); Br.add(place(new THREE.CylinderGeometry(0.025, 0.025, 0.06, 10), dx - 0.62, 0.94, dz + 0.05), RED);
    B.add(rodGeo(v3(dx + 0.15, 0.905, dz + 0.1), v3(dx + 0.3, 0.905, dz + 0.04), 0.01, 8), RED); B.add(rodGeo(v3(dx + 0.18, 0.905, dz + 0.14), v3(dx + 0.33, 0.905, dz + 0.1), 0.01, 8), "#3a6ad0");
    B.add(place(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 22), dx + 0.4, 0.935, dz - 0.25), "#c8c8d0");   // a film can
    g.add(B.mesh(0.12, 28), Br.mesh(0.8, 80, false), Ch.mesh(0.9, 90, false));
    const mug = mk(new THREE.CylinderGeometry(0.05, 0.045, 0.1, 22), tmat(X.labelTex("dr_mugl", "BEST EDITOR", 256, 96, "#fff6e0", "#e8453c"), 0.2), dx - 0.78, 0.95, dz - 0.2); mug.rotation.y = -0.4; g.add(mug);
    // the flatbed's VIEWING SCREEN (a little CRT showing BEAN's day) + the LAMP HOUSE with the projector lens (PROJ_AT)
    const crt = new THREE.Group(); crt.position.set(-3.3, 0.9, -0.97); crt.rotation.y = 0.35; g.add(crt);
    const Cb = new Bag(); Cb.add(place(rbox(0.5, 0.4, 0.34, 0.05), 0, 0.2, 0), "#d8cdb0"); Cb.add(place(rbox(0.56, 0.05, 0.4, 0.02), 0, 0.025, 0), DARK); crt.add(Cb.mesh(0.2, 30));
    crt.add(plane(0.38, 0.3, basic({ map: X.viewTex() }), 0, 0.22, 0.1715));
    crt.add(mk(new THREE.CircleGeometry(0.012, 10), (this.lampLed = basic({ color: new THREE.Color(2.2, 0.3, 0.25) })), 0.2, 0.04, 0.1715, false));
    const L = new Bag(), Lc = new Bag();
    L.add(rodGeo(v3(-2.15, 0.9, -1.35), v3(-2.15, 1.55, -1.35), 0.03, 10), STEEL); L.add(place(rbox(0.34, 0.24, 0.3, 0.04), -2.15, 1.65, -1.35), "#3a3640");
    L.add(place(rbox(0.38, 0.05, 0.34, 0.02), -2.15, 1.78, -1.35), RED);
    for (let i = 0; i < 4; i++) L.add(place(rbox(0.3, 0.012, 0.03, 0.004), -2.15, 1.7 - i * 0.04, -1.19), "#1a1620");                // cooling slots
    Lc.add(place(cylZ(0.065, 0.16, 24, 0.075), -2.15, 1.65, -1.58), CHROME); Lc.add(place(cylZ(0.05, 0.02, 20), -2.15, 1.65, -1.665), "#ffe9a8");
    g.add(L.mesh(0.2, 30), Lc.mesh(0.9, 90, false));
    // the REEL: front flange (textured) + hub (hi-res) + film pack + back flange, spinning as one group; the hub face at z = REEL_L.z
    const rg = this.reelSpin; rg.position.set(REEL_L[0], REEL_L[1], REEL_L[2]); g.add(rg);
    const zF = -0.016;
    rg.add(mk(new THREE.CircleGeometry(REEL_R, 64), decal(tmat(X.reelFaceTex(), 0.28)), 0, 0, zF + 0.0014, false));
    rg.add(mk(cylZ(REEL_R, 0.03, 64), lam(CHROME), 0, 0, zF - 0.015));
    rg.add(mk(cylZ(0.405, 0.27, 56), lam("#33200f"), 0, 0, zF - 0.03 - 0.135));
    for (let i = 0; i < 6; i++) rg.add(mk(cylZ(0.4052, 0.004, 56), lam(i % 2 ? "#6a4a28" : "#120a04"), 0, 0, zF - 0.06 - i * 0.04, false));
    rg.add(mk(cylZ(REEL_R, 0.03, 64), lam(CHROME), 0, 0, zF - 0.3 - 0.015));
    rg.add(mk(cylZ(0.15, 0.03, 48), lam("#a82418"), 0, 0, -0.0165));
    rg.add(mk(new THREE.CircleGeometry(0.15, 72), decal(tmat(X.reelHubTex(), 0.3)), 0, 0, 0.0012, false));
  }

  // ------------------------------------------------------------------ the film strip: ribbons, rollers, rails, legs, the tunnel posts
  private stripBuild(g: THREE.Group) {
    this.stripTex = X.filmTex().clone(); this.stripTex.needsUpdate = true;
    const mat = tmat(this.stripTex, 0.34, { side: THREE.DoubleSide });
    this.stripFull = mk(ribbon(0, LTOT), mat, 0, 0, 0, false);
    this.stripA = mk(ribbon(0, L_G), mat, 0, 0, 0, false); this.stripB = mk(ribbon(L_G + GAP, LTOT), mat, 0, 0, 0, false);
    this.stripA.visible = this.stripB.visible = false; g.add(this.stripFull, this.stripA, this.stripB);
    const pp = new THREE.Vector3(), tt = new THREE.Vector3(), spots: { p: THREE.Vector3; t: THREE.Vector3 }[] = [];
    for (let l = LAN[1] - 0.2; l < LTOT - 0.2; l += l < LAN[4] ? 0.1 : 0.55) { pathAt(l, pp, tt); if (pp.y > 0.9) spots.push({ p: pp.clone(), t: tt.clone() }); }
    const rg = new THREE.CylinderGeometry(0.022, 0.022, STRIP_W + 0.06, 10); rg.rotateX(Math.PI / 2);
    const inst = new THREE.InstancedMesh(rg, twoTone(new THREE.MeshPhongMaterial({ color: BRASS, specular: "#ffffff", shininess: 80 })), spots.length); inst.castShadow = true; inst.receiveShadow = true;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1);
    spots.forEach((r, i) => { e.set(0, Math.atan2(-r.t.z, r.t.x), 0); q.setFromEuler(e); m4.compose(new THREE.Vector3(r.p.x, r.p.y - 0.026, r.p.z), q, one); inst.setMatrixAt(i, m4); });
    g.add(inst);
    const R = new Bag(), off = STRIP_W / 2 + 0.05;
    const rail = (sg: number) => {
      for (let l = LAN[1] - 0.2; l < LTOT - 0.01; l += l < LAN[4] ? 0.12 : 3) {
        const l2 = Math.min(LTOT, l + (l < LAN[4] ? 0.12 : 3)), a = pathAt(l), b = pathAt(l2, new THREE.Vector3(), new THREE.Vector3());
        const A = a.p.clone().add(new THREE.Vector3(-a.t.z, 0, a.t.x).normalize().multiplyScalar(sg * off)).setY(PY - 0.05), Bb = b.p.clone().add(new THREE.Vector3(-b.t.z, 0, b.t.x).normalize().multiplyScalar(sg * off)).setY(PY - 0.05);
        if (A.distanceTo(Bb) > 1e-3) R.add(rodGeo(A, Bb, 0.02, 6), WOOD);
      }
    };
    rail(1); rail(-1);
    for (let l = LAN[1] + 0.3; l < LTOT; l += l < LAN[4] ? 0.8 : 2.2) { const a = pathAt(l); if (a.p.y < 0.9) continue; for (const sg of [-1, 1]) { const o = new THREE.Vector3(-a.t.z, 0, a.t.x).normalize().multiplyScalar(sg * off); R.add(rodGeo(new THREE.Vector3(a.p.x + o.x, 0.05, a.p.z + o.z), new THREE.Vector3(a.p.x + o.x, PY - 0.05, a.p.z + o.z), 0.022, 8), WOODD); } }
    for (const [cx, cz, w, d] of [[-1.45, -1.0, 1.9, 0.38], [-0.12, -1.35, 0.46, 1.1]] as number[][]) R.add(place(rbox(w, 0.04, d, 0.012), cx, PY - 0.075, cz), WOODD);   // the table slabs under the strip
    g.add(R.mesh(0.08, 20));
    // the little "→ ∞" sign at the tunnel mouth
    const sign = new THREE.Group(); sign.position.set(0.55, 0, -1.8); sign.rotation.y = -0.35;
    sign.add(mk(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 8), lam(STEEL), 0, 0.5, 0), mk(new THREE.BoxGeometry(0.38, 0.22, 0.03), lam(DARK), 0, 1.06, 0), plane(0.36, 0.2, tmat(X.labelTex("dr_inf", "→ ∞", 256, 128, "#ffd23a", "#241726"), 0.25), 0, 1.06, 0.0165)); g.add(sign);
  }

  // ------------------------------------------------------------------ the giant SCISSORS
  private buildScissors(g: THREE.Group) {
    const S = this.scissors; S.position.set(CUT_L[0], 1.84, CUT_L[2]); S.rotation.y = 0.42; g.add(S);
    const P = new Bag(), px = CUT_L[0], pz = CUT_L[2] - 0.62;
    P.add(place(rbox(0.5, 0.08, 0.5, 0.02), px, 0.04, pz), DARK); P.add(rodGeo(v3(px, 0.05, pz), v3(px, 2.05, pz), 0.05, 12), STEEL);
    P.add(rodGeo(v3(px, 2.0, pz), v3(px, 1.99, CUT_L[2] - 0.25), 0.04, 10), STEEL); P.add(place(new THREE.SphereGeometry(0.065, 14, 10), px, 2.07, pz), RED);
    g.add(P.mesh(0.4, 60));
    const half = (sx: number, col: string, z: number) => {
      const grp = new THREE.Group(), Bl = new Bag(), Hd = new Bag(), bs = new THREE.Shape();
      ([[0, 0.03], [0, -0.86], [0.04, -0.66], [0.082, -0.34], [0.088, -0.1], [0.05, 0.05]] as [number, number][]).forEach(([x, y], i) => (i ? bs.lineTo(x * sx, y) : bs.moveTo(x * sx, y))); bs.closePath();
      const bg = new THREE.ExtrudeGeometry(bs, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 1 }); bg.translate(0, 0, -0.01); Bl.add(bg, CHROME);
      Hd.add(rodGeo(v3(0, 0, 0), v3(-0.03 * sx, 0.52, 0), 0.027, 10), col); Hd.add(place(new THREE.TorusGeometry(0.115, 0.03, 12, 32), -0.05 * sx, 0.66, 0), col);
      grp.add(Bl.mesh(0.95, 100), Hd.mesh(0.5, 60)); grp.position.z = z; return grp;
    };
    this.bladeA = half(1, RED, 0.016); this.bladeB = half(-1, DARK, -0.016); S.add(this.bladeA, this.bladeB);
    S.add(mk(cylZ(0.04, 0.07, 16), lam(BRASS), 0, 0, 0));
  }

  // ------------------------------------------------------------------ the SCENES rail: cord, brackets, the cut pieces (+ pegs + tags)
  private buildRail(g: THREE.Group) {
    const x0 = RAIL.x0 - EDIT[0], x1 = RAIL.x1 - EDIT[0], z = RAIL.z, y = RAIL.y, B = new Bag();
    for (const x of [x0 - 0.05, x1 + 0.05]) { B.add(place(rbox(0.07, 0.07, 0.22, 0.015), x, y, z - 0.1), WOODD); B.add(place(new THREE.SphereGeometry(0.035, 10, 8), x, y, z), BRASS); }
    g.add(B.mesh(0.2, 30), mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(x0 - 0.05, y, z), v3((x0 + x1) / 2, y - 0.05, z), v3(x1 + 0.05, y, z)]), 24, 0.009, 6), lam("#e8dcc0"), 0, 0, 0, false));
    g.add(plane(0.5, 0.15, tmat(X.labelTex("dr_scenes", "SCENES", 256, 80, "#f4ecd0", "#241726"), 0.25), (x0 + x1) / 2, y + 0.3, z - 0.1));
    const film = X.filmTex();
    for (let i = 0; i < 4; i++) {
      const pg = new THREE.Group(), geo = new THREE.PlaneGeometry(X.FILM_PITCH, STRIP_W), uv = geo.getAttribute("uv");
      for (let k = 0; k < uv.count; k++) uv.setXY(k, ((i + uv.getX(k)) * X.FILM_PITCH) / PITCH, uv.getY(k));
      pg.add(mk(geo, tmat(film, 0.34, { side: THREE.DoubleSide })));
      const ex = new THREE.Group(), pegM = lam("#d8a860");                               // pegs + tag: scale in once the piece hangs
      for (const sx of [-0.05, 0.05]) ex.add(mk(new THREE.BoxGeometry(0.03, 0.11, 0.04), pegM, sx, STRIP_W / 2 - 0.02, 0.012, false));
      ex.add(plane(0.4, 0.16, tmat(X.tagTex(SCENE_TEXT[i]), 0.25, { side: THREE.DoubleSide }), 0, -STRIP_W / 2 - 0.13, 0.01));
      ex.add(mk(new THREE.CylinderGeometry(0.004, 0.004, 0.08, 4), lam("#e8dcc0"), -0.12, -STRIP_W / 2 - 0.035, 0.01, false), mk(new THREE.CylinderGeometry(0.004, 0.004, 0.08, 4), lam("#e8dcc0"), 0.12, -STRIP_W / 2 - 0.035, 0.01, false));
      pg.add(ex); pg.visible = false; g.add(pg); this.pieces.push({ g: pg, extras: ex });
    }
  }

  // ------------------------------------------------------------------ the DOOR CLAPPERBOARD
  private buildClapper(g: THREE.Group) {
    const cx = CLAP_L[0], cy = CLAP_L[1], cz = CLAP_L[2], B = new Bag();
    B.add(place(new THREE.CylinderGeometry(0.28, 0.32, 0.06, 24), cx, 0.03, cz), DARK); B.add(rodGeo(v3(cx, 0.05, cz), v3(cx, 0.62, cz), 0.04, 12), STEEL);
    B.add(place(rbox(0.3, 0.06, 0.3, 0.015), cx, 0.63, cz), STEEL);
    g.add(B.mesh(0.5, 60));
    const S = this.slate; S.position.set(cx, cy, cz); g.add(S); S.add(this.clapBody);
    const D = new Bag(); D.add(place(rbox(0.8, 1.5, 0.07, 0.02), 0, 0, 0), "#2f5fa8"); this.clapBody.add(D.mesh(0.2, 30));
    this.clapBody.add(plane(0.78, 1.46, tmat(this.slateDyn.tex, 0.22), 0, 0, 0.0355));
    const back = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.46), lam("#3a6ec0")); back.rotation.y = Math.PI; back.position.z = -0.0355; this.clapBody.add(back);
    // brass knob on the right edge
    const Kb = new Bag(); Kb.add(place(new THREE.SphereGeometry(0.04, 14, 10), 0.29, -0.1, 0.075), BRASS); Kb.add(place(cylZ(0.05, 0.02, 16), 0.29, -0.1, 0.045), "#c8962e"); this.clapBody.add(Kb.mesh(0.8, 80, false));
    // the clapper: a fixed lower stick on the door's top edge, an upper stick hinged at the left (editAt.sticks = open)
    const stripes = tmat(X.stickTex(), 0.25), side = lam("#1a1a22");
    const lower = mk(new THREE.BoxGeometry(0.8, 0.1, 0.075), [side, side, side, side, stripes, side] as unknown as THREE.Material, 0, 0.8, 0); this.clapBody.add(lower);
    const hinge = new THREE.Group(); hinge.position.set(-0.38, 0.855, 0); this.clapBody.add(hinge); hinge.add(this.stick);
    this.stick.add(mk(new THREE.BoxGeometry(0.8, 0.1, 0.075), [side, side, side, side, stripes, side] as unknown as THREE.Material, 0.38, 0.05, 0.0));
    this.stick.add(mk(cylZ(0.035, 0.1, 14), lam(BRASS), 0, 0, 0));
  }

  // ------------------------------------------------------------------ the SAVE button: a floppy disk on a slanted pedestal
  private buildSave(g: THREE.Group) {
    const cx = SAVE_L[0], cz = SAVE_L[2], B = new Bag(), top = new THREE.Group(), tilt = 0.9;
    const pos = v3(cx, SAVE_L[1] - 0.15 * Math.cos(tilt), cz - 0.15 * Math.sin(tilt));
    B.add(place(new THREE.CylinderGeometry(0.42, 0.46, 0.07, 32), cx, 0.035, cz), DARK); B.add(place(new THREE.CylinderGeometry(0.26, 0.34, pos.y - 0.2, 28), cx, (pos.y - 0.2) / 2 + 0.07, cz), "#5a6482");
    B.add(place(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 28), cx, 0.45, cz), RED);
    g.add(B.mesh(0.4, 50));
    top.position.copy(pos); top.rotation.x = tilt; g.add(top);
    const H = new Bag(); H.add(place(rbox(0.82, 0.14, 0.82, 0.04), 0, 0, 0), "#3a4258"); top.add(H.mesh(0.3, 40));
    this.ring = basic({ color: new THREE.Color(1.6, 0.9, 0.2) });
    const ring = mk(new THREE.TorusGeometry(0.4, 0.018, 8, 48), this.ring, 0, 0.075, 0, false); ring.rotation.x = Math.PI / 2; top.add(ring);
    this.floppy.position.y = 0.12; top.add(this.floppy);
    const F = new Bag(); F.add(place(rbox(0.62, 0.06, 0.62, 0.025), 0, 0, 0), "#2a58c0"); this.floppy.add(F.mesh(0.3, 40));
    const face = mk(new THREE.PlaneGeometry(0.6, 0.6), decal(tmat(this.floppyDyn.tex, 0.3)), 0, 0.0305, 0, false); face.rotation.x = -Math.PI / 2; this.floppy.add(face);
  }

  // ------------------------------------------------------------------ the MONITOR wall + the browser window + the giant cursor + the desk
  private buildMonitor(g: THREE.Group) {
    const mc = lc([0, 0, 0], MONITOR.c[0] - EDIT[0], MONITOR.c[1], MONITOR.c[2] - EDIT[2]), B = new Bag();
    const W2 = 2.16, H2 = 1.46, bz = -2.095;
    B.add(place(rbox(W2, 0.16, 0.22, 0.04), mc[0], mc[1] + H2 / 2 - 0.08, bz), "#d8cdb0"); B.add(place(rbox(W2, 0.28, 0.22, 0.04), mc[0], mc[1] - H2 / 2 + 0.14, bz), "#d8cdb0");
    for (const s of [-1, 1]) B.add(place(rbox(0.18, H2, 0.22, 0.04), mc[0] + s * (W2 / 2 - 0.09), mc[1], bz), "#d8cdb0");
    for (let i = 0; i < 3; i++) B.add(place(new THREE.CylinderGeometry(0.028, 0.03, 0.03, 14, 1), mc[0] + 0.5 + i * 0.1, mc[1] - H2 / 2 + 0.14, bz + 0.12, Math.PI / 2), i === 2 ? RED : "#4a4658");
    B.add(place(rbox(0.5, 0.09, 0.012, 0.01), mc[0] - 0.7, mc[1] - H2 / 2 + 0.14, bz + 0.112), DARK);
    // the desk the monitor wall stands over: top, legs, a keyboard, the giant mouse on a mat
    B.add(place(rbox(2.0, 0.07, 1.0, 0.02), 4.3, 0.865, -1.55), WOODD);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(place(rbox(0.09, 0.83, 0.09, 0.015), 4.3 + sx * 0.9, 0.415, -1.55 + sz * 0.42), WOOD);
    B.add(place(rbox(0.75, 0.025, 0.55, 0.012), 3.95, 0.915, -1.3), "#3a4a8a");                                     // mouse mat
    const mouse = new THREE.SphereGeometry(0.5, 20, 14); mouse.scale(0.17, 0.095, 0.24); B.add(place(mouse, 3.95, 0.98, -1.3), "#eadcb8");
    for (const s of [-1, 1]) { const bt = new THREE.SphereGeometry(0.5, 12, 8); bt.scale(0.15, 0.05, 0.12); B.add(place(bt, 3.95 + s * 0.04, 1.03, -1.38), "#d8cdb0"); }
    B.add(place(rbox(0.014, 0.02, 0.1, 0.004), 3.95, 1.06, -1.38), DARK); B.add(place(rbox(0.05, 0.04, 0.05, 0.01), 3.95, 1.05, -1.32), RED);
    B.add(rodGeo(v3(3.95, 0.94, -1.5), v3(3.95, 0.93, -1.85), 0.012, 6), DARK);
    B.add(place(rbox(0.8, 0.03, 0.26, 0.01), 4.75, 0.915, -1.3), "#d8cdb0");
    g.add(B.mesh(0.15, 28));
    const keys = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.02, 0.05), lam("#f4f0e4"), 30); const m4 = new THREE.Matrix4();
    for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) { m4.makeTranslation(4.4 + c * 0.0635 + 0.03, 0.94, -1.38 + r * 0.075 + 0.03); keys.setMatrixAt(r * 10 + c, m4); }
    g.add(keys);
    // the screen: the desktop behind, the browser window on top, the giant cursor over both
    g.add(mk(new THREE.PlaneGeometry(MONITOR.w, MONITOR.h), basic({ map: X.desktopTex() }), mc[0], mc[1], mc[2], false));
    const brm = basic({ map: this.browserDyn.tex, transparent: true, alphaTest: 0.02 }); const br = mk(new THREE.PlaneGeometry(1.2, 0.8), brm, 0, 0, 0.02, false);
    this.brGroup.position.set(TAB_L[0], TAB_L[1], TAB_L[2]); this.brGroup.add(br); g.add(this.brGroup);
    // the cursor: a big white arrow with a black rim (extruded), tip at its origin
    const sh = new THREE.Shape(); ([[0, 0], [0, -0.42], [0.1, -0.33], [0.17, -0.5], [0.23, -0.47], [0.16, -0.31], [0.29, -0.31]] as [number, number][]).forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath();
    const cg = new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.01, bevelSegments: 1 });
    this.cursor.add(mk(cg, twoTone(new THREE.MeshLambertMaterial({ color: "#ffffff", emissive: "#ffffff", emissiveIntensity: 0.6 })), 0, 0, 0, false)); g.add(this.cursor);
  }

  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    this.root.visible = SHOTS[id - 1].place === "edit";
    if (!this.root.visible) return;
    applyDbg(f, cam);
    const E = editAt(id, t), [ang, sc] = motion(t);
    this.reelSpin.rotation.z = -ang; this.stripTex.offset.x = -sc / PITCH;
    const cut = E.snip > 0.5;
    this.stripFull.visible = !cut; this.stripA.visible = this.stripB.visible = cut;
    this.lampLed.color.setScalar(0); this.lampLed.color.setRGB(2.2 * (Math.floor(t * 2) % 2 ? 0.35 : 1), 0.3, 0.25);
    // the scissors close on the snip (a tiny overshoot) and drop onto the strip
    const sn = E.snip, th = 0.015 + (1 - sn) * 0.35;
    this.bladeA.rotation.z = th; this.bladeB.rotation.z = -th; this.scissors.position.y = 1.84 - 0.05 * sn;
    // the cut pieces
    this.pieces.forEach((P, i) => {
      const S = pieceState(i, id, t);
      P.g.visible = cut; P.g.position.set(S.p[0] - EDIT[0], S.p[1] - EDIT[1], S.p[2] - EDIT[2]); P.g.rotation.set(S.rotX, S.rotY, S.rotZ); P.g.scale.setScalar(S.scale);
      const k = smooth((S.s - 0.7) / 0.3); P.extras.scale.setScalar(Math.max(0.001, k)); P.extras.visible = k > 0.002;
    });
    // the slate swings round from edge-on (a little overshoot), the sticks open / clap, the door squashes on each clap, the chalk flips
    this.slate.rotation.y = (Math.PI / 2) * (1 - spr(t - (W.door3 - 0.2), 5, 13));
    this.stick.rotation.z = E.sticks * 0.55;
    let sq = 0; for (const tc of [W.change, W.scene2]) { const d = t - tc; if (d >= 0 && d < 0.5) sq += 0.045 * Math.exp(-d * 13) * Math.cos(d * 38); }
    this.clapBody.scale.set(1 + sq * 0.4, 1 - sq, 1);
    const st = Math.round(E.newroom * 6); this.slateDyn.set("s" + st, (c) => X.drawSlate(c, st / 6));
    // the SAVE button
    const pr = E.press; this.floppy.position.y = 0.12 - 0.07 * pr; this.floppy.scale.set(1 + 0.12 * pr, 1 - 0.3 * pr, 1 + 0.12 * pr);
    const sv = E.saved > 0.35; this.floppyDyn.set(sv ? "1" : "0", (c) => X.drawFloppy(c, sv));
    this.ring.color.setRGB(sv ? 0.3 : 1.6, sv ? 1.8 : 0.9, sv ? 0.5 : 0.2);
    // the browser window + the cursor
    const hot = E.cursor > 0.97; this.browserDyn.set(hot ? "1" : "0", (c) => X.drawBrowser(c, hot));
    const cl = clamp01(E.close), shrink = Math.max(0.001, 1 - smooth(cl)); this.brGroup.scale.set(shrink, shrink, 1); this.brGroup.rotation.z = 0.35 * smooth(cl) * Math.sin(cl * 9); this.brGroup.visible = cl < 0.995;
    const cp = CURSOR_AT(id, t), d = t - W.closes, click = d >= 0 && d < 0.18 ? Math.sin((d / 0.18) * Math.PI) : 0;
    this.cursor.position.set(cp[0] - EDIT[0], cp[1] - EDIT[1], cp[2] - EDIT[2]); this.cursor.scale.setScalar(1 - 0.22 * click); this.cursor.rotation.z = -0.06 * (1 - smooth(E.cursor));
  }
}
