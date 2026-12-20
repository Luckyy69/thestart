// OWNER: agent a (sets). THE SEASIDE BOARDWALK (local to BEACH; every shot): a golden-hour boardwalk over the sand, lit by the world rig +
// lightfx (see sets_layout BEACHD). A NEW LOCATION: not the Happytears yard, not a street, not an interior: ONE deck, ONE kiosk, ONE sea.
//   THE DECK      ONE wide plane of warm painted planks running along x (soft seams, staggered butt joints, round nail dots, soft grain; a canvas
//                 texture, so the ink pass draws only the deck's edge, never a stripe per plank), from BOARD_Z0 (a soft ROUNDED sea-side nosing +
//                 a solid fascia down to the sand: NO railing, NO posts, nothing stick-shaped) back past every camera (BOARD_Z1).
//   THE SAND      pale warm sand (a soft height field: low round dunes) from under the deck down to the waterline (SEA_Z), sloping into the sea
//                 so the waterline is one clean line; a darker wet band at the water; fine speckle texture.
//   THE SEA       a self-lit painted shader: turquoise shallows -> teal -> a hazy horizon; rows of soft ROUND scalloped foam crests rolling in
//                 + a lacy round foam edge at the waterline (loop-safe cyc phase); THE SUN PATH: a warm glow column + twinkling round glints
//                 under the disc (follows sunDiscPt(t), swells at the dip); dusk: lilac-peach water + a rosy path.
//   THE KIOSK     a ROUND ice-cream hut (KIOSK_C, KIOSK_R): a cream drum with pastel panels, a mint skirt + drawn round scoop shapes (no text),
//                 a round serving window facing +z (a warm lit inside with round jars: never a black hole) in a round frame + a round counter
//                 lip, a striped pink cone AWNING with a SCALLOPED valance (real geometry: the ink pass draws the scallops), a pink striped
//                 dome roof + a round finial.
//   THE LANTERNS  LANTERN_N round glass globes hung from the valance's front scallops on short round caps (no wires): pale glass OFF ->
//                 warm glowing ON (lanternOn(t, i): the quick chain 394-407; off 766-778 for THE LOOP).
//   THE UMBRELLAS round striped dome canopies (8 gores, scalloped rim, a round finial) far out on the sand; short white poles planted in round
//                 sand mounds, far behind everyone (never near a hip line).
//   BEYOND        painted cumulus sprites (warm gold crowns, lilac bellies; never in the watermark corner), seagull "m" puffs (soft round
//                 wings, loop-safe glide + flap), far hazy round headlands on the horizon (away from the sun), THE SUN DISC (sunDiscPt(t),
//                 camera-facing, depth-tested: the SEA PLANE hides its lower half as it touches the horizon at the turn 394-412; up 768-788).
// THE CROWD is sets_cn_crowd.ts (also agent a); the beach balls are props'; BEAN + PAL cast's; puffs + rings fx's; glows + pools lightfx's.
import * as THREE from "three";
import { BEACH, CN_PAL, LANTERN_N, UMBRELLAS, dusk, lanternOn, sunDiscPt, sunDipAt, cyc, cycSin } from "./story";
import { BEACHD, inWatermarkOf } from "./sets_layout";
import { hm, um, vn } from "./sets_mat";
import { Bat, TRS } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { ctex, rng, jit, cloudHD } from "../bridge/paint";
import { untone } from "../bridge/shade";

const H = BEACHD, P = CN_PAL;
const col = (h: string) => new THREE.Color(h);
const TAU = Math.PI * 2;
/** the sun disc's angular radius (deg) */
const SUN_R_DEG = 2.3;

