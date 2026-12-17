// OWNER: agent a (sets). THE YARD (local to YARD; shots 1 "golden" = THE LOOP, 3 "golden" -> "dusk" (496-516), 4 "dusk" -> "golden"
// (818-848)). A cosy cartoon backyard closed by the fence + hedges, the tree, the house corner, the rolling hills and the sky, lit by the
// WORLD rig + lightfx (see sets_layout YARDD). The sky dome is world's (looks); THE SUN DISC is drawn HERE (world's sprite stays off in
// every look) so it follows lanternAt.dip / sunAt EXACTLY: it sinks behind the near hill crest 486-506 and bobs back up 820-846.
//   THE LAWN      a soft painted lawn (mowing stripes, clover tufts, tiny daisies) out past every camera + a meadow beyond the fence with
//                 low rolling swells + a few round bushy trees (screen-left, never behind the faces).
//   THE FENCE     a low cream picket fence (ROUNDED pickets, two rails, chunkier posts) at YD_FENCE_Z up to the house corner + round HEDGES
//                 behind it + little flower bushes.
//   THE TREE      screen-left (TREE_C): a chunky soft trunk, a big lumpy round canopy (backlit rim glow), ONE thick short branch reaching out
//                 of the canopy to THE PAPER LANTERN (LANTERN_C: a round warm paper lantern with soft ribs + caps on a SHORT string; it GLOWS
//                 on lanternAt.lantern 507-512, off 818-826). The lantern hangs CLEAR below the canopy.
//   THE HOUSE     a cosy gabled house corner screen-right (warm board siding, white corner trim, a red tiled roof with an eave, a window that
//                 glows warm at dusk, a round porch lamp): THE FESTOON's far anchor (FEST_B under the eave).
//   THE FESTOON   FEST_N round frosted garden bulbs (little sockets) on a thin soft sagging line FEST_A (the tree) -> FEST_B (the house),
//                 lowest FEST_SAG_Y: ALWAYS far above every head. Each bulb CLICKS ON one after another (lanternAt.bulbs 506-516), off
//                 right -> left 818-830.
//   THE HILLS     layered round hills: a NEAR green ridge with a soft SADDLE at the sun's bearing (crest ~YD_CREST_EL deg over the lens
//                 horizon) between two rounder bumps, a few round trees on the crests (never behind the sun), FAR lilac hills beyond.
// The watermark corner (inWatermark) keeps plain sky / canopy. Static except the lights + the sun (loop-safe: 854 == 0).
import * as THREE from "three";
import { YARD, MQ_PAL, FEST_N, bulbPt, lanternAt, sunAt, FPS, clamp01, V3, YD_SUN_BEARING, YD_DISC_EL, YD_CREST_EL } from "./story";
import { YARDD, inWatermark } from "./sets_layout";
import { hm, um, rimMat } from "./sets_mat";
import { lump } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

const H = YARDD, P = MQ_PAL;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** the house corner (local): x from HOUSE_X0, its front wall at HOUSE_Z, the walls HOUSE_WH high, the ridge HOUSE_RH higher */
const HOUSE_X0 = 2.4, HOUSE_Z = -1.4, HOUSE_W = 5, HOUSE_D = 6, HOUSE_WH = 2.9, HOUSE_RH = 1.45;

