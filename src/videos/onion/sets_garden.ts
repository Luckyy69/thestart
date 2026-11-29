// OWNER: sets agent. The moonlit vegetable GARDEN (shot 5, THE TURN), local to FIELD = (3000,0,0) (story.ts header).
// A cosy night patch: the RAISED BED (weathered planks, corner posts, nail heads) with its front board CUT AWAY: the soil
// CUT FACE at z +0.7 is a painted cross-section (crumbly loam, pebbles, roots, burrows, soft POCKETS behind each onion
// card, an EARTHWORM asleep in a nightcap: gag) + green onion SPROUTS over each bulb (3D, ink-lined) and rows of young
// onions behind; neighbour beds (carrots, cabbages, leeks), a gravel PATH with the round PUDDLE (the portal 3 landing: a
// dark mirror holding the moon + stars, one deterministic ripple on "weird"), a watering can, a picket fence, a
// SCARECROW with its own tiny swim goggles (gag), two round trees, the far FARMHOUSE (WINDOWS[1] lit warm + a second
// lit window), moonlit hills + tree lines, stars, the MOON disc (MOON_AT, MOON_R).
// Light: the kit shader with uOpen (outdoors: the frozen moon = the world sun reaches everything, shadowed by the world
// shadow map), a cool indigo sky ambient, a soft front fill so the cut face reads; painted backdrops are emissive.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { FIELD, Look, BEAT, FPS } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, lump, LSet, lset, imat, setLights, setAperture, ribbon, LDef } from "./sets_kit";
import * as TX from "./sets_tex";
import { BED, BULBS, WINDOWS, PUDDLE_AT, PUDDLE_R, MOON_AT, MOON_R, worldSun, rigAt } from "./sets_layout";

const B = BED, O = FIELD;
const L = (p: number[] | THREE.Vector3, i: number) => (Array.isArray(p) ? p[i] : 0) - O[i];
const HOUSE = { x0: -6.0, x1: -3.0, z0: -12.6, z1: -11.0, h: 2.2 };

type Rig = { au: C3; ad: C3; sun: C3; fill: C3; warm: C3; back: C3; moon: number; stars: number; self: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  night: { au: [0.15, 0.19, 0.36], ad: [0.06, 0.065, 0.11], sun: [1.45, 1.65, 2.4], fill: [0.3, 0.33, 0.55], warm: [0.5, 0.3, 0.1], back: [0.62, 0.68, 0.95], moon: 1.35, stars: 1, self: [0.16, 0.16, 0.22] },
};