// ============================================================================ textures
/** THE SUN DISC: a hot pale core, a buttery body, a crisp warm-orange rim (a readable cartoon sun at phone size) */
const sunDiscTex = () => ctex("cnSunDisc2", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,248,1)"); gr.addColorStop(0.5, "rgba(255,250,222,1)"); gr.addColorStop(0.8, "rgba(255,226,150,1)");
  gr.addColorStop(0.9, "rgba(255,184,92,1)"); gr.addColorStop(0.955, "rgba(255,150,64,1)"); gr.addColorStop(0.985, "rgba(255,150,64,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** THE DECK: 3.6 m (x) by 2.4 m (z) = 8 planks of 0.3 m; soft seams, staggered butt joints + nail dots, low-contrast grain */
const DECK_TX = 3.6, DECK_TZ = 2.4;
const deckTex = () => ctex("cnDeck", 1536, 1024, (g) => {
  const r = rng(77), W = 1536, Hh = 1024, ph = Hh / 8, ppm = W / DECK_TX;
  const tones = ["#e2ab70", "#d8a066", "#e8b47a", "#d29a60", "#deaa6e"];
  for (let i = 0; i < 8; i++) {
    const y0 = i * ph;
    const j0 = (0.15 + 0.7 * r()) * W, cuts = [0, j0, W];
    for (let k = 0; k < 2; k++) {
      const x0 = cuts[k], x1 = cuts[k + 1], base = jit(r, tones[(i + k * 2) % tones.length], 0.05, 3, 0.08);
      g.fillStyle = base; g.fillRect(x0, y0, x1 - x0, ph);
      const gr = g.createLinearGradient(0, y0, 0, y0 + ph);
      gr.addColorStop(0, "rgba(255,236,200,0.35)"); gr.addColorStop(0.18, "rgba(255,236,200,0.0)"); gr.addColorStop(0.75, "rgba(120,60,20,0.0)"); gr.addColorStop(1, "rgba(120,60,20,0.16)");
      g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, ph);
      for (let s = 0; s < 7; s++) {
        const yy = y0 + 10 + r() * (ph - 20), a = 0.05 + 0.06 * r();
        g.strokeStyle = r() < 0.5 ? `rgba(150,84,34,${a})` : `rgba(255,232,190,${a})`; g.lineWidth = 2 + 3 * r();
        g.beginPath(); g.moveTo(x0 + 10, yy);
        for (let x = x0 + 10; x < x1 - 10; x += 60) g.lineTo(x, yy + 3 * Math.sin(x * 0.01 + s));
        g.stroke();
      }
      if (r() < 0.35) { const kx = x0 + 60 + r() * Math.max(10, x1 - x0 - 120), ky = y0 + ph * (0.35 + 0.3 * r()); g.strokeStyle = "rgba(150,84,34,0.18)"; g.lineWidth = 3; g.beginPath(); g.ellipse(kx, ky, 16, 7, 0, 0, TAU); g.stroke(); }
      for (const nx of [x0 + 0.07 * ppm, x1 - 0.07 * ppm]) if (nx > 4 && nx < W - 4) for (const ny of [y0 + ph * 0.3, y0 + ph * 0.7]) {
        g.fillStyle = "rgba(110,64,34,0.55)"; g.beginPath(); g.arc(nx, ny, 4.2, 0, TAU); g.fill();
        g.fillStyle = "rgba(255,240,210,0.5)"; g.beginPath(); g.arc(nx - 1.2, ny - 1.2, 1.6, 0, TAU); g.fill();
      }
      if (k === 1) { g.fillStyle = "rgba(110,60,30,0.55)"; g.fillRect(x0 - 2, y0, 4, ph); }
    }
    const sg = g.createLinearGradient(0, y0 - 5, 0, y0 + 5);
    sg.addColorStop(0, "rgba(120,64,30,0)"); sg.addColorStop(0.5, "rgba(120,64,30,0.62)"); sg.addColorStop(1, "rgba(120,64,30,0)");
    g.fillStyle = sg; g.fillRect(0, y0 - 5, W, 10);
    if (i === 0) { g.save(); g.translate(0, Hh); g.fillStyle = sg; g.fillRect(0, -5, W, 10); g.restore(); }
  }
});
/** THE SAND: fine warm speckles + a few soft round dimples (tiles at 3 m) */
const sandTex = () => ctex("cnSand", 512, 512, (g) => {
  const r = rng(31);
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512, rr = 20 + 40 * r(); const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, "rgba(210,170,110,0.18)"); gr.addColorStop(1, "rgba(210,170,110,0)"); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 2600; i++) { const x = r() * 512, y = r() * 512, d = r(); g.fillStyle = d < 0.5 ? `rgba(180,130,80,${0.18 + 0.2 * r()})` : `rgba(255,255,245,${0.25 + 0.3 * r()})`; g.beginPath(); g.arc(x, y, 0.8 + 1.2 * r(), 0, TAU); g.fill(); }
});
/** THE KIOSK drum (u 0..1 around; the window at u .5 = +z): cream with soft pastel panels, a mint skirt with round dots, two drawn round
 *  ice-cream scoops either side of the window (pure shapes, NO letters), a pink trim band under the awning */