// ---------------------------------------------------------------- THE SUN DISC (the yard's visible light source)
/** the disc's angular radius (deg, the bright core) + its sprite's half size (deg, incl. the soft halo) */
const SUN_CORE = 1.35, SUN_SPR = 2.9;
/** el (deg) of the disc fully dipped: its halo top well under the saddle */
const SUN_DIP_EL = YD_CREST_EL - 4.6;
/** THE SUN DISC's elevation now (deg): YD_DISC_EL at sunAt.up 1 (frame 0), sunk behind the crest at 0 (486-506 down, 820-846 up) */
export const sunElAt = (t: number) => SUN_DIP_EL + (YD_DISC_EL - SUN_DIP_EL) * sunAt(t).up;
/** unit WORLD direction toward THE SUN DISC now (world bearing YD_SUN_BEARING) */
export const sunDirW = (t: number) => {
  const b = (YD_SUN_BEARING * Math.PI) / 180, e = (sunElAt(t) * Math.PI) / 180;
  return V(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e));
};
/** the disc sits this far from the lens (inside world's 1100 m sky dome, beyond every hill) */
export const SUN_DIST = 900;
const discTex = () => ctex("mqSunDisc", 256, 256, (g) => {
  // a READABLE cartoon sun: a hot cream-white core, a crisp warm-orange rim, then a soft halo (reads against the gold sky)
  const c = 128, k = SUN_CORE / SUN_SPR, gr = g.createRadialGradient(c, c, 0, c, c, c);
  gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(k * 0.8, "rgba(255,248,196,1)"); gr.addColorStop(k * 0.97, "rgba(255,214,110,1)");
  gr.addColorStop(k * 1.04, "rgba(255,170,70,0.75)"); gr.addColorStop(k * 1.5, "rgba(255,176,90,0.28)"); gr.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

// ---------------------------------------------------------------- textures
/** the lawn: soft green with mowing stripes, clover tufts + tiny daisies (1024 px = one tile) */
const lawnTex = () => ctex("mqLawn2", 1024, 1024, (g, r) => {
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
/** the meadow beyond the fence: a slightly deeper green with soft tufts */
const meadowTex = () => ctex("mqMeadow2", 512, 512, (g, r) => {
  g.fillStyle = "#78b450"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 400; i++) { const x = r() * 512, y = r() * 512, s = 6 + r() * 20; g.fillStyle = r() < 0.5 ? "rgba(190,230,120,0.12)" : "rgba(40,90,40,0.12)"; g.beginPath(); g.ellipse(x, y, s, s * 0.5, 0, 0, 7); g.fill(); }
});
/** the house siding: warm horizontal boards (1 tile = 12 boards) */
const sidingTex = () => ctex("mqSiding", 256, 512, (g) => {
  g.fillStyle = "#f6dcbc"; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 12; i++) {
    const y = (i * 512) / 12, gr = g.createLinearGradient(0, y, 0, y + 512 / 12);
    gr.addColorStop(0, "rgba(255,250,235,0.35)"); gr.addColorStop(0.8, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(150,100,70,0.35)");
    g.fillStyle = gr; g.fillRect(0, y, 256, 512 / 12);
  }
});
/** the roof: round-ended red tiles in rows */
const roofTex = () => ctex("mqRoofTiles", 512, 512, (g) => {
  g.fillStyle = "#c8604e"; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) for (let i = 0; i < 9; i++) {
    const x = i * 64 + (row % 2) * 32 - 32, y = row * 64;
    g.fillStyle = (i + row) % 3 ? "#d46a54" : "#c25a48"; g.beginPath(); g.moveTo(x + 2, y); g.lineTo(x + 62, y); g.lineTo(x + 62, y + 40); g.arc(x + 32, y + 40, 30, 0, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = "rgba(90,30,30,0.45)"; g.lineWidth = 3; g.beginPath(); g.arc(x + 32, y + 40, 30, 0, Math.PI); g.stroke();
  }
});
/** a flower bush: green with little pink / yellow / white blossoms */
const bushTex = (key: string, col: string) => ctex("mqBush" + key, 256, 256, (g, r) => {
  g.fillStyle = P.hedge; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) { const x = r() * 256, y = r() * 256; g.fillStyle = "rgba(30,90,50,0.25)"; g.beginPath(); g.arc(x, y, 6 + r() * 8, 0, 7); g.fill(); }
  for (let i = 0; i < 46; i++) { const x = r() * 256, y = r() * 256; g.fillStyle = col; g.beginPath(); g.arc(x, y, 5 + r() * 3, 0, 7); g.fill(); g.fillStyle = "#fff6c0"; g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill(); }
});

export class YardShell {
  root = new THREE.Group();
  private bulbMats: THREE.MeshLambertMaterial[] = [];
  private lantern: THREE.MeshLambertMaterial;
  private houseWin: THREE.MeshBasicMaterial;
  private porch: THREE.MeshLambertMaterial;
  private sun: THREE.Mesh;
  constructor() {
    const R = this.root;
    R.position.set(...YARD);
    const add = <T extends THREE.Object3D>(o: T, cast = true): T => { o.castShadow = cast; o.receiveShadow = true; R.add(o); return o; };
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => add(new THREE.Mesh(g, m), cast);

    // ---- the lawn + the meadow ----
    const lt = lawnTex().clone(); lt.wrapS = lt.wrapT = THREE.RepeatWrapping; lt.repeat.set(4, 2.5); lt.needsUpdate = true;
    const lawn = mesh(new THREE.PlaneGeometry(H.x1 - H.x0 + 18, H.frontZ - H.fenceZ + 6), hm("mqLawn2", { color: "#ffffff", map: lt }), false);
    lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 0, (H.frontZ + H.fenceZ) / 2 + 2);
    const mt = meadowTex().clone(); mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(60, 30); mt.needsUpdate = true;
    const meadow = mesh(new THREE.PlaneGeometry(400, 200), hm("mqMeadow2", { color: "#ffffff", map: mt }), false);
    meadow.rotation.x = -Math.PI / 2; meadow.position.set(0, -0.01, H.fenceZ - 100);
    // low meadow swells between the fence and the hills (layering; their tops stay under the near hills)
    const swell = (x: number, z: number, rx: number, rz: number, h: number, seed: number, col: string, key: string) => {
      const m = mesh(lump(rx, h, rz, seed, 0.05, 32), hm(key, { color: col }), false); m.position.set(x, -0.02, z);
    };
    swell(-12, -22, 9, 5, 1.1, 3, "#7cb856", "mqSwellA"); swell(6, -26, 11, 5, 1.0, 5, "#7cb856", "mqSwellA"); swell(-2, -34, 14, 6, 1.5, 7, "#82b65e", "mqSwellB");

    // ---- the hills: a NEAR ridge with a soft saddle at the sun's bearing between two rounder bumps; FAR lilac hills beyond ----
    const hill = (x: number, z: number, rx: number, rz: number, h: number, seed: number, col: string, key: string) => {
      const m = mesh(lump(rx, h, rz, seed, 0.035, 48), hm(key, { color: col }), false); m.position.set(x, -0.05, z); return m;
    };
    // the sun's bearing crosses z = -62 at x ~ -2.2: the base ridge's top there sits ~YD_CREST_EL deg over the lens horizon
    hill(-2, -66, 42, 9, 3.55, 11, P.hillNear, "mqHillN");        // the long base ridge (the saddle)
    hill(-10.5, -60, 8, 6, 4.9, 13, "#74aa56", "mqHillN2");       // the left bump
    hill(6.5, -63, 9, 6, 4.6, 17, "#74aa56", "mqHillN2");         // the right bump
    hill(-24, -57, 10, 7, 5.6, 19, P.hillNear, "mqHillN");        // far left shoulder
    hill(20, -60, 11, 7, 4.3, 23, P.hillNear, "mqHillN");         // far right shoulder
    hill(36, -64, 13, 8, 5.4, 29, "#74aa56", "mqHillN2");
    hill(-40, -62, 14, 8, 5.0, 31, "#74aa56", "mqHillN2");
    hill(-46, -135, 34, 12, 10.5, 37, P.hillFar, "mqHillF");      // far lilac hills (never behind the sun)
    hill(34, -130, 28, 12, 9.5, 41, P.hillFar, "mqHillF");
    hill(70, -150, 30, 12, 12, 43, P.hillFar, "mqHillF");
    hill(-82, -150, 30, 12, 11, 47, P.hillFar, "mqHillF");
    // round trees on the crests (clumps of 2-3 balls on short trunks), never near the sun's bearing
    const crestTree = (x: number, z: number, y: number, s: number, seed: number) => {
      const tr = mesh(new THREE.CylinderGeometry(0.12 * s, 0.16 * s, 0.9 * s, 8), hm("mqBarkFar", { color: "#6a4a3a" }), false); tr.position.set(x, y + 0.4 * s, z);
      const leaf = hm("mqLeafFar", { color: "#4e8e46" });
      const a = mesh(lump(0.8 * s, 0.8 * s, 0.8 * s, seed, 0.08, 16, false), leaf, false); a.position.set(x, y + 1.3 * s, z);
      const b = mesh(lump(0.6 * s, 0.6 * s, 0.6 * s, seed + 1, 0.08, 14, false), leaf, false); b.position.set(x + 0.75 * s, y + 0.95 * s, z + 0.1);
    };
    crestTree(-11.5, -58.5, 4.2, 1.2, 51); crestTree(-8.2, -58, 3.7, 0.95, 53); crestTree(8.5, -61.5, 3.5, 1.1, 57); crestTree(-25, -55, 4.8, 1.3, 59); crestTree(21.5, -58.5, 3.3, 1.2, 61);
    // two round bushy trees in the meadow screen-left (the wide shots' depth), clear of the watermark corner
    const meadowTree = (x: number, z: number, s: number, seed: number) => {
      if (inWatermark(V(YARD[0] + x, YARD[1] + 2.4 * s, YARD[2] + z), 1.6 * s)) return;
      const tr = mesh(new THREE.CylinderGeometry(0.14 * s, 0.22 * s, 1.6 * s, 10), hm("mqBark2", { color: P.bark })); tr.position.set(x, 0.8 * s, z);
      const leaf = rimMat("mqLeafMid", { color: "#5a9e4a", rim: 0.9, trans: 0.25 });
      const a = mesh(lump(1.1 * s, 1.0 * s, 1.1 * s, seed, 0.1, 18, false), leaf); a.position.set(x, 2.3 * s, z);
      const b = mesh(lump(0.8 * s, 0.75 * s, 0.8 * s, seed + 2, 0.1, 16, false), leaf); b.position.set(x + 0.8 * s, 1.85 * s, z + 0.2);
    };
    meadowTree(-5.4, -13, 1.0, 71); meadowTree(-8.2, -19, 1.15, 73);

    // ---- the fence: rounded pickets, two rails, chunkier posts; the hedges + little flower bushes ----
    const picket = hm("mqFence", { color: P.fence });
    const pg = new THREE.CapsuleGeometry(0.045, 0.72, 4, 8); pg.scale(1, 1, 0.4);
    const nP = Math.floor((HOUSE_X0 - H.x0) / 0.16);
    const pickets = new THREE.InstancedMesh(pg, picket, nP);
    for (let i = 0; i < nP; i++) pickets.setMatrixAt(i, new THREE.Matrix4().makeTranslation(H.x0 + 0.08 + i * 0.16, 0.45, H.fenceZ));
    add(pickets);
    for (const y of [0.3, 0.64]) mesh(new THREE.BoxGeometry(HOUSE_X0 - H.x0, 0.07, 0.035), picket).position.set((H.x0 + HOUSE_X0) / 2, y, H.fenceZ - 0.035);
    for (let x = H.x0 + 0.8; x < HOUSE_X0; x += 1.6) {
      const pst = mesh(new THREE.CapsuleGeometry(0.06, 0.82, 4, 8), hm("mqFencePost", { color: P.fence })); pst.scale.set(1, 1, 0.8); pst.position.set(x, 0.48, H.fenceZ - 0.01);
    }
    const hedge = rimMat("mqHedge2", { color: P.hedge, rim: 0.8, trans: 0.2 });
    for (let i = 0; i < 10; i++) {
      const x = H.x0 + 0.5 + i * 1.02, r = 0.44 + 0.1 * (i % 3);
      const m = mesh(lump(r * 1.25, r * 0.95, r * 0.85, 80 + i, 0.08, 20, false), hedge); m.position.set(x, r * 0.55, H.fenceZ - 0.5);
    }
    // little flower bushes along the fence (pink / yellow / white), in front of the hedges' gaps, all low (under the pickets' tops)
    const bushes: [number, string][] = [[-5.6, "#ff8ab0"], [-3.9, "#ffd23a"], [-2.95, "#ffffff"], [-1.35, "#ff8ab0"], [1.55, "#ffd23a"], [-6.6, "#ffffff"]];
    bushes.forEach(([x, col], i) => {
      const m = mesh(lump(0.32, 0.3, 0.26, 90 + i, 0.1, 16), hm("mqBushM" + col, { color: "#ffffff", map: bushTex(col, col) })); m.position.set(x, 0, H.fenceZ + 0.28);
    });

    // ---- THE TREE + THE PAPER LANTERN ----
    const [tx, , tz] = H.tree;
    const bark = hm("mqBark", { color: P.bark });
    const trunk = mesh(new THREE.CylinderGeometry(0.17, 0.3, 3.0, 16), bark); trunk.position.set(tx, 1.5, tz);
    const root = mesh(lump(0.46, 0.22, 0.42, 5, 0.12, 16), bark); root.position.set(tx, 0, tz);
    const leafM = rimMat("mqLeaf2", { color: P.leaf, rim: 1.0, trans: 0.3 }), leafD = rimMat("mqLeaf2Dk", { color: "#4e9a42", rim: 1.0, trans: 0.3 });
    // the canopy: lumpy balls ABOVE the lantern (its bottom at the lantern's side ~2.75 m: the lantern hangs clear below it)
    const can: [number, number, number, number, THREE.Material][] = [
      [0, 3.65, -0.1, 1.25, leafM], [-0.95, 3.25, 0.05, 0.95, leafD], [0.85, 3.45, -0.35, 0.95, leafD], [0.25, 4.35, -0.2, 0.9, leafM], [-0.55, 4.1, 0.3, 0.75, leafM],
    ];
    can.forEach(([dx, dy, dz, r, m], i) => { const c = mesh(lump(r, r * 0.92, r, 100 + i, 0.09, 24, false), m); c.position.set(tx + dx, dy, tz + dz); });
    const [lx, ly, lz] = H.lantern, lr = H.lanternR;
    // ONE thick short branch: from the trunk (y 2.55) up-out to just above the lantern (its string's knot)
    const kx = lx - 0.02, ky = ly + lr * 1.15 + 0.16, kz = lz;
    const b0 = V(tx + 0.1, 2.5, tz + 0.05), b1 = V(kx, ky + 0.05, kz);
    const bc = new THREE.QuadraticBezierCurve3(b0, V((b0.x + b1.x) / 2, b1.y + 0.18, (b0.z + b1.z) / 2), V(b1.x + 0.07, b1.y + 0.02, b1.z));
    mesh(new THREE.TubeGeometry(bc, 16, 0.065, 8), bark);
    const tip = mesh(new THREE.SphereGeometry(0.06, 10, 8), bark); tip.position.copy(bc.getPoint(1));
    // the lantern: a round paper ball (soft ribs), a cap + a foot ring, on a SHORT string from the branch
    this.lantern = hm("mqLantern", { color: P.lantern, emissive: "#000000" }) as THREE.MeshLambertMaterial;
    const lan = mesh(new THREE.SphereGeometry(lr, 28, 18), this.lantern, false); lan.scale.set(1, 1.12, 1); lan.position.set(lx, ly, lz);
    const ribM = um("mqLanternRib", { color: P.lanternDk });
    for (const v of [-0.62, -0.25, 0.12, 0.5]) {
      const rr = lr * Math.sqrt(1 - v * v) * 1.004, ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.0045, 4, 40), ribM);
      ring.rotation.x = Math.PI / 2; ring.position.set(lx, ly + v * lr * 1.12, lz); ring.layers.set(NOINK); R.add(ring);
    }
    const capM = hm("mqLanternCap", { color: "#5a4a5a" });
    const cap = mesh(new THREE.CylinderGeometry(lr * 0.34, lr * 0.42, 0.04, 16), capM); cap.position.set(lx, ly + lr * 1.12, lz);
    const foot = mesh(new THREE.CylinderGeometry(lr * 0.4, lr * 0.32, 0.035, 16), capM); foot.position.set(lx, ly - lr * 1.12, lz);
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, ky - (ly + lr * 1.12), 5), um("mqLanternStr", { color: "#3a2a3a" }));
    str.position.set(lx, (ky + ly + lr * 1.12) / 2, lz); str.layers.set(NOINK); R.add(str);

    // ---- THE HOUSE CORNER: board siding, white corner trim, a gabled tiled roof, a window, a round porch lamp ----
    const hx1 = HOUSE_X0 + HOUSE_W, hzB = HOUSE_Z - HOUSE_D, hcx = (HOUSE_X0 + hx1) / 2, hcz = (HOUSE_Z + hzB) / 2;
    const st = sidingTex().clone(); st.wrapS = st.wrapT = THREE.RepeatWrapping; st.repeat.set(2, 2); st.needsUpdate = true;
    const siding = hm("mqSiding", { color: "#ffffff", map: st });
    const body = mesh(new THREE.BoxGeometry(HOUSE_W, HOUSE_WH, HOUSE_D), siding); body.position.set(hcx, HOUSE_WH / 2, hcz);
    // the front gable (faces the lens)
    const gs = new THREE.Shape([new THREE.Vector2(HOUSE_X0, HOUSE_WH), new THREE.Vector2(hx1, HOUSE_WH), new THREE.Vector2(hcx, HOUSE_WH + HOUSE_RH)]);
    const gable = mesh(new THREE.ShapeGeometry(gs), hm("mqGable", { color: "#f6dcbc" })); gable.position.z = HOUSE_Z + 0.002;
    const trim = hm("mqTrim", { color: "#fffaf0" });
    mesh(new THREE.BoxGeometry(0.12, HOUSE_WH, 0.12), trim).position.set(HOUSE_X0, HOUSE_WH / 2, HOUSE_Z);
    mesh(new THREE.BoxGeometry(HOUSE_W + 0.1, 0.12, 0.1), trim).position.set(hcx, HOUSE_WH, HOUSE_Z + 0.02);
    mesh(new THREE.BoxGeometry(0.14, 0.2, HOUSE_D + 0.1), hm("mqBase", { color: "#c8a48a" })).position.set(HOUSE_X0 - 0.01, 0.1, hcz);
    // the roof: two tiled slopes with a front + side overhang
    const rt = roofTex().clone(); rt.wrapS = rt.wrapT = THREE.RepeatWrapping; rt.repeat.set(4, 4); rt.needsUpdate = true;
    const roofM = hm("mqRoof2", { color: "#ffffff", map: rt });
    const ov = 0.35, run = HOUSE_W / 2 + ov, rise = HOUSE_RH * (run / (HOUSE_W / 2)), sl = Math.hypot(run, rise), ang = Math.atan2(rise, run);
    for (const s of [-1, 1]) {
      const rf = mesh(new THREE.BoxGeometry(sl, 0.12, HOUSE_D + 2 * ov), roofM);
      rf.position.set(hcx + s * (run / 2), HOUSE_WH + HOUSE_RH - rise / 2 + 0.06, hcz); rf.rotation.z = -s * ang;
    }
    // the front window (warm at dusk) + its frame
    this.houseWin = new THREE.MeshBasicMaterial({ color: "#9ab0d8" });
    const wx = HOUSE_X0 + 1.25, wy = 1.65;
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.85), this.houseWin); win.position.set(wx, wy, HOUSE_Z + 0.012); R.add(win);
    for (const [w, h, dx, dy] of [[1.0, 0.09, 0, 0.47], [1.0, 0.09, 0, -0.47], [0.09, 1.0, 0.47, 0], [0.09, 1.0, -0.47, 0], [0.05, 0.86, 0, 0], [0.86, 0.05, 0, 0]] as number[][])
      mesh(new THREE.BoxGeometry(w, h, 0.05), trim).position.set(wx + dx, wy + dy, HOUSE_Z + 0.03);
    mesh(new THREE.BoxGeometry(1.12, 0.07, 0.14), trim).position.set(wx, wy - 0.53, HOUSE_Z + 0.06);
    // the round porch lamp on the side wall (beside the corner, under the festoon anchor)
    this.porch = hm("mqPorch", { color: "#fff0c8", emissive: "#000000" }) as THREE.MeshLambertMaterial;
    const pl = mesh(new THREE.SphereGeometry(0.1, 18, 12), this.porch, false); pl.position.set(HOUSE_X0 - 0.13, 2.05, HOUSE_Z - 0.55);
    mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.05, 12), capM).position.set(HOUSE_X0 - 0.13, 2.16, HOUSE_Z - 0.55);
    mesh(new THREE.BoxGeometry(0.1, 0.04, 0.04), capM).position.set(HOUSE_X0 - 0.06, 2.17, HOUSE_Z - 0.55);
    // the festoon's anchor hooks (a little round eye on the tree + on the house corner)
    const hook = hm("mqHook", { color: "#5a4a5a" });
    mesh(new THREE.SphereGeometry(0.03, 8, 6), hook).position.set(...H.festA);
    mesh(new THREE.SphereGeometry(0.03, 8, 6), hook).position.set(...H.festB);

    // ---- THE FESTOON: a thin soft line (high above every head) + the round frosted bulbs on little sockets ----
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 48; i++) {
      const u = i / 48, x = H.festA[0] + (H.festB[0] - H.festA[0]) * u, z = H.festA[2] + (H.festB[2] - H.festA[2]) * u, yl = H.festA[1] + (H.festB[1] - H.festA[1]) * u;
      pts.push(V(x, yl - (Math.min(H.festA[1], H.festB[1]) - H.festSagY) * 4 * u * (1 - u), z));
    }
    const line = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.007, 5), um("mqFestLine", { color: P.festLine }));
    line.layers.set(NOINK); R.add(line);
    const sock = um("mqSocket", { color: "#4a3a4a" });
    for (let i = 0; i < FEST_N; i++) {
      const m = hm("mqBulb" + i, { color: P.bulbOff, emissive: "#000000" }) as THREE.MeshLambertMaterial;
      const p = bulbPt(i), b = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 12), m);
      b.scale.set(1, 1.12, 1); b.position.set(p[0] - YARD[0], p[1] - YARD[1], p[2] - YARD[2]); b.layers.set(NOINK); R.add(b); this.bulbMats.push(m);
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.05, 10), sock); s.position.set(b.position.x, b.position.y + 0.075, b.position.z); s.layers.set(NOINK); R.add(s);
    }

    // ---- THE SUN DISC (a camera-facing card far beyond every hill; the hills hide it as it dips) ----
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: discTex(), color: new THREE.Color(2.2, 1.7, 1.0), transparent: true, depthWrite: false, fog: false }));
    this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; this.root.add(this.sun);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number, cam?: THREE.Camera) {
    const L = lanternAt(t), f = t * FPS;
    // the bulbs: left -> right on (506-516), right -> left off (818-830); a lit bulb = a hot frosted globe (bloom)
    const off = new THREE.Color(P.bulbOff), on = new THREE.Color(P.bulbOn), em = new THREE.Color(1.9, 1.45, 0.8), outgoing = f >= 664;
    this.bulbMats.forEach((m, i) => { const k = clamp01(L.bulbs - (outgoing ? FEST_N - 1 - i : i)); m.color.copy(off).lerp(on, k); m.emissive.copy(em).multiplyScalar(k); });
    this.lantern.emissive.setRGB(1.5 * L.lantern, 0.92 * L.lantern, 0.42 * L.lantern);
    this.porch.emissive.setRGB(1.3 * L.hum, 1.05 * L.hum, 0.6 * L.hum);
    this.houseWin.color.copy(new THREE.Color("#9ab0d8")).lerp(new THREE.Color(1.5, 1.12, 0.55), L.hum);
    // THE SUN DISC: world bearing YD_SUN_BEARING at sunElAt(t), SUN_DIST from the lens, facing it
    if (cam) {
      const d = sunDirW(t), cp = cam.getWorldPosition(new THREE.Vector3());
      this.sun.position.copy(cp).addScaledVector(d, SUN_DIST).sub(this.root.position);
      this.sun.quaternion.copy(cam.getWorldQuaternion(new THREE.Quaternion()));
      this.sun.scale.setScalar(2 * SUN_DIST * Math.tan((SUN_SPR * Math.PI) / 180));
      this.sun.visible = sunAt(t).up > 0.002;
    }
  }
}
/** (lightfx) the festoon bulbs' world points */
export const bulbsW = (): V3[] => Array.from({ length: FEST_N }, (_, i) => bulbPt(i));