const puddleMat = (tex: THREE.Texture) => new THREE.ShaderMaterial({
  uniforms: { map: { value: tex }, uR: { value: 0 }, uA: { value: 0 }, uK: { value: 1 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  // one ripple ring (radius uR, amplitude uA) from a drip point a little off centre: bends the reflection + a bright crest.
  // The reflected MOON is analytic (crisp at any distance: the portal 3 landing is ~0.1 m away): a disc at the centre.
  fragmentShader: `uniform sampler2D map; uniform float uR, uA, uK; varying vec2 vUv;
    float cr(vec2 p, vec2 c, float r){ float d = length(p - c); return 1.0 - smoothstep(r - fwidth(d), r + fwidth(d), d); }
    void main(){ vec2 c = vec2(0.58, 0.42); vec2 d = vUv - c; float r = length(d);
      float w = exp(-pow((r - uR) / 0.035, 2.0)), w2 = exp(-pow((r - uR * 0.62) / 0.03, 2.0)) * 0.6;
      vec2 uv = vUv + normalize(d + 1e-5) * (w + w2) * uA * 0.025;
      vec3 col = texture2D(map, uv).rgb;
      vec2 m = uv - vec2(0.5); float dm = length(m), rm = 0.068, aa = fwidth(dm) * 1.2;
      col += vec3(0.42, 0.48, 0.75) * exp(-max(dm - rm, 0.0) / 0.06) * 0.45;
      float disc = 1.0 - smoothstep(rm - aa, rm + aa, dm);
      vec3 mc = mix(vec3(1.0, 0.99, 0.94), vec3(0.88, 0.9, 0.95), smoothstep(0.0, rm, length(m - vec2(-0.015, 0.018))));
      float k = cr(m, vec2(-0.022, 0.016), 0.019) + cr(m, vec2(0.024, 0.024), 0.012) + cr(m, vec2(0.014, -0.022), 0.022) + cr(m, vec2(-0.03, -0.024), 0.009);
      mc = mix(mc, vec3(0.7, 0.73, 0.82), min(k, 1.0) * 0.55);
      mc = mix(mc, vec3(0.5, 0.55, 0.72), smoothstep(rm - 0.007 - aa, rm - 0.007 + aa, dm));
      col = mix(col, mc * 1.15, disc);
      col *= uK;
      col += vec3(0.75, 0.8, 1.0) * (w * 0.5 + w2 * 0.3) * uA;
      float e = length(vUv - 0.5) * 2.0; col *= 0.85 + 0.15 * (1.0 - e);
      gl_FragColor = vec4(col, 1.0); }`,
  fog: false,
});

export class Garden {
  root = new THREE.Group(); S: LSet = lset();
  casters: THREE.Mesh[] = [];
  private pud: THREE.ShaderMaterial; private moon: THREE.MeshBasicMaterial; private stars: THREE.MeshBasicMaterial; private back: THREE.MeshBasicMaterial[] = [];
  private cutMats: THREE.ShaderMaterial[] = [];
  constructor() {
    const G = this.root, S = this.S;
    G.position.set(...O);
    const b = new Bat(), fu = new Bat(), cs = new Bat(), sp = new Bat(); // sp: sprouts + crops (no shadow casting: no blotches on the onion cards)
    const lawn = imat(S, { map: TX.lawnTex(), rep: [0.7, 0.7], spec: 30, specK: 0.05, col: "#56647a" }) /* (qa2) moonlit blue-dark: the near lawn (unfogged) read as a bright green strip at the frame bottom (846-870) */, gravel = imat(S, { map: TX.gravelTex() });
    const soil = imat(S, { map: TX.soilTopTex(), rep: [1.2, 1.2] }), oldw = imat(S, { map: TX.oldWoodTex(), rep: [1.6, 3.2], rim: 0.15 });
    const leaf = imat(S, { rim: 0.35, spec: 30, specK: 0.25, self: [0.1, 0.16, 0.12] }), paint = imat(S, { rim: 0.2 }), metal = imat(S, { spec: 80, specK: 0.8, rim: 0.3 });
    const wood = imat(S, { map: TX.oldWoodTex(), rep: [2, 2] });
    // ---------------- ground: the lawn (slight swells far off), the gravel path, a mud ring round the puddle ----------------
    b.add(flat(-16, -16, 16, 8, 0, 64, 48, (x, z) => (z < -5 ? 0.25 * Math.sin(x * 0.3) * Math.min(1, (-5 - z) / 6) + 0.12 * Math.sin(x * 0.7 + z) * Math.min(1, (-5 - z) / 6) : 0)), lawn);
    const path: THREE.Vector2[] = []; for (let x = -9; x <= 9; x += 0.5) path.push(new THREE.Vector2(x, 1.45 + 0.12 * Math.sin(x * 0.6)));
    b.add(ribbon(path, 1.25, 0.002, 0.12, 0.7), gravel);
    b.add(new THREE.CircleGeometry(PUDDLE_R + 0.07, 48), soil, MM(TRS(L(PUDDLE_AT, 0), 0.0035, L(PUDDLE_AT, 2)), TRS(0, 0, 0, 0, -Math.PI / 2, 0, [1, 1.06, 1])), "#6a5a50");
    // the PUDDLE (emissive mirror; exactly at PUDDLE_AT, facing up)
    this.pud = puddleMat(TX.puddleTex());
    const pm = new THREE.Mesh(new THREE.CircleGeometry(PUDDLE_R, 64), this.pud);
    pm.rotation.x = -Math.PI / 2; pm.position.set(L(PUDDLE_AT, 0), L(PUDDLE_AT, 1), L(PUDDLE_AT, 2)); pm.frustumCulled = false; G.add(pm);
    for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.4, rr = PUDDLE_R + 0.09 + (i % 3) * 0.03; cs.add(lump(0.03 + (i % 2) * 0.015, 0.02, 0.025, 90 + i, 0.2, 10, true), paint, TRS(L(PUDDLE_AT, 0) + Math.cos(a) * rr, 0, L(PUDDLE_AT, 2) + Math.sin(a) * rr, a), "#a8a098"); }
    // ---------------- the RAISED BED ----------------
    const edge = (x: number, z: number) => Math.min(1, (x - B.x0) / 0.12, (B.x1 - x) / 0.12, (z - B.z0) / 0.12, (B.z1 - z) / 0.12);
    b.add(flat(B.x0, B.z0, B.x1, B.z1, B.soilY, 48, 20, (x, z) => 0.014 * Math.max(0, edge(x, z)) * (Math.sin(x * 23) * Math.sin(z * 19) + 0.6 * Math.sin(x * 51 + z * 37))), soil);
    // the CUT FACE: three painted panels (mid = the hero's, sharpest)
    const pockets: [number, number][] = BULBS.map((p) => [L(p, 0), L(p, 1)]);
    for (const [part, x0, x1] of [["l", B.x0, -0.5], ["mid", -0.5, 0.5], ["r", 0.5, B.x1]] as ["l" | "mid" | "r", number, number][]) {
      const m = imat(S, { map: TX.soilCutTex(part, pockets), self: [0.05, 0.05, 0.08] });
      this.cutMats.push(m);
      b.add(new THREE.PlaneGeometry(x1 - x0, B.soilY), m, TRS((x0 + x1) / 2, B.soilY / 2, B.z1));
    }
    // boards: back + two sides (two planks each, a groove), corner posts, nail heads; the sides end in a raw cut at z1
    for (const [y0, y1] of [[0, 0.33], [0.335, 0.66]]) {
      cs.box(oldw, B.x0 - 0.06, y0, B.z0 - 0.06, B.x1 + 0.06, y1, B.z0, "#c8b8a0");
      cs.box(oldw, B.x0 - 0.06, y0, B.z0, B.x0, y1, B.z1, "#c0b098");
      cs.box(oldw, B.x1, y0, B.z0, B.x1 + 0.06, y1, B.z1, "#c0b098");
    }
    for (const x of [B.x0 - 0.06, B.x1 + 0.06]) fu.box(paint, Math.min(x, x + (x < 0 ? 0.06 : -0.06)) - 0.001, 0.0, B.z1 - 0.001, Math.max(x, x + (x < 0 ? 0.06 : -0.06)) + 0.001, 0.66, B.z1 + 0.004, "#e8d4b0"); // raw cut end grain
    for (const [x, z] of [[B.x0 - 0.06, B.z0 - 0.06], [B.x1 + 0.06, B.z0 - 0.06]]) cs.box(wood, x - 0.05, 0, z - 0.05, x + 0.05, 0.74, z + 0.05, "#9a8670");
    for (const s of [-1, 1]) for (const z of [B.z0 + 0.1, 0.05, B.z1 - 0.1]) for (const y of [0.16, 0.5]) fu.cyl(metal, 0.009, 0.009, 0.006, 8, TRS(s * (B.x1 + 0.063), y, z, 0, 0, Math.PI / 2), "#3a3a44");
    // SPROUTS: hollow onion leaves over each bulb (front row), smaller rows behind
    const sprout = (x: number, z: number, h: number, seed: number) => {
      const r = (k: number) => Math.sin(seed * 12.9898 + k * 78.233) * 0.5 + 0.5;
      const n = 3 + Math.floor(r(1) * 2);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + r(i + 2) * 0.8, lean = 0.06 + r(i + 5) * 0.08, hh = h * (0.7 + r(i + 9) * 0.45);
        const pts = [v3(x, B.soilY - 0.01, z), v3(x + Math.cos(a) * lean * 0.2, B.soilY + hh * 0.45, z + Math.sin(a) * lean * 0.2), v3(x + Math.cos(a) * lean * 0.6, B.soilY + hh * 0.85, z + Math.sin(a) * lean * 0.6), v3(x + Math.cos(a) * lean * 1.1, B.soilY + hh, z + Math.sin(a) * lean * 1.1)];
        sp.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.0075 * (h / 0.2), 6, false), leaf, undefined, i % 2 ? "#7ad866" : "#62c452");
        sp.sph(leaf, TRS(pts[3].x, pts[3].y, pts[3].z, 0, 0, 0, 0.0075 * (h / 0.2)), 6, "#8ae070");
      }
      sp.add(lump(0.035, 0.02, 0.03, seed, 0.2, 10, true), soil, TRS(x, B.soilY - 0.004, z), "#5a3a26");
    };
    BULBS.forEach((p, i) => sprout(L(p, 0), B.z1 - 0.1, i === 0 ? 0.2 : 0.17, 11 + i));
    for (const z of [0.2, -0.3]) for (let x = B.x0 + 0.25; x < B.x1 - 0.1; x += 0.38) if (!(z > 0 && Math.abs(x + 0.32) < 0.2)) sprout(x + (z > 0 ? 0.1 : 0), z, 0.16, Math.round(x * 31 + z * 17));
    // ---------------- neighbour beds: carrots (left), cabbages (back), leeks (right) ----------------
    const lowBed = (x0: number, z0: number, x1: number, z1: number) => {
      sp.box(oldw, x0, 0, z0, x1, 0.3, z0 + 0.05, "#b8a890"); sp.box(oldw, x0, 0, z1 - 0.05, x1, 0.3, z1, "#b8a890");
      sp.box(oldw, x0, 0, z0, x0 + 0.05, 0.3, z1, "#b0a088"); sp.box(oldw, x1 - 0.05, 0, z0, x1, 0.3, z1, "#b0a088");
      b.add(flat(x0 + 0.05, z0 + 0.05, x1 - 0.05, z1 - 0.05, 0.26), soil);
    };
    lowBed(-4.4, -1.4, -2.9, 0.4);
    for (let z = -1.15; z < 0.2; z += 0.3) for (let x = -4.15; x < -3.1; x += 0.3) {
      sp.add(new THREE.ConeGeometry(0.03, 0.05, 8), paint, TRS(x, 0.27, z, 0, Math.PI), "#e8742a");
      for (let k = 0; k < 5; k++) { const a = k * 1.25 + x * 7; sp.rod(leaf, v3(x, 0.28, z), v3(x + Math.cos(a) * 0.07, 0.42 + (k % 2) * 0.05, z + Math.sin(a) * 0.07), 0.005, 4, "#5aa848"); sp.add(lump(0.03, 0.012, 0.03, k + 3, 0.3, 8, false), leaf, TRS(x + Math.cos(a) * 0.08, 0.44 + (k % 2) * 0.05, z + Math.sin(a) * 0.08), "#6ab858"); }
    }
    lowBed(-2.0, -3.0, 2.0, -1.7);
    for (let x = -1.6; x <= 1.6; x += 0.53) for (const z of [-2.65, -2.05]) {
      const xx = x + (z > -2.3 ? 0.26 : 0);
      if (xx > 1.75) continue;
      sp.add(lump(0.17, 0.15, 0.17, Math.round(xx * 10 + 50), 0.12, 16, true), leaf, TRS(xx, 0.24, z), "#7ab86a");
      sp.add(lump(0.1, 0.12, 0.1, Math.round(xx * 10 + 60), 0.08, 14, true), leaf, TRS(xx, 0.3, z), "#a8d890");
    }
    lowBed(2.9, -1.4, 4.4, 0.4);
    for (let z = -1.15; z < 0.2; z += 0.32) for (let x = 3.15; x < 4.2; x += 0.32) for (let k = 0; k < 3; k++) { const a = k * 2.1 + z * 5; sp.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(x, 0.26, z), v3(x, 0.45, z), v3(x + Math.cos(a) * 0.08, 0.62, z + Math.sin(a) * 0.08)]), 8, 0.014, 5, false), leaf, undefined, "#4a8a5a"); }
    // ---------------- props: the watering can, a wheelbarrow-free path edge of stones, the fence, the scarecrow ----------------
    {
      const wx = -2.25, wz = -0.15;
      cs.cyl(metal, 0.11, 0.12, 0.24, 18, TRS(wx, 0.12, wz), "#7a9ab0");
      cs.add(new THREE.CylinderGeometry(0.02, 0.03, 0.3, 8), metal, TRS(wx + 0.2, 0.22, wz, 0, 0, -0.9), "#7a9ab0");
      cs.cyl(metal, 0.04, 0.025, 0.03, 10, TRS(wx + 0.31, 0.31, wz, 0, 0, -0.9), "#6a8aa0");
      fu.add(new THREE.TorusGeometry(0.11, 0.012, 6, 20, Math.PI), metal, TRS(wx - 0.02, 0.24, wz, Math.PI / 2), "#6a8aa0");
    }
    for (let x = -8; x <= 8; x += 0.24) { // the picket fence (z -4.2)
      const hh = 0.82 + 0.03 * Math.sin(x * 9);
      cs.box(paint, x - 0.045, 0, -4.22, x + 0.045, hh, -4.19, "#e8e4f0");
      cs.add(new THREE.ConeGeometry(0.064, 0.09, 4), paint, TRS(x, hh + 0.04, -4.205, Math.PI / 4, 0, 0, [1, 1, 0.24]), "#e8e4f0");
    }
    for (const y of [0.22, 0.62]) cs.box(paint, -8.1, y, -4.27, 8.1, y + 0.07, -4.22, "#d8d4e4");
    {
      const sx = 2.5, sz = -3.3;
      cs.box(wood, sx - 0.035, 0, sz - 0.035, sx + 0.035, 1.55, sz + 0.035, "#8a7258");
      cs.box(wood, sx - 0.55, 1.12, sz - 0.03, sx + 0.55, 1.18, sz + 0.03, "#8a7258");
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.28), new THREE.MeshBasicMaterial({ map: TX.scarecrowTex(), transparent: true, alphaTest: 0.5, fog: false, color: new THREE.Color(0.62, 0.66, 0.88) }));
      m.position.set(sx, 1.12, sz + 0.05); m.layers.set(NOINK); m.frustumCulled = false; G.add(m); this.back.push(m.material as THREE.MeshBasicMaterial);
    }
    // two round trees + bushes
    for (const [tx, tz, s] of [[-3.4, -6.2, 1.0], [4.6, -7.2, 1.25], [1.2, -8.5, 0.8]] as [number, number, number][]) {
      cs.cyl(wood, 0.09 * s, 0.13 * s, 1.4 * s, 10, TRS(tx, 0.7 * s, tz), "#4a3a34");
      for (const [dx, dy, dz, rr] of [[0, 2.0, 0, 0.85], [-0.55, 1.6, 0.2, 0.6], [0.6, 1.65, -0.1, 0.65], [0.1, 1.5, 0.45, 0.55]]) cs.add(lump(rr * s, rr * s * 0.9, rr * s, Math.round(tx * 10 + dx * 7), 0.12, 18, false), leaf, TRS(tx + dx * s, dy * s, tz + dz * s), "#4a8a62");
    }
    for (const [x, z, rr] of [[-5.2, -3.6, 0.45], [5.4, -3.5, 0.5], [-1.0, -4.7, 0.35], [6.3, -1.0, 0.4]] as [number, number, number][]) cs.add(lump(rr, rr * 0.8, rr, Math.round(x * 10), 0.15, 14, true), leaf, TRS(x, 0, z), "#3a6a4a");
    // ---------------- the far FARMHOUSE (front face z -11): clapboard, a gable roof, a chimney, two lit windows ----------------
    {
      const H = HOUSE, cx = (H.x0 + H.x1) / 2;
      cs.box(paint, H.x0, 0, H.z0, H.x1, H.h, H.z1, "#5a5a7a");
      b.plane(imat(S, { map: TX.houseTex(), self: [0.04, 0.04, 0.07] }), H.x1 - H.x0, H.h, TRS(cx, H.h / 2, H.z1 + 0.003));
      const tri = new THREE.Shape([new THREE.Vector2(H.x0 - 0.2, 0), new THREE.Vector2(H.x1 + 0.2, 0), new THREE.Vector2(cx, 1.2)]);
      const roof = new THREE.ExtrudeGeometry(tri, { depth: H.z1 - H.z0 + 0.3, bevelEnabled: false });
      cs.add(roof, paint, TRS(0, H.h, H.z0 - 0.15), "#3a2a3a");
      cs.box(paint, H.x0 + 0.5, H.h + 0.5, H.z0 + 0.5, H.x0 + 0.8, H.h + 1.4, H.z0 + 0.8, "#6a4a4a");
      const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.05, 0.5), fog: false });
      const w0 = WINDOWS[1];
      for (const [x, y, w, h] of [[L(w0.c, 0), L(w0.c, 1), w0.w, w0.h], [-3.38, 1.23, 0.38, 0.34]]) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glowMat); m.position.set(x, y, H.z1 + 0.006); m.layers.set(NOINK); G.add(m);
        fu.box(paint, x - 0.012, y - h / 2, H.z1, x + 0.012, y + h / 2, H.z1 + 0.03, "#2a2030");
        fu.box(paint, x - w / 2, y - 0.012, H.z1, x + w / 2, y + 0.012, H.z1 + 0.03, "#2a2030");
        for (const [x0, y0, x1, y1] of [[x - w / 2 - 0.05, y - h / 2 - 0.05, x + w / 2 + 0.05, y - h / 2], [x - w / 2 - 0.05, y + h / 2, x + w / 2 + 0.05, y + h / 2 + 0.05], [x - w / 2 - 0.05, y - h / 2, x - w / 2, y + h / 2], [x + w / 2, y - h / 2, x + w / 2 + 0.05, y + h / 2]]) fu.box(paint, x0, y0, H.z1, x1, y1, H.z1 + 0.04, "#d8d0e0");
      }
      this.back.push(glowMat);
    }
    // ---------------- the sky dressing: hills (two layers, IN FRONT of the moon), stars, the MOON ----------------
    {
      const hill = (layer: number, z: number, w: number, h: number) => {
        const m = new THREE.MeshBasicMaterial({ map: TX.hillsTex(layer), transparent: true, alphaTest: 0.5, fog: false, color: new THREE.Color(1, 1, 1) });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); mesh.position.set(0.6, h / 2 - 0.5, z); mesh.layers.set(NOINK); mesh.frustumCulled = false; G.add(mesh);
        this.back.push(m);
      };
      hill(0, -14.6, 70, 4.5); hill(1, -13.2, 64, 6);
      this.stars = new THREE.MeshBasicMaterial({ map: TX.starsTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      const st = new THREE.Mesh(new THREE.PlaneGeometry(160, 80), this.stars); st.position.set(0, 30, -60); st.layers.set(NOINK); st.frustumCulled = false; st.renderOrder = -1; G.add(st);
      this.moon = new THREE.MeshBasicMaterial({ map: TX.moonTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.3, 1.3, 1.3) });
      const mo = new THREE.Mesh(new THREE.CircleGeometry(MOON_R, 64), this.moon);
      const uv = mo.geometry.getAttribute("uv") as THREE.BufferAttribute; void uv;
      mo.position.set(L(MOON_AT, 0), L(MOON_AT, 1), L(MOON_AT, 2)); mo.layers.set(NOINK); mo.frustumCulled = false; mo.renderOrder = 1; G.add(mo);
    }
    b.build(G); fu.build(G, false); sp.build(G, false);
    this.casters = cs.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = rigAt(RIGS, id, f) ?? (RIGS.night as Rig), sun = worldSun(id);
    S.u.uMapK.value = 1; S.u.uOpen.value = 1;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((Lf) => Lf.set(0, 0, 0));
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...O);
    (S.u.uBA0.value as THREE.Vector3).set(-30, -1, -30); (S.u.uBA1.value as THREE.Vector3).set(30, 30, 30);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.5; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const Ls: LDef[] = [
      { p: v3(0, 1.1, 3.0), c: rg.fill, r: 3.2 },                                                  // a soft cool front fill (the cut face reads)
      { p: v3(L(WINDOWS[1].c, 0), 1.3, -10.4), c: rg.warm, r: 1.6 },                                 // the farmhouse window's warm spill
      { p: v3(0, 0.5, 1.3), c: rg.fill.map((v) => v * 1.1) as C3, r: 1.1 },                         // the hero's cut face (close fill)
    ];
    setLights(S, Ls, rg.au, rg.ad);
    for (const m of this.cutMats) (m.uniforms.uSelf.value as THREE.Vector3).set(...rg.self);
    this.moon.color.setScalar(rg.moon); this.stars.color.setScalar(rg.stars);
    // the puddle: one drip ring on "weird" (from BEAT.turn + 6), deterministic
    const dt = (f - (BEAT.turn + 6)) / FPS;
    this.pud.uniforms.uR.value = dt > 0 ? 0.04 + dt * 0.28 : 0;
    this.pud.uniforms.uA.value = dt > 0 ? Math.exp(-dt * 1.1) * Math.min(1, dt * 8) : 0;
  }
}