const drumTex = () => ctex("cnDrum", 2048, 1024, (g) => {
  const W = 2048, Hh = 1024;
  g.fillStyle = P.kiosk; g.fillRect(0, 0, W, Hh);
  for (let i = 0; i < 16; i += 2) { g.fillStyle = "rgba(255,190,200,0.3)"; g.fillRect((i / 16) * W, 0, W / 16, Hh); }
  for (let i = 0; i <= 16; i++) { g.fillStyle = "rgba(200,150,120,0.3)"; g.fillRect((i / 16) * W - 2, 120, 4, Hh - 330); }
  g.fillStyle = "#ff8aa0"; g.fillRect(0, 0, W, 70); g.fillStyle = "#ffffff"; for (let x = 0; x < W; x += 64) { g.beginPath(); g.arc(x + 32, 70, 18, 0, Math.PI); g.fill(); }
  g.fillStyle = "#7ad8c4"; g.fillRect(0, Hh - 210, W, 210);
  g.fillStyle = "#5ec0ac"; g.fillRect(0, Hh - 210, W, 14);
  g.fillStyle = "rgba(255,255,255,0.75)"; for (let x = 0; x < W; x += 96) for (const yy of [Hh - 140, Hh - 70]) { g.beginPath(); g.arc(x + (yy > Hh - 100 ? 48 : 0) + 24, yy, 12, 0, TAU); g.fill(); }
  const scoop = (cx: number, cy: number, c1: string, c2: string) => {
    g.lineWidth = 10; g.strokeStyle = "#5a2a2a"; g.lineJoin = "round";
    g.fillStyle = "#f0b060"; g.beginPath(); g.moveTo(cx - 70, cy); g.lineTo(cx, cy + 190); g.lineTo(cx + 70, cy); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = "rgba(160,90,30,0.6)"; g.lineWidth = 6; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(cx - 50 + 40 * k, cy + 10); g.lineTo(cx + 10 + 40 * k, cy + 120); g.stroke(); }
    g.lineWidth = 10; g.strokeStyle = "#5a2a2a";
    g.fillStyle = c2; g.beginPath(); g.arc(cx, cy - 40, 72, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = c1; g.beginPath(); g.arc(cx, cy - 135, 60, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(cx - 22, cy - 158, 16, 0, TAU); g.arc(cx - 28, cy - 62, 18, 0, TAU); g.fill();
    g.fillStyle = "#ff4a6a"; g.strokeStyle = "#5a2a2a"; g.beginPath(); g.arc(cx + 8, cy - 196, 16, 0, TAU); g.fill(); g.stroke();
  };
  scoop(0.3 * W, 540, "#ff9ab8", "#fff0c8"); scoop(0.7 * W, 540, "#b8f0d8", "#ffb0c8");
});
/** the warm lit inside seen through the round window: an amber glow, a shelf line, a row of round jars (no text) */
const windowTex = () => ctex("cnWin", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 110, 10, 128, 128, 140);
  gr.addColorStop(0, "#fff0c0"); gr.addColorStop(0.55, "#ffc27a"); gr.addColorStop(1, "#e0885a");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(170,90,50,0.55)"; g.fillRect(0, 150, 256, 10);
  const jc = ["#ff9ab8", "#b8f0d8", "#fff0a8", "#c8b0ff", "#ffc090"];
  for (let i = 0; i < 6; i++) { const x = 40 + i * 35; g.fillStyle = jc[i % 5]; g.strokeStyle = "rgba(120,60,40,0.7)"; g.lineWidth = 3; g.beginPath(); g.arc(x, 132, 14, 0, TAU); g.fill(); g.stroke(); }
  for (let i = 0; i < 4; i++) { const x = 70 + i * 40; g.fillStyle = "rgba(255,250,230,0.8)"; g.beginPath(); g.arc(x, 90, 9, 0, TAU); g.fill(); }
});
/** a soft round gull "m": two plump rounded wings, a little round body dot (white, a soft ink outline) */
const gullTex = () => ctex("cnGull2", 256, 128, (g) => {
  g.lineCap = "round"; g.lineJoin = "round";
  const path = () => { g.beginPath(); g.moveTo(26, 86); g.quadraticCurveTo(72, 18, 128, 74); g.quadraticCurveTo(184, 18, 230, 86); };
  g.strokeStyle = "rgba(60,40,60,0.9)"; g.lineWidth = 30; path(); g.stroke();
  g.strokeStyle = "#fffaf4"; g.lineWidth = 19; path(); g.stroke();
  g.fillStyle = "#fffaf4"; g.strokeStyle = "rgba(60,40,60,0.9)"; g.lineWidth = 5; g.beginPath(); g.ellipse(128, 80, 14, 11, 0, 0, TAU); g.fill(); g.stroke();
});
/** a far hazy headland silhouette (soft round hills, a gentle vertical fade into the sea haze) */
const headTex = () => ctex("cnHead", 1024, 256, (g) => {
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(0, 256);
  const bumps = [[0, 230], [120, 150], [300, 80], [470, 120], [640, 60], [820, 130], [1024, 230]];
  for (let i = 1; i < bumps.length; i++) { const [x, y] = bumps[i], [px, py] = bumps[i - 1]; g.bezierCurveTo(px + (x - px) * 0.3, Math.min(py, y) - 45, px + (x - px) * 0.7, Math.min(py, y) - 45, x, y); }
  g.lineTo(1024, 256); g.closePath(); g.fill();
  g.globalCompositeOperation = "destination-in";
  const m = g.createLinearGradient(0, 0, 0, 256); m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(0.8, "rgba(0,0,0,0.85)"); m.addColorStop(1, "rgba(0,0,0,0.5)");
  g.fillStyle = m; g.fillRect(0, 0, 1024, 256);
  const s = g.createLinearGradient(0, 0, 1024, 0); s.addColorStop(0, "rgba(0,0,0,0)"); s.addColorStop(0.12, "rgba(0,0,0,1)"); s.addColorStop(0.88, "rgba(0,0,0,1)"); s.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = s; g.fillRect(0, 0, 1024, 256);
  g.globalCompositeOperation = "source-over";
});

