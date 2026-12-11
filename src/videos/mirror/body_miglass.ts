// OWNER: agent b (interior / props). THE GLASS of the bathroom mirror (body.ts holds the contract glassAt):
//   - the MIRROR-CAM face (+z, the camera side): a transparent unlit shader (NOINK, no depth write): a soft STEAM fog round the edges
//     (heavier low + in the corners, mottled, condensation beads, a few clear drip runs, warmed by the vanity bulbs at both sides), the
//     shot-1 lower fog band, THE WIPED PATCH (two open-palm circles 96-108; it only grows, then stays), a faint diagonal SHEEN near the
//     edges (never over the face zone), THE GAP VEIL (soft grey-blue, <= 0.35, never black, feathered under the rail).
//   - the ROOM face (-z, seen only from inside the bathroom, shot 2): an opaque cool silver mirror surface with soft streaks + edge steam.
// Pure functions of (id, t). Equal at frame 0 and 1076 (the fog state at 1076 = the hook's).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { flatMat, srgb } from "./body_mat";
import { MI_PAL } from "./story";

const SN = `float snoise(vec2 p) { return iN(p) * 2.0 - 1.0; }\n`;
const FRAG_FOG = SN + /* glsl */ `
uniform vec2 uSize; uniform float uY0; uniform float uEdge; uniform float uBand; uniform float uWipe; uniform float uVeil; uniform float uSheen;
uniform vec3 uSteam; uniform vec3 uWarm; uniform vec3 uVeilC; uniform float uBreath; uniform float uBWipe; uniform vec3 uLid;
float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * snoise(p); p *= 2.03; a *= 0.5; } return s; }
// the open-palm wipe: two circles sweeping round (k 0..1), an ellipse at face height with a streaky, smeared rim
float wiped(vec2 q, float k) {
  vec2 c = vec2(0.0, 1.24), r = vec2(0.5, 0.64);
  vec2 d = (q - c) / r; float rho = length(d) + 0.07 * snoise(q * 9.0) + 0.03 * snoise(q * 31.0);
  float th = fract(atan(d.x, -d.y) / 6.2831853 + 1.0);
  float s1 = clamp(k * 2.0, 0.0, 1.0), s2 = clamp(k * 2.0 - 1.0, 0.0, 1.0);
  float a1 = smoothstep(s1 + 0.002, s1 - 0.06, th) * (1.0 - smoothstep(0.62, 0.72, rho));
  float a2 = smoothstep(s2 + 0.002, s2 - 0.06, th) * (1.0 - smoothstep(0.92, 1.0, rho));
  float full = step(0.999, k) * (1.0 - smoothstep(0.92, 1.0, rho));
  // a few smeared finger streaks along the rim
  float streak = (1.0 - smoothstep(0.0, 0.05, abs(rho - 1.0 + 0.04 * sin(th * 40.0)))) * 0.35 * step(0.5, k);
  return clamp(max(max(a1, a2), full), 0.0, 1.0) * (1.0 - 0.3 * streak);
}
// (QA B9) THE BREATH FOG: the patch his breath left on the glass while he squinted nose-to-glass (it forms 78-94 in front of his chin, so the
// hook's face stays clear); his palm wipes it in two circles (k 0..1, only grows), leaving a smeared rim + drips: the wipe READS as a wipe
const vec2 BC = vec2(-0.07, 1.06); const vec2 BR = vec2(0.22, 0.125);
float breath(vec2 q, float amt, float k) {
  vec2 d = (q - BC) / BR; float rho = length(d) + 0.12 * snoise(q * 14.0) + 0.05 * snoise(q * 41.0);
  float m = 1.0 - smoothstep(0.82, 1.0, rho);
  float th = fract(atan(d.x, -d.y) / 6.2831853 + 1.0);
  float s1 = clamp(k * 2.0, 0.0, 1.0), s2 = clamp(k * 2.0 - 1.0, 0.0, 1.0);
  float w1 = smoothstep(s1 + 0.002, s1 - 0.08, th) * (1.0 - smoothstep(0.5, 0.6, rho));
  float w2 = smoothstep(s2 + 0.002, s2 - 0.08, th) * (1.0 - smoothstep(0.74, 0.84, rho));
  float w = max(max(w1, w2), step(0.999, k) * (1.0 - smoothstep(0.74, 0.84, rho)));
  // drips: a few clear runs hanging down from the patch's lower edge
  float col = floor(q.x / 0.035), hx = fract(sin(col * 91.7) * 4375.85);
  float xin = abs(fract(q.x / 0.035) - 0.5) * 0.035;
  float yb = BC.y - BR.y * (0.75 + 0.55 * hx), dy = yb - q.y;
  float dl = 0.06 + 0.07 * fract(hx * 7.3);
  float run = step(0.6, hx) * (1.0 - smoothstep(0.0025, 0.0045 + 0.004 * smoothstep(dl - 0.02, dl, dy), xin)) * step(0.0, dy) * step(dy, dl) * step(abs(q.x - BC.x), BR.x * 0.75);
  float drip = run * smoothstep(0.3, 1.0, amt) * 0.4;
  return amt * (m * (0.78 + 0.22 * snoise(q * 6.0)) * (1.0 - 0.9 * w)) + drip;
}
void main() {
  vec2 q = vec2((vUv.x - 0.5) * uSize.x, uY0 + vUv.y * uSize.y);
  float dx = uSize.x * 0.5 - abs(q.x), dyB = q.y - uY0, dyT = uY0 + uSize.y - q.y;
  float n = fbm(q * vec2(4.5, 3.2)) * 0.5 + 0.5;
  // edge fog: sides, bottom (heavier), corners
  float e = max(1.0 - smoothstep(0.0, 0.13 + 0.07 * n, dx), 1.0 - smoothstep(0.0, 0.2 + 0.08 * n, dyB));
  e = max(e, (1.0 - smoothstep(0.0, 0.1, dyT)) * 0.6);
  e = max(e, (1.0 - smoothstep(0.0, 0.3, dx)) * (1.0 - smoothstep(0.0, 0.45, dyB)));
  e *= 0.6 + 0.5 * n;
  // the shot-1 lower band (rising steam, thick at the floor up to the hips)
  float band = (1.0 - smoothstep(0.1 + 0.1 * n, 0.44 + 0.12 * n, q.y)) * (0.6 + 0.4 * n) * 0.55;
  float fog = clamp(max(e * uEdge, band * uBand), 0.0, 1.0);
  // drip runs: thin clear vertical lines (seeded columns) through the fog
  float col = floor(q.x / 0.045), hx = h21(vec2(col, 3.1));
  float xin = abs(fract(q.x / 0.045) - 0.5) * 0.045;
  float runTop = 0.25 + 0.55 * h21(vec2(col, 7.7));
  float run = step(0.72, hx) * step(0.36, abs(q.x)) * (1.0 - smoothstep(0.0025, 0.0045, xin)) * (1.0 - smoothstep(runTop - 0.04, runTop, q.y));
  fog *= 1.0 - 0.85 * run;
  // the wiped patch (only grows)
  fog *= 1.0 - wiped(q, uWipe);
  // condensation beads where it's foggy
  vec2 cell = floor(q / 0.022), fc = fract(q / 0.022) - 0.5;
  vec2 jo = vec2(h21(cell), h21(cell + 17.0)) - 0.5;
  float br = 0.12 + 0.18 * h21(cell + 5.0);
  float bead = (1.0 - smoothstep(br - 0.06, br, length(fc - jo * 0.5))) * step(0.55, h21(cell + 9.0));
  float bfog = clamp(breath(q, uBreath, uBWipe), 0.0, 1.0);
  fog = max(fog, bfog * 0.95);
  float a = fog * 0.58, bk = bead * smoothstep(0.35, 0.7, fog);
  vec3 c = mix(uSteam, uWarm, (1.0 - smoothstep(0.0, 0.32, dx)) * 0.55);
  c = mix(c, vec3(1.0), bk * 0.5);
  a += bk * 0.08;
  // THE GAP veil under the fog (feathered at the rail). (QA B11) a DELIBERATE "vision off" blink-cut, not a render dip: a hard 3-frame step
  // (story gazeAt) shaped like two soft LIDS closing over the view (uLid = the view centre y + its half height on the glass): the lid bands
  // carry the full veil with a crisp darker rim, the middle (his blank eyes) a lighter one. Never black (<= 0.35 everywhere).
  float lx = q.x / (uLid.z * 0.62), ly = (q.y - uLid.y) / uLid.z;
  float eT = 0.5 + 0.26 * lx * lx, eB = -0.62 - 0.22 * lx * lx;
  float lidIn = max(smoothstep(eT - 0.012, eT + 0.012, ly), smoothstep(-eB - 0.012, -eB + 0.012, -ly));
  float rim = max(1.0 - smoothstep(0.0, 0.03, abs(ly - eT)), 1.0 - smoothstep(0.0, 0.03, abs(ly - eB)));
  float vk = uVeil * mix(0.55, 1.0, max(lidIn, rim)) * (0.8 + 0.2 * smoothstep(0.0, 0.08, min(dx, min(dyB, dyT))));
  float A = a + vk * (1.0 - a);
  vec3 vc = uVeilC * (1.0 - 0.45 * rim * step(0.001, uVeil));
  vec3 C = (c * a + vc * vk * (1.0 - a)) / max(A, 1e-4);
  // the sheen: two soft diagonal streaks near the corners, never over the face zone
  float sz = smoothstep(0.22, 0.42, abs(q.x));
  float d1 = (q.x * 0.6 + q.y * 0.8) - (0.38 * 0.6 + 1.95 * 0.8), d2 = (q.x * 0.6 + q.y * 0.8) - (-0.42 * 0.6 + 0.45 * 0.8);
  float sh = (exp(-d1 * d1 / 0.0016) + 0.6 * exp(-(d1 - 0.09) * (d1 - 0.09) / 0.0004) + exp(-d2 * d2 / 0.0016)) * sz * uSheen;
  A = clamp(A + sh * 0.12, 0.0, 1.0);
  C = mix(C, vec3(1.0), clamp(sh * 0.12 / max(A, 1e-4), 0.0, 1.0));
  gl_FragColor = vec4(s2l(C), A);
  #include <colorspace_fragment>
}`;

