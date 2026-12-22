// OWNER: agent a (sets). THE FAR VALLEY (NOINK, self-lit, hazy with distance): glow dome, sun disc, painted cumulus, FIVE ranges with haze between, the lake with its mirrored mountains, low mist, THE FOG
// (billowing banks: 205-227 they roll over the sun; 518-601 the mountains are half seen; 657-682 they part). World-fixed, only the sun disc is placed by angles from the lens. The skyline leaves a low
// pass at -17..-9 deg (the hook's sun, 4.4 deg up) and stays under 11 deg on the right (all other suns stand above 11.4).
import * as THREE from "three";
import { CE_PAL as P, sunDeg, shotAt, fogAt, smooth, clockOf } from "./story";
import { ctex } from "../bridge/paint";
import { CloudCards, tinyHut } from "./sets_cekit";
import { FAR, LAKE_Y, range, lakeMesh, Billow, skyGlow, noink } from "./sets_far";
import { Bat } from "./sets_kit";
export const SUN_D = 900;
/** the sun centre (world) for the lens at p + its radius (m) */
export const sunNow = (f: number, p: THREE.Vector3) => { const [az, el, r] = sunDeg(f).map((v) => (v * Math.PI) / 180), d = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); return { d, p: p.clone().addScaledVector(d, SUN_D), r: SUN_D * Math.tan(r) }; };
type BK = { top: number; amp: number; s: number; a: number; slope?: number; fade?: [number, number]; gap?: number };
/** the banks back -> front: distance, seed, drift (deg / s), the clear-day state, the fog state */
const BANKS: { D: number; sd: number; v: number; o: number; day: BK; fog: BK }[] = [
  { D: 780, sd: 3, v: 0.12, o: 1, day: { top: 0.7, amp: 0.5, s: 3.2, a: 0.62, fade: [0.4, 2.6] }, fog: { top: 7.0, amp: 1.5, s: 4.6, a: 0.97, fade: [9, 22] } },
  { D: 560, sd: 11, v: -0.16, o: 1.1, day: { top: -0.5, amp: 0.4, s: 2.6, a: 0.6, fade: [0.4, 2.0] }, fog: { top: 4.2, amp: 1.1, s: 3.8, a: 0.95, fade: [7, 16] } },
  { D: 400, sd: 23, v: 0.2, o: 1.2, day: { top: -1.4, amp: 0.3, s: 2.2, a: 0.35, fade: [0.2, 1.3] }, fog: { top: 1.7, amp: 0.8, s: 3.1, a: 0.95, fade: [6, 14] } },
  { D: 150, sd: 37, v: -0.26, o: 1.3, day: { top: -9, amp: 0.3, s: 2, a: 0 }, fog: { top: -1.4, amp: 0.5, s: 2.5, a: 0.92, fade: [7, 14] } },
];
export class Sky {
  g = new THREE.Group(); private sun: THREE.Mesh; private sunM: THREE.MeshBasicMaterial; private rows: THREE.ShaderMaterial[]; private lake: THREE.ShaderMaterial; private clouds: CloudCards; private storm: CloudCards; private towers: CloudCards; private banks: Billow[]; private roll: Billow; private glow: { m: THREE.Mesh; mat: THREE.ShaderMaterial }; private huts: THREE.MeshBasicMaterial;
  private c = new THREE.Color(); private R = new THREE.Color(); private M = new THREE.Color(); private L = new THREE.Color(); private t = new THREE.Color();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.glow = skyGlow(this.g);
    this.sunM = new THREE.MeshBasicMaterial({ map: ctex("ceSun", 256, 256, (g) => { const r = g.createRadialGradient(118, 116, 0, 128, 128, 127); r.addColorStop(0, "#ffffee"); r.addColorStop(0.5, P.sunCore); r.addColorStop(0.84, "#ffdc6a"); r.addColorStop(0.955, "#ffb446"); r.addColorStop(0.985, P.sunRim); r.addColorStop(1, "rgba(255,154,58,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false, fog: false }); this.sunM.color.setRGB(1.5, 1.35, 1.1);
    this.sun = noink(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunM), -0.6); this.g.add(this.sun);
    this.clouds = new CloudCards(this.g, "ceDay", [[-21, 26, 26], [22, 27, 25], [2, 36.5, 22], [34, 17, 22], [-36, 15, 24], [8.5, 21.5, 12], [44, 28, 24], [-46, 28, 24], [-9, 45, 26]], 880, 0, "#fffaf0", "#ffdcc4", "#e9a4c0", "#a08ae0");
    this.towers = new CloudCards(this.g, "ceDay", [[-4.5, 12, 14], [10, 8.6, 17], [-27, 13, 20], [27, 11, 20], [-40, 12, 22], [41, 12, 22]], 895, 0, "#fffaf0", "#ffdcc4", "#e9a4c0", "#a08ae0", -0.7);
    this.storm = new CloudCards(this.g, "ceDay", [[-15, 16.5, 25], [14, 21, 27], [-2, 27, 25], [24, 13, 22], [-27, 26, 24], [6, 34, 26]], 700, 0, "#fffaf0", "#ffdcc4", "#e9a4c0", "#a08ae0");
    this.rows = [
      range(this.g, { D: 860, list: [[-2, 12.2, 11.6, 3], [7.2, 7.4, 7.6, 11], [17.5, 10.4, 9, 7], [-26, 16, 9.5, 5], [30, 15, 11, 9], [-40, 14, 12, 21]], lit: "#ffb48e", shade: "#7f78dc", snow: 0.42, haze: "#ffcfb4", hz: 0.1, foot: 0.036 }),
      range(this.g, { D: 660, list: [[-12.5, 3.0, 8, 2], [1.8, 4.6, 8, 13], [11.8, 6.6, 7.5, 17], [-23, 9.4, 7.5, 23], [24, 10.6, 9, 29], [-36, 12, 10, 41]], lit: "#f6a99a", shade: "#5f6ad0", snow: 0.66, haze: "#f0b8c8", hz: 0.06, foot: 0.026 }),
      range(this.g, { D: 480, list: [[-31, 12, 10.5, 31], [-20, 3.4, 6, 37], [21, 5.4, 8, 43], [33, 12, 10.5, 47], [8.5, 1.9, 6, 53]], lit: "#d9b070", shade: "#3f63b4", snow: 0.86, haze: "#c9b4e6", hz: 0.08, foot: 0.022, wood: 0.6 }),
      range(this.g, { D: 330, list: [[-25, 2.8, 9, 61], [-38, 8, 12, 67], [19, 2.0, 8, 71], [36, 7, 12, 73]], lit: "#c4d860", shade: "#2f8088", snow: 2, haze: "#b6d4dc", hz: 0.05, foot: 0.014, wood: 1 }),
      range(this.g, { D: 215, list: [[-23, -0.4, 8, 81], [-36, 3.4, 12, 83], [24, -0.6, 8, 87], [38, 3, 12, 89]], lit: "#c6e85a", shade: "#1f8a62", snow: 2, haze: "#a8e0cc", hz: 0.0, foot: 0.008, wood: 1 }),
    ];
    this.lake = lakeMesh(this.g);
    // tiny huts on the far shores (a warm window each)
    const hb = new Bat(); this.huts = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); for (const [az, D, s, k] of [[-15.4, 205, 1, 0], [-17.2, 208, 0.85, 1], [-13.6, 200, 0.75, 2], [17.4, 208, 0.9, 1], [15.4, 202, 0.75, 0], [-21, 196, 1, 2]]) tinyHut(hb, this.huts, D * Math.tan((az * Math.PI) / 180), LAKE_Y + 0.4, -D, 2.7 * s, k); for (const q of hb.build(this.g)) noink(q, 0);
    this.banks = BANKS.map((b) => new Billow(this.g, b.D, b.sd, b.o, b.D < 200 ? 0.2 : 0.08)); this.roll = new Billow(this.g, 720, 51, 1.05, 0.07);
  }
  /** tint = the look's multiply colour of the far world; haze = the fog colour it dissolves into */
  update(f: number, cam: THREE.PerspectiveCamera, tint: THREE.Color, haze: THREE.Color) {
    const on = shotAt(f).place === "valley", S = sunNow(f, cam.position), F = fogAt(f), T = clockOf(f) / 30, dusk = f >= 205 && f < 246, mist = f >= 518 && f < 667; this.g.visible = on; if (!on) return;
    FAR.uSun.value.copy(S.d); FAR.uSide.value = f >= 657 && f < 694 ? 1 : Math.sign(S.d.x); FAR.uTint.value.copy(tint); FAR.uT.value = T; FAR.uAir.value.set(dusk ? "#f0b0d0" : "#ffcb8a").lerp(this.t.set("#ffc9ae"), mist ? 0.8 : 0); FAR.uAirK.value = dusk ? 1 - 0.55 * F : 1;
    this.sun.position.copy(S.p); this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(S.r); this.sunM.opacity = dusk ? 1 : 1 - 0.96 * smooth(F * 1.7); this.sun.visible = F < 0.97;
    this.glow.m.position.copy(cam.position); this.glow.mat.uniforms.uK.value = dusk ? 1 - 0.45 * F : 1 - 0.25 * F; this.glow.mat.uniforms.uW.value = 1; (this.glow.mat.uniforms.uWc.value as THREE.Color).set("#ffd9cc");
    const k = smooth(F * 1.25); for (const m of [...this.rows, this.lake]) { m.uniforms.uFog.value = (dusk ? 0.25 : 0.36) * k; (m.uniforms.uFc.value as THREE.Color).copy(haze); if (m.uniforms.uVeil) m.uniforms.uVeil.value = dusk ? 0 : smooth((F - 0.12) / 0.33); } this.lake.uniforms.uGl.value = 1 - k; this.huts.color.copy(tint).lerp(haze, (dusk ? 0.5 : 0.94) * k);
    this.clouds.update(T, this.c.copy(tint), 1 - 0.75 * k); this.towers.update(0.4 * T, this.c.set("#fff0dc").multiply(tint), 0.92 - 0.7 * k); this.storm.update(T * 1.6, this.c.set(dusk ? "#9c8ee6" : "#e4dafc"), mist || (f >= 657 && f < 682) ? 0.9 * smooth(F * 1.6) : 0);
    // the banks' colours: a warm lit rim, a rose-lilac middle, a violet body
    this.R.set("#fff1da").lerp(this.t.set(dusk ? "#ffd2dc" : "#fff0ea"), k); this.M.set("#ffd9cc").lerp(this.t.set(dusk ? "#c3a2f0" : "#dccbfb"), k); this.L.set("#e6bcd8").lerp(this.t.set(dusk ? "#7a68dc" : "#9f92ee"), k);
    const mix = (a = 0, b = 0) => a + (b - a) * k; BANKS.forEach((b, i) => { const A = b.day, B = b.fog, q = dusk ? 0.62 : 1; this.banks[i].set(mix(A.top, B.top * q), mix(A.amp, B.amp), mix(A.s, B.s), b.v * T * 1.6 + b.sd + (i % 2 ? 1 : -1) * (f >= 657 ? 9 * (0.5 - F) : 0), mix(A.a, B.a), this.R, this.M, this.L, { fade: [mix(A.fade?.[0] ?? 6, B.fade?.[0] ?? 6), mix(A.fade?.[1] ?? 16, B.fade?.[1] ?? 16)], gap: 0.75 }); });
    // THE TURN: one great bank climbs from the right over the sun (15, 14 deg)
    if (dusk) { const x = Math.min(1, (f - 205) / 24), q = 0.5 * x + 0.5 * smooth(x); this.roll.set(-2.5 + 20 * q, 1.2, 4.8, 40 - 9 * q, 0.98, this.R, this.M, this.L, { slope: 0.42, fade: [16, 34], gap: 0.8 }); } else this.roll.mesh.visible = false;
  }
}
