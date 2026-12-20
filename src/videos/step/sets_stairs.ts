// OWNER: agent a (sets). THE STAIRWAY (local to STAIRS; every shot): a hillside town's OUTDOOR stone stairway at golden hour lit by the world
// rig + lightfx (see sets_layout STAIRSD). NOT the Eyetwitch cafe, NOT the Lemon market: no interior, no awnings, no string lights, no street
// between two house rows: ONE house wall (screen-left), ONE parapet (screen-right), a HUGE open view down to the sea.
//   THE LANDING   warm cream flagstones (painted texture, world-metre UVs) from z 0 back to frontZ; the ghost-step paving stays plain.
//   THE STEPS     WIDE SHALLOW stone treads (story floorY) with ROUNDED NOSINGS (a sunlit half-round lip on every nosing), dropping toward the
//                 sea; long warm shadows come from the world sun (low, from down the stairs).
//   THE HOUSE WALL (screen-left, houseX) pastel plaster house fronts stepping down with the stairs (painted: shutters, windows, doors with a
//                 round knob high up, a plinth), a cornice + a tiled eave on top, 3D flower boxes with ROUND blooms, bougainvillea as ROUND
//                 bloom clusters (never in the watermark corner); THE LANTERNS: ROUND glass globes with a round cap + finial on a short wall
//                 bracket (no poles, no chains, no cables): pale glass OFF -> warm glowing ON (story lanternOn(t, i)).
//   THE PARAPET   (screen-right) chunky stone blocks + a rounded cream coping, stepping down with the stairs (chest-high on BEAN).
//   THE VIEW      the hillside below (terraced green / ochre), the town (pastel boxes with hip roofs, ROUND trees, fat round chimney pots,
//                 windows that light warm at DUSK), THE SEA (a painted gradient + soft swells + a SUN GLITTER PATH toward the sun), THE RIDGE
//                 (two layered headlands: the near one's crest sits RIDGE_EL deg up at the sun's bearing; a bright rim on its crest near the
//                 sun) and THE SUN DISC (story sunDiscPt(t): a camera-facing painted disc, hot cream core + a crisp warm rim; it SLIDES DOWN
//                 BEHIND THE RIDGE CREST 286-300 (the crest occludes it by depth) and climbs back 620-638).
//                 DUSK (story dusk(t)): sea + ridge cool to a bright BLUE, the town windows glow warm.
// The flower pots + planters are props'; the characters cast's; THE GHOST STEP + dust + bursts fx's; glows + pools + haze lightfx's.
import * as THREE from "three";
import { STAIRS, SP_PAL, STAIR_N, LANTERN_N, RIDGE_EL, floorY, floorAt, FRONT_Z, FLIGHT_X1, FRONT_N, HOUSE_X, dusk, lanternOn, sunDiscPt, sunDipAt, beanHeadPt } from "./story";
import { STAIRSD, inWatermark } from "./sets_layout";
import { hm, rep2 } from "./sets_mat";
import { Bat, TRS } from "./sets_kit";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { NOINK } from "../bridge/ink";
import { ctex, rng, jit, stoneHD, roofHD } from "../bridge/paint";
import { untone } from "../bridge/shade";

const H = STAIRSD, P = SP_PAL, T = H.tread;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const WL = (x: number, y: number, z: number) => V(STAIRS[0] + x, STAIRS[1] + y, STAIRS[2] + z);
type G = CanvasRenderingContext2D;
const U = (r: () => number, a: number, b: number) => a + (b - a) * r();
const rrect = (g: G, x: number, y: number, w: number, h: number, k: number) => {
  k = Math.min(k, w / 2, h / 2); g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const blot = (g: G, x: number, y: number, rad: number, rgb: string, a: number) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
};

