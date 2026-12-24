// OWNER: lead (sets). THE RAFT = BEAN's living room: a broad flat floor with a carpet, the big boxy TV on its low cabinet, the square lamp at the outer corner, the picture wall with its last tile. THE JOURNEY: the track, the episode gates, the clock gate, the colossal cliff, the gate on the other side, the sea of clouds.
import * as THREE from "three";
import { Bat } from "./cl_bat";
import { cleanMat, glowMat, texMat } from "./cl_mat";
import { blk } from "./cl_blk";
import { ramp } from "./cl_skit";
import { outline, INKFOG } from "./cl_line";
import { NOINK } from "../bridge/ink";
import { Dyn } from "./cl_pkit";
import { Pen } from "../bridge/toon";
import { sign } from "./cl_geo";
import { untone } from "../bridge/shade";
import { wallTex, numTex, wordTex, mural, cell } from "./cl_art";
import { beavHead } from "./cl_beav";
import { Clouds, Plates, Bank } from "./cl_env";
import { LookDef, keyDir } from "./cl_looks";
import { Glows } from "./cl_glow";
import { DECK, TV, LAMP, TRACK, WALL, MUR, BEAT, NEXT_X, EDGE, hash2, shotAt, distAt, speedAt, gatesAt, clockAt, edgeAt, slideAt, tipAt, tileAt, tvAt, tvBeav, lampAt, wallShake, murkAt, smooth, clamp01, win } from "./story";
const B0 = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, fog: false });
const flat = (w: number, h: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.layers.set(NOINK); return o; };
/** the living room; origin = the middle of the carpet */
export class RaftModel {
  g = new THREE.Group(); tile = new THREE.Group(); private stuff = new THREE.Group(); private lampG = new THREE.Group(); wall = new THREE.Group(); private scr = new Dyn(640, 500); private scrM: THREE.MeshBasicMaterial; private lampM: THREE.MeshBasicMaterial; private under: THREE.MeshBasicMaterial; private halo: Glows;
  constructor(parent: THREE.Object3D) {
    const G = this.g, X = DECK.x, Z = DECK.z, C = cleanMat(); parent.add(G);
    { const b = new Bat(); blk(b, -X, X, -0.3, -0.045, -Z, Z, ["#3a2390", "#5a3cc4"], 0.05); blk(b, -X - 0.03, X + 0.03, -0.09, -0.025, -Z - 0.03, Z + 0.03, "#ffd23c", 0.03, C, 4); outline(b.build(G, true), 0.004); const c = new Bat(); blk(c, -X + 0.1, X - 0.1, -0.06, -0.008, -Z + 0.1, Z - 0.1, "#fff0d0", 0.024, C, 4); blk(c, -X + 0.24, X - 0.24, -0.05, 0.0, -Z + 0.24, Z - 0.24, "#ff7a6a", 0.024, C, 4); blk(c, -X + 0.42, X - 0.42, -0.05, 0.004, -Z + 0.42, Z - 0.42, "#e8506a", 0.024, C, 4); outline(c.build(G, true), 0.004); }
    this.under = new THREE.MeshBasicMaterial({ color: "#7af0ff", fog: false }); { const u = new THREE.Mesh(new THREE.BoxGeometry(2 * X - 0.5, 0.05, 2 * Z - 0.4), this.under); u.position.y = -0.325; u.layers.set(NOINK); G.add(u); }
    // ---- the picture wall: a dark back, the painted tiles in front of it, the hole, the last tile
    { const W = WALL, w = W.nx * W.t, h = W.ny * W.t, x0 = W.x, b = new Bat(), xm = x0 + w / 2, hx = x0 + (W.cx + 0.5) * W.t, hy = (W.cy + 0.5) * W.t; blk(b, x0 - 0.05, x0 + w + 0.05, -0.02, h + 0.0, W.z - 0.2, W.z - 0.06, "#1c1248", 0.02); blk(b, x0 - 0.05, x0 + w + 0.05, -0.02, 0.09, W.z - 0.12, W.z + 0.05, "#ffd23c", 0.02); outline(b.build(this.wall, true), 0.0);
      const map = wallTex(), mt = texMat(map), part = (c0: number, c1: number, r0: number, r1: number) => { const g = new THREE.BoxGeometry((c1 - c0) * W.t, (r1 - r0) * W.t, 0.07), uv = g.getAttribute("uv") as THREE.BufferAttribute, n = g.getAttribute("normal"), p = g.getAttribute("position"); for (let i = 0; i < uv.count; i++) { const u = (p.getX(i) + ((c0 + c1) / 2) * W.t) / w, v = (p.getY(i) + ((r0 + r1) / 2) * W.t) / h, in1 = n.getZ(i) > 0.5 ? 1 : 0.995; uv.setXY(i, Math.min(0.998, Math.max(0.002, u * in1 + 0.0025 * (1 - in1))), Math.min(0.998, v * in1)); } const m = new THREE.Mesh(g, mt); m.position.set(x0 + ((c0 + c1) / 2) * W.t, ((r0 + r1) / 2) * W.t, W.z - 0.035); m.receiveShadow = true; m.castShadow = true; m.layers.set(NOINK); return m; };
      const parts = [part(0, W.nx, 0, W.cy), part(0, W.cx, W.cy, W.ny), part(W.cx + 1, W.nx, W.cy, W.ny)]; this.wall.add(...parts);
      // its ink: the outline of the whole wall and of the notch, one closed line
      const L = 0.0075, ink = new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false }), bar = (xa: number, xb: number, ya: number, yb: number) => { const o = flat(xb - xa, yb - ya, ink); o.position.set((xa + xb) / 2, (ya + yb) / 2, W.z + 0.002); this.wall.add(o); }; const nx0 = hx - W.t / 2, nx1 = hx + W.t / 2, ny0 = hy - W.t / 2; bar(x0 - L, nx0 + L, h - L, h + L); bar(nx1 - L, x0 + w + L, h - L, h + L); bar(x0 - L, x0 + L, 0, h + L); bar(x0 + w - L, x0 + w + L, 0, h + L); bar(nx0 - L, nx0 + L, ny0 - L, h + L); bar(nx1 - L, nx1 + L, ny0 - L, h + L); bar(nx0 - L, nx1 + L, ny0 - L, ny0 + L);
      const back = flat(W.t, W.t, new THREE.MeshBasicMaterial({ color: "#120a34", fog: false })); back.position.set(hx, hy, W.z - 0.05); this.wall.add(back);
      { const t = this.tile, s = W.t; const k = flat(s + 0.03, s + 0.03, ink); k.position.z = 0.012; const f = new THREE.Mesh(cell(s - 0.012, s - 0.012, W.cx, W.cy, W.nx, W.ny), mt); f.position.z = 0.018; f.layers.set(NOINK); f.receiveShadow = false; const e = new THREE.Mesh(new THREE.BoxGeometry(s, s, 0.06), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); e.castShadow = true; e.layers.set(NOINK); t.add(k, f, e); t.position.set(hx, hy, W.z); this.wall.add(t); }
      void xm; G.add(this.wall); }
    // ---- the big boxy TV on its low cabinet
    { const s = this.stuff, b = new Bat(), x = TV.x, zf = TV.z; blk(b, x - 0.27, x + 0.27, 0.0, 0.4, zf - 0.46, zf - 0.02, ["#1f8a9a", "#3cc8c4"], 0.03); blk(b, x - 0.295, x + 0.295, 0.37, 0.44, zf - 0.48, zf + 0.01, "#ffd23c", 0.025, C, 4); blk(b, x - 0.265, x + 0.265, 0.44, 0.97, zf - 0.42, zf - 0.03, ["#e85a2a", "#ff8a3c"], 0.06, C, 5); blk(b, x - 0.23, x + 0.23, TV.y - 0.19, TV.y + 0.19, zf - 0.08, zf - 0.012, "#2a1a5c", 0.03, C, 4); outline(b.build(s, true), 0.004);
      this.scrM = new THREE.MeshBasicMaterial({ map: this.scr.tex, fog: false }); const m = flat(TV.w, TV.h, this.scrM); m.position.set(x, TV.y, zf - 0.008); s.add(m); G.add(s); }
    // ---- the square lamp at the outer corner: a broad box with a broad square shade
    { const b = new Bat(), l = this.lampG; blk(b, -0.2, 0.2, 0, 0.42, -0.2, 0.2, ["#5a2aa8", "#8a4ae0"], 0.03); outline(b.build(l, true), 0.004); this.lampM = new THREE.MeshBasicMaterial({ color: "#ffe28a", fog: false }); const sh = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.62), this.lampM); sh.position.y = 0.66; sh.layers.set(NOINK); sh.castShadow = false; const mm = sh; l.add(mm); outline([mm], 0.0); const r = new Bat(); blk(r, -0.33, 0.33, 0.42, 0.475, -0.33, 0.33, "#ffb02e", 0.01); blk(r, -0.33, 0.33, 0.85, 0.9, -0.33, 0.33, "#ffb02e", 0.01); outline(r.build(l, false), 0.004); l.position.set(LAMP.x, 0, LAMP.z); G.add(l); this.halo = new Glows(l, [{ p: new THREE.Vector3(0, 0.66, 0), s: 2.4 }], 0.2, true); }
    void glowMat;
  }
  /** the TV's picture */
  private screen(f: number) {
    const t = tvAt(f), W = 640, H = 500; this.scrM.color.setScalar(t.k ? Math.min(1.25, t.k) : 0.95);
    const pose = t.m === "beav" ? tvBeav(f) : null; this.scr.set(t.m + (t.m === "num" ? t.n : "") + (pose ? JSON.stringify([pose.look, pose.pitch, pose.lidL, pose.lidR, pose.eyeK, pose.happy, pose.brow, pose.mouth].map((v) => (typeof v === "number" ? Math.round(v * 60) : Array.isArray(v) ? v.map((q) => Math.round(q * 60)) : v))) : ""), (g) => {
      if (t.m === "off") { g.fillStyle = "#1c1546"; g.fillRect(0, 0, W, H); g.fillStyle = "#2c2464"; g.beginPath(); g.moveTo(0, 0); g.lineTo(230, 0); g.lineTo(0, 300); g.fill(); return; }
      if (t.m === "hall") { const s = 640 / 3.7; g.save(); g.translate(W / 2 - 5.5 * s, H / 2 - (MUR.ny - 3.5) * s); g.scale(s / 100, s / 100); mural(g, 100); g.restore(); g.fillStyle = "#120a34"; g.fillRect(W / 2 - s / 2, H / 2 - s / 2, s, s); g.lineWidth = 9; g.strokeStyle = "#160c2c"; g.strokeRect(W / 2 - s / 2, H / 2 - s / 2, s, s); return; }
      if (t.m === "num") { g.fillStyle = "#22b8d8"; g.fillRect(0, 0, W, H); g.fillStyle = "#7af0e0"; g.beginPath(); g.moveTo(0, 0); g.lineTo(300, 0); g.lineTo(0, 390); g.fill(); g.fillStyle = "#ff5a7a"; g.beginPath(); g.roundRect(W / 2 - 190, 60, 380, 380, 50); g.fill(); g.lineWidth = 16; g.strokeStyle = "#160c2c"; g.stroke(); sign(g, String(t.n), W / 2, 262, t.n > 9 ? 250 : 320, "#ffffff", "#160c2c", 0.1); return; }
      const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "#4ad4f0"); q.addColorStop(1, "#8af0d8"); g.fillStyle = q; g.fillRect(0, 0, W, H); const p = new Pen(g), k = 1.32; g.save(); g.translate(W / 2 - 300 * k, 262 - (975 - 0.77 * 472.4) * k); g.scale(k, k); beavHead(p, pose!, -2.3); g.restore();
    });
  }
  update(f: number) {
    const id = shotAt(f).id, s = slideAt(f), l = lampAt(f), t = tileAt(f); this.screen(f); this.stuff.position.x = s; this.lampG.position.x = LAMP.x + s * 0.85; this.wall.position.x = wallShake(f);
    this.tile.position.set(WALL.x + (WALL.cx + 0.5) * WALL.t + t.x, (WALL.cy + 0.5) * WALL.t + t.y, WALL.z); this.tile.rotation.z = -t.r;
    const dark = id === 5 ? 1 - 0.8 * smooth((f - BEAT.cloud) / 9) : 1, q = l * dark; this.lampM.color.set("#7a68a8").lerp(new THREE.Color("#ffe28a"), q); this.halo.col(0, new THREE.Color("#ffb84a"), 0.55 * q); this.g.updateMatrixWorld(true); const v = new THREE.Vector3(0, 0.66, 0).applyMatrix4(this.lampG.matrixWorld); this.halo.pos(0, v); this.halo.commit(q > 0.05); this.halo.mesh.matrixWorld.identity(); this.under.color.set("#7af0ff").multiplyScalar(0.8 + 0.3 * clamp01(speedAt(f)));
  }
}
const GC: [string, string, string][] = [["#e8344e", "#ff6a5a", "#d02a48"], ["#12a0b0", "#3cd8c8", "#0c7a90"], ["#6a3ad0", "#9a6af0", "#5a2ab8"]];
/** one gate: two broad flat pillars, one beam, a big number on each pillar */
class Gate {
  g = new THREE.Group(); near = new THREE.Group(); plates: THREE.MeshBasicMaterial[] = [];
  constructor(parent: THREE.Object3D, public v: number) { const c = GC[v], y0 = TRACK.y - 0.4; for (const s of [-1, 1]) { const b = new Bat(), G = s > 0 ? this.near : this.g; blk(b, -0.28, 0.28, y0, 3.9, s * 2.35, s * 3.45, [c[0], c[1]], 0.05); blk(b, -0.33, 0.33, y0, y0 + 0.5, s * 2.3, s * 3.5, "#ffd23c", 0.04); outline(b.build(G, false), 0.004); for (const e of [-1, 1]) { const m = B0(numTex(1, c[2])), o = flat(0.86, 0.86, m); o.position.set(e * 0.285, 1.95, s * 2.9); o.rotation.y = (e * Math.PI) / 2; G.add(o); this.plates.push(m); } } const b = new Bat(); blk(b, -0.33, 0.33, 3.8, 4.7, -3.6, 3.6, ["#ffb82e", "#ffe05a"], 0.06); outline(b.build(this.g, false), 0.004); this.g.add(this.near); parent.add(this.g); }
  set(x: number, n: number, near: boolean) { this.g.visible = true; this.g.position.x = x; this.near.visible = near; for (const m of this.plates) m.map = numTex(n, GC[this.v][2]); }
}
export class Journey {
  root = new THREE.Group(); private raft: RaftModel; private tr = new THREE.Group(); private plates: Plates; private plates2: Plates; private gates: Gate[] = []; private clock = new THREE.Group(); private cliff = new THREE.Group(); private far = new THREE.Group(); private next: THREE.MeshBasicMaterial; private door = new THREE.MeshBasicMaterial({ color: "#fff2a0", fog: false }); private nextG: Glows; private sea: Clouds; private low: Clouds; private murk: Clouds; private wisps: Clouds;
  constructor() {
    const R = this.root; this.raft = new RaftModel(R);
    { const b = new Bat(), z = TRACK.z, y = TRACK.y, L = 200;   // (long bars in short pieces: a triangle of a hundred metres leaves hairlines across the picture)
      const bar = (y0: number, y1: number, z0: number, z1: number, c0: string, c1: string) => { const g = new THREE.BoxGeometry(L, y1 - y0, Math.abs(z1 - z0), L * 2, 1, 1); b.add(ramp(g, new THREE.Matrix4().makeTranslation(-L / 2, (y0 + y1) / 2, (z0 + z1) / 2), c0, c1), cleanMat()); };
      bar(y - 0.45, y - 0.02, -z - 0.06, z + 0.06, "#3a1c8a", "#6a48d8"); for (const s of [-1, 1]) bar(y - 0.16, y + 0.1, s * (z + 0.02), s * (z + 0.24), "#ffd23c", "#ffd23c"); for (const m of b.build(this.tr, false)) outline([m], 0.004); this.plates = new Plates(this.tr, 200, z); this.plates.mesh.position.y = y; R.add(this.tr); }
    for (let v = 0; v < 3; v++) for (let k = 0; k < 4; k++) this.gates.push(new Gate(R, v));
    // ---- the clock gate: one huge square clock
    { const c = this.clock, b = new Bat(); blk(b, -0.3, 0.3, TRACK.y, 3.2, -3.4, -2.35, ["#2a7ae0", "#4ab8ff"], 0.05); blk(b, -0.33, 0.33, 2.35, 3.35, -3.5, -0.75, ["#2a7ae0", "#4ab8ff"], 0.05); outline(b.build(c, false), 0.004); const s = new THREE.Group(), q = new Bat(); blk(q, -1.02, 1.02, -0.56, 0.56, -0.24, 0, "#ffd23c", 0.08, cleanMat(), 4); blk(q, -0.94, 0.94, -0.48, 0.48, -0.1, 0.012, "#160c3a", 0.04, cleanMat(), 4); outline(q.build(s, false), 0.004);
      const m = flat(1.8, 0.88, B0(clockTex())); m.position.z = 0.0205; s.add(m); s.position.set(0.36, 2.8, -0.23); s.scale.setScalar(0.9); s.rotation.y = (48 * Math.PI) / 180; c.add(s); R.add(c); }
    // ---- the colossal cliff: broad clean faces of dark cloud rock, plunging; on the other side the next gate
    { const b = new Bat(), side = (G: Bat, sg: number, x0: number) => { const f = (a: number, w: number, y1: number, z0: number, z1: number, c: [string, string]) => blk(G, x0 + sg * a, x0 + sg * (a + w), -46, y1, z0, z1, c, 0.25, cleanMat(), 3); f(0, 60, TRACK.y - 0.44, -9, 2.6, ["#2a1a8a", "#8a5af0"]); f(1.5, 60, -3.2, -9, 4.2, ["#24147a", "#7046d8"]); f(4.4, 60, -6.4, -9, 6.2, ["#1c1068", "#5a34bc"]); }; side(b, -1, 0); outline(b.build(this.cliff, false), 0.02); R.add(this.cliff);
      const q = new Bat(); blk(q, 0, 60, TRACK.y - 1.25, TRACK.y - 0.44, -9, 2.0, ["#e8743a", "#ffb83a"], 0.25, cleanMat(), 3); /* (a broad low island: never two tall walls with a slit between them) */ outline(q.build(this.far, false), 0.02); const pz = new Plates(this.far, 26, 2.9); pz.mesh.position.set(26.2, TRACK.y - 0.43, -3.2); this.plates2 = pz;
      const g = new THREE.Group(), w = new Bat(), y = TRACK.y - 0.44; for (const s of [-1, 1]) { blk(w, s * 0.78, s * 1.3, 0, 2.7, -0.2, 0.2, ["#e8344e", "#ff7a5a"], 0.05); blk(w, s * 0.72, s * 1.36, 0, 0.36, -0.26, 0.26, "#ffd23c", 0.04); } blk(w, -1.42, 1.42, 2.55, 3.65, -0.24, 0.24, ["#ffb82e", "#ffe05a"], 0.06); outline(w.build(g, false), 0.004); this.next = B0(wordTex("next", "NEXT", 1040, 400, 330, "#ff3d6e")); const m = flat(2.5, 0.96, this.next); m.position.set(0, 3.1, 0.25); g.add(m); const gl = flat(1.56, 2.6, this.door); gl.position.set(0, 1.3, -0.1); g.add(gl); g.scale.setScalar(0.79); g.position.set(1.35, y, -2.5); g.rotation.y = (-30 * Math.PI) / 180; this.far.add(g); this.nextG = new Glows(R, [{ p: new THREE.Vector3(), s: 9, bias: -0.6 }], 0.2, true); R.add(this.far); }
    // ---- the clouds
    const bk: Bank[] = []; for (let i = 0; i < 46; i++) { const h = (n: number) => hash2(i, n), z = i % 2 ? -9 - 62 * Math.pow(h(1), 1.2) : 6 + 26 * h(1); bk.push({ p: [i * (170 / 46), -5.5 - 2.6 * h(2) - Math.max(0, z) * 0.22, z], w: 13 + 11 * h(3) + 0.14 * Math.abs(z), s: i }); } for (let i = 0; i < 16; i++) bk.push({ p: [i * (170 / 16) + 3, -6.5 - 2 * hash2(i, 9), -3 + 6 * hash2(i, 8)], w: 13 + 5 * hash2(i, 7), s: 60 + i }); this.sea = new Clouds(R, bk);
    // the cliff looks down on broad flat sheets of cloud
    this.low = new Clouds(R, Array.from({ length: 34 }, (_, i): Bank => ({ p: [-16 + 2.6 * i, -4.6 - 1.6 * (i % 3) - hash2(i, 41), -3 - 5.5 * (i % 5) - 3 * hash2(i, 42)], w: 11 + 5 * hash2(i, 43), s: 300 + i })), true);
    this.wisps = new Clouds(R, Array.from({ length: 9 }, (_, i): Bank => ({ p: [i * (90 / 9), 0.2 + 2.2 * hash2(i, 21) + (i % 2) * 1.6, i % 2 ? -7.5 - 5 * hash2(i, 22) : -9 - 6 * hash2(i, 23)], w: 2.6 + 2.2 * hash2(i, 24), s: 90 + i })));
    this.murk = new Clouds(R, Array.from({ length: 16 }, (_, i): Bank => ({ p: [0, i % 2 ? 2.2 + 0.5 * hash2(i, 31) + 0.1 * (i % 3) : -0.72 - 0.12 * hash2(i, 31), i % 2 ? -0.75 - 0.5 * hash2(i, 32) : 1.55 + 0.3 * hash2(i, 32)], w: 2.6 + 0.8 * hash2(i, 33), s: 120 + i })));
  }
  update(f: number, LK: LookDef) {
    untone(LK.fog[0], INKFOG.c.value); INKFOG.r.value.set(LK.fog[1] * 1.2, LK.fog[2]); const id = shotAt(f).id, D = distAt(f), v = Math.abs(speedAt(f)), e = id === 15 ? edgeAt(f) : 60, fog = LK.fog[0], fr: [number, number] = [LK.fog[1], LK.fog[2]], tip = tipAt(f); this.raft.update(f); this.raft.g.rotation.z = -tip;
    this.tr.position.x = e; this.plates.look(LK.tr, fog, fr, D + e, v * 0.8);
    const near = id === 2 || id === 14; this.gates.forEach((g) => (g.g.visible = false)); const used = [0, 0, 0]; if (id !== 15) for (const q of gatesAt(f).sort((a, b) => Math.abs(a.x) - Math.abs(b.x))) { const c = q.n % 3; if (used[c] < 4) this.gates[c * 4 + used[c]++].set(q.x, q.n, near); }
    const c = clockAt(f); this.clock.visible = c.on; this.clock.position.x = c.x + 1.15; this.cliff.visible = this.far.visible = id === 15; this.nextG.commit(false); if (id === 15) { this.cliff.position.x = e; const X = e - EDGE + NEXT_X - 1.35; this.far.position.x = X; this.plates2.look(LK.tr, fog, fr, 0, 0); const k = 0.2 + 0.8 * smooth((f - BEAT.next) / 3) + 0.4 * win(f, BEAT.next, BEAT.next + 9, 2, 6), pu = 1 + 0.12 * Math.sin((f - BEAT.next) * 0.35) * (f > BEAT.next ? 1 : 0); untone("#ffffff", this.next.color); this.next.color.multiplyScalar(0.3 + 0.7 * Math.min(1.1, k)); this.door.color.set("#5a3aa8").lerp(new THREE.Color("#fff2a0"), clamp01(k * 1.3 - 0.3)); this.nextG.pos(0, new THREE.Vector3(X + 1.35, 1.4, -2.5)); this.nextG.col(0, new THREE.Color("#ff9a3a"), 0.6 * k * pu); this.nextG.commit(true); }
    const sun = keyDir({ sunAz: LK.sunAz, sunEl: Math.max(30, LK.sunEl) }); this.sea.mesh.visible = id !== 15; this.low.mesh.visible = id === 15; this.low.look(["#d4dcff", "#93a2f2", "#5a4cc4"], fog, fr, sun); this.low.scroll(EDGE - e, 0, 170, 0.5); this.tr.scale.z = id === 15 ? 0.88 : 1; this.sea.look(LK.cl, fog, fr, sun); this.sea.scroll(D * 0.8, id === 15 ? -7 : id === 17 ? 0.6 : 0);
    this.wisps.mesh.visible = id !== 15 && id !== 5 && id !== 17; this.wisps.look(LK.cl, fog, [30, 120], sun); this.wisps.scroll(D * 0.9, 0, 90, 0.6);
    const m = murkAt(f); this.murk.mesh.visible = id === 5; if (id === 5) { this.murk.look(LK.cl, fog, [40, 140], sun); this.murk.scroll(0, 0, 30, 0.5); this.murk.banks.forEach((b, i) => { b.p[0] = -2.6 + (i >> 1) * 0.78 + (i % 2 ? 5.5 : 7) * (1 - m) + 0.6 * hash2(i, 41); }); this.murk.scroll(0, 0, 60, 0.5); }
    void clamp01;
  }
}
const clockTex = () => { const c = document.createElement("canvas"); c.width = 1440; c.height = 704; const g = c.getContext("2d")!; g.fillStyle = "#160c3a"; g.fillRect(0, 0, 1440, 704); g.fillStyle = "#2a1c6a"; g.beginPath(); g.roundRect(26, 26, 1388, 652, 50); g.fill();
  // square seven-part digits: 3 : 0 0
  const seg = (x: number, on: string) => { const W = 330, H = 540, t = 92, y = 82, P: Record<string, number[]> = { a: [0, 0, W, t], g: [0, (H - t) / 2, W, t], d: [0, H - t, W, t], b: [W - t, 0, t, H / 2 + t / 2], c: [W - t, H / 2 - t / 2, t, H / 2 + t / 2], e: [0, H / 2 - t / 2, t, H / 2 + t / 2], f: [0, 0, t, H / 2 + t / 2] }; g.beginPath(); for (const k of on) { const [a, b, w, h] = P[k]; g.roundRect(x + a, y + b, w, h, 20); } g.fillStyle = "#ffe25a"; g.fill(); }; seg(120, "abgcd"); seg(620, "abcdef"); seg(1000, "abcdef"); g.fillStyle = "#ffe25a"; g.beginPath(); g.roundRect(492, 210, 88, 88, 18); g.roundRect(492, 408, 88, 88, 18); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
