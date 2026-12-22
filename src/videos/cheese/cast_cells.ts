// OWNER: agent c (cast). THE FIVE BRAIN CELLS: soft rounded CUBES of glowing jelly (never spheres, never tall): a bright fresnel skin, a deeper body, a soft light burning inside, a few bubbles, a wet highlight; each
// with a friendly face on its front and its OWN CHARACTER (WHO) on top of story cellAt (energy, hop, squash, lids, yawn). World calls update(f); the halos + floor pools belong to lightfx (agent a), driven by cellAt.e.
//   0 pink = TINY (small, enormous eyes, jumps highest) | 1 teal = CLUMSY (late, lands crooked and wobbles) | 2 amber, the top one = EAGER (first to jump, last to sleep) | 3 blue = COOL (half lids, one
//   brow, half a smile, hardly leaves the ground) | 4 violet = SLEEPY (the first one out). ASLEEP they breathe slowly and deeply, each in its own slouch.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { Dyn, rbox, mesh, cl01 } from "./props_kit";
import { CE_PAL as P, CELL_P, CELL_S, CELL_OUT, CELL_HITS, cellAt, cellOn, CState, shotAt, smooth, win } from "./story";
type Who = { s: number; hop: number; eye: number; gap: number; low: number; lid: number; brow: [number, number]; smirk: number; slouch: number; breath: number; delay: number; wob: number };
const WHO: Who[] = [
  { s: 0.8, hop: 1.35, eye: 1.2, gap: 80, low: 14, lid: 0, brow: [4, 4], smirk: 0, slouch: 0.1, breath: 34, delay: 0, wob: 0.05 },
  { s: 1.0, hop: 0.95, eye: 1.0, gap: 92, low: 0, lid: 0, brow: [16, -4], smirk: 0, slouch: 0.24, breath: 46, delay: 1.2, wob: 0.2 },
  { s: 1.0, hop: 1.15, eye: 1.12, gap: 88, low: -6, lid: 0, brow: [16, 16], smirk: 0, slouch: -0.1, breath: 40, delay: 0, wob: 0.05 },
  { s: 1.04, hop: 0.55, eye: 0.96, gap: 92, low: 0, lid: 0.42, brow: [-6, 12], smirk: 1, slouch: -0.2, breath: 52, delay: 1.5, wob: 0.03 },
  { s: 1.02, hop: 0.8, eye: 0.98, gap: 90, low: 8, lid: 0.3, brow: [-8, -8], smirk: 0, slouch: 0.15, breath: 58, delay: 1, wob: 0.08 },
];
const face = (g: CanvasRenderingContext2D, S: CState, q: Who, lidC: string, hi: string, inner: number, sleep: number) => {
  const K = 512, disc = (x: number, y: number, a: number, b: number, c: string) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = P.ink;
  // the light inside the jelly, a few bubbles, the wet window of light at the top left
  const gr = g.createRadialGradient(256, 330, 20, 256, 300, 250); gr.addColorStop(0, `rgba(255,255,240,${0.16 + 0.34 * inner})`); gr.addColorStop(0.45, `rgba(255,255,240,${0.05 + 0.14 * inner})`); gr.addColorStop(1, "rgba(255,255,240,0)"); g.fillStyle = gr; g.fillRect(0, 0, K, K);
  for (const [x, y, r] of [[84, 420, 13], [118, 446, 8], [430, 400, 11], [402, 438, 16], [446, 130, 9], [96, 372, 6]]) { disc(x, y, r, r, "rgba(255,255,255,0.22)"); disc(x - r * 0.3, y - r * 0.3, r * 0.35, r * 0.35, "rgba(255,255,255,0.75)"); }
  g.save(); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 20; g.beginPath(); g.moveTo(62, 150); g.quadraticCurveTo(66, 74, 140, 62); g.stroke(); g.restore(); disc(182, 58, 11, 9, "rgba(255,255,255,0.85)");
  g.save(); g.strokeStyle = hi; g.globalAlpha = 0.55; g.lineWidth = 14; g.beginPath(); g.moveTo(452, 330); g.quadraticCurveTo(454, 444, 356, 456); g.stroke(); g.restore();
  const eyeY = 226 + q.low;
  for (const [sd, l] of [[-1, S.lidL], [1, S.lidR]]) {
    const x = 256 + sd * q.gap, lid = cl01(l), y = eyeY, rx = 47 * q.eye, ry = 53 * q.eye, bv = q.brow[sd < 0 ? 0 : 1] * (1 - sleep) + 14 * cl01(S.o * 1.2) + (S.happy > 0.5 ? 12 : 0);
    if (sleep < 0.95) { g.save(); g.globalAlpha = 1 - sleep; g.lineWidth = 13; const by = y - ry - 24 - bv * 0.9; g.beginPath(); g.moveTo(x - 26, by + (sd < 0 ? 4 : 0)); g.quadraticCurveTo(x, by - 13, x + 26, by + (sd > 0 ? 4 : 0)); g.stroke(); g.restore(); }
    if (S.happy > 0.5) { g.lineWidth = 19; g.beginPath(); g.moveTo(x - 42, y + 18); g.quadraticCurveTo(x, y - 48, x + 42, y + 18); g.stroke(); continue; }
    if (lid > 0.86) { g.lineWidth = 18; g.beginPath(); g.moveTo(x - 42, y + 4); g.quadraticCurveTo(x, y + 40, x + 42, y + 4); g.stroke(); continue; }
    disc(x, y, rx + 9, ry + 9, P.ink); disc(x, y, rx, ry, "#ffffff"); g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.clip();
    const px = x + S.look[0] * 18, py = y + S.look[1] * 18, pr = 29 * q.eye; disc(px, py, pr, pr * 1.12, P.pupil); disc(px - 10, py - 12, 11, 12, "#fff"); disc(px + 10, py + 12, 5.5, 5.5, "#fff");
    if (lid > 0.04) { const yl = y - ry + 2 * ry * lid; g.fillStyle = lidC; g.beginPath(); g.moveTo(x - 80, y - 90); g.lineTo(x + 80, y - 90); g.lineTo(x + 80, yl); g.quadraticCurveTo(x, yl + 12 * lid, x - 80, yl); g.closePath(); g.fill(); g.lineWidth = 12; g.beginPath(); g.moveTo(x - 62, yl); g.quadraticCurveTo(x, yl + 12 * lid, x + 62, yl); g.stroke(); } g.restore();
  }
  for (const x of [104, 408]) { const b = g.createRadialGradient(x, 314, 4, x, 314, 44); b.addColorStop(0, "rgba(255,96,136,0.75)"); b.addColorStop(1, "rgba(255,96,136,0)"); g.fillStyle = b; g.fillRect(x - 46, 268, 92, 92); }
  const my = 330 + q.low * 0.6; if (S.o > 0.12) disc(K / 2, my + 14, 15 + 21 * S.o, 16 + 27 * S.o, P.oMouth);
  else if (sleep > 0.6) { g.lineWidth = 14; g.beginPath(); g.moveTo(232, my + 4); g.quadraticCurveTo(254, my + 20, 280, my + 2); g.stroke(); }
  else { const w = 46 + 14 * cl01(S.mk - 0.6) * (S.happy > 0.5 ? 1 : 0.4), a = q.smirk * 18; g.lineWidth = 16; g.beginPath(); g.moveTo(K / 2 - w * (1 - 0.25 * q.smirk), my - 8 * S.mk + a * 0.6); g.quadraticCurveTo(K / 2 + 6 * q.smirk, my + 46 * S.mk, K / 2 + w, my - 8 * S.mk - a); g.stroke(); }
};
/** the jelly: two-tone + a bright fresnel skin, a darker heart, light from inside that pools at the bottom */
const jelly = (c: THREE.Color) => {
  const m = twoTone(new THREE.MeshPhongMaterial({ color: c.clone(), specular: "#ffffff", shininess: 90 })), base = m.onBeforeCompile, u = { uJ: { value: new THREE.Vector3(c.r, c.g, c.b) }, uE: { value: 0.4 } };
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vJ;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvJ = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vJ; uniform vec3 uJ; uniform float uE;").replace("#include <aomap_fragment>", `{
  float fr = pow( 1.0 - clamp( abs( dot( geometryNormal, geometryViewDir ) ), 0.0, 1.0 ), 2.2 );
  float low = 1.0 - smoothstep( 0.0, 0.85, vJ.y );
  vec3 pale = mix( uJ, vec3( 1.0 ), 0.45 );
  reflectedLight.directDiffuse *= 0.86 + 0.14 * vJ.y;
  reflectedLight.directDiffuse += pale * fr * ( 0.22 + 0.75 * uE ) + uJ * low * ( 0.05 + 0.4 * uE );
}
#include <aomap_fragment>`);
  };
  m.customProgramCacheKey = () => "ceJelly1"; return { m, u };
};
export class Cells {
  root = new THREE.Group(); private it: { g: THREE.Group; b: THREE.Group; m: THREE.MeshPhongMaterial; u: { uE: { value: number } }; d: Dyn; c: THREE.Color }[];
  constructor() {
    const geo = rbox(1, 0.92, 0.9, 0.25, 8); geo.translate(0, 0.46, 0);
    this.it = CELL_P.map((_, i) => { const c = new THREE.Color(P.cells[i]), { m, u } = jelly(c), g = new THREE.Group(), b = new THREE.Group(), d = new Dyn(512, 512), f = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.94), new THREE.MeshBasicMaterial({ map: d.tex, transparent: true, depthWrite: false, fog: false })); f.position.set(0, 0.46, 0.458); f.layers.set(NOINK); f.renderOrder = 3; f.frustumCulled = false; b.add(mesh(geo, m), f); g.add(b); this.root.add(g); return { g, b, m, u, d, c }; });
  }
  update(f: number) {
    this.root.visible = shotAt(f).place === "cave"; if (!this.root.visible) return; const id = shotAt(f).id;
    this.it.forEach((q, i) => {
      q.g.visible = cellOn(i, f); if (!q.g.visible) return;
      const w = WHO[i], S = { ...cellAt(i, f - (f >= 366 && f < 443 && f - w.delay >= 366 ? w.delay : 0)) }, p = CELL_P[i], out = id === 5 || (id === 3 && f >= CELL_OUT[i]), sl = id === 5 ? 1 : out ? smooth((f - CELL_OUT[i]) / 9) : 0; S.look = [...S.look];
      // awake: each in its own way
      let rz = S.tilt, dx = 0; const tired = id === 3 && f >= 285 && f < 333; S.hop *= w.hop;
      if (!out) { if (S.happy < 0.5) { const l = Math.max(w.lid * (S.e > 0.75 ? 0.75 : 1), 0); S.lidL = Math.max(S.lidL, l); S.lidR = Math.max(S.lidR, l * (i === 3 ? 0.7 : 1)); }
        if (i === 3 && S.happy > 0.5) { S.happy = 0; S.lidL = 0.42; S.lidR = 0.3; }                              // (the cool one does not squeal)
        if (i === 2 && f >= 366 && f < 386) { S.sq += 0.05 * Math.sin((f - 366) * 0.75) * win(f, 366, 384, 4, 2); S.lidL = S.lidR = 0; }   // (the eager one can hardly wait)
        for (const [a, s] of CELL_HITS) { const g = f - a - 13; if (g > -8 && g < 22) rz += w.wob * s * (g < 0 ? smooth((g + 8) / 8) : Math.exp(-g / 6) * Math.cos(g * 0.75)) * (i % 2 ? 1 : -1); }
        if (tired) { const n = Math.sin(((f + i * 13) / 44) * Math.PI * 2); rz += 0.03 * n; S.sq += 0.018 * n; if (i === 0) S.look = [0.2, 0.4]; if (i === 3) S.look = [-0.5, 0.2]; }
        if (id === 3 && f >= 443) { const n = smooth((f - 443) / Math.max(4, CELL_OUT[i] - 443)); rz += w.slouch * 0.5 * n; S.sq -= 0.05 * n; } }
      // asleep: a slouch, one slow deep breath after the other
      else { const br = 0.5 - 0.5 * Math.cos((f / w.breath) * Math.PI * 2 + i * 1.7); rz = w.slouch * sl + 0.02 * (br - 0.5) * sl; S.sq += (0.05 * br - 0.02) * sl; dx = 0.02 * w.slouch * sl; if (i === 2 && S.lidR < 0.8) { rz -= 0.03; S.look = [0.1, -0.1]; } }
      if (i === 2 && id === 3 && f >= 474 && f < 485) S.look = [f < 478 ? -0.7 : 0.55, 0];                       // (one eye: left ... right ... nobody. good night)
      S.sq = Math.max(-0.3, Math.min(0.22, S.sq)); const s = CELL_S * w.s; q.g.position.set(p[0] + dx, p[1] + S.hop, p[2]); q.g.rotation.set(0, -0.12 * (p[0] - 200), 0); q.b.rotation.z = rz; q.b.position.set(0, Math.abs(Math.sin(rz)) * 0.36 * s, 0); q.g.scale.set(1, 1, 1); q.b.scale.set(s * (1 - 0.6 * S.sq), s * (1 + S.sq), s * (1 - 0.6 * S.sq));
      const e = Math.min(1.25, S.e); q.m.color.copy(q.c).multiplyScalar(0.36 + 0.46 * Math.min(1, e)); q.m.emissive.copy(q.c).multiplyScalar(0.07 + 0.42 * e); q.u.uE.value = e;
      const r = (v: number) => Math.round(v * 14) / 14, F: CState = { ...S, e: 0, hop: 0, sq: 0, tilt: 0, lidL: r(S.lidL), lidR: r(S.lidR), mk: r(S.mk), o: r(S.o), look: [r(S.look[0]), r(S.look[1])], happy: r(S.happy) }, en = r(Math.min(1, e)), sr = r(sl);
      q.d.set(JSON.stringify([F, en, sr]), (g) => face(g, F, w, "#" + q.c.clone().multiplyScalar(0.72).getHexString(), "#" + q.c.clone().lerp(new THREE.Color("#ffffff"), 0.6).getHexString(), en, sr));
    });
  }
}