// ================================================================ painted textures
/** warm cream FLAGSTONES: 1024 px = FLAG_M metres, 4 courses of big soft-cornered flags (tiles in x + y) */
const FLAG_M = 2.4;
const flagTex = () => ctex("spFlags", 1024, 1024, (g, r) => {
  const S = 1024, RH = S / 4, J = 9;
  g.fillStyle = "#b8977a"; g.fillRect(0, 0, S, S);
  const cols = ["#efdcbc", "#e8d0aa", "#f3e2c4", "#e2c8a0", "#ecd4b0"];
  for (let row = 0; row < 4; row++) {
    const ws: number[] = []; let sum = 0;
    while (sum < S) { const w = U(r, 210, 380); ws.push(w); sum += w; }
    const k = S / sum; let x = U(r, 0, 200);
    for (const w0 of ws) {
      const w = w0 * k, col = jit(r, cols[Math.floor(r() * cols.length)], 0.05, 4, 0.12), y = row * RH;
      for (const ox of [0, -S]) {
        const X = x + ox + J / 2, Y = y + J / 2, BW = w - J, BH = RH - J;
        if (X > S || X + BW < 0) continue;
        rrect(g, X, Y, BW, BH, 22); g.fillStyle = col; g.fill();
        g.save(); rrect(g, X, Y, BW, BH, 22); g.clip();
        g.fillStyle = "rgba(255,250,236,0.35)"; g.fillRect(X, Y, BW, 7);
        g.fillStyle = "rgba(120,90,60,0.16)"; g.fillRect(X, Y + BH - 9, BW, 9);
        for (let i = 0; i < 3; i++) blot(g, X + U(r, 0, BW), Y + U(r, 0, BH), U(r, 30, 90), r() < 0.6 ? "150,110,70" : "255,250,235", 0.1);
        for (let i = 0; i < 14; i++) { g.fillStyle = r() < 0.6 ? "rgba(130,100,70,0.3)" : "rgba(255,255,245,0.4)"; g.beginPath(); g.arc(X + U(r, 6, BW - 6), Y + U(r, 6, BH - 6), U(r, 1.2, 2.6), 0, 7); g.fill(); }
        g.restore();
      }
      x += w;
    }
  }
});
/** a pastel plaster HOUSE FRONT (wm x hm metres at 90 px/m): plaster blotches, a stone plinth, windows with open teal shutters, a door
 *  with a ROUND knob high up. win / door rects in metres [u0, v0, w, h] (u along the wall from its uphill end, v up from the bottom). */
const facadeTex = (key: string, wm: number, hmm: number, wall: string, shutter: string, wins: number[][], doors: number[][]) => {
  const PX = 90, W = Math.round(wm * PX), Hh = Math.round(hmm * PX), m = (v: number) => v * PX;
  return ctex("spFac" + key, W, Hh, (g, r) => {
    g.fillStyle = wall; g.fillRect(0, 0, W, Hh);
    for (let i = 0; i < Math.round(wm * hmm * 0.6) + 4; i++) blot(g, U(r, 0, W), U(r, 0, Hh), m(U(r, 0.4, 1.4)), r() < 0.5 ? "255,255,250" : "150,110,80", r() < 0.5 ? 0.12 : 0.07);
    g.fillStyle = "rgba(120,95,70,0.22)"; g.fillRect(0, Hh - m(0.75), W, m(0.75));
    g.fillStyle = "rgba(90,70,50,0.35)"; g.fillRect(0, Hh - m(0.75), W, 3);
    const Y = (v: number) => Hh - m(v);
    for (const [u0, v0, w, h] of doors) {
      const x = m(u0), y = Y(v0 + h), dw = m(w), dh = m(h);
      g.fillStyle = "rgba(255,248,232,0.9)"; rrect(g, x - 10, y - 10, dw + 20, dh + 12, dw * 0.5 + 10); g.fill();  // a cream stone frame
      rrect(g, x, y, dw, dh, dw * 0.5); g.fillStyle = P.door; g.fill();                                           // round-topped door
      g.save(); rrect(g, x, y, dw, dh, dw * 0.5); g.clip();
      g.strokeStyle = P.doorDk; g.lineWidth = 4; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x + (dw * k) / 4, y); g.lineTo(x + (dw * k) / 4, y + dh); g.stroke(); }
      g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(x, y, dw * 0.3, dh);
      g.restore();
      g.fillStyle = P.brass; g.beginPath(); g.arc(x + dw * 0.78, y + dh * 0.38, m(0.05), 0, 7); g.fill();       // the ROUND knob, high up
      g.fillStyle = "rgba(255,255,220,0.8)"; g.beginPath(); g.arc(x + dw * 0.78 - 2, y + dh * 0.38 - 2, m(0.017), 0, 7); g.fill();
    }
    for (const [u0, v0, w, h] of wins) {
      const x = m(u0), y = Y(v0 + h), ww = m(w), wh = m(h), sw = ww * 0.48;
      g.fillStyle = "rgba(255,248,232,0.9)"; g.fillRect(x - 8, y - 8, ww + 16, wh + 16);
      g.fillStyle = "#3a5a8a"; g.fillRect(x, y, ww, wh);
      g.fillStyle = "rgba(190,225,255,0.35)"; g.beginPath(); g.moveTo(x, y + wh * 0.6); g.lineTo(x + ww * 0.55, y); g.lineTo(x + ww * 0.8, y); g.lineTo(x, y + wh); g.fill();
      g.strokeStyle = "#fff4e4"; g.lineWidth = 6; g.strokeRect(x + 3, y + 3, ww - 6, wh - 6);
      g.beginPath(); g.moveTo(x + ww / 2, y); g.lineTo(x + ww / 2, y + wh); g.moveTo(x, y + wh * 0.45); g.lineTo(x + ww, y + wh * 0.45); g.stroke();
      for (const sx of [x - sw - 10, x + ww + 10]) {
        rrect(g, sx, y - 4, sw, wh + 8, 5); g.fillStyle = shutter; g.fill();
        g.strokeStyle = "rgba(20,40,50,0.35)"; g.lineWidth = 3;
        for (let k = 1; k < 9; k++) { const yy = y - 4 + ((wh + 8) * k) / 9; g.beginPath(); g.moveTo(sx + 5, yy); g.lineTo(sx + sw - 5, yy); g.stroke(); }
        g.fillStyle = "rgba(255,255,255,0.15)"; g.fillRect(sx + 3, y, 5, wh);
      }
      g.fillStyle = "rgba(255,248,232,0.95)"; g.fillRect(x - 14, y + wh + 2, ww + 28, 12);
    }
  });
};
/** the far-town house walls: white (tinted per house by vertex colour) with small windows (2 x 2 m tile) */
const townWallTex = () => ctex("spTownWall", 128, 128, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 128, 128);
  g.fillStyle = "rgba(60,60,90,0.55)";
  for (const [x, y] of [[22, 30], [80, 30], [22, 80], [80, 80]]) g.fillRect(x, y, 24, 28);
  g.fillStyle = "rgba(0,0,0,0.1)"; g.fillRect(0, 112, 128, 16);
});