// ============================================================================ geometry (built round the y axis at the origin)
/** a striped DOME canopy (a sphere cap, `gores` alternating colours) with a SCALLOPED rim (each gore ends in a round lobe) */
const canopyGeo = (r: number, hK: number, gores: number, cA: THREE.Color, cB: THREE.Color, lobe = 0.13) => {
  const seg = gores * 8, rings = 10, pos: number[] = [], cl: number[] = [], idx: number[] = [], phiMax = 1.25;
  for (let j = 0; j <= rings; j++) for (let i = 0; i <= seg; i++) {
    const th = (i / seg) * TAU, gi = Math.floor((i / seg) * gores - 1e-6), u = ((i / seg) * gores) % 1;
    const sc = j === rings ? 1 + lobe * Math.sqrt(Math.max(0, 1 - Math.pow(2 * u - 1, 2))) : 1;
    const phi = (j / rings) * phiMax * sc;
    pos.push(Math.sin(phi) * Math.cos(th) * r, (Math.cos(phi) - Math.cos(phiMax)) * r * hK, Math.sin(phi) * Math.sin(th) * r);
    const c = gi % 2 ? cB : cA; cl.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + 1, c = a + seg + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g.toNonIndexed();
};
/** the cap height of canopyGeo above its rim */
const capH = (r: number, hK: number) => (1 - Math.cos(1.25)) * r * hK;
/** the kiosk's scalloped VALANCE: a vertical band (radius R, from y0 down to y1) whose bottom edge is a row of round lobes (n), striped per lobe */
const valanceGeo = (R: number, y0: number, y1: number, lobeD: number, n: number, cA: THREE.Color, cB: THREE.Color) => {
  const per = 12, seg = n * per, pos: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const th = (i / seg) * TAU + Math.PI / n, u = (i % per) / per, li = Math.floor(i / per) % n;
    const lob = Math.sqrt(Math.max(0, 1 - Math.pow(2 * u - 1, 2)));
    const yb = y1 - lobeD * lob, x = Math.sin(th) * R, z = Math.cos(th) * R, c = li % 2 ? cB : cA;
    pos.push(x, y0, z, x, yb, z); cl.push(c.r, c.g, c.b, c.r, c.g, c.b);
  }
  for (let i = 0; i < seg; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, b, c, c, b, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g.toNonIndexed();
};
/** a striped cone frustum (the awning roof): from (r0, y0) out + down to (r1, y1), n stripe pairs */
const awningGeo = (r0: number, y0: number, r1: number, y1: number, n: number, cA: THREE.Color, cB: THREE.Color) => {
  const per = 6, seg = n * per, rows = 4, pos: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let j = 0; j <= rows; j++) {
    const v = j / rows, rr = r0 + (r1 - r0) * v, yy = y0 + (y1 - y0) * v + 0.03 * Math.sin(Math.PI * v);
    for (let i = 0; i <= seg; i++) { const th = (i / seg) * TAU + Math.PI / n, c = Math.floor(i / per) % 2 ? cB : cA; pos.push(Math.sin(th) * rr, yy, Math.cos(th) * rr); cl.push(c.r, c.g, c.b); }
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + 1, c = a + seg + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g.toNonIndexed();
};

// ============================================================================ THE SEA (a self-lit painted shader)
const SEA_VS = /* glsl */ `
varying vec3 vW; varying float vFogDepth;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
const SEA_FS = /* glsl */ `
uniform vec3 uShallow; uniform vec3 uMid; uniform vec3 uDeep; uniform vec3 uFar; uniform vec3 uFoam; uniform vec3 uPath; uniform vec3 uGlint;
uniform vec2 uSunXZ; uniform float uPh; uniform float uPh2; uniform float uShoreZ; uniform float uPathK; uniform float uGlintK;
uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
varying vec3 vW; varying float vFogDepth;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float semi(float u){ float s = 2.0 * u - 1.0; return sqrt(max(0.0, 1.0 - s * s)); }
void main(){
  vec2 d2 = vW.xz - cameraPosition.xz; float dist = length(d2);
  float off = uShoreZ - vW.z;                                              // metres out from the waterline
  vec3 c = mix(uShallow, uMid, smoothstep(0.0, 9.0, off));
  c = mix(c, uDeep, smoothstep(10.0, 60.0, off));
  c = mix(c, uFar, smoothstep(60.0, 420.0, dist));
  float sw = sin(vW.z * 0.9 + uPh * 6.2832 + sin(vW.x * 0.08) * 1.5);
  c *= 1.0 + 0.035 * sw * (1.0 - smoothstep(30.0, 120.0, dist));
  // ROUND foam crests: rows parallel to the shore rolling in (loop-safe uPh), each a run of round scallops, broken into segments
  float foam = 0.0;
  if (off > 1.2 && off < 32.0) {
    float sp = 4.2, v = off / sp + uPh, row = floor(v), fv = fract(v) * sp;
    float lw = 1.1, u = fract((vW.x + row * 0.37) / lw), sc = semi(u);
    float seg = smoothstep(0.35, 0.6, 0.5 + 0.5 * sin(vW.x * 0.11 + row * 2.3) + 0.25 * sin(vW.x * 0.29 + row));
    float h = 0.22 + 0.5 * sc;
    float band = smoothstep(0.0, 0.08, fv) * (1.0 - smoothstep(h - 0.08, h + 0.02, fv));
    float fade = smoothstep(1.2, 3.0, off) * (1.0 - smoothstep(18.0, 32.0, off));
    foam = band * seg * fade;
  }
  // the lacy foam edge at the waterline: round scallops sliding in + out
  float sh = off - (0.3 + 0.25 * sin(uPh2 * 6.2832));
  float lace = 0.25 + 0.35 * semi(fract(vW.x / 0.75));
  foam = max(foam, 1.0 - smoothstep(lace - 0.06, lace + 0.03, sh));
  foam = max(foam, 0.5 * (1.0 - smoothstep(0.0, 0.07, abs(sh - lace - 0.38))));
  c = mix(c, uFoam, clamp(foam, 0.0, 1.0) * (1.0 - smoothstep(70.0, 160.0, dist)));
  float fk = smoothstep(fogNear, fogFar, vFogDepth) * 0.8;
  c = mix(c, fogColor, fk);
  // THE SUN PATH: a warm column under the disc + twinkling round glints (widens toward the lens)
  vec2 dir = d2 / max(dist, 1e-3);
  float along = dot(dir, uSunXZ), lat = abs(dir.x * uSunXZ.y - dir.y * uSunXZ.x) * dist;
  float wid = 1.2 + dist * 0.055;
  float path = exp(-pow(lat / wid, 2.0)) * step(0.0, along) * smoothstep(6.0, 40.0, dist);
  c += uPath * path * uPathK;
  float cs = 0.4 + dist * 0.013; vec2 cell = floor(vW.xz / cs); vec2 fr = fract(vW.xz / cs) - 0.5;
  float hsh = hash(cell), tw = 0.5 + 0.5 * sin(6.2832 * (uPh * 3.0 + hsh * 7.0));
  float g = step(0.7, hsh) * smoothstep(0.22, 0.0, length(fr * vec2(1.0, 2.2))) * tw;
  float gm = exp(-pow(lat / (wid * 1.5), 2.0)) * step(0.0, along) * smoothstep(8.0, 30.0, dist);
  c += uGlint * g * gm * uGlintK;
  gl_FragColor = vec4(c, 1.0);
}`;

// ============================================================================ the shell
type Cloud = { m: THREE.Mesh; mat: THREE.MeshBasicMaterial; w: number };
export class BeachShell {
  root = new THREE.Group();
  private lanterns: THREE.MeshLambertMaterial[] = [];
  private lanternMesh: THREE.Mesh[] = [];
  private gulls: { m: THREE.Mesh; x: number; y: number; z: number; ph: number }[] = [];
  private clouds: Cloud[] = [];
  private heads: THREE.MeshBasicMaterial[] = [];
  private seaMat: THREE.ShaderMaterial;
  private winMat: THREE.MeshBasicMaterial;
  private sun: THREE.Mesh;
  private sunMat: THREE.MeshBasicMaterial;
  private tmp = new THREE.Vector3();
  private cp = new THREE.Vector3();
  private tmp2 = new THREE.Vector3();
  private SEA = {
    gShallow: untone("#62e2d4"), gMid: untone("#2cc2c8"), gDeep: untone("#1e9cba"), gFar: untone("#7cc2d6"),
    dShallow: untone("#86d4dc"), dMid: untone("#62acd4"), dDeep: untone("#5a88c8"), dFar: untone("#b8aade"),
    foam: untone("#fffbf2"), gPath: untone("#ffc070"), dPath: untone("#ff9a8a"), glint: untone("#fff4d0"),
  };
  constructor() {
    const R = this.root, B = new Bat();
    R.position.set(BEACH[0], BEACH[1], BEACH[2]);
    const M = (k: string) => hm("cn" + k, { color: "#ffffff", vertexColors: true });

    // ---------------- THE DECK (one textured plane) + the rounded sea-side nosing + a solid fascia to the sand
    const dg = new THREE.PlaneGeometry(2 * H.boardHW, H.boardZ1 - H.boardZ0, 1, 1); dg.rotateX(-Math.PI / 2); dg.translate(0, H.boardY, (H.boardZ0 + H.boardZ1) / 2);
    { const p = dg.getAttribute("position") as THREE.BufferAttribute, uv = dg.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / DECK_TX, -(p.getZ(i) - H.boardZ0) / DECK_TZ); }
    const deck = new THREE.Mesh(dg, hm("cnDeckTex", { color: "#ffffff", map: deckTex() })); deck.receiveShadow = true; R.add(deck);
    B.cyl(M("Edge"), 0.075, 0.075, 2 * H.boardHW, 16, TRS(0, H.boardY - 0.055, H.boardZ0 + 0.02, 0, 0, Math.PI / 2), P.plankHi);
    B.box(M("Edge"), -H.boardHW, H.sandY - 0.15, H.boardZ0 - 0.02, H.boardHW, H.boardY - 0.1, H.boardZ0 + 0.3, "#c08250");

    // ---------------- THE SAND: a soft height field sloping into the sea
    const xs: number[] = [], zs: number[] = [];
    for (let x = -150; x <= 150.01; x += x > -30 && x < 30 ? 1 : 6) xs.push(x);
    for (let z = H.boardZ0 + 0.5; z >= H.seaZ - 4.01; z -= 0.5) zs.push(z);
    const sandH = (x: number, z: number) => {
      const dune = 0.07 * vn(x * 0.35, z * 0.5) + 0.05 * vn(x * 0.9 + 3, z * 1.1) - 0.05;
      const toSea = Math.max(0, H.seaZ + 2.2 - z) * 0.045;
      return H.sandY + dune * (1 - Math.min(1, Math.max(0, (H.seaZ + 4 - z) / 2))) - toSea;
    };
    const sg = new THREE.BufferGeometry();
    {
      const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), cl = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), c = new THREE.Color();
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j], y = sandH(x, z), k = j * nx + i, wet = Math.min(1, Math.max(0, (H.seaZ + 3.2 - z) / 2.2));
        c.set(P.sand).lerp(col("#f0d29c"), 0.5 * vn(x * 0.2, z * 0.3)).lerp(col("#d8ae76"), wet * 0.85);
        pos.set([x, y, z], k * 3); uv.set([x / 3, -z / 3], k * 2); cl.set([c.r, c.g, c.b], k * 3);
      }
      const idx: number[] = [];
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, d, b, b, d, e); }
      sg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); sg.setAttribute("color", new THREE.BufferAttribute(cl, 3)); sg.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      sg.setIndex(idx); sg.computeVertexNormals();
    }
    const sand = new THREE.Mesh(sg, hm("cnSandTex", { color: "#ffffff", vertexColors: true, map: sandTex() })); sand.receiveShadow = true; R.add(sand);

    // ---------------- THE KIOSK
    const [kx, , kz] = H.kiosk, kr = H.kioskR, drumTop = 2.3, KM = (y = 0) => TRS(kx, y, kz);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(kr, kr * 1.02, drumTop, 48, 1, true), hm("cnDrumTex", { color: "#ffffff", map: drumTex() }));
    drum.rotation.y = Math.PI; drum.position.set(kx, drumTop / 2, kz); drum.castShadow = true; drum.receiveShadow = true; R.add(drum);
    B.cyl(M("Kiosk"), kr * 1.06, kr * 1.08, 0.12, 48, KM(0.06), "#5ec0ac");
    const wy = 1.28, wr = 0.36, wz = kz + kr;
    this.winMat = new THREE.MeshBasicMaterial({ map: windowTex(), color: "#ffffff" });
    const win = new THREE.Mesh(new THREE.CircleGeometry(wr, 40), this.winMat); win.position.set(kx, wy, wz + 0.012); R.add(win);
    B.torus(M("Kiosk"), wr + 0.02, 0.05, TRS(kx, wy, wz + 0.02), "#ff8aa0", TAU, 12);
    B.cyl(M("Kiosk"), 0.42, 0.42, 0.07, 32, TRS(kx, wy - wr - 0.05, wz - 0.04, 0, 0, 0, [1, 1, 0.45]), "#ffffff");
    const pink = col(P.awningA), wht = col(P.awningB);
    B.add(awningGeo(kr * 0.98, drumTop + 0.06, H.awningR, 2.1, 14, pink, wht), M("Kiosk"), KM());
    B.add(valanceGeo(H.awningR, 2.105, 2.03, 0.075, 20, pink, wht), hm("cnValance", { color: "#ffffff", vertexColors: true, side: THREE.DoubleSide }), KM());
    B.torus(M("Kiosk"), H.awningR, 0.024, TRS(kx, 2.105, kz, 0, Math.PI / 2), "#ffffff", TAU, 8);
    B.add(canopyGeo(kr * 0.97, 0.62, 10, col(P.kioskRoof), col("#ffd0dc"), 0.0), M("Kiosk"), KM(drumTop + 0.04));
    B.sph(M("Kiosk"), TRS(kx, drumTop + 0.04 + capH(kr * 0.97, 0.62) + 0.07, kz, 0, 0, 0, 0.1), 16, "#ffd23a");

    // ---------------- THE UMBRELLAS (striped domes + scalloped rims, short white poles in round sand mounds)
    const UMB = [[P.umbA, "#ffffff"], [P.umbB, "#ff8a3a"], [P.umbC, "#ffffff"], [P.umbD, "#fff4b0"]];
    for (const [x, z, r, c] of UMBRELLAS) {
      // (QA A6) the canopy sits LOW on the sand (a short pole hidden under the rim + the mound): never a thin post at anyone's hip line
      const yb = sandH(x, z), cy = yb + 0.42;
      B.add(canopyGeo(r, 0.55, 8, col(UMB[c][0]), col(UMB[c][1])), M("Umb"), TRS(x, cy, z, x * 0.7));
      B.sph(M("Umb"), TRS(x, cy + capH(r, 0.55) + 0.05, z, 0, 0, 0, 0.07), 10, "#ffffff");
      B.cyl(M("Umb"), 0.04, 0.04, cy - yb, 8, TRS(x, yb + (cy - yb) / 2, z), P.umbW);
      B.sph(M("Mound"), TRS(x, yb - 0.02, z, 0, 0, 0, [0.35, 0.1, 0.35]), 14, P.sand);
    }
    for (const m of B.build(R, true)) m.castShadow = m.material === M("Kiosk");

    // ---------------- THE SEA
    this.seaMat = new THREE.ShaderMaterial({
      uniforms: {
        uShallow: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uDeep: { value: new THREE.Color() }, uFar: { value: new THREE.Color() },
        uFoam: { value: this.SEA.foam.clone() }, uPath: { value: new THREE.Color() }, uGlint: { value: this.SEA.glint.clone() },
        uSunXZ: { value: new THREE.Vector2(0, -1) }, uPh: { value: 0 }, uPh2: { value: 0 }, uShoreZ: { value: H.seaZ }, uPathK: { value: 0.3 }, uGlintK: { value: 1 },
        fogColor: { value: new THREE.Color("#ffc8a0") }, fogNear: { value: 30 }, fogFar: { value: 330 },
      },
      vertexShader: SEA_VS, fragmentShader: SEA_FS, fog: false,
    });
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1200, 1, 1), this.seaMat); sea.rotation.x = -Math.PI / 2; sea.position.set(0, H.seaY, H.seaZ + 2 - 600); R.add(sea);

    // ---------------- THE LANTERNS (own materials: emissive per lanternOn) + round caps
    const capMat = hm("cnCap", { color: "#ffffff" });
    for (let i = 0; i < LANTERN_N; i++) {
      const p = H.lanterns[i], m = new THREE.MeshLambertMaterial({ color: P.lanternOff, emissive: "#000000" });
      const b = new THREE.Mesh(new THREE.SphereGeometry(H.lanternR, 20, 14), m); b.position.set(p[0], p[1], p[2]); R.add(b); this.lanterns.push(m); this.lanternMesh.push(b);
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.036, 0.075, 12), capMat); s.position.set(p[0], p[1] + H.lanternR + 0.03, p[2]); R.add(s);
    }

    // ---------------- BEYOND: clouds, gulls, headlands, the sun
    const gold = { lit: "#fff4e2", mid: "#ffd6bc", shade: "#d8b0d4" };
    const CL: [number, number, number, number, number][] = [
      // [bearing deg (world, atan2(z, x)), elevation deg, distance, width m, seed]
      [236, 13, 300, 95, 1], [252, 21, 320, 80, 2], [283, 16, 300, 105, 3], [300, 9, 280, 80, 4], [316, 19, 300, 90, 5], [338, 12, 280, 85, 6],
      [222, 7.5, 290, 70, 7], [270, 27, 340, 90, 8], [350, 24, 300, 80, 9], [205, 17, 300, 80, 10], [8, 14, 260, 80, 11],
      [290, 4.6, 260, 55, 12], [306, 12.5, 300, 70, 13], [244, 3.8, 270, 52, 14], [326, 5.5, 270, 60, 15], [279, 10.5, 300, 62, 16], [232, 18, 300, 70, 17],
    ];
    for (const [b, e, d, w, s] of CL) {
      const br = (b * Math.PI) / 180, er = (e * Math.PI) / 180, c = new THREE.Vector3(Math.cos(br) * Math.cos(er) * d, 1.3 + Math.sin(er) * d, Math.sin(br) * Math.cos(er) * d + 1);
      const mat = new THREE.MeshBasicMaterial({ map: cloudHD(40 + s, gold), transparent: true, depthWrite: false, fog: false });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), mat); m.position.copy(c); m.layers.set(NOINK); m.renderOrder = -0.5; m.frustumCulled = false;
      R.add(m); this.clouds.push({ m, mat, w });
    }
    const gm = new THREE.MeshBasicMaterial({ map: gullTex(), transparent: true, alphaTest: 0.05, depthWrite: false, side: THREE.DoubleSide, fog: false });
    for (const [x, y, z, ph, s] of [[-7, 6.2, -26, 0, 1], [5.5, 7.6, -34, 0.4, 1.1], [12, 5.4, -24, 0.7, 0.9], [20, 9, -40, 0.2, 1.2]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0 * s, 0.5 * s), gm); m.layers.set(NOINK); m.position.set(x, y, z); m.frustumCulled = false;
      if (inWatermarkOf([1, 2, 3, 4, 5], m.position.clone().add(R.position), 1.0, true)) continue;
      R.add(m); this.gulls.push({ m, x, y, z, ph });
    }
    for (const [x, z, w, h] of [[300, -560, 420, 30], [-520, -520, 360, 22]]) {
      const mat = new THREE.MeshBasicMaterial({ map: headTex(), transparent: true, depthWrite: false, fog: false, color: "#d8b0c8" });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, H.seaY + h / 2 - 3, z); m.layers.set(NOINK); m.renderOrder = -0.4; m.frustumCulled = false;
      R.add(m); this.heads.push(mat);
    }
    this.sunMat = um("cnSun2", { map: sunDiscTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunMat); this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; R.add(this.sun);
  }
  update(_id: number, t: number, f: number, cam?: THREE.Camera) {
    const D = dusk(t), s = sunDiscPt(t), dip = sunDipAt(t).k;
    const lp = this.tmp.set(s[0] - BEACH[0], s[1] - BEACH[1], s[2] - BEACH[2]);
    this.sun.position.copy(lp);
    if (cam) {
      this.cp.copy(cam.position).sub(this.root.position);
      this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(this.cp.distanceTo(lp) * Math.tan((SUN_R_DEG * Math.PI) / 180));
      // clouds: camera-facing; any cloud reaching into the top-left WATERMARK corner of THIS frame fades away (plain sky there)
      for (const c of this.clouds) {
        c.m.quaternion.copy(cam.quaternion);
        const p = this.tmp2.copy(c.m.position).add(this.root.position).project(cam), d = this.cp.distanceTo(c.m.position);
        const pc = cam as THREE.PerspectiveCamera, rv = c.w * 0.5 / (d * Math.tan(((pc.fov ?? 50) * Math.PI) / 360)), rh = rv / (pc.aspect ?? 0.5625);
        const inX = 1 - THREE.MathUtils.smoothstep(p.x - rh * 0.8, -0.3, -0.05), inY = THREE.MathUtils.smoothstep(p.y + rv * 0.35, 0.45, 0.65);
        const hk = f < 61 ? 1 : f < 75 ? 1 - THREE.MathUtils.smoothstep(f, 61, 75) : f >= 767 ? THREE.MathUtils.smoothstep(f, 767, 797) : 0;   // the hook band calm (top 28 %)
        const inHook = hk * THREE.MathUtils.smoothstep(p.y + rv * 0.35, 0.2, 0.4);
        c.m.visible = p.z < 1; c.mat.opacity = (1 - inX * inY) * (1 - inHook);
      }
      for (const g of this.gulls) g.m.quaternion.copy(cam.quaternion);
    }
    this.sunMat.color.set("#ffffff").lerp(col("#ffc890"), Math.max(dip * 0.8, D * 0.5));
    // THE SEA: golden -> dusk palettes, the sun path toward the disc, loop-safe crest phase, the scene's fog
    const S = this.SEA, u = this.seaMat.uniforms;
    (u.uShallow.value as THREE.Color).copy(S.gShallow).lerp(S.dShallow, D); (u.uMid.value as THREE.Color).copy(S.gMid).lerp(S.dMid, D);
    (u.uDeep.value as THREE.Color).copy(S.gDeep).lerp(S.dDeep, D); (u.uFar.value as THREE.Color).copy(S.gFar).lerp(S.dFar, D);
    (u.uPath.value as THREE.Color).copy(S.gPath).lerp(S.dPath, D);
    const sx = lp.x - this.cp.x, sz = lp.z - this.cp.z, sn = Math.hypot(sx, sz) || 1;
    (u.uSunXZ.value as THREE.Vector2).set(sx / sn, sz / sn);
    u.uPathK.value = 0.3 + 0.35 * dip; u.uGlintK.value = 0.9 + 0.5 * dip;
    u.uPh.value = cyc(f, 0.2); u.uPh2.value = cyc(f, 0.12);
    for (let o: THREE.Object3D | null = this.root; o; o = o.parent) if ((o as THREE.Scene).isScene) {
      const fg = (o as THREE.Scene).fog as THREE.Fog | null;
      if (fg) { (u.fogColor.value as THREE.Color).copy(fg.color); u.fogNear.value = fg.near; u.fogFar.value = fg.far; }
      break;
    }
    this.winMat.color.setScalar(1 + 0.3 * D);
    for (const c of this.clouds) c.mat.color.set("#ffffff").lerp(col("#f2c8e2"), 0.7 * D);
    for (const h of this.heads) h.color.set("#d8b0c8").lerp(col("#a89ad0"), D);
    this.lanterns.forEach((m, i) => {
      const k = lanternOn(t, i);
      m.color.set(P.lanternOff).lerp(col("#ffc070"), Math.min(1, k));
      m.emissive.set("#000000").lerp(col(i % 3 === 1 ? "#ff8a40" : "#ffa030"), Math.min(1, k)).multiplyScalar(1.15 + 0.7 * Math.max(0, k - 1));
      this.lanternMesh[i].scale.setScalar(1 + 0.12 * Math.max(0, k - 1));
    });
    for (const G of this.gulls) {
      G.m.position.set(G.x + 0.8 * cycSin(f, 0.12, G.ph), G.y + 0.3 * cycSin(f, 0.24, G.ph), G.z);
      G.m.scale.set(1, 0.85 + 0.25 * cycSin(f, 1, G.ph), 1);
    }
  }
}
