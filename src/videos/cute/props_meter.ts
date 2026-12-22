// OWNER: agent b (props). THE CUTE METER (story METER_P, METER_R, meterAt): one big round GLASS disc in a fat gold rim with round bulbs. It fills like a pie, rose -> red, the bulbs light up with it; in THE
// OVERLOAD it laps round and round in soft flashes. No needle, no numbers, no words. The tiny round chick face in the middle feels it too.
import * as THREE from "three";
import { Dyn, ringZ, cylZ, tint, pmat, mesh, sph, TAU } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { METER_P, METER_R, meterAt, CU_PAL as P, BEAT, k1, clamp01, lidEnv } from "./story";
const LAP = ["#ff5f94", "#ffb43c", "#ff3f62", "#ffd84a", "#ff4aa4", "#f5283e"], LAP2 = ["#ffa3c2", "#ffd987", "#ff8d92", "#fff0a0", "#ff9ad2", "#ff6a62"], NB = 14;
export class Meter {
  private g = new THREE.Group(); private d = new Dyn(1024, 1024); private bulbs: THREE.MeshBasicMaterial[] = [];
  constructor(root: THREE.Object3D) {
    root.add(this.g); this.g.position.set(...METER_P); this.g.add(mesh(tint(ringZ(METER_R + 0.02, 0.105, 0, 0, 0, 96, 22), P.gold), pmat("gloss", 0.25)), mesh(tint(ringZ(METER_R - 0.075, 0.026, 0, 0, 0.045, 96, 12), P.goldLo), pmat("gloss", 0.2)), mesh(tint(cylZ(METER_R + 0.06, 0.14, 0, 0, -0.09, 64), P.goldLo), pmat("paint", 0.2)));
    const m = new THREE.Mesh(new THREE.CircleGeometry(METER_R - 0.06, 72), new THREE.MeshBasicMaterial({ map: this.d.tex, fog: false })); m.position.z = 0.035; m.layers.set(NOINK); m.frustumCulled = false; this.g.add(m);
    for (let i = 0; i < NB; i++) { const a = (i + 0.5) / NB * TAU, x = Math.sin(a) * (METER_R + 0.02), y = Math.cos(a) * (METER_R + 0.02), bm = new THREE.MeshBasicMaterial({ color: "#fff", fog: false }), ink = new THREE.Mesh(new THREE.CircleGeometry(0.049, 24), new THREE.MeshBasicMaterial({ color: "#5a2410", fog: false })), o = new THREE.Mesh(new THREE.CircleGeometry(0.038, 24), bm), h = new THREE.Mesh(new THREE.CircleGeometry(0.012, 12), new THREE.MeshBasicMaterial({ color: "#ffffff", fog: false })); ink.position.set(x, y, 0.112); o.position.set(x, y, 0.114); h.position.set(x - 0.012, y + 0.013, 0.116); for (const q of [ink, o, h]) { q.layers.set(NOINK); q.frustumCulled = false; this.g.add(q); } this.bulbs.push(bm); }
    void sph;
  }
  update(f: number) {
    const v = meterAt(f), lap = Math.min(5, Math.floor(v)), u = v >= 6 ? 1 : v - Math.floor(v), over = f >= BEAT.overload && f < 457, spin = Math.floor(v * NB); this.g.scale.setScalar(over ? 1 + 0.045 * Math.sin(f * 1.7) * k1(f, [[421, 1], [457, 0]]) + 0.06 * Math.exp(-(f - 421) / 5) : f > 410 && f < 421 ? 1 + 0.012 * Math.sin(f * 1.9) : 1);
    this.g.rotation.z = over ? 0.05 * Math.sin(f * 1.1) * k1(f, [[421, 1], [457, 0]]) : 0;
    const cOn = new THREE.Color("#fff2b0"), cOff = new THREE.Color("#b5651f"); this.bulbs.forEach((b, i) => { const lit = over ? ((i - spin) % 4 + 4) % 4 < 2 : f < 565 && f >= 457 ? true : (i + 0.5) / NB <= (v > 5 ? v - 5 : v); b.color.copy(lit ? cOn : cOff).multiplyScalar(lit ? 1.12 : 1); });
    const sq = f >= 421 && f < 565 ? 1 : 0, calm = f >= 572 ? 1 : 0, bl = Math.max(lidEnv(f, 372), lidEnv(f, 403), lidEnv(f, 488), lidEnv(f, 519)), fl = over ? 0.5 + 0.5 * Math.sin(f * 1.5) : 0;
    this.d.set([v.toFixed(3), sq, calm, bl.toFixed(1), fl.toFixed(2)].join(), (g) => {
      g.scale(2, 2); const c = 256, R = 262, a0 = -Math.PI / 2, a1 = a0 + TAU * u; const rad = (hi: string, lo: string) => { const q = g.createRadialGradient(c - 60, c - 90, 20, c, c, 300); q.addColorStop(0, hi); q.addColorStop(1, lo); return q; };
      g.fillStyle = lap ? rad(LAP2[lap - 1], LAP[lap - 1]) : rad("#fffaf0", "#ffdfc4"); g.fillRect(0, 0, 512, 512); g.fillStyle = rad(LAP2[lap], LAP[lap]); g.beginPath(); g.moveTo(c, c); g.arc(c, c, R, a0, a1); g.closePath(); g.fill();
      if (!lap) { g.save(); g.lineCap = "round"; g.strokeStyle = "rgba(190,110,90,0.4)"; g.lineWidth = 9; for (let i = 1; i < 8; i++) { const a = a0 + (i / 8) * TAU; if (i / 8 < u + 0.02) continue; g.beginPath(); g.moveTo(c + Math.cos(a) * 212, c + Math.sin(a) * 212); g.lineTo(c + Math.cos(a) * 218, c + Math.sin(a) * 218); g.stroke(); } g.restore(); }
      if (u < 0.995) { g.strokeStyle = P.ink; g.lineWidth = 10; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(c, 0); g.lineTo(c, c); g.lineTo(c + R * Math.cos(a1), c + R * Math.sin(a1)); g.stroke(); }
      // the glass: a dark soft edge, a broad curved gleam top left, a thin one bottom right
      const e = g.createRadialGradient(c, c, 170, c, c, 262); e.addColorStop(0, "rgba(90,10,50,0)"); e.addColorStop(1, "rgba(90,10,50,0.38)"); g.fillStyle = e; g.fillRect(0, 0, 512, 512);
      g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.62)"; g.lineWidth = 25; g.beginPath(); g.arc(c, c, 200, Math.PI * 1.1, Math.PI * 1.37); g.stroke(); g.beginPath(); g.arc(c, c, 200, Math.PI * 1.45, Math.PI * 1.452); g.stroke(); g.strokeStyle = "rgba(255,255,255,0.32)"; g.lineWidth = 13; g.beginPath(); g.arc(c, c, 210, Math.PI * 0.12, Math.PI * 0.38); g.stroke();
      if (fl > 0) { g.fillStyle = `rgba(255,248,214,${(0.3 * fl * k1(f, [[421, 1], [452, 0]])).toFixed(3)})`; g.fillRect(0, 0, 512, 512); }
      // the tiny chick face in the middle
      const E = (x: number, y: number, a: number, b: number, k: string, w = 0) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fillStyle = k; g.fill(); if (w) { g.strokeStyle = P.ink; g.lineWidth = w; g.stroke(); } };
      E(c, c + 2, 112, 106, P.cap, 12); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(c - 38, c + 6, 48, 0, TAU); g.arc(c + 38, c + 6, 48, 0, TAU); g.fill(); E(c, c + 32, 82, 58, "#ffffff");
      const k = 1 + 0.35 * clamp01((v - 0.3) / 0.6); for (const s of [-1, 1]) { const x = c + s * 38, y = c + 8; E(c + s * 62, c + 44, 19, 13, P.cheek); if (calm || bl > 0.6) { g.strokeStyle = P.ink; g.lineWidth = 9; g.beginPath(); g.moveTo(x - 17, y); g.quadraticCurveTo(x, y + 14, x + 17, y); g.stroke(); } else if (sq && over) { g.strokeStyle = P.ink; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 20, y + 9); g.quadraticCurveTo(x, y - 24, x + 20, y + 9); g.stroke(); } else { E(x, y, 19 * k, 22 * k, P.ink); E(x - 6 * k, y - 8 * k, 8 * k, 8 * k, "#ffffff"); E(x + 7 * k, y + 8 * k, 4 * k, 4 * k, "#ffffff"); } }
      E(c, c + 32, 14, 9, P.beak, 5);
    });
  }
}
