// OWNER: lead (sets). THE TOY MAP: the whole city from above, avenues of toy houses with row after row of the same yellow cabinet; every cabinet has a flat square lamp. The lamps go out in a wave; a few stay on.
import * as THREE from "three";
import { Bat, TRS } from "./bu_bat";
import { cleanMat } from "./bu_mat";
import { rbox } from "./bu_pkit";
import { mixH } from "./bu_skit";
import { outline } from "./bu_line";
import { NOINK } from "../bridge/ink";
import { Cab } from "./bu_cab";
import { strip } from "./bu_city";
import { MAP, MAPR, mapZ, lampOff, OWN, ownLamp, shotAt, hash2, clamp01 } from "./story";
export class MapTown {
  root = new THREE.Group(); private own: Cab; private lamps: THREE.InstancedMesh; private halo: THREE.InstancedMesh; private L: { r: number; c: number; x: number; z: number }[] = [];
  constructor() {
    const R = this.root, C = cleanMat(), fl = new Bat(), b = new Bat(), h = new Bat(), X0 = -((MAPR.nx - 1) / 2) * MAPR.dx, W = 17; R.position.set(...MAP);
    strip(fl, -W, W, -70, 16, -0.03, "#4a4494"); const HC = ["#ff8a5c", "#38b8b0", "#ff7a98", "#ffb84e", "#6a7ae0"];
    for (let k = -1; k < MAPR.rows / 2; k++) { const zn = MAPR.z0 - k * MAPR.per, zf = zn - 3.4;   // one avenue: its near kerb (zn) and its far kerb (zf); a house block behind the far kerb
      strip(fl, -W, W, zf - 3.6, zf + 0.62, 0, "#c79cc4"); strip(fl, -W, W, zf + 0.62, zf + 0.76, 0.002, "#ffe6cc"); strip(fl, -W, W, zn - 0.76, zn - 0.62, 0.002, "#ffe6cc"); strip(fl, -W, W, zn - 0.62, zn + 0.1, 0.0, "#c79cc4");
      for (let i = -4; i <= 4; i++) { const w = 2.7, x = i * 3.5, z = zf - 1.75, H = k < 0 ? 0 : 0.9 + 0.5 * hash2(i + 9, k + 3), c = HC[(((i * 2 + k * 3) % 5) + 5) % 5], c2 = HC[(((i * 2 + k * 3 + 2) % 5) + 5) % 5]; if (k < 0 || k >= MAPR.rows / 2) continue; const g = new THREE.BoxGeometry(w, H, 1.35); h.add(g, C, TRS(x, H / 2, z), mixH(c, "#4a2a80", 0.12)); h.add(rbox(w + 0.2, 0.2, 1.55, 0.06, 2), C, TRS(x, H + 0.1, z), c2); }
      for (const x of [-7, 0, 7]) for (let i = 0; i < 4; i++) { const zz = zf + 1.0 + i * 0.4; strip(fl, x - 0.55 - 0.0, x + 0.55, zz, zz + 0.2, -0.02, "#e8d8e0"); } }
    strip(fl, -W, W, 5.0, 5.14, 0.002, "#ffe6cc"); strip(fl, -W, W, 5.14, 14, 0.001, "#4a4494"); for (const z of [5.75, 6.6]) strip(fl, -1.9, 2.4, z, z + 0.42, 0.004, "#e8d8e0");
    for (let r = 0; r < MAPR.rows; r++) for (let c = 0; c < MAPR.nx; c++) { const x = X0 + c * MAPR.dx, z = mapZ(r); this.L.push({ r, c, x, z }); b.add(rbox(0.84, 0.94, 0.62, 0.05, 2), C, TRS(x, 0.53, z), "#ffc61e"); b.add(rbox(0.92, 0.1, 0.7, 0.03, 2), C, TRS(x, 1.02, z), "#ff9c2a"); b.add(rbox(0.5, 0.5, 0.1, 0.03, 2), C, TRS(x, 0.62, z + 0.33), "#f0283c"); }
    fl.build(R, false, NOINK); outline(h.build(R, true), 0.02, 0.8); outline(b.build(R, true), 0.02, 0.8);
    const n = this.L.length; this.lamps = new THREE.InstancedMesh(rbox(0.86, 0.14, 0.64, 0.05, 2), new THREE.MeshBasicMaterial({ color: "#ffffff" }), n); this.halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ vertexShader: "varying vec2 q; varying vec3 c; void main(){ q = position.xy * 2.0; c = instanceColor; vec4 m = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); m.xy += position.xy * 2.3; m.z += 0.8; gl_Position = projectionMatrix * m; }", fragmentShader: "varying vec2 q; varying vec3 c; void main(){ float r = dot(q, q); gl_FragColor = vec4(c * exp(-r * 3.2) * (1.0 - smoothstep(0.7, 1.0, r)), 1.0); }", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, defines: { } }), n);
    const m = new THREE.Matrix4(); this.L.forEach((l, i) => { m.makeTranslation(l.x, 1.1, l.z); this.lamps.setMatrixAt(i, m); this.halo.setMatrixAt(i, m); this.lamps.setColorAt(i, new THREE.Color("#fff")); this.halo.setColorAt(i, new THREE.Color("#000")); }); for (const o of [this.lamps, this.halo]) { o.layers.set(NOINK); o.frustumCulled = false; R.add(o); } this.halo.renderOrder = 6;
    this.own = new Cab(R); this.own.root.position.set(OWN.x, 0, OWN.z);
  }
  update(f: number) {
    const on = new THREE.Color("#ffe88a"), off = new THREE.Color("#4a3a80"), gl = new THREE.Color("#ffb040"), c = new THREE.Color(); this.L.forEach((l, i) => { const g = f - lampOff(l.r, l.c), k = g < -1.5 ? 1 : g < 0 ? 1.35 : clamp01(1 - g / 3); c.copy(off).lerp(on, Math.min(1, k)); this.lamps.setColorAt(i, c); c.copy(gl).multiplyScalar(0.55 * k); this.halo.setColorAt(i, c); }); this.lamps.instanceColor!.needsUpdate = true; this.halo.instanceColor!.needsUpdate = true;
    const s7 = shotAt(f).id === 7, k = s7 ? ownLamp(f) : 1; this.own.root.visible = s7; this.own.update({ press: 0, rock: 0, sq: 0, lamp: 0 }, s7 ? 0.3 + 0.7 * k : 1, k);
  }
}
