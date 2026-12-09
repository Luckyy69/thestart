// OWNER: agent a (sets). THE STOA (local to STOA; shot 4 THE TURN; look "stoa" -> "torch" 704-736). Contract: sets_layout STOAD; story
// STOA_*, COL_H, PHIL_L, PHIL_SEAT_L, TORCH_L, SCROLL_L.
//   An ancient GOLDEN STOA high on a headland at sunset, painted + inked in house style (warm honey stone; generic, not any real building):
//   - THE COLONNADE: a stone floor (big warm slabs) on a two-step stylobate, the FRONT ROW of fluted Doric columns at colZ (x = cols,
//     colH tall: an entasis shaft with 20 crisp flutes, a cushion echinus + a square abacus), a plain architrave + cornice over them, a
//     plain warm ceiling, end walls + a Pompeian-red back wall behind the camera side (never seen in the story cameras, but no void).
//   - OUTSIDE (continuing to the horizon): steps down to a paved terrace that ends at a cliff edge dressed with olive bushes, CYPRESSES
//     framing the view (backlit rims), the SEA far below (own shader: painted wave dashes, the sun's GLITTER PATH that dies with the
//     sunset), a near headland on each side and THE FAR RIDGE across the bay (a painted silhouette band with its own ink rim + a gold
//     backlight rim near the sun). Two far birds glide home.
//   - THE TURN's VISIBLE CAUSE: THE SUN DISC (this file draws it: depth-tested, so THE RIDGE OCCLUDES it; looks stoa/torch keep the
//     world disc off) sits just above the ridge's SADDLE on bearing STOA_SUN_BEARING (straight out, -z) and SINKS from STOA_EL0 to
//     STOA_EL1 over the look ramp (stoaAt.sunset 704-736): its lower limb touches the saddle ~708, the last sliver ducks ~722. Seen from
//     a camera it sits at the CAMERA's own x (the bearing is straight -z): C4stoa must stand in a column GAP (x ~0.6 = between the
//     columns at 0 and 1.2) for the disc to sit between two columns.
//   - THE TORCH: a bronze cup on a ringed bracket clamped to the column screen-left of the philosopher (x -1.2), its flame point at torch
//     (lightfx StoaFx draws the flame + glow; the coals here glow faintly until it flares 722-736).
//   - The philosopher's stone BENCH (seat top at philSeat.y) + a fleece on it; a clay amphora beside it. The scroll stand is props'.
//   - The WATERMARK corner (top-left of C4stoa / C4phil) = the plain architrave soffit / ceiling / sky: no sun, torch or frieze there.
import * as THREE from "three";
import { STOA, STOA_COL_Z, STOA_COLS, COL_H, PHIL_SEAT_L, TORCH_L, STOA_SUN_BEARING, STOA_EL0, STOA_EL1, stoaAt, smooth, FPS } from "./story";
import { Bat, TRS, V3 } from "./sets_kit";
import { tm, rimMat, rep2, vnoise, discTexture } from "./sets_tnmat";
import { ctex } from "../bridge/paint";
import { hedgeTex } from "./sets_gdtex";
import { NOINK } from "../bridge/ink";

const TAU = Math.PI * 2, D2R = Math.PI / 180;
type V3t = [number, number, number];
/** the eye height the far silhouettes are built for (the stoa cameras sit at y 1.0-1.5) */
export const STOA_EYE = 1.3;
const EYE = STOA_EYE;
/** sea level (local y), the far ridge + the side headlands' distances (m) */
const SEA_Y = -20, RIDGE_D = 900, HEAD_D = 300;
/** the stoa's floor + terrace levels */
const TERR_Y = -0.45, TERR_Z1 = -7.2, BACK_Z = 6.6, END_X = 3.8;
const SUN_B = STOA_SUN_BEARING * D2R;
const wrapA = (a: number) => { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; };
/** THE FAR RIDGE's crest elevation (deg, seen from the stoa at EYE) on bearing b (rad): a soft SADDLE at the sun's bearing (3.0 deg:
 *  the sun's lower limb sits on it at STOA_EL0, the whole disc is under it from el ~1.2), rising to rounded summits either side */