const FRAG_ROOM = SN + /* glsl */ `
uniform vec2 uSize; uniform float uY0; uniform vec3 uA; uniform vec3 uB; uniform vec3 uSteam;
void main() {
  vec2 q = vec2((vUv.x - 0.5) * uSize.x, uY0 + vUv.y * uSize.y);
  vec3 c = mix(uB, uA, smoothstep(0.0, 2.2, q.y));
  float d = q.x * 0.6 + q.y * 0.8;
  c += vec3(0.16) * (smoothstep(0.08, 0.0, abs(fract(d * 1.4) - 0.5)) * 0.6 + smoothstep(0.03, 0.0, abs(fract(d * 1.4 + 0.18) - 0.5)) * 0.4);
  float dx = uSize.x * 0.5 - abs(q.x), dyB = q.y - uY0;
  float e = max(1.0 - smoothstep(0.0, 0.18, dx), 1.0 - smoothstep(0.0, 0.3, dyB)) * (0.7 + 0.3 * snoise(q * 5.0));
  c = mix(c, uSteam, clamp(e, 0.0, 1.0) * 0.55);
  gl_FragColor = vec4(s2l(c), 1.0);
  #include <colorspace_fragment>
}`;

export class Glass {
  root = new THREE.Group();
  private cam: THREE.Mesh; private room: THREE.Mesh; private U: Record<string, THREE.IUniform>;
  constructor(cx: number, y0: number, z: number, w: number, h: number) {
    this.U = {
      uSize: { value: new THREE.Vector2(w, h) }, uY0: { value: y0 }, uEdge: { value: 1 }, uBand: { value: 0 }, uWipe: { value: 0 }, uVeil: { value: 0 },
      uSheen: { value: 1 }, uBreath: { value: 0 }, uBWipe: { value: 0 }, uLid: { value: new THREE.Vector3(0, 1.22, 0.5) }, uSteam: { value: srgb(MI_PAL.steam) }, uWarm: { value: srgb("#ffe2b8") }, uVeilC: { value: srgb(MI_PAL.glassVeil) },
    };
    this.cam = new THREE.Mesh(new THREE.PlaneGeometry(w, h), flatMat(FRAG_FOG, this.U, { transparent: true, depthWrite: false }));
    this.cam.position.set(cx, y0 + h / 2, z + 0.004); this.cam.layers.set(NOINK); this.cam.renderOrder = 5; this.cam.frustumCulled = false;
    const U2 = { uSize: this.U.uSize, uY0: this.U.uY0, uA: { value: srgb("#eef6fb") }, uB: { value: srgb("#a8bccc") }, uSteam: this.U.uSteam };
    this.room = new THREE.Mesh(new THREE.PlaneGeometry(w, h), flatMat(FRAG_ROOM, U2));
    this.room.position.set(cx, y0 + h / 2, z - 0.004); this.room.rotation.y = Math.PI; this.room.frustumCulled = false; this.room.layers.set(NOINK);
    this.root.add(this.cam, this.room);
  }
  /** edge (0..1 the edge fog), band (0..1 the shot-1 lower band), wipe (0..1), veil (0..0.35), breath (0..1 the breath patch), lidY / lidH (the
   *  view centre y + half height on the glass for THE GAP's lid bands), mirrorCam */
  update(o: { edge: number; band: number; wipe: number; veil: number; breath: number; lidY: number; lidH: number; mirrorCam: boolean }) {
    this.U.uEdge.value = o.edge; this.U.uBand.value = o.band; this.U.uWipe.value = o.wipe; this.U.uVeil.value = Math.min(0.35, o.veil);
    this.U.uBreath.value = o.breath; this.U.uBWipe.value = o.wipe; (this.U.uLid.value as THREE.Vector3).set(0, o.lidY, o.lidH);
    this.cam.visible = o.mirrorCam; this.room.visible = !o.mirrorCam;
  }
}
