// OWNER: agent b (props + overlays). THE BLOCKS, all posed by story blockAt (THE ONE table): crates (props_bxcrate), the candy HOUSES (props_bxhouse; their windows jiggle),
// the block CLOUDS (props_bxcloud; they cover the real sun disc), the far RAIN of the dream (rainAt), THE GAME CABINET (props_bxcab) + THE MEMORY TOKENS (memAt), the shop's
// produce + stock (props_bxdress), THE ROW POPS (props_bxpop). Local extras on top of blockAt: the beat breathing, the faces' reactions, the wall's left-to-right glow, the hug.
import * as THREE from "three";
import { BLOCKS, BOARDS, Block, BX_PAL as P, blockAt, shotAt, FPS, RAIN_N, rainAt, dreamAt, dreamO, MEMS, memAt, FORGETS, forgetAt, sunCoverAt, loopF, hookSide, wrapF, cycSin, clamp01, smooth, BEAT, GAP_C, WALL_U, POPS, ROWS, k1, hash2, V3 } from "./story";
import { canvasTex, decal, cylZ, ringZ, merge, tint } from "./props_kit";
import { RIM, rimMat, crateGeo, paintMap, stampMap, faceMap, halo, contact, Face, dk, lt, mixC, tintY } from "./props_bxcrate";
import { houseGeo, houseWins, houseSign } from "./props_bxhouse";
import { cloudMesh } from "./props_bxcloud";
import { Cabinet } from "./props_bxcab";
import { Dress } from "./props_bxdress";
import { Pops } from "./props_bxpop";
import { camB, ndc } from "./fx_cam";
import { NOINK } from "../bridge/ink";
export { drawStamp } from "./props_bxcrate";
const EM = new THREE.Color("#ffc24a"), WHITE = new THREE.Color(1, 1, 1), DUSKC = new THREE.Color("#d9a0dc"), HOT = new THREE.Color(1.35, 1.2, 0.82);
const mb = (m: THREE.Mesh) => m.material as THREE.MeshBasicMaterial;
/** shot 5: the sleepy faces sit where the tight framing shows them whole (u, off the crate's middle); the crates not listed keep a plain front */
const FACE5: Record<string, number> = { wG: -0.36, w0: -0.5, w5: 0, w3: 0.05, w1: 0.5, w7: 0.5, w4: -0.6 };
/** half a block's height (the giant shrinks about its middle) */
const H0 = (b: Block) => (b.h * BOARDS[b.board].u) / 2;
const POPPED = new Map(POPS.map((q) => [q.id, q.f]));
/** the wall rows light up LEFT -> RIGHT from the perfect fit (543), through PAL, all lit by 548 (x in cells from the wall's left end) */
const sweep = (f: number, cells: number) => { const g = f - BEAT.palFit - 0.4 - cells * 0.66; return g <= 0 ? 0 : k1(g, [[0, 0], [1, 1.35], [2.2, 1]]); };
class BlockObj {
  g = new THREE.Group(); private body?: THREE.Mesh; private m?: THREE.MeshPhongMaterial; private paint?: THREE.Mesh; private st?: THREE.Mesh; private fc?: THREE.Mesh; private wins: THREE.Mesh[] = []; private cloud?: THREE.Mesh; private halo?: THREE.Mesh; private sh?: THREE.Mesh;
  private maps?: Record<Face, THREE.Texture>;
  constructor(public b: Block, parent: THREE.Object3D) {
    const q = BOARDS[b.board], u = q.u, W = b.n * u, H = b.h * u;
    if (q.kind === "cloud") { this.cloud = cloudMesh(b, u); this.g.add(this.cloud); parent.add(this.g); return; }
    const crate = q.kind === "crate"; this.m = rimMat(crate ? "gloss" : "paint", crate ? 0.2 : 0.18, crate ? 0.55 : 0.35);
    this.body = new THREE.Mesh(crate ? crateGeo(b.n, b.h, u, b.col) : houseGeo(b, u), this.m); this.body.castShadow = this.body.receiveShadow = true; this.body.frustumCulled = false; this.g.add(this.body);
    this.halo = halo(b.n, b.h, u); this.halo.position.set(0, crate ? H / 2 : u * 0.8, -u * (crate ? 0.44 : 0.5)); this.halo.visible = false; this.g.add(this.halo);
    if (!crate) { this.sh = contact(W * 1.22, u * 1.35); // the houses only: lightfx (sets) owns the shades under floor crates + the cast
      parent.add(this.sh); }
    if (crate) {
      const put = (m: THREE.Texture, o: number) => { const d = decal(W, H, m, o); d.position.set(0, H / 2, u * 0.508); this.g.add(d); return d; };
      this.paint = put(paintMap(b.n, b.h, b.col), 3); this.st = put(stampMap(b.n, b.h, b.stamp, b.col), 4);
      if (q.dream) { this.maps = { sleep: faceMap(b.n, b.h, b.stamp, b.col, "sleep"), wince: faceMap(b.n, b.h, b.stamp, b.col, "wince"), happy: faceMap(b.n, b.h, b.stamp, b.col, "happy") }; this.fc = put(this.maps.sleep, 5); }
    } else { this.wins = houseWins(u, b.c); this.wins.forEach((w) => this.g.add(w)); this.g.add(houseSign(b.stamp, u, b.c)); }
    parent.add(this.g);
  }
  hide() { this.g.visible = false; if (this.sh) this.sh.visible = false; }
  update(f: number) {
    const b = this.b, S = blockAt(b, f), q = BOARDS[b.board];
    // the pop: one swollen, white-hot frame, then the confetti takes over (Pops starts on the same frame + 1)
    const pop = POPPED.get(b.id); const boom = pop !== undefined && f > pop; if (boom) { if (this.cloud || f > pop! + 5) { this.hide(); return; } this.body!.visible = false; for (const d of [this.paint, this.st, this.fc]) if (d) d.visible = false; if (this.sh) this.sh.visible = false; this.g.visible = true; const e = (f - pop! - 1) / 5; this.halo!.visible = b.board !== "wall"; mb(this.halo!).blending = THREE.AdditiveBlending; mb(this.halo!).opacity = 0.4 * (1 - e) ** 1.5; const y0 = q.o[1] + b.r * q.u; this.g.position.set(S.p[0], y0, S.p[2]); this.g.rotation.z = 0; this.g.scale.setScalar(1); this.halo!.scale.setScalar(1 + 0.25 * e); return; }
    this.g.visible = S.on; if (this.sh) this.sh.visible = S.on; if (!S.on) return;
    if (this.body) { this.body.visible = true; this.halo!.scale.setScalar(1); if (this.paint) this.paint.visible = true; }
    let glow = S.glow, sx = S.sx, sy = S.sy, x = S.p[0]; const K = this.cloud ? Math.min(S.k, 1.08) : b.id === "wG" && f >= BEAT.cut4 ? S.k : 1; let y = S.p[1] + (K < 1 && !this.cloud ? (1 - K) * H0(b) : 0);
    // a row with crates standing on it must not hop up INTO them: it swells against them instead
    if (pop !== undefined && !this.cloud && f > pop - 4) { y = q.o[1] + b.r * q.u; sy = Math.min(sy, 1.03); sx = Math.max(sx, 0.98); }
    if (b.board === "wall" && b.r < 2 && f >= BEAT.palFit) {
      glow = sweep(f, b.c + 3 + b.n / 2);
      // THE HUG: the four crates round the gap make room as he drops, then snuggle in against him
      const L = b.c + b.n === -1, R = b.c === 0; if (L || R) { const e = 0.09 * (1 - Math.exp(-(f - BEAT.palFit) / 1.6) * Math.cos((f - BEAT.palFit) * 0.9)); sx *= 1 + e / b.n; x += (L ? 1 : -1) * (e * q.u) / 2; }
    }
    if (S.sleepy > 0.5 && !S.fall) { const e = (b.h > 1 ? 0.012 : 0.009) * cycSin(f, 1, hash2(b.c, b.r)); sy *= 1 + e; sx *= 1 - 0.6 * e; }
    this.g.position.set(x, y, S.p[2]); this.g.scale.set(sx * K, sy * K, K); this.g.rotation.z = S.rz;
    if (this.cloud) { const c = mb(this.cloud).color; c.copy(WHITE); if (b.id !== "q9") c.lerp(DUSKC, 0.12 * sunCoverAt(f / FPS)).lerp(HOT, 0.75 * clamp01(glow)); return; }
    const hs = q.kind === "house"; this.m!.emissive.copy(EM).multiplyScalar((hs ? 0.05 : b.board === "wall" ? 0.4 : 0.26) * glow); if (hs) this.m!.color.setRGB(1 + 0.34 * glow, 1 + 0.26 * glow, 1 + 0.1 * glow); else this.m!.color.setRGB(1 + 0.3 * glow, 1 + 0.12 * glow, 1 - 0.25 * glow); this.halo!.visible = glow > 0.02 && b.board !== "wall"; mb(this.halo!).opacity = Math.min(1, 0.95 * glow);
    if (this.sh) { this.sh.position.set(x, BOARDS[b.board].o[1] + 0.012, S.p[2] + q.u * 0.12); const near = clamp01(1 - (S.p[1] - q.o[1]) / (q.u * 3)); mb(this.sh).opacity = near; this.sh.visible = near > 0.02 && S.p[1] > q.o[1] - 0.05; this.sh.scale.setScalar(0.6 + 0.4 * near); }
    if (this.st && this.fc && this.maps) {
      const c = q.wrap ? (hookSide(f) ? wrapF(f) : 0) : f, g = c - b.land, face: Face = glow > 0.35 ? "happy" : (g >= 0 && g < 7) || (b.r > 1 && b.board === "wall" && f >= ROWS[3].resettle && f < ROWS[3].resettle + 8) ? "wince" : "sleep", k = clamp01(S.sleepy * 1.6 - 0.3);
      mb(this.fc).map = this.maps[face]; const s5 = b.board === "wall"; mb(this.fc).opacity = s5 && FACE5[b.id] === undefined ? 0 : k; this.fc.position.x = s5 ? (FACE5[b.id] ?? 0) * q.u : 0; mb(this.st).opacity = s5 && FACE5[b.id] === undefined ? 0 : 1 - k; this.fc.visible = k > 0.01 && !(b.id === "wG" && S.fall > 0); this.st.visible = k < 0.99;   // (the giant's face pops up with its landing)
      const br = cycSin(f, 1, hash2(b.c, b.r)); this.fc.position.y = (b.h * q.u) / 2 + q.u * 0.012 * br; this.fc.scale.set(1 - 0.012 * br, 1 + 0.03 * br, 1);
    }
    const dusk = f >= 214 && f < 251 ? sunCoverAt(f / FPS) : 0;
    this.wins.forEach((w, i) => { const j = Math.max(-0.6, Math.min(0.9, S.jig)); w.scale.setScalar(1 + 0.25 * j * Math.cos(f * 1.3 + i * 2)); w.rotation.z = 0.34 * S.jig * Math.sin(f * 1.1 + i * 3); mb(w).color.setRGB(1, 1, 1).multiplyScalar(0.92 + 0.45 * Math.max(dusk, clamp01(glow))); });
  }
}
/** a day token: a round glossy badge with that day's little picture (morning sun / sunset / moon: the three DAYS), cream rim */
const token = (i: number) => {
  const g = new THREE.Group(), q = [tintY(cylZ(0.17, 0.07, 0, 0, 0, 48), dk(P.dayTag, 0.7), lt(P.dayTag, 0.1), -0.17, 0.17), tint(ringZ(0.165, 0.028, 0, 0, 0.02, 56, 16), "#fff6de")], m = new THREE.Mesh(merge(q, true), rimMat("gloss", 0.3)); m.frustumCulled = false; g.add(m);
  const d = decal(0.29, 0.29, canvasTex("bxTok" + i, 256, 256, (c) => {
    c.beginPath(); c.arc(128, 128, 126, 0, 7); c.clip(); const s = c.createLinearGradient(0, 0, 0, 256), S = [["#4fb4ff", "#c8f0ff"], ["#ff6a5a", "#ffc65a"], ["#2a1f7a", "#5a48c8"]][i]; s.addColorStop(0, S[0]); s.addColorStop(1, S[1]); c.fillStyle = s; c.fillRect(0, 0, 256, 256);
    c.fillStyle = ["#ffd93a", "#fff0a0", "#fff0c4"][i]; c.beginPath(); c.arc(128, [108, 160, 106][i], 52, 0, 7); c.fill(); if (i === 2) { c.fillStyle = "#3a2c98"; c.beginPath(); c.arc(154, 92, 44, 0, 7); c.fill(); c.fillStyle = "#fff0c4"; for (const [x, y] of [[58, 60], [196, 150], [205, 60]]) { c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); } }
    c.fillStyle = ["#5fc45a", "#b0408a", "#231a66"][i]; c.beginPath(); c.ellipse(128, 262, 170, 78, 0, 0, 7); c.fill(); c.lineCap = "round"; c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 13; c.beginPath(); c.arc(128, 128, 104, 1.1 * Math.PI, 1.32 * Math.PI); c.stroke();
  })); d.position.z = 0.05; g.add(d); return g;
};
export class Props {
  root = new THREE.Group(); private blocks: BlockObj[]; private cab: Cabinet; private rain: { g: THREE.Group }[] = []; private rg = new THREE.Group(); private mem: THREE.Group[] = []; private dress = new Dress(); private pops = new Pops(); private gap: THREE.Mesh; private gapD: THREE.Mesh; private fgt: THREE.Group[] = [];
  constructor() {
    this.blocks = BLOCKS.map((b) => new BlockObj(b, this.root)); this.cab = new Cabinet(this.root); this.root.add(this.rg, this.dress.root, this.pops.root);
    for (let i = 0; i < RAIN_N; i++) {
      // farther = hazier (into the violet night), so the rain never competes with the near crates
      const r = rainAt(i, 0), z = clamp01((-r.p[2] - 7) / 9), col = mixC(r.col, "#4a36b4", 0.3 + 0.34 * z), g = new THREE.Group(), m = new THREE.Mesh(crateGeo(1, 1, 1, col), rimMat("gloss", 0.28)); m.position.y = -0.5; m.frustumCulled = false; g.add(m);
      [paintMap(1, 1, col), faceMap(1, 1, r.stamp, col, "sleep")].forEach((t, k) => { const d = decal(1, 1, t, 3 + k); d.position.z = 0.51; g.add(d); });
      this.rain.push({ g }); this.rg.add(g);
    }
    MEMS.forEach((m, i) => { let g: THREE.Group; if (m.id === "cabinet") { g = new THREE.Group(); const q = this.cab.g.clone(); q.position.set(0, 0, 0); q.scale.setScalar(0.62); g.add(q); } else g = token(i); this.mem.push(g); this.root.add(g); });
    // the light in THE GAP behind PAL (the row lights up THROUGH him)
for (let i = 0; i < 3; i++) { const g = token(i); this.fgt.push(g); this.root.add(g); }
    // (one round light: it runs out to nothing on every side, and it is already zero where it would meet the floor; the second plane only hides the far hills' ink inside it)
    const gm = canvasTex("bxRound", 512, 512, (g) => { const im = g.createImageData(512, 512); for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const dx = (x - 256) / 250, dy = (y - 320) / (y > 320 ? 124 : 312), d = Math.hypot(dx, dy), a = Math.pow(Math.max(0, 1 - d), 1.5), i = (y * 512 + x) * 4; im.data[i] = 255; im.data[i + 1] = 196 + 50 * a; im.data[i + 2] = 84 + 130 * a; im.data[i + 3] = 255 * Math.min(1, 1.25 * a); } g.putImageData(im, 0, 0); });
    this.gap = decal(5.4, 4.4, gm, 1); mb(this.gap).toneMapped = false; mb(this.gap).blending = THREE.AdditiveBlending; this.gap.position.set(GAP_C[0], 1.66, GAP_C[2] - 0.5); this.root.add(this.gap);
    this.gapD = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 4.4), new THREE.MeshBasicMaterial({ map: gm, alphaTest: 0.4, colorWrite: false, transparent: true, depthWrite: true })); this.gapD.renderOrder = 3; this.gapD.layers.set(NOINK); this.gapD.position.copy(this.gap.position); this.root.add(this.gapD);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = shotAt(f).place, k = dreamAt(t); RIM.value.set("#ffd9a0").lerp(new THREE.Color("#8fd0ff"), k);
    for (const b of this.blocks) { const B = b.b.board; if ((B === "wall") !== (place === "sleep") || place === "lab") { b.hide(); continue; } b.update(f); }
    this.cab.g.visible = id === 3; if (id === 3) this.cab.update(t);
    this.dress.update(id, t); this.pops.update(id, f, cam);
    const gl = id !== 5 || f < BEAT.palFit ? 0 : f < BEAT.bigPop ? 0.6 * smooth((f - BEAT.palFit) / 4) : f < BEAT.bigPop + 2 ? 1 : 1 - smooth((f - BEAT.bigPop - 2) / 9); this.gap.visible = gl > 0.02; mb(this.gap).opacity = gl; const gs = f < BEAT.bigPop ? 0.62 + 0.2 * smooth((f - BEAT.palFit) / 5) : 1.05 + 0.25 * smooth((f - BEAT.bigPop) / 6);
    for (const q of [this.gap, this.gapD]) { q.scale.setScalar(gs); q.position.y = 1.66 * gs; } this.gapD.visible = gl > 0.45;
    this.fgt.forEach((g, i) => { const m = forgetAt(i, f); g.visible = id === 3 && m.k > 0.01; if (g.visible) { g.position.set(FORGETS[i].p[0], FORGETS[i].p[1] + m.bob, FORGETS[i].p[2]); g.scale.setScalar(m.k); g.rotation.z = 0.06 * Math.sin(f * 0.15 + i * 2); } });
    const O = dreamO(id), B = camB(id, f); this.rg.visible = k > 0.02; this.rg.position.set(...O);
    if (this.rg.visible) this.rain.forEach(({ g }, i) => {
      const r = rainAt(i, loopF(f)), side = i % 2 ? -1 : 1, x = side * (0.22 + 0.86 * hash2(i, 21)) * (id === 1 ? 0.19 : 0.235) * (3 - r.p[2]), y = r.p[1] + 8 * (1 - k), s = 0.68 * r.s * Math.min(1, k * 1.4);
      // a FIXED quiet zone per shot (the hero's highest reach, the watermark corner, the hook text's middle): a crate eases down to nothing over a wide soft border, whatever he does
      // (the rain falls in quick steps on the beat, so the zone is read over 13 frames around now: a crate always takes ~7 frames to come or go, never one)
      const soft = (d: number) => smooth(clamp01(d / 0.1)), far1 = id === 1 || f >= BEAT.loopCut;
      const zoneAt = (yy: number) => {
        const [nx, ny, nd] = ndc(B, [O[0] + x, O[1] + yy, O[2] + r.p[2]]), sx = (nx + 1) / 2, sy = (1 - ny) / 2, rr = 0.02 + (0.55 * s) / (2 * nd * B.th);
        const zone = (x0: number, x1: number, y0: number, y1: number) => soft(Math.max((x0 - sx) * 0.5625, (sx - x1) * 0.5625, y0 - sy, sy - y1) - rr);
        return zone(-1, 0.45, -1, 0.13) * (far1 ? zone(0.14, 0.86, 0.36, 2) : zone(0.3, 0.72, -1, 2) * zone(-1, 2, 0.34, 2));
      };
      let cs = 0; for (let q = -6; q <= 6; q++) cs += zoneAt(rainAt(i, loopF(f + q)).p[1] + 8 * (1 - (id === 1 ? dreamAt((f + q) / FPS) : k))) / 13;
      const c = smooth(clamp01((cs - 0.25) / 0.5)) * (id === 5 ? 1 - smooth((f - 536) / 7) : 1);
      g.visible = c > 0.1 && s > 0.1; g.position.set(x, y, r.p[2]); g.scale.setScalar(s * Math.max(0.01, c)); g.rotation.z = 0.12 * ((i % 3) - 1);
    });
    this.mem.forEach((g, i) => { const m = memAt(i, t); g.visible = id === 5 && m.k > 0.01; if (g.visible) { g.position.set(MEMS[i].p[0], MEMS[i].p[1] + m.bob, MEMS[i].p[2]); g.scale.setScalar(m.k * (MEMS[i].id === "cabinet" ? 1 : MEMS[i].s / 0.2)); g.rotation.z = 0.06 * Math.sin(f * 0.12 + i * 2); } });
  }
}