export const ridgeEl = (b: number) => {
  const db = wrapA(b - SUN_B), a = Math.abs(db), far = smooth((a - 0.07) / 0.1);
  return 3.0 + 10 * db * db + far * (0.55 * Math.sin(db * 9 + 0.6) + 0.28 * Math.sin(db * 23 + 1.1) + 0.12 * Math.sin(db * 51));
};
/** the side HEADLANDS' crest (deg; -9 = none): they slope down into the sea toward the bay's middle, never in front of the saddle */
const headEl = (b: number) => {
  const db = wrapA(b - SUN_B), a = Math.abs(db);
  if (a < 0.2) return -9;
  const u = smooth((a - 0.2) / 0.75), s = db > 0 ? 1 : -1;
  return -1.6 + 7.4 * Math.pow(u, 0.75) + 0.45 * Math.sin(db * 13 + s) * u + 0.2 * Math.sin(db * 31) * u;
};
/** THE STOA SUN at global frame f (shot 4): el (deg), dir (unit: toward the sun), k (0..1 the sunset) */
export const stoaSunAt = (id: number, f: number) => {
  const k = stoaAt(id, f / FPS).sunset, el = STOA_EL0 + (STOA_EL1 - STOA_EL0) * k, e = el * D2R;
  return { el, k, dir: new THREE.Vector3(Math.cos(SUN_B) * Math.cos(e), Math.sin(e), Math.sin(SUN_B) * Math.cos(e)) };
};
/** the sun disc's angular radius (deg; the visible core is ~0.55-0.8 of it) */
export const SUN_R = 1.7;

// ---------------------------------------------------------------- textures
const slabTex = () => ctex("tnSlab", 1024, 1024, (g, r) => {
  g.fillStyle = "#b89468"; g.fillRect(0, 0, 1024, 1024);
  const cols = ["#f2d8a8", "#eed2a0", "#f6dcb0", "#e8cc98", "#f0d4a6"];
  const S = 256;
  for (let row = 0; row < 4; row++) for (let i = -1; i < 5; i++) {
    const x = i * S + (row % 2) * S * 0.5, y = row * S;
    g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x + 4, y + 4, S - 8, S - 8);
    for (let k = 0; k < 5; k++) {
      const cx = x + r() * S, cy = y + r() * S, rad = 30 + r() * 70, gr = g.createRadialGradient(cx, cy, 0, cx, cy, rad);
      gr.addColorStop(0, r() < 0.5 ? "rgba(190,150,100,0.16)" : "rgba(255,246,222,0.2)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.save(); g.beginPath(); g.rect(x + 4, y + 4, S - 8, S - 8); g.clip(); g.fillStyle = gr; g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2); g.restore();
    }
    g.fillStyle = "rgba(255,248,230,0.35)"; g.fillRect(x + 4, y + 4, S - 8, 4);
  }
});
const plasterTex = (key: string, base: string, spot: string) => ctex(key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 40; k++) {
    const x = r() * 512, y = r() * 512, rad = 40 + r() * 90;
    for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) {
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad); gr.addColorStop(0, spot); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
    }
  }
});
/** the back wall: Pompeian red panels, an ochre band, a dark dado (no figures, no letters) */
const wallTex = () => ctex("tnStoaWall", 1024, 512, (g) => {
  g.fillStyle = "#b8442e"; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "#2b2228"; g.fillRect(0, 400, 1024, 112);
  g.fillStyle = "#d39a3c"; g.fillRect(0, 390, 1024, 12); g.fillRect(0, 40, 1024, 10);
  for (let i = 0; i < 4; i++) { const x0 = 40 + i * 250; g.strokeStyle = "#e8c070"; g.lineWidth = 6; g.strokeRect(x0, 90, 190, 260); g.fillStyle = "#e7d7b4"; g.beginPath(); g.ellipse(x0 + 95, 220, 34, 54, 0, 0, TAU); g.fill(); }
});

// ---------------------------------------------------------------- geometry
/** fluted Doric shaft (base at y 0): entasis, n flutes with crisp arrises */
const flutedShaft = (h: number, r0: number, r1: number, n = 20) => {
  const g = new THREE.CylinderGeometry(1, 1, h, n * 6, 12, true).translate(0, h / 2, 0);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = y / h;
    const a = Math.atan2(z, x), R = r0 + (r1 - r0) * t + 0.03 * r0 * Math.sin(Math.PI * t);
    const fr = (((a / TAU) * n) % 1 + 1) % 1, k = 1 - 0.07 * Math.sin(fr * Math.PI);
    p.setXYZ(i, Math.cos(a) * R * k, y, Math.sin(a) * R * k);
  }
  g.computeVertexNormals();
  return g;
};
/** a vertical silhouette band ("curtain") on a ring of bearings: top at elevation el(b) (deg from EYE) at distance d(b), down to
 *  below sea level. aDep (deg below the crest) + aDb (bearing offset from the sun, rad) drive the painted shader. */
