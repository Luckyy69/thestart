// OWNER: agent a (sets). THE PARK (local to PARK; shots 1 "golden" -> "shade" (178-196), 2 "shade", 3 "shade" -> "golden" (664-682), 4
// "golden" = THE LOOP). A cartoon park at golden hour closed by the hedges, the round trees, the meadow, the rolling hills and the sky, lit by
// the WORLD rig + lightfx (see sets_layout PARKD). The sky dome is world's (looks); THE SUN DISC + THE CLOUD are drawn HERE (world's sprite
// stays off in every look) so the cloud covers the disc EXACTLY on cloudAt (over it 171-191, "Now" 191; off again 662-680, "I like you" 672).
//   THE LAWN      a soft painted lawn (mowing stripes, clover tufts, tiny daisies) out past every camera + a soft sandy PATH curving behind
//                 the bench (never under a face) + a meadow beyond the hedges with low swells.
//   THE HEDGES    low round hedges + little flower bushes along PK_HEDGE_Z.
//   THE TREES     big ROUND park trees (chunky trunks, lumpy canopies, a backlit rim) screen-left + far right, never behind a face.
//   THE BUSH      THE ROUND BUSH (BUSH_C, BUSH_R, top BUSH_H) behind the blanket, screen-right: a big lumpy round shrub (soft leaf clumps,
//                 a few pink berries); the two scientists hide behind it (cast's) and peek over its lumpy top.
//   THE HILLS     layered round hills: a NEAR green ridge with a soft saddle at the sun's bearing, a few round trees on the crests (never
//                 behind the sun), FAR lilac hills beyond.
//   THE SUN DISC  a camera-facing card at PK_SUN_BEARING, PK_DISC_EL (hot cream core, crisp warm rim, soft halo), dimmed by sunAt.glow.
//   THE CLOUD     one big soft ROUND cartoon cumulus card (round puffs: cream-white tops, a lilac underside, a GOLD rim when it sits on the
//                 sun) parked CLOUD_DB deg screen-right of the sun at CLOUD_EL (frame 0); cloudAt.x slides it over the disc + back.
// The watermark corner (inWatermark) keeps plain sky / canopy. Static except the sun + the cloud (loop-safe: 805 == 0).
// LEAD PLACEHOLDER: agent a BUILDS + tunes (the lumpy bush, the path, the park trees, the cloud's look, the halo).
import * as THREE from "three";
import { PARK, LG_PAL, cloudAt, sunAt, FPS, PK_SUN_BEARING, PK_DISC_EL, CLOUD_DB, CLOUD_EL, CLOUD_R } from "./story";
import { PARKD, inWatermark } from "./sets_layout";
import { hm, rimMat } from "./sets_mat";
import { lump, ribbon } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