// ================================================================ the far scenery shaders
const SEA_VS = /* glsl */ `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const SEA_FS = /* glsl */ `uniform vec3 uNear; uniform vec3 uFar; uniform vec3 uHi; uniform vec3 uSun; uniform vec3 uGlit; uniform float uGlitK; varying vec3 vW;
  float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main(){
    vec2 d = vW.xz - cameraPosition.xz; float dist = length(d);
    float t = smoothstep(20.0, 900.0, dist);
    vec3 col = mix(uNear, uFar, pow(t, 0.6));
    float sw = 0.5 + 0.5 * sin(vW.z * 0.55 + sin(vW.x * 0.07) * 2.0);
    col = mix(col, uHi, smoothstep(0.84, 1.0, sw) * 0.25 * (1.0 - smoothstep(60.0, 260.0, dist)));
    vec2 sd = normalize(uSun.xz - cameraPosition.xz), dn = d / max(dist, 1e-3);
    float ang = atan(dn.x * sd.y - dn.y * sd.x, dot(dn, sd));
    float w = 0.03 + 0.04 * (1.0 - t);
    float path = exp(-(ang * ang) / (w * w)) * step(0.0, dot(dn, sd));
    vec2 cell = floor(vec2(vW.x * 0.5, vW.z * 1.6));
    float dash = step(0.5, hs(cell)) * (0.6 + 0.4 * hs(cell + 7.0));
    float gl = mix(dash, 0.6, smoothstep(50.0, 300.0, dist));
    col += uGlit * path * gl * uGlitK;
    gl_FragColor = vec4(col, 1.0);
  }`;
const RIDGE_VS = /* glsl */ `attribute vec3 cD; attribute float aT; varying vec3 vG; varying vec3 vD; varying float vT; varying vec3 vW;
  void main(){ vG = color; vD = cD; vT = aT; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const RIDGE_FS = /* glsl */ `uniform float uDusk; uniform vec3 uSun; uniform vec3 uRim; uniform float uRimK; varying vec3 vG; varying vec3 vD; varying float vT; varying vec3 vW;
  void main(){
    vec3 col = mix(vG, vD, uDusk);
    float near = exp(-pow((vW.x - uSun.x) / 60.0, 2.0));
    col += uRim * smoothstep(0.9, 1.0, vT) * near * uRimK;
    gl_FragColor = vec4(col, 1.0);
  }`;
const sunDiscTex = () => ctex("spSunDisc", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,246,1)"); gr.addColorStop(0.55, "rgba(255,250,220,1)"); gr.addColorStop(0.8, "rgba(255,226,150,1)");
  gr.addColorStop(0.9, "rgba(255,180,84,1)"); gr.addColorStop(0.955, "rgba(255,158,64,1)"); gr.addColorStop(0.985, "rgba(255,158,64,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** the sun disc's angular radius (deg) */
const SUN_R_DEG = 1.75;

/** the near headland's crest height (local y) at x: RIDGE crest cy at the sun's x (sx), a soft hill rising to the left and a headland
 *  point dipping into the sea to the right, gentle bumps */
const ridgeCrest = (x: number, sx: number, cy: number) => {
  const u = (x - sx) / 100;
  const hill = cy + 9 * Math.max(0, -u - 0.15) ** 1.1 * Math.exp(-Math.max(0, -u - 1.6) * 0.8) - 11 * Math.max(0, u - 0.35) ** 1.3;
  const bumps = 0.9 * Math.sin(x * 0.045 + 1.3) + 0.5 * Math.sin(x * 0.11 + 0.4) + 0.3 * Math.sin(x * 0.23);
  return Math.max(H.seaY - 2, hill + bumps * 0.55);
};

export class StairsShell {
  root = new THREE.Group();
  private sun: THREE.Mesh; private sunMat: THREE.MeshBasicMaterial;
  private seaMat: THREE.ShaderMaterial; private ridgeMats: [THREE.ShaderMaterial, boolean][] = [];
  private lamps: THREE.MeshBasicMaterial[] = [];
  private winMat: THREE.MeshBasicMaterial;
  private tmp = new THREE.Vector3(); private cp = new THREE.Vector3();
  constructor() {
    const R = this.root;
    R.position.set(...STAIRS);
    const B = new Bat();
    const tread = hm("spTread", { map: rep2(flagTex(), 1 / FLAG_M, 1 / FLAG_M), vertexColors: true });
    const nose = hm("spNose", { color: "#f4e4c8", vertexColors: true });
    // ---- THE LANDING (one slab) + THE STEPS (solid blocks reaching well below the view) + a ROUND NOSING on every edge ----
    const sx0 = H.x0 - 0.2, sx1 = H.x1 + 0.4;
    // (QA A6) the landing slab ends at FRONT_Z on the house-wall side (x < FLIGHT_X1); the parapet side stays a level TERRACE to frontZ
    B.box(tread, sx0, -3, 0, sx1, H.groundY, FRONT_Z);
    B.box(tread, FLIGHT_X1, -3, FRONT_Z - 0.01, sx1, H.groundY, H.frontZ + 3);
    // THE FRONT FLIGHT (toward the lens): the first drop a DOUBLE riser, then normal steps; a round nosing on every edge + along the terrace side
    for (let i = 1; i <= FRONT_N; i++) {
      const za = FRONT_Z + (i - 1) * T, y = floorAt(0, za + T * 0.5), yUp = i === 1 ? H.groundY : floorAt(0, za - T * 0.5), r = 0.045;
      B.box(tread, sx0, y - 3, za, FLIGHT_X1, y, za + T, i % 2 ? "#f4ece2" : "#ffffff");
      B.add(new THREE.CylinderGeometry(r, r, FLIGHT_X1 - sx0, 14, 1), nose, TRS((sx0 + FLIGHT_X1) / 2, yUp - r, za + r * 0.15, 0, 0, Math.PI / 2), i % 2 ? "#ffffff" : "#fff6ea");
    }
    { const r = 0.045, L = H.frontZ + 3 - FRONT_Z; B.add(new THREE.CylinderGeometry(r, r, L, 14, 1), nose, TRS(FLIGHT_X1 - r * 0.15, H.groundY - r, FRONT_Z + L / 2, 0, Math.PI / 2, 0), "#ffffff"); }
    for (let i = 1; i <= STAIR_N; i++) { const y = floorY(-(i - 0.5) * T); B.box(tread, sx0, y - 3, -i * T, sx1, y, -(i - 1) * T, i % 2 ? "#f4ece2" : "#ffffff"); }
    for (let i = 0; i <= STAIR_N; i++) {
      const y = i === 0 ? H.groundY : floorY(-(i - 0.5) * T), z = -i * T, r = 0.045;
      B.add(new THREE.CylinderGeometry(r, r, sx1 - sx0, 14, 1), nose, TRS((sx0 + sx1) / 2, y - r, z - r * 0.15, 0, 0, Math.PI / 2), i % 2 ? "#fff6ea" : "#ffffff");
    }
    // ---- THE HOUSE WALL (screen-left): pastel house fronts stepping down with the stairs ----
    const houseCols = [P.houseA, P.houseB, P.houseC, P.houseD];
    const shutters = [P.shutter, "#4aa88a", "#3a8aa8", "#5a7ac8"];
    const segs: [number, number, number][] = [[H.frontZ, 0.0, 5.4], [0.0, -2.2, 4.6], [-2.2, -4.95, 5.2], [-4.95, -7.15, 4.4], [-7.15, -9.9, 5.0], [-9.9, -12.65, 4.6], [-12.65, -16, 4.8]];
    const roofM = hm("spEave", { map: rep2(roofHD(P.roofA), 0.5, 0.5), vertexColors: true });
    const corn = hm("spCornice", { color: "#fff2dc", vertexColors: true });
    const boxW = hm("spBoxWood", { color: "#ffffff", vertexColors: true });
    const bloomM = hm("spBloom", { color: "#ffffff", vertexColors: true });
    const leafM = hm("spLeaf", { color: "#ffffff", vertexColors: true });
    const r = rng(77);
    segs.forEach(([za, zb, hTop], si) => {
      const base = (si === 0 ? floorAt(HOUSE_X + 0.1, za - 0.01) : floorY(Math.min(zb + 0.01, 0))) - 0.6, top = floorY(Math.min(za - 0.01, 0)) + hTop, wm = za - zb, hmm = top - base;
      const wins: number[][] = [], doors: number[][] = [], boxes: [number, number, number][] = [];
      const floorAtU = (u: number) => (si === 0 ? floorAt(HOUSE_X + 0.1, za - u) : floorY(Math.min(za - u, 0))) - base;
      const nW = Math.max(1, Math.floor(wm / 2.0));
      for (let k = 0; k < nW; k++) {
        const u = (wm * (k + 0.5)) / nW, f0 = floorAtU(u);
        const isDoor = (si === 0 && k === 2) || (si === 2 && k === 0) || (si === 4 && k === 0);
        if (isDoor) doors.push([u - 0.45, f0, 0.9, 2.0]);
        for (const vUp of isDoor ? [2.75] : [1.25, 3.0]) {
          const ww = 0.62, wh = 0.95, v0 = f0 + vUp;
          if (v0 + wh > hmm - 0.5) continue;
          if (inWatermark(WL(H.houseX, base + v0 + wh / 2, za - u), 0.8)) continue;
          wins.push([u - ww / 2, v0, ww, wh]);
          if (vUp > 2 && r() < 0.85) boxes.push([za - u, base + v0 - 0.05, ww + 0.25]);
        }
      }
      const tex = facadeTex("h" + si, wm, hmm, houseCols[si % 4], shutters[si % 4], wins, doors);
      tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
      const mat = hm("spHouse" + si, { map: tex, vertexColors: true });
      // the inner face (facing +x): u runs from za (uphill, texture left) toward zb
      const face = new THREE.PlaneGeometry(wm, hmm); face.rotateY(Math.PI / 2); face.translate(H.houseX, (base + top) / 2, (za + zb) / 2);
      B.add(face, mat);
      B.box(hm("spHouseBody" + si, { color: houseCols[si % 4], vertexColors: true }), H.houseX - 6, base, zb, H.houseX - 0.005, top, za);
      B.box(corn, H.houseX - 0.2, top - 0.12, zb - 0.02, H.houseX + 0.09, top, za + 0.02);
      B.add(new THREE.BoxGeometry(0.75, 0.06, wm + 0.1), roofM, TRS(H.houseX - 0.12, top + 0.13, (za + zb) / 2, 0, 0, -0.32), "#ffffff");
      for (const [z, y, w] of boxes) {
        B.box(boxW, H.houseX, y - 0.16, z - w / 2, H.houseX + 0.2, y, z + w / 2, ["#5a9ab8", "#c8584a", "#6aa860"][si % 3]);
        for (let k = 0; k < 7; k++) {
          const bz = z - w / 2 + 0.06 + (k / 6) * (w - 0.12), by = y + 0.05 + U(r, 0, 0.06), bx = H.houseX + 0.1 + U(r, -0.04, 0.05);
          B.sph(leafM, TRS(bx, by - 0.02, bz, 0, 0, 0, [0.09, 0.07, 0.09]), 10, r() < 0.5 ? P.leaf : P.leafDk);
          B.sph(bloomM, TRS(bx + 0.03, by + 0.04, bz + U(r, -0.03, 0.03), 0, 0, 0, 0.045 + U(r, 0, 0.02)), 10, [P.bloomA, P.flower, P.bloomC, P.bloomB][k % 4]);
        }
      }
      if (si >= 1) {
        const cz = zb + 0.45, cy = top - 0.35;
        if (!inWatermark(WL(H.houseX + 0.15, cy, cz), 0.9)) {
          for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2, rr = U(r, 0.05, 0.42), y = cy - Math.abs(Math.sin(a)) * rr * 1.4 - (k % 3) * 0.12;
            B.sph(leafM, TRS(H.houseX + 0.12, y, cz + Math.cos(a) * rr, 0, 0, 0, U(r, 0.11, 0.16)), 10, P.leafDk);
            B.sph(bloomM, TRS(H.houseX + 0.2, y + 0.04, cz + Math.cos(a) * rr + 0.03, 0, 0, 0, U(r, 0.07, 0.11)), 10, k % 3 ? P.flower : P.flowerB);
          }
        }
      }
    });
    // ---- THE LANTERNS: round glass globes, a round metal cap + knob + finial, a SHORT wall bracket + a round wall plate ----
    const metal = hm("spLanternMetal", { color: P.lantern, vertexColors: true });
    for (let i = 0; i < LANTERN_N; i++) {
      const L = H.lanterns[i], rr = H.lanternR, m = new THREE.MeshBasicMaterial({ color: P.lanternOff, toneMapped: false });
      const g = new THREE.Mesh(new THREE.SphereGeometry(rr, 24, 16), m); g.position.set(...L); R.add(g); this.lamps.push(m);
      B.sph(metal, TRS(L[0], L[1] + rr * 0.92, L[2], 0, 0, 0, [rr * 0.62, rr * 0.32, rr * 0.62]), 14);
      B.sph(metal, TRS(L[0], L[1] + rr * 1.3, L[2], 0, 0, 0, rr * 0.2), 10);
      B.sph(metal, TRS(L[0], L[1] - rr * 1.02, L[2], 0, 0, 0, [rr * 0.3, rr * 0.2, rr * 0.3]), 10);
      B.box(metal, H.houseX, L[1] + rr * 1.22, L[2] - 0.022, L[0], L[1] + rr * 1.38, L[2] + 0.022);
      B.add(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 18), metal, TRS(H.houseX + 0.015, L[1] + rr * 1.3, L[2], 0, 0, Math.PI / 2));
    }
    // ---- THE PARAPET (screen-right): chunky stone blocks + a ROUNDED cream coping, stepping down with the floor ----
    const wallMat = hm("spParapet", { map: rep2(stoneHD("wallHD"), 0.17, 0.17), vertexColors: true });
    const copeMat = hm("spCope", { map: rep2(stoneHD("copeHD"), 0.35, 0.35), vertexColors: true });
    // the landing part: a level block; down the stairs: ONE continuous SLOPED run (top parallel to the stair pitch: no saw-tooth)
    B.box(wallMat, H.wallX0, H.groundY - 3, 0, H.wallX1, H.groundY + H.wallH - 0.07, H.frontZ, "#fff8f0");
    B.rbox(copeMat, H.wallX1 - H.wallX0 + 0.07, 0.09, H.frontZ + 0.02, 0.035, TRS((H.wallX0 + H.wallX1) / 2, H.groundY + H.wallH - 0.045, H.frontZ / 2 - 0.01), "#ffffff", 3);
    {
      const slope = H.rise / T, zEnd = -STAIR_N * T - 1, len = -zEnd;
      const shear = (g: THREE.BufferGeometry) => { const p = g.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + slope * p.getZ(i)); g.computeVertexNormals(); return g; };
      const body = new THREE.BoxGeometry(H.wallX1 - H.wallX0, 3 + H.wallH - 0.07, len, 1, 1, 8);
      body.translate((H.wallX0 + H.wallX1) / 2, H.groundY - 3 + (3 + H.wallH - 0.07) / 2, zEnd / 2);
      const uvb = body.getAttribute("uv") as THREE.BufferAttribute, pb = body.getAttribute("position") as THREE.BufferAttribute, nb = body.getAttribute("normal") as THREE.BufferAttribute;
      for (let i = 0; i < pb.count; i++) { const ax = Math.abs(nb.getX(i)), ay = Math.abs(nb.getY(i)); uvb.setXY(i, ay > 0.5 ? pb.getX(i) : ax > 0.5 ? pb.getZ(i) : pb.getX(i), ay > 0.5 ? -pb.getZ(i) : pb.getY(i)); }
      B.add(shear(body), wallMat, undefined, "#fff8f0");
      const cope = new RoundedBoxGeometry(H.wallX1 - H.wallX0 + 0.07, 0.09, len, 3, 0.035);
      cope.translate((H.wallX0 + H.wallX1) / 2, H.groundY + H.wallH - 0.045, zEnd / 2);
      B.add(shear(cope), copeMat, undefined, "#ffffff");
    }
    // ---- THE HILLSIDE below (soft terraces, green + ochre) ----
    const hill = (x: number, z: number) => {
      const zz = Math.min(z, 2), ax = Math.max(0, x - 1.8), lx = Math.max(0, -1.6 - x);
      const y = -3.6 + 0.19 * zz - 0.32 * Math.min(ax, 10) - 0.05 * Math.max(0, ax - 10) - 0.03 * lx, q = y / 1.6, fl = Math.floor(q);
      return Math.max(H.seaY + 0.4, 1.6 * (fl + Math.min(1, (q - fl) * 2.4)) + 0.3 * Math.sin(x * 0.21) * Math.sin(z * 0.17));
    };
    {
      const gxs: number[] = [], gzs: number[] = [];
      for (let x = -70; x <= 110; x += x > -8 && x < 30 ? 1 : 4) gxs.push(x);
      for (let z = -100; z <= 8; z += z > -40 ? 0.8 : 3) gzs.push(z);
      const gp: number[] = [], gc: number[] = [], gi: number[] = [], c = new THREE.Color(), nx = gxs.length;
      gzs.forEach((z) => gxs.forEach((x) => {
        const y = hill(x, z); gp.push(x, y, z);
        const k = 0.5 + 0.5 * Math.sin(x * 0.13 + z * 0.09) * Math.sin(z * 0.21);
        c.set("#8cc05a").lerp(new THREE.Color("#d8b870"), k * 0.55).lerp(new THREE.Color("#6aa850"), Math.floor(y / 1.6) % 2 ? 0.3 : 0);
        gc.push(c.r, c.g, c.b);
      }));
      for (let j = 0; j < gzs.length - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; gi.push(a, d, b, b, d, e); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(gc, 3)); g.setIndex(gi); g.computeVertexNormals();
      B.add(g, hm("spHill", { color: "#ffffff", vertexColors: true }));
    }
    // ---- THE TOWN: pastel houses with hip roofs, fat round chimney pots, ROUND trees; windows lit at dusk ----
    const tw = hm("spTownWall", { map: rep2(townWallTex(), 0.5, 0.5), vertexColors: true });
    const troof = hm("spTownRoof", { color: "#ffffff", vertexColors: true });
    const tree = hm("spTree", { color: "#ffffff", vertexColors: true });
    const potM = hm("spChimney", { color: "#ffffff", vertexColors: true });
    const winP: number[] = [];
    const tr = rng(4242), wallCols = ["#fff0dc", "#f8d8b0", "#f4c8a0", "#e8e0c8", "#f0b8a8", "#c8dcc0", "#fff8e8"], roofCols = [P.roofA, P.roofB, "#e07a52", "#c86a4a"];
    const okSpot = (x: number, z: number) => !(x > -2.4 && x < 7 && z > -16) && !(x < -1.4 && z > -14);
    for (let n = 0; n < 150; n++) {
      const x = U(tr, -55, 75), z = U(tr, -85, 2);
      if (!okSpot(x, z)) continue;
      const w = U(tr, 2.2, 4.2), d = U(tr, 2.2, 3.8), h = U(tr, 2.4, 4.6), y0 = Math.min(hill(x - w / 2, z), hill(x + w / 2, z), hill(x, z + d / 2), hill(x, z - d / 2)) - 0.6;
      if (y0 < H.seaY + 0.2) continue;
      const ry = Math.round(U(tr, -1, 1)) * 0.06, wc = jit(tr, wallCols[Math.floor(tr() * wallCols.length)], 0.03, 3, 0.1);
      B.add(new THREE.BoxGeometry(w, h + 0.6, d), tw, TRS(x, y0 + (h + 0.6) / 2, z, ry), wc);
      B.add(new THREE.ConeGeometry(0.72, 1, 4, 1), troof, TRS(x, y0 + h + 0.6 + 0.42, z, ry + Math.PI / 4, 0, 0, [w, 0.85, d]), roofCols[Math.floor(tr() * 4)]);
      if (tr() < 0.45) B.cyl(potM, 0.17, 0.2, 0.42, 12, TRS(x + w * 0.22, y0 + h + 0.95, z - d * 0.15), "#e8a070");
      const fz = z + d / 2 + 0.03;
      for (const [u, v] of [[-0.28, 0.35], [0.28, 0.35], [-0.28, 0.72], [0.28, 0.72]]) {
        if (tr() < 0.35) continue;
        const px = x + u * w, py = y0 + 0.6 + v * h;
        winP.push(px - 0.22, py - 0.28, fz, px + 0.22, py - 0.28, fz, px + 0.22, py + 0.28, fz, px - 0.22, py - 0.28, fz, px + 0.22, py + 0.28, fz, px - 0.22, py + 0.28, fz);
      }
    }
    for (let n = 0; n < 120; n++) {
      const x = U(tr, -60, 80), z = U(tr, -90, 4);
      if (!okSpot(x, z) || (x > 1.6 && x < 3 && z > -3)) continue;
      const y = hill(x, z), s = U(tr, 0.9, 1.9);
      if (y < H.seaY + 0.3) continue;
      B.add(new THREE.IcosahedronGeometry(1, 2), tree, TRS(x, y + s * 0.85, z, 0, 0, 0, [s, s * 0.95, s]), jit(tr, n % 3 ? "#4a9a48" : "#3a8040", 0.08, 6, 0.1));
    }
    B.build(R, true);
    this.winMat = new THREE.MeshBasicMaterial({ color: "#5a6a90", side: THREE.DoubleSide });
    { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(winP, 3)); const m = new THREE.Mesh(g, this.winMat); m.layers.set(NOINK); m.frustumCulled = false; R.add(m); }
    // ---- THE SEA (a huge plane: painted gradient + swells + THE SUN GLITTER PATH) ----
    this.seaMat = new THREE.ShaderMaterial({
      uniforms: { uNear: { value: new THREE.Color() }, uFar: { value: new THREE.Color() }, uHi: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3() }, uGlit: { value: new THREE.Color() }, uGlitK: { value: 1 } },
      vertexShader: SEA_VS, fragmentShader: SEA_FS, fog: false,
    });
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(8000, 4000, 1, 1), this.seaMat); sea.rotation.x = -Math.PI / 2; sea.position.set(0, H.seaY, -1990);
    sea.layers.set(NOINK); sea.frustumCulled = false; R.add(sea);
    // ---- THE RIDGE: the near headland (crest RIDGE_EL deg up at the sun's bearing, so the sinking disc slides behind it) + a far paler one ----
    const s0 = sunDiscPt(0), hd = beanHeadPt(), dzR = Math.abs(H.ridgeZ - (hd[2] - STAIRS[2]));
    const crestY = hd[1] - STAIRS[1] + dzR * Math.tan((RIDGE_EL * Math.PI) / 180), sxL = s0[0] - STAIRS[0];
    const layers: { z: number; crest: (x: number) => number; g: [string, string]; d: [string, string]; rim: boolean }[] = [
      { z: H.ridgeZ - 160, crest: (x) => H.seaY + 4 + 12 * Math.exp(-(((x - sxL - 170) / 160) ** 2)) + 1.5 * Math.sin(x * 0.02), g: ["#f8c8b0", "#eab0b0"], d: ["#a8b0ec", "#8c94dc"], rim: false },
      { z: H.ridgeZ + 2, crest: (x) => ridgeCrest(x, sxL, crestY), g: ["#f2b496", "#b8809c"], d: ["#9098dc", "#5c64b4"], rim: true },
    ];
    for (const Ly of layers) {
      const xs: number[] = []; for (let x = sxL - 560; x <= sxL + 660; x += 4) xs.push(x);
      const pos: number[] = [], cg: number[] = [], cd: number[] = [], at: number[] = [], idx: number[] = [];
      const cG0 = untone(Ly.g[0]), cG1 = untone(Ly.g[1]), cD0 = untone(Ly.d[0]), cD1 = untone(Ly.d[1]);
      for (const x of xs) {
        const top = Ly.crest(x), bot = H.seaY - 1;
        for (const [v, k] of [[bot, 0], [bot + (top - bot) * 0.7, 0.75], [top - 0.3, 0.93], [top, 1]] as [number, number][]) {
          pos.push(x, v, Ly.z);
          const a = cG0.clone().lerp(cG1, k), b = cD0.clone().lerp(cD1, k);
          cg.push(a.r, a.g, a.b); cd.push(b.r, b.g, b.b); at.push(k);
        }
      }
      for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < 3; j++) { const a = i * 4 + j, b = a + 1, c = a + 4, d = c + 1; idx.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cg, 3));
      g.setAttribute("cD", new THREE.Float32BufferAttribute(cd, 3)); g.setAttribute("aT", new THREE.Float32BufferAttribute(at, 1)); g.setIndex(idx);
      const m = new THREE.ShaderMaterial({ uniforms: { uDusk: { value: 0 }, uSun: { value: new THREE.Vector3() }, uRim: { value: untone("#ffd890") }, uRimK: { value: 0 } }, vertexShader: RIDGE_VS, fragmentShader: RIDGE_FS, vertexColors: true, fog: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(g, m); mesh.layers.set(NOINK); mesh.frustumCulled = false; R.add(mesh); this.ridgeMats.push([m, Ly.rim]);
    }
    // ---- THE SUN DISC (camera-facing, depth-tested: the near ridge occludes it as it sinks) ----
    this.sunMat = new THREE.MeshBasicMaterial({ map: sunDiscTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunMat); this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; R.add(this.sun);
  }
  update(_id: number, t: number, _f: number, cam?: THREE.Camera) {
    const D = dusk(t), s = sunDiscPt(t), dip = sunDipAt(t).k;
    // THE SUN DISC: on sunDiscPt, facing the lens, SUN_R_DEG wide; warmer as it sinks; hidden once fully down
    const lp = this.tmp.set(s[0] - STAIRS[0], s[1] - STAIRS[1], s[2] - STAIRS[2]);
    this.sun.position.copy(lp);
    if (cam) {
      this.cp.copy(cam.position).sub(this.root.position);
      this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(this.cp.distanceTo(lp) * Math.tan((SUN_R_DEG * Math.PI) / 180));
    }
    this.sun.visible = dip < 0.999;
    this.sunMat.color.set("#ffffff").lerp(new THREE.Color("#ffc890"), Math.max(dip, D * 0.6));
    // THE SEA
    const u = this.seaMat.uniforms;
    untone(new THREE.Color("#3f9ad0").lerp(new THREE.Color("#4a6ad0"), D), u.uNear.value);
    untone(new THREE.Color("#f4c8a8").lerp(new THREE.Color("#b8b0ec"), D), u.uFar.value);
    untone(new THREE.Color("#c8ecff").lerp(new THREE.Color("#b0c4ff"), D), u.uHi.value);
    untone(new THREE.Color("#fff0c0").lerp(new THREE.Color("#ffc8c0"), D), u.uGlit.value);
    (u.uSun.value as THREE.Vector3).set(s[0], s[1], s[2]);
    u.uGlitK.value = 0.9 * (1 - dip) + 0.1 * (1 - D);
    // THE RIDGE: dusk blend + the crest rim (brightest as the sun touches the crest, gone at dusk)
    for (const [m, rim] of this.ridgeMats) {
      m.uniforms.uDusk.value = D; (m.uniforms.uSun.value as THREE.Vector3).set(s[0], s[1], s[2]);
      m.uniforms.uRimK.value = rim ? (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, dip * 1.15))) * (1 - D * 0.9) : 0;
    }
    // THE TOWN WINDOWS: dim blue glass by day -> warm lit at dusk
    this.winMat.color.set("#5a6a90").lerp(new THREE.Color(P.litWin), D).multiplyScalar(1 + 0.4 * D);
    // THE LANTERNS: pale glass OFF -> warm glowing ON (pop + settle)
    this.lamps.forEach((m, i) => { const k = lanternOn(t, i); m.color.set(P.lanternOff).lerp(new THREE.Color("#ffb848"), Math.min(1, k)).multiplyScalar(1 + 0.35 * k); });
  }
}