const curtain = (el: (b: number) => number, d: (b: number) => number, b0: number, b1: number, n: number) => {
  const pos: number[] = [], dep: number[] = [], dbs: number[] = [], idx: number[] = [];
  let k = 0;
  for (let i = 0; i <= n; i++) {
    const b = (b0 + ((b1 - b0) * i) / n) * D2R, e = el(b);
    if (e < -8) { k = 0; continue; }
    const D = d(b), x = Math.cos(b) * D, z = Math.sin(b) * D, top = EYE + Math.tan(e * D2R) * D, bot = SEA_Y - 6;
    const eb = Math.atan2(bot - EYE, D) / D2R, db = wrapA(b - SUN_B), v = pos.length / 3;
    pos.push(x, top, z, x, bot, z); dep.push(0, e - eb); dbs.push(db, db);
    if (k > 0) idx.push(v - 2, v - 1, v, v - 1, v + 1, v);
    k++;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aDep", new THREE.Float32BufferAttribute(dep, 1));
  g.setAttribute("aDb", new THREE.Float32BufferAttribute(dbs, 1)); g.setIndex(idx);
  return g;
};
const RIDGE_VS = /* glsl */ `attribute float aDep; attribute float aDb; varying float vDep; varying float vDb;
  void main(){ vDep = aDep; vDb = aDb; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const RIDGE_FS = /* glsl */ `uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uRim; uniform float uRimK; uniform vec3 uInk; uniform float uFade;
  varying float vDep; varying float vDb;
  void main(){
    vec3 c = mix(uTop, uLow, smoothstep(0.0, uFade, vDep));
    float near = exp(-vDb * vDb / 0.03);
    c += uRim * uRimK * near * exp(-vDep / 0.22);
    float ink = 1.0 - smoothstep(0.035, 0.085, vDep);
    gl_FragColor = vec4(mix(c, uInk, ink * 0.92), 1.0);
  }`;
const SEA_VS = /* glsl */ `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const SEA_FS = /* glsl */ `uniform vec3 uSun; uniform float uT; uniform vec3 uNear; uniform vec3 uFar; uniform vec3 uGlint; uniform float uGl; uniform vec3 uO;
  uniform vec3 uCrest; varying vec3 vW;
  float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  void main(){
    vec3 V = vW - cameraPosition; float d = length(V); vec3 rd = V / d; vec2 p = vW.xz - uO.xz;
    vec3 col = mix(uNear, uFar, smoothstep(60.0, 900.0, d));
    // painted wave dashes (stretched across the view), fading with distance
    float ds = n2(vec2(p.x * 0.05 + p.y * 0.01, p.y * 0.28) + vec2(uT * 0.04, 0.0));
    col = mix(col, uCrest, smoothstep(0.72, 0.78, ds) * (1.0 - smoothstep(150.0, 800.0, d)) * 0.35);
    // the sun's GLITTER PATH: a soft column of light under the sun (bearing match), sparkling cells inside it
    vec2 hs = normalize(uSun.xz), hr = normalize(rd.xz);
    float ang = acos(clamp(dot(hs, hr), -1.0, 1.0));
    float w = 0.03 + 0.07 * smoothstep(900.0, 60.0, d);
    float path = exp(-ang * ang / (w * w));
    vec2 cp = p * vec2(0.09, 0.35); vec2 ci = floor(cp); float hz = h2(ci); vec2 cf = fract(cp) - 0.5;
    float ph = fract(hz * 7.13 + uT * (0.3 + hz * 0.4));
    float tw = smoothstep(0.0, 0.3, ph) * (1.0 - smoothstep(0.3, 0.7, ph));
    float spark = (1.0 - smoothstep(0.08, 0.3, length(cf))) * tw * step(0.55, hz) * (1.0 - smoothstep(200.0, 700.0, d));
    col += uGlint * uGl * path * (0.55 + 2.4 * spark);
    gl_FragColor = vec4(col, 1.0);
  }`;

type Bird = { g: THREE.Group; wl: THREE.Mesh; wr: THREE.Mesh; ph: number };
type U = Record<string, { value: unknown }>;
export class StoaShell {
  root = new THREE.Group();
  private RIMK = { value: 1 };
  private ridgeU!: U; private headU!: U; private seaU!: U;
  private disc!: THREE.Mesh; private discMat!: THREE.MeshBasicMaterial;
  private coals!: THREE.MeshBasicMaterial;
  private birds: Bird[] = [];
  private cyp: THREE.Group[] = [];
  constructor() {
    const g = new THREE.Group(); g.position.set(...STOA); this.root.add(g);
    const B = new Bat(), BN = new Bat(), veg = new Bat();
    const stone = tm("tnStone", { vertexColors: true, map: rep2(plasterTex("tnStonePl", "#f4e2c0", "rgba(200,160,110,0.12)"), 1, 1) });
    const floorM = tm("tnStoaFloor", { vertexColors: true, map: rep2(slabTex(), 0.4, 0.4) });
    const colM = tm("tnColumn", { vertexColors: true });
    const ceilM = tm("tnStoaCeil", { vertexColors: true, map: rep2(plasterTex("tnCeilPl", "#f0dcb8", "rgba(190,150,110,0.12)"), 0.5, 0.5) });
    // ================================================== THE FLOOR + STYLOBATE + STEPS + TERRACE
    const fz0 = STOA_COL_Z - 0.45;
    {
      const ff = new THREE.PlaneGeometry(2 * END_X, BACK_Z - fz0).rotateX(-Math.PI / 2).translate(0, 0, (BACK_Z + fz0) / 2);
      const uv = ff.getAttribute("uv") as THREE.BufferAttribute, pp = ff.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, pp.getX(i), -pp.getZ(i));
      B.add(ff, floorM, undefined, "#ffffff");
      // the stylobate front + two steps down to the terrace
      B.box(stone, -END_X - 0.2, -0.22, fz0 - 0.001, END_X + 0.2, -0.001, fz0 + 0.3, "#f0dcb4");
      B.box(stone, -END_X - 0.5, -0.45, fz0 - 0.3, END_X + 0.5, -0.22, fz0 + 0.3, "#e8d0a4");
      // the terrace paving out to the cliff edge (z TERR_Z1), wide enough for every camera
      const tf = new THREE.PlaneGeometry(40, fz0 - 0.3 - TERR_Z1).rotateX(-Math.PI / 2).translate(0, TERR_Y, (fz0 - 0.3 + TERR_Z1) / 2);
      const tuv = tf.getAttribute("uv") as THREE.BufferAttribute, tp = tf.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < tuv.count; i++) tuv.setXY(i, tp.getX(i) * 0.8, -tp.getZ(i) * 0.8);
      B.add(tf, floorM, undefined, "#f2dcc0");
      // the terrace's cliff lip (a stone curb) + the rock face falling away under it
      B.box(stone, -20, TERR_Y - 0.02, TERR_Z1 - 0.25, 20, TERR_Y + 0.1, TERR_Z1 + 0.05, "#e4c898");
      B.box(stone, -20, SEA_Y, TERR_Z1 - 1.2, 20, TERR_Y - 0.02, TERR_Z1 - 0.2, "#b88a64");
    }
    // ================================================== THE COLUMNS (front row) + the end ANTAE
    {
      const SH = COL_H - 0.3, shaft = flutedShaft(SH, 0.235, 0.19);
      const ech = new THREE.LatheGeometry([[0, 0], [0.19, 0], [0.205, 0.02], [0.26, 0.08], [0.29, 0.14], [0.29, 0.16], [0, 0.16]].map(([a, b]) => new THREE.Vector2(a, b)), 40);
      for (const x of STOA_COLS) {
        B.add(shaft, colM, TRS(x, 0, STOA_COL_Z), "#ffe2b0");
        for (let k = 0; k < 3; k++) B.torus(colM, 0.19, 0.009, TRS(x, SH - 0.04 - k * 0.025, STOA_COL_Z, 0, Math.PI / 2), "#f0d8ac", TAU, 6);
        B.add(ech, colM, TRS(x, SH, STOA_COL_Z), "#fcdcaa");
        B.box(colM, x - 0.31, SH + 0.16, STOA_COL_Z - 0.31, x + 0.31, COL_H, STOA_COL_Z + 0.31, "#f8d8a4");
      }
      for (const s of [-1, 1]) B.box(stone, s * END_X - 0.28, 0, STOA_COL_Z - 0.3, s * END_X + 0.28, COL_H, STOA_COL_Z + 0.3, "#f2dab0");
    }
    // ================================================== THE ENTABLATURE + CEILING + WALLS (the ceiling + walls cast no shadow: the low
    // sun comes in UNDER the roof; the columns + the architrave throw the long shadows)
    {
      const z0 = STOA_COL_Z - 0.34, z1 = STOA_COL_Z + 0.34;
      B.box(stone, -END_X - 0.3, COL_H, z0, END_X + 0.3, COL_H + 0.42, z1, "#f6e0b8");
      B.box(stone, -END_X - 0.3, COL_H + 0.42, z0 - 0.02, END_X + 0.3, COL_H + 0.48, z1, "#e8c890");
      B.box(stone, -END_X - 0.3, COL_H + 0.48, z0 + 0.02, END_X + 0.3, COL_H + 0.95, z1, "#f2dab0");
      B.box(stone, -END_X - 0.5, COL_H + 0.95, z0 - 0.2, END_X + 0.5, COL_H + 1.1, z1 + 0.05, "#f8e4c0");
      const cy = COL_H + 0.42;
      BN.add(new THREE.PlaneGeometry(2 * END_X, BACK_Z - z1).rotateX(Math.PI / 2).translate(0, cy, (BACK_Z + z1) / 2), ceilM, undefined, "#ead2a8");
      for (const bz of [2.2, 4.4]) BN.box(ceilM, -END_X, cy - 0.16, bz - 0.11, END_X, cy - 0.001, bz + 0.11, "#d8b888");
      const wallM = tm("tnStoaWall", { map: wallTex() });
      BN.add(new THREE.PlaneGeometry(2 * END_X, cy).rotateY(Math.PI).translate(0, cy / 2, BACK_Z), wallM, undefined, "#ffffff");
      for (const s of [-1, 1]) BN.box(stone, s * END_X - 0.1, 0, z1, s * END_X + 0.1, cy, BACK_Z, "#e8cca0");
    }
    // ================================================== THE BENCH + a fleece + an amphora
    {
      const [bx, by, bz] = PHIL_SEAT_L;
      B.box(stone, bx - 0.48, by - 0.08, bz - 0.22, bx + 0.48, by, bz + 0.22, "#f0d8ac");
      for (const s of [-1, 1]) B.box(stone, bx + s * 0.34 - 0.07, 0, bz - 0.18, bx + s * 0.34 + 0.07, by - 0.08, bz + 0.18, "#e2c490");
      const fleece = tm("tnFleece", { vertexColors: true });
      const fg = new THREE.SphereGeometry(1, 20, 8, 0, TAU, 0, Math.PI / 2);
      const fp = fg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < fp.count; i++) { const x = fp.getX(i), z = fp.getZ(i), w = 1 + 0.08 * Math.sin(Math.atan2(z, x) * 7); fp.setXYZ(i, x * w, fp.getY(i), z * w); }
      fg.computeVertexNormals();
      B.add(fg, fleece, TRS(bx + 0.12, by - 0.005, bz, 0.2, 0, 0, [0.3, 0.035, 0.2]), "#f8efe0");
      const clay = tm("tnClay", { vertexColors: true });
      B.lathe(clay, [[0.001, 0], [0.05, 0], [0.1, 0.06], [0.16, 0.22], [0.15, 0.38], [0.08, 0.48], [0.055, 0.52], [0.06, 0.6], [0.075, 0.62], [0.001, 0.62]], TRS(1.55, 0, -0.75), 24, "#d0703a");
      for (const s of [-1, 1]) B.torus(clay, 0.06, 0.012, TRS(1.55 + s * 0.1, 0.52, -0.75, 0, 0, Math.PI / 2 + s * 0.3), "#c0602a", Math.PI);
    }
    // ================================================== THE TORCH BRACKET (bronze) on the column screen-left of the philosopher
    {
      const bronze = tm("tnBronze", { color: "#c08038", emissive: "#2a1406" });
      const [tx, ty, tz] = TORCH_L, cz = STOA_COL_Z;
      const rr = (y: number) => 0.235 + (0.19 - 0.235) * (y / (COL_H - 0.3)) + 0.012;
      for (const y of [ty - 0.42, ty - 0.12]) B.torus(bronze, rr(y), 0.016, TRS(tx, y, cz, 0, Math.PI / 2), "#ffffff", TAU, 8);
      B.rod(bronze, V3(tx, ty - 0.42, cz + rr(ty - 0.42)), V3(tx, ty - 0.2, tz), 0.016, 8, "#ffffff");
      B.rod(bronze, V3(tx, ty - 0.12, cz + rr(ty - 0.12)), V3(tx, ty - 0.14, tz), 0.014, 8, "#ffffff");
      B.lathe(bronze, [[0.001, -0.08], [0.022, -0.08], [0.03, -0.06], [0.02, -0.04], [0.03, -0.02], [0.055, 0.0], [0.075, 0.05], [0.082, 0.07], [0.07, 0.072], [0.001, 0.06]], TRS(tx, ty - 0.13, tz), 24, "#ffffff");
      this.coals = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.08, 0.04), fog: false });
      const cm = new THREE.Mesh(new THREE.CircleGeometry(0.068, 20).rotateX(-Math.PI / 2), this.coals); cm.position.set(tx, ty - 0.069, tz); g.add(cm);
    }
    // ================================================== CYPRESSES + OLIVE BUSHES (kept off the sun corridor x -0.6..1.8)
    {
      const cypM = rimMat("tnCypress", { vertexColors: true, map: rep2(hedgeTex(), 1.5, 3) }, this.RIMK, 0.75, 0.12, "#ffb060", "#c8e070");
      const trunkM = tm("tnTrunk", { vertexColors: true });
      const cypress = (x: number, z: number, h: number, seed: number) => {
        const pts: THREE.Vector2[] = [];
        for (let i = 0; i <= 16; i++) { const u = i / 16, w = 0.15 * h * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + u * 0.98)), 0.7) * (1 - 0.6 * u) + 0.012; pts.push(new THREE.Vector2(Math.max(0.012, w), 0.25 + u * (h - 0.25))); }
        const lg = new THREE.LatheGeometry(pts, 18), lp = lg.getAttribute("position") as THREE.BufferAttribute, cl: number[] = [];
        for (let i = 0; i < lp.count; i++) {
          const px = lp.getX(i), py = lp.getY(i), pz = lp.getZ(i), a = Math.atan2(pz, px), n = vnoise(a * 2 + seed, py * 3.1) - 0.5;
          const w = 1 + 0.16 * n + 0.07 * Math.sin(py * 9 + a * 3);
          lp.setXYZ(i, px * w, py, pz * w);
          const k = 1.3 + 0.5 * (py / h); cl.push(0.42 * k, 0.6 * k, 0.4 * k);
        }
        lg.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); lg.computeVertexNormals();
        const luv = lg.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < luv.count; i++) luv.setXY(i, luv.getX(i) * 2, (lp.getY(i) / h) * 2.5);
        const grp = new THREE.Group(); grp.position.set(x, TERR_Y - 0.02, z);
        const vb = new Bat(); vb.add(lg, cypM); vb.add(new THREE.CylinderGeometry(0.05, 0.07, 0.4, 6).translate(0, 0.2, 0), trunkM, undefined, "#6a4a32");
        vb.build(grp, true); g.add(grp); this.cyp.push(grp);
      };
      for (const [x, z, h] of [[-3.1, -4.4, 5.6], [-4.5, -6.3, 6.6], [-2.3, -6.6, 4.0], [3.3, -4.6, 6.0], [4.8, -6.4, 5.2], [2.6, -6.7, 3.8], [-6.5, -5.2, 7.0], [6.8, -5.0, 6.6]] as V3t[]) cypress(x, z, h, x * 3.1);
      const oliveM = rimMat("tnOlive", { vertexColors: true }, this.RIMK, 0.7, 0.25, "#ffc070", "#e0f090");
      const bush = (x: number, z: number, s: number) => {
        for (let k = 0; k < 4; k++) {
          const sg = new THREE.SphereGeometry(1, 14, 10), sp = sg.getAttribute("position") as THREE.BufferAttribute;
          for (let i = 0; i < sp.count; i++) { const n = 1 + 0.14 * (vnoise(sp.getX(i) * 3 + x, sp.getY(i) * 3 + z + k) - 0.5); sp.setXYZ(i, sp.getX(i) * n, sp.getY(i) * n, sp.getZ(i) * n); }
          sg.computeVertexNormals();
          veg.add(sg, oliveM, TRS(x + (k - 1.5) * 0.3 * s, TERR_Y + 0.28 * s + 0.08 * (k % 2), z + 0.1 * Math.sin(k * 2.1), 0, 0, 0, [0.42 * s, 0.34 * s, 0.36 * s]), ["#9aa872", "#a8b47e", "#8e9c68", "#a2ae76"][k]);
        }
      };
      for (const [x, s] of [[-2.0, 1.0], [-3.8, 1.2], [-5.6, 1.1], [-7.5, 1.3], [2.3, 1.0], [3.9, 1.15], [5.8, 1.2], [7.6, 1.3]]) bush(x, TERR_Z1 + 0.35, s);
      for (const [x, z, s] of [[-1.1, -6.5, 0.5], [2.0, -6.6, 0.55]]) bush(x, z, s);
    }
    // ================================================== THE FAR RIDGE + THE HEADLANDS (painted silhouettes with their own ink rim)
    {
      const mk = (top: string, low: string, fade: number): U => ({ uTop: { value: new THREE.Color(top) }, uLow: { value: new THREE.Color(low) }, uRim: { value: new THREE.Color("#ffc070") }, uRimK: { value: 0 }, uInk: { value: new THREE.Color("#2a1a30") }, uFade: { value: fade } });
      this.ridgeU = mk("#9a7aa8", "#e0a0a0", 3);
      const rm = new THREE.ShaderMaterial({ uniforms: this.ridgeU, vertexShader: RIDGE_VS, fragmentShader: RIDGE_FS, fog: false });
      const ridge = new THREE.Mesh(curtain(ridgeEl, () => RIDGE_D, 150, 390, 960), rm); g.add(ridge);
      this.headU = mk("#6e5a8a", "#b07a98", 5);
      const hmM = new THREE.ShaderMaterial({ uniforms: this.headU, vertexShader: RIDGE_VS, fragmentShader: RIDGE_FS, fog: false });
      const head = new THREE.Mesh(curtain(headEl, (b) => HEAD_D * (1 - 0.25 * smooth((Math.abs(wrapA(b - SUN_B)) - 0.3) / 0.9)), 150, 390, 960), hmM); g.add(head);
      // both are their own inked silhouettes: keep them out of the world ink pass (it would ink the base seam on the sea)
      ridge.layers.set(NOINK); head.layers.set(NOINK);
    }
    // ================================================== THE SEA (NOINK: no ink lines on the water)
    {
      this.seaU = {
        uSun: { value: new THREE.Vector3(0, 0.08, -1) }, uT: { value: 0 }, uNear: { value: new THREE.Color("#3a4c8a") }, uFar: { value: new THREE.Color("#d898a0") },
        uGlint: { value: new THREE.Color(2.2, 1.5, 0.7) }, uGl: { value: 1 }, uO: { value: new THREE.Vector3(...STOA) }, uCrest: { value: new THREE.Color("#a8b8e8") },
      };
      const sm = new THREE.ShaderMaterial({ uniforms: this.seaU, vertexShader: SEA_VS, fragmentShader: SEA_FS, fog: false });
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000, 1, 1).rotateX(-Math.PI / 2).translate(0, SEA_Y, -3000 + TERR_Z1), sm);
      sea.layers.set(NOINK); g.add(sea);
    }
    // ================================================== THE SUN DISC (depth-tested: THE RIDGE occludes it)
    {
      this.discMat = new THREE.MeshBasicMaterial({ map: discTexture(), color: new THREE.Color(6.0, 4.2, 2.2), transparent: true, depthWrite: false, fog: false });
      this.disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.discMat);
      this.disc.layers.set(NOINK); this.disc.renderOrder = 1; g.add(this.disc);
    }
    // ================================================== TWO FAR BIRDS gliding home over the bay (screen-right, below the ridge line)
    {
      const bm = new THREE.MeshBasicMaterial({ color: "#3a2a3a", side: THREE.DoubleSide, fog: false });
      const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 1, 0.15, -0.3, 1, 0.12, 0.2], 3));
      for (let i = 0; i < 2; i++) {
        const bg = new THREE.Group(), wl = new THREE.Mesh(wg, bm), wr = new THREE.Mesh(wg, bm); wr.scale.x = -1;
        wl.layers.set(NOINK); wr.layers.set(NOINK); bg.add(wl, wr); bg.scale.setScalar(1.1); g.add(bg);
        this.birds.push({ g: bg, wl, wr, ph: i * 0.06 });
      }
    }
    B.build(g, true); BN.build(g, false); veg.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    const S = stoaSunAt(id, f), k = S.k;
    // the sun disc: 1500 m out on the sun line (from the eye point), facing the camera; it reddens a touch as it sinks
    const D = 1500;
    this.disc.position.set(0, EYE, 0).addScaledVector(S.dir, D); this.disc.scale.setScalar(2 * D * Math.tan(SUN_R * D2R));
    if (cam) this.disc.quaternion.copy(cam.quaternion);
    this.discMat.color.setRGB(6.0, 4.2 - 0.8 * k, 2.2 - 0.9 * k);
    this.disc.visible = id === 4 && S.el > -SUN_R * 1.2;
    // backlight rims go out as the sun goes down (the torch takes over); the silhouettes cool into dusk
    this.RIMK.value = 1 - smooth(k * 1.25);
    const ru = this.ridgeU, hu = this.headU, su = this.seaU, cc = new THREE.Color();
    (ru.uTop.value as THREE.Color).set("#a07aa6").lerp(cc.set("#5a4a86"), k);
    (ru.uLow.value as THREE.Color).set("#eaa8a0").lerp(cc.set("#a07aa8"), k);
    (ru.uRimK as { value: number }).value = 1.4 * (1 - smooth(k * 1.3)) + 0.25;
    (ru.uRim.value as THREE.Color).set("#ffc070").lerp(cc.set("#ff8a60"), k);
    (hu.uTop.value as THREE.Color).set("#6e5488").lerp(cc.set("#3a3268"), k);
    (hu.uLow.value as THREE.Color).set("#b8809a").lerp(cc.set("#6a5a8e"), k);
    (hu.uRimK as { value: number }).value = 0.5 * (1 - k);
    (su.uSun.value as THREE.Vector3).copy(S.dir);
    su.uT.value = t;
    su.uGl.value = Math.max(0, 1 - smooth(k * 1.35)) + 0.12 * k;
    (su.uGlint.value as THREE.Color).setRGB(2.2, 1.5 - 0.5 * k, 0.7 - 0.2 * k);
    (su.uNear.value as THREE.Color).set("#34477e").lerp(cc.set("#262c5a"), k);
    (su.uFar.value as THREE.Color).set("#e8a8a0").lerp(cc.set("#b07a9a"), k);
    // the torch cup's coals: a dull ember until it flares, then hot (the flame itself is lightfx)
    const T = stoaAt(id, t), tk = Math.min(1.2, T.torch);
    this.coals.color.setRGB(0.25 + 1.6 * tk, 0.08 + 0.7 * tk, 0.04 + 0.15 * tk);
    // two far birds glide slowly right-to-left across the bay below the ridge line (a wing beat every 8 frames)
    this.birds.forEach((b, i) => {
      const u = (f - 690) / 150 + b.ph, x = 70 - 120 * u, y = EYE + 7 + 1.6 * i + 0.6 * Math.sin(u * 7), z = -170 - 20 * i;
      b.g.position.set(x, y, z); if (cam) b.g.quaternion.copy(cam.quaternion);
      const flap = 0.5 * Math.sin(((f % 8) / 8) * TAU + i * 2);
      b.wl.rotation.set(0, 0, flap); b.wr.rotation.set(0, 0, -flap);
      b.g.visible = u > 0 && u < 1;
    });
    // a gentle cypress sway (period 68)
    this.cyp.forEach((c, i) => { c.rotation.set(0.008 * Math.sin((f / 68) * TAU + i), 0, 0.01 * Math.sin((f / 68) * TAU + i * 1.7)); });
  }
}