const H = PARKD, P = LG_PAL;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------------------------------------------------------------- THE SUN DISC + THE CLOUD (the park's visible light source + its cause)
/** the disc's angular radius (deg, the bright core) + its sprite's half size (deg, incl. the soft halo) */
const SUN_CORE = 1.35, SUN_SPR = 2.9;
/** THE CLOUD card's half size (deg) as multiples of CLOUD_R: wide + a little flat (the puffs fill ~12-98 % across, 12-90 % down, so the
 *  parked cloud leaves the disc free at frame 0 and keeps its top under the hook band; centred on the disc it hides it whole) */
const CLOUD_WK = 1.75, CLOUD_HK = 1.1;
/** unit WORLD direction for a bearing / elevation (deg) */
const dirW = (bearing: number, el: number) => {
  const b = (bearing * Math.PI) / 180, e = (el * Math.PI) / 180;
  return V(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e));
};
/** the disc + the cloud sit this far from the lens (inside world's 1100 m sky dome, beyond every hill); the cloud in front of the disc */
export const SUN_DIST = 900, CLOUD_DIST = 860;
/** THE CLOUD's bearing / elevation now (deg): parked CLOUD_DB screen-right of the sun at CLOUD_EL (x 0), centred on the disc (x 1) */
export const cloudDirAt = (t: number) => {
  const x = cloudAt(t).x;
  return { bearing: PK_SUN_BEARING + CLOUD_DB * (1 - x), el: CLOUD_EL + (PK_DISC_EL + 0.4 - CLOUD_EL) * x };
};
/** THE SUN DISC: a cartoon sun: a hot white-yellow core, a crisp saturated orange rim, then a soft warm halo */
const discTex = () => ctex("lgSunDisc2", 256, 256, (g) => {
  const c = 128, k = SUN_CORE / SUN_SPR, gr = g.createRadialGradient(c, c, 0, c, c, c);
  gr.addColorStop(0, "rgba(255,255,236,1)"); gr.addColorStop(k * 0.55, "rgba(255,250,200,1)"); gr.addColorStop(k * 0.86, "rgba(255,226,110,1)");
  gr.addColorStop(k * 0.95, "rgba(255,170,50,1)"); gr.addColorStop(k * 1.0, "rgba(255,138,40,1)"); gr.addColorStop(k * 1.07, "rgba(255,160,70,0.55)");
  gr.addColorStop(k * 1.45, "rgba(255,180,100,0.22)"); gr.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** THE CLOUD's puffs (px on a 768 x 480 card): a flat-ish base, a tall round crown left of centre, a long tail to the right */
const PUFFS: [number, number, number][] = ([
  [178, 352, 74], [290, 336, 100], [420, 326, 112], [548, 340, 98], [660, 368, 70],
  [150, 302, 58], [246, 250, 88], [372, 196, 118], [508, 232, 98], [618, 298, 78],
] as [number, number, number][]).map(([x, y, r]) => [x, y + 22, r]);
/** the cloud's FLAT BASE (px): every puff is cut here, the ink runs straight along it */
const CLOUD_BASE = 418;
const puffPath = (g: CanvasRenderingContext2D, dr: number, dx = 0, dy = 0, kr = 1) => {
  g.beginPath(); for (const [x, y, r] of PUFFS) { g.moveTo(x + dx + r * kr + dr, y + dy); g.arc(x + dx, y + dy, r * kr + dr, 0, Math.PI * 2); }
};
/** fill the puffs (grown by dr) cut flat at CLOUD_BASE + dr */
const puffFill = (g: CanvasRenderingContext2D, dr: number, col: string) => {
  g.save(); g.beginPath(); g.rect(0, 0, 768, CLOUD_BASE + dr); g.clip(); g.fillStyle = col; puffPath(g, dr); g.fill(); g.restore();
};
/** THE CLOUD: an ink-outlined cartoon cumulus: a lilac underside, cream-white tops, a soft warm sheen on the sun side (left) */
const cloudTex = () => ctex("lgCloud2", 768, 480, (g) => {
  puffFill(g, 5, P.ink);
  puffFill(g, 0, P.cloudB);
  g.save(); g.beginPath(); g.rect(0, 0, 768, CLOUD_BASE); g.clip(); puffPath(g, 0); g.clip();
  g.fillStyle = P.cloudA; puffPath(g, 0, -8, -22, 0.9); g.fill();
  const sh = g.createLinearGradient(100, 0, 520, 0); sh.addColorStop(0, "rgba(255,226,170,0.55)"); sh.addColorStop(1, "rgba(255,226,170,0)");
  g.fillStyle = sh; puffPath(g, 0, -8, -22, 0.9); g.fill();
  // a soft lilac belly shade toward the flat base (no line: a calm shape)
  const bl = g.createLinearGradient(0, CLOUD_BASE - 70, 0, CLOUD_BASE); bl.addColorStop(0, "rgba(200,190,230,0)"); bl.addColorStop(1, "rgba(200,190,230,0.6)");
  g.fillStyle = bl; g.fillRect(0, CLOUD_BASE - 70, 768, 70);
  g.restore();
});
/** THE CLOUD's GOLD RIM (additive): a soft warm glow just OUTSIDE the silhouette, strongest on the top (the sun behind it) */
const rimTex = () => ctex("lgCloudRim", 768, 480, (g) => {
  g.save(); g.shadowColor = "rgba(255,200,110,1)"; g.shadowBlur = 34; g.beginPath(); g.rect(0, 0, 768, CLOUD_BASE - 10); g.clip();
  g.fillStyle = "rgba(255,214,140,1)"; puffPath(g, 9); g.fill(); g.restore();
  g.globalCompositeOperation = "destination-out"; puffFill(g, 3, "#000");
  g.globalCompositeOperation = "destination-in";
  const v = g.createLinearGradient(0, 40, 0, 470); v.addColorStop(0, "rgba(0,0,0,1)"); v.addColorStop(0.6, "rgba(0,0,0,0.75)"); v.addColorStop(1, "rgba(0,0,0,0.15)");
  g.fillStyle = v; g.fillRect(0, 0, 768, 480);
});

/** a rolling HILL: a bell (1 - r^2)^2 that meets the lawn TANGENTIALLY (no crease = no ink line along its foot), a soft seeded wobble */
const hillGeo = (rx: number, rz: number, h: number, seed: number, rings = 22, segs = 72) => {
  const pos: number[] = [], idx: number[] = [], a0 = seed * 1.7, a1 = seed * 0.9;
  for (let i = 0; i <= rings; i++) for (let j = 0; j < segs; j++) {
    const r = i / rings, a = (j / segs) * Math.PI * 2, w = 1 + 0.06 * Math.sin(a * 3 + a0) + 0.04 * Math.sin(a * 5 + a1);
    const y = h * (1 - r * r) ** 2 * (1 + 0.05 * Math.sin(a * 2 + a1));
    pos.push(Math.cos(a) * rx * r * w, y, Math.sin(a) * rz * r * w);
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < segs; j++) {
    const a = i * segs + j, b = i * segs + ((j + 1) % segs), c = a + segs, d = b + segs;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};

// ---------------------------------------------------------------- textures
/** the lawn: soft green with mowing stripes, clover tufts + tiny daisies (1024 px = one tile) */
const lawnTex = () => ctex("lgLawn", 1024, 1024, (g, r) => {
  g.fillStyle = P.grass; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "rgba(255,255,210,0.07)" : "rgba(30,80,30,0.06)"; g.fillRect(i * 128, 0, 128, 1024); }
  for (let i = 0; i < 260; i++) { const x = r() * 1024, y = r() * 1024, s = 10 + r() * 26; g.fillStyle = r() < 0.5 ? "rgba(200,240,140,0.10)" : "rgba(40,100,40,0.09)"; g.beginPath(); g.ellipse(x, y, s, s * 0.6, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 9000; i++) { g.fillStyle = r() < 0.5 ? "rgba(210,245,150,0.14)" : "rgba(40,90,40,0.11)"; g.fillRect(r() * 1024, r() * 1024, 2, 5); }
  for (let i = 0; i < 80; i++) {
    const x = r() * 1024, y = r() * 1024; g.fillStyle = "#ffffff";
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; g.beginPath(); g.arc(x + Math.cos(a) * 4, y + Math.sin(a) * 4, 3, 0, 7); g.fill(); }
    g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill();
  }
});
const meadowTex = () => ctex("lgMeadow", 512, 512, (g, r) => {
  g.fillStyle = "#78b450"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 400; i++) { const x = r() * 512, y = r() * 512, s = 6 + r() * 20; g.fillStyle = r() < 0.5 ? "rgba(190,230,120,0.12)" : "rgba(40,90,40,0.12)"; g.beginPath(); g.ellipse(x, y, s, s * 0.5, 0, 0, 7); g.fill(); }
});

export class ParkShell {
  root = new THREE.Group();
  private sun: THREE.Mesh; private cloud: THREE.Mesh; private rim: THREE.Mesh;
  constructor() {
    const R = this.root;
    R.position.set(...PARK);
    const add = <T extends THREE.Object3D>(o: T, cast = true): T => { o.castShadow = cast; o.receiveShadow = true; R.add(o); return o; };
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => add(new THREE.Mesh(g, m), cast);

    // ---- the lawn (ONE plane from behind every camera back under the hills: no seam line in any frame) + the path + the meadow ----
    const LZ0 = -58, LZ1 = H.frontZ + 8, LW = 140;
    const lt = lawnTex().clone(); lt.wrapS = lt.wrapT = THREE.RepeatWrapping; lt.repeat.set(LW / 7.2, (LZ1 - LZ0) / 6.4); lt.needsUpdate = true;
    const lawn = mesh(new THREE.PlaneGeometry(LW, LZ1 - LZ0), hm("lgLawn", { color: "#ffffff", map: lt }), false);
    lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 0, (LZ0 + LZ1) / 2);
    // THE PATH: a soft sandy ribbon curving in from screen-left behind the blanket + the bush and out past the hedges (never under a face)
    const pp: THREE.Vector2[] = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40, x = -12 + 24 * u; pp.push(new THREE.Vector2(x, -5.55 + 0.9 * Math.exp(-((x + 7) ** 2) / 12) - 0.25 * Math.sin(u * 3.1))); }
    const path = mesh(ribbon(pp, 1.15, 0.006, 0.22, 0.86), hm("lgPath", { color: P.path, vertexColors: true }), false);
    path.renderOrder = 0;
    const mt = meadowTex().clone(); mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(60, 30); mt.needsUpdate = true;
    const meadow = mesh(new THREE.PlaneGeometry(400, 200), hm("lgMeadow", { color: "#ffffff", map: mt }), false);
    meadow.rotation.x = -Math.PI / 2; meadow.position.set(0, -0.06, LZ0 - 99);

    // ---- the hills (a near ridge with a saddle at the sun's bearing; far lilac hills) ----
    const hill = (x: number, z: number, rx: number, rz: number, h: number, seed: number, col: string, key: string) => {
      const m = mesh(hillGeo(rx * 1.35, rz * 1.35, h, seed), hm(key, { color: col }), false); m.position.set(x, -0.02, z); return m;
    };
    hill(-4, -66, 42, 9, 3.55, 11, P.hillNear, "lgHillN");
    hill(-14, -60, 8, 6, 4.9, 13, "#74aa56", "lgHillN2");
    hill(8.5, -63, 9, 6, 4.6, 17, "#74aa56", "lgHillN2");
    hill(26, -60, 11, 7, 4.3, 23, P.hillNear, "lgHillN");
    hill(-30, -58, 10, 7, 5.6, 19, P.hillNear, "lgHillN");
    hill(-46, -135, 34, 12, 10.5, 37, P.hillFar, "lgHillF");
    hill(34, -130, 28, 12, 9.5, 41, P.hillFar, "lgHillF");

    // ---- the hedges along hedgeZ ----
    const hedge = rimMat("lgHedge", { color: P.hedge, rim: 0.8, trans: 0.2 });
    for (let i = 0; i < 18; i++) {
      const x = H.x0 + 0.5 + i * 1.02, r = 0.44 + 0.1 * (i % 3);
      const m = mesh(lump(r * 1.25, r * 0.95, r * 0.85, 80 + i, 0.08, 20, false), hedge); m.position.set(x, r * 0.55, H.hedgeZ);
    }
    // ---- big round park trees (screen-left + far right), clear of the watermark corner ----
    const tree = (x: number, z: number, s: number, seed: number) => {
      if (inWatermark(V(PARK[0] + x, PARK[1] + 2.6 * s, PARK[2] + z), 1.6 * s)) return;
      const tr = mesh(new THREE.CylinderGeometry(0.16 * s, 0.26 * s, 2.0 * s, 12), hm("lgBark", { color: P.bark })); tr.position.set(x, 1.0 * s, z);
      const leaf = rimMat("lgLeaf", { color: P.leaf, rim: 1.0, trans: 0.3 });
      const a = mesh(lump(1.3 * s, 1.2 * s, 1.3 * s, seed, 0.1, 20, false), leaf); a.position.set(x, 2.8 * s, z);
      const b = mesh(lump(0.9 * s, 0.85 * s, 0.9 * s, seed + 2, 0.1, 16, false), leaf); b.position.set(x + 0.9 * s, 2.3 * s, z + 0.2);
    };
    tree(-3.6, -4.2, 1.0, 71); tree(-6.0, -6.2, 1.2, 73); tree(5.4, -6.9, 1.1, 75);
    // distant round trees on the meadow (far left + far right: depth, never behind the sun or a face)
    tree(-11, -16, 1.3, 77); tree(-15, -22, 1.5, 79); tree(10.5, -15, 1.25, 81); tree(15, -24, 1.6, 83); tree(-21, -30, 1.8, 85);

    // ---- THE ROUND BUSH (the spies' hiding place) ----
    const bushM = rimMat("lgBush", { color: P.bush, rim: 0.9, trans: 0.25 });
    const [bx, , bz] = H.bush, br = H.bushR, bh = H.bushH;
    const core = mesh(lump(br, bh, br * 0.75, 91, 0.1, 28), bushM); core.position.set(bx, 0, bz);
    for (const [dx, dy, dz, r] of [[-0.45, 0.75, 0.1, 0.36], [0.05, 0.86, 0.15, 0.4], [0.5, 0.72, 0.05, 0.34]] as number[][]) {
      const c = mesh(lump(r, r * 0.9, r, 93 + dx * 10, 0.1, 18, false), bushM); c.position.set(bx + dx, dy, bz + dz);
    }

    // little pink berries dotted over the bush's front (below its lumpy top: never where the spies' faces peek)
    const berry = hm("lgBerry", { color: P.bushBerry });
    const bg = new THREE.SphereGeometry(0.045, 10, 8);
    for (let i = 0; i < 14; i++) {
      const a = -1.25 + (i / 13) * 2.5 + 0.13 * Math.sin(i * 7.1), el = 0.25 + 0.45 * ((i * 0.618) % 1);
      const x = bx + Math.sin(a) * br * Math.cos(el) * 1.02, z = bz + Math.cos(a) * br * 0.75 * Math.cos(el) * 1.04, y = bh * Math.sin(el) * 1.02;
      if (y > bh * 0.62) continue;
      const m = mesh(bg, berry, false); m.position.set(x, y, z);
    }

    // ---- THE SUN DISC + THE CLOUD (camera-facing cards far beyond every hill) ----
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: discTex(), color: new THREE.Color(1.1, 1.05, 1.0), transparent: true, depthWrite: false, fog: false }));
    this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; R.add(this.sun);
    this.cloud = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: cloudTex(), transparent: true, depthWrite: false, fog: false }));
    this.cloud.layers.set(NOINK); this.cloud.renderOrder = 2; this.cloud.frustumCulled = false; R.add(this.cloud);
    this.rim = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: rimTex(), color: P.cloudRim, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    this.rim.layers.set(NOINK); this.rim.renderOrder = 3; this.rim.frustumCulled = false; R.add(this.rim);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number, cam?: THREE.Camera) {
    void FPS;
    if (!cam) return;
    const cp = cam.getWorldPosition(new THREE.Vector3()), q = cam.getWorldQuaternion(new THREE.Quaternion());
    // THE SUN DISC: world bearing PK_SUN_BEARING at PK_DISC_EL, SUN_DIST from the lens, facing it; dimmed behind the cloud
    this.sun.position.copy(cp).addScaledVector(dirW(PK_SUN_BEARING, PK_DISC_EL), SUN_DIST).sub(this.root.position);
    this.sun.quaternion.copy(q); this.sun.scale.setScalar(2 * SUN_DIST * Math.tan((SUN_SPR * Math.PI) / 180));
    (this.sun.material as THREE.MeshBasicMaterial).color.setRGB(1.1, 1.05, 1.0).multiplyScalar(0.45 + 0.55 * sunAt(t).glow);
    // THE CLOUD: slides over the disc on cloudAt.x (in front of it); its GOLD RIM glows while it sits on the sun
    const ca = cloudAt(t), c = cloudDirAt(t), k = 1 + 0.015 * ca.puff;
    const sw = 2 * CLOUD_DIST * Math.tan((CLOUD_R * CLOUD_WK * Math.PI) / 180) * k, sh = 2 * CLOUD_DIST * Math.tan((CLOUD_R * CLOUD_HK * Math.PI) / 180) * k;
    for (const m of [this.cloud, this.rim]) {
      m.position.copy(cp).addScaledVector(dirW(c.bearing, c.el), CLOUD_DIST).sub(this.root.position);
      m.quaternion.copy(q); m.scale.set(sw, sh, 1);
    }
    this.rim.position.addScaledVector(dirW(c.bearing, c.el), 1);
    const rk = THREE.MathUtils.smoothstep(ca.x, 0.35, 0.95);
    (this.rim.material as THREE.MeshBasicMaterial).opacity = 0.95 * rk; this.rim.visible = rk > 0.003;
  }
}
