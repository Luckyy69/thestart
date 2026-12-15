// OWNER: agent a (sets). THE ROOFTOP (local to ROOF; shots 1 + 5, look "golden" = THE LOOP). A cosy cartoon CITY ROOFTOP TERRACE at golden
// hour, lit by the WORLD rig (two-tone + the world sun's shadow map: the cast, props + set agree). The LOW SUN (ROOF_SUN 258 / 6) sits low
// over the far skyline straight BEHIND BEAN: a warm backlight, long shadows toward the lens, blue shade on every front (RULE 3).
//   THE TERRACE: warm wooden DECKING (deckTex, boards along x) with baked soft blue-violet AO at the parapet foot + the side walls; the low
//     RED-BRICK PARAPET behind BEAN (PARAPET_*: brick up to PARAPET_H - .06, a cream stone COPING whose top is EXACTLY PARAPET_H: Brainy
//     stands on it at BRAINY_ROOF), brick side returns (x = ±4.5) so the terrace is a closed roof, the building's brick face falling away
//     behind the parapet (never a floating slab).
//   STRING LIGHTS: the two black posts (ROOF_POSTS, ROOF_POST_H) carry festoons of warm bulbs (ROOF_BULBS: self-lit; lightfx glows them)
//     swagged OUTWARD to the side walls + forward to the front corners: they never cross the middle of the frame (THE HOOK band in C1hook
//     stays soft sky; the sun window in C5meme stays open).
//   PLANTERS (ROOF_PLANTERS): terracotta troughs with round lavender clumps + grass tufts (nothing stick-like). A vent box + a little stair
//     hut door far left (out of the front cameras; for the glides).
//   THE CITY beyond: neighbouring flat roofs + chimneys + a round WATER TOWER (left), a ring of peach / lilac / cream blocks with warm lit
//     windows (cityWinTex: no signs, no words), two hazy RIDGES (fogged) and thin gold clouds. Every top is held under a per-bearing ceiling
//     (skyCeil) seen from EVERY rooftop camera: low round the sun (C5meme: THE SUN DISC sits whole in open sky) and low across C1hook's view
//     (only soft sky behind the hook letters, el > ~6 deg), taller only off to the sides.
// Keep clear: BEAN's zone, Brainy's spot on the coping (+ the confetti above him), the watermark corner (inWatermark). Nothing moves (THE LOOP
// is trivially seamless).
import * as THREE from "three";
import { ROOF, SHOTS, camAt } from "./story";
import { ROOFD, inWatermark } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { cloudHD, CLOUD_GOLD, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_chkit";
import { deckTex, brickTex, sandTex, cityWinTex } from "./sets_chtex";

const D = ROOFD, C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => new THREE.Vector3(ROOF[0] + x, ROOF[1] + y, ROOF[2] + z);
const WM = (x: number, y: number, z: number, r: number) => inWatermark(WP(x, y, z), r);
const DEG = 180 / Math.PI;
/** every rooftop camera's eye (local), sampled through the shots (follows the cam pass) */
const EYES: THREE.Vector3[] = (() => {
  const out: THREE.Vector3[] = [];
  for (const id of [1, 5]) { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 6) { const c = camAt(id, f); out.push(new THREE.Vector3(c.pos[0] - ROOF[0], c.pos[1] - ROOF[1], c.pos[2] - ROOF[2])); } }
  return out;
})();
const EYE0 = EYES.reduce((a, e) => a.add(e), new THREE.Vector3()).multiplyScalar(1 / Math.max(1, EYES.length));
const angDiff = (a: number, b: number) => { let d = a - b; while (d > 180) d -= 360; while (d < -180) d += 360; return d; };
/** the highest elevation (deg) a far top may reach at a WORLD bearing: low round THE SUN (its disc + halo in C5meme), low across the hook
 *  view (C1hook: only soft sky behind the hook letters), taller off to the sides */
export const skyCeil = (bearing: number) => {
  const ds = Math.abs(angDiff(bearing, D.sunBearing));
  if (ds < 10) return 1.4;
  if (ds < 16) return 2.6;
  if (Math.abs(angDiff(bearing, 270)) < 17) return 4.2;
  if (Math.abs(angDiff(bearing, 262)) < 26) return 6.0;
  return 11;
};
/** true when a thing at (x, z) (half-width rad) with top y stays under skyCeil from every rooftop eye */
const underSky = (x: number, z: number, top: number, rad = 0) => EYES.every((E) => {
  const dx = x - E.x, dz = z - E.z, d = Math.hypot(dx, dz);
  if (d < 0.5) return false;
  const b = Math.atan2(dz, dx) * DEG, hw = Math.atan2(rad, d) * DEG, el = Math.atan2(top - E.y, d) * DEG;
  return Math.min(skyCeil(b - hw), skyCeil(b), skyCeil(b + hw)) > el;
});
/** the parapet's coping top (= PARAPET_H: Brainy's soles) + the coping's front / back faces */
const COP_T = 0.06, PZ0 = D.parapetZ - D.parapetT / 2, PZ1 = D.parapetZ + D.parapetT / 2;
/** the terrace's side walls (x) + its front edge (z) */
const SX = 4.5, FZ = 5.2;
/** the festoon BULB centres (world; lightfx glows them) */
export const ROOF_BULBS: THREE.Vector3[] = [];

export class RoofShell {
  root = new THREE.Group();
  constructor() {
    const G = new THREE.Group(); G.position.set(...ROOF); this.root.add(G);
    const B = new Bat(), V = V3, X = V(1, 0, 0), r = rng(5801);
    const mDeck = hm("chRfDeck", { map: rep2(deckTex(), 1, 1), vertexColors: true });
    const mBrick = hm("chRfBrick", { map: rep2(brickTex(), 1, 1), vertexColors: true });
    const mStone = hm("chRfStone", { map: rep2(sandTex(), 1, 1), vertexColors: true });
    const mPaint = hm("chRfPaint", { vertexColors: true }), mIron = hp("chRfIron", { vertexColors: true, shininess: 30, specular: "#4a5a6a" });
    // ================================================== THE DECKING (+ baked AO at the parapet foot + the side walls)
    {
      const col = (p: THREE.Vector3) => {
        let ao = 0.34 * Math.exp(-Math.max(0, p.z - PZ1) / 0.45);
        ao = Math.max(ao, 0.28 * Math.exp(-Math.max(0, SX - Math.abs(p.x)) / 0.4));
        const k = 0.95 + 0.05 * Math.sin(p.x * 0.9 + p.z * 0.5);
        return C("#ffffff").multiplyScalar(k * (1 - ao)).lerp(C("#7a70c8"), ao * 0.6);
      };
      B.add(surf(V(0, 0, 0), X, V(0, 0, -1), -SX, SX, -FZ, -PZ1, [], 0.25, col), mDeck);
      // the deck's edge board + the building's flat roof round the terrace (tar-felt grey-violet, a step down)
      B.box(mPaint, -SX - 0.2, -0.3, PZ1, SX + 0.2, -0.004, FZ, "#6a5a6a");
    }
    // ================================================== THE PARAPET (brick + cream coping, top = PARAPET_H) + side returns + the building face
    {
      const yb = D.parapetH - COP_T;
      B.box(mBrick, D.parapetX0, 0, PZ0, D.parapetX1, yb, PZ1, "#ffffff");
      B.box(mStone, D.parapetX0 - 0.04, yb, PZ0 - 0.04, D.parapetX1 + 0.04, D.parapetH, PZ1 + 0.04, "#fbecd2");
      B.box(mPaint, D.parapetX0 - 0.04, yb - 0.012, PZ1 + 0.035, D.parapetX1 + 0.04, yb, PZ1 + 0.04, "#a88a78");     // the coping's drip line
      for (const s of [-1, 1]) {
        const x0 = s < 0 ? -SX - D.parapetT : SX, x1 = s < 0 ? -SX : SX + D.parapetT;
        B.box(mBrick, x0, 0, PZ1, x1, yb, FZ, "#ffffff");
        B.box(mStone, x0 - 0.04, yb, PZ1, x1 + 0.04, D.parapetH, FZ, "#fbecd2");
      }
      // the building's brick face falling away behind the parapet + down the sides (never a floating slab)
      B.box(mBrick, D.parapetX0 - 0.4, -26, PZ0 - 0.3, D.parapetX1 + 0.4, -0.004, PZ0 - 0.004, "#e8c8c0");
      for (const s of [-1, 1]) B.box(mBrick, s < 0 ? -SX - 0.7 : SX + D.parapetT + 0.004, -26, PZ0, s < 0 ? -SX - D.parapetT - 0.004 : SX + 0.7, -0.004, FZ + 6, "#e8c8c0");
    }
    // ================================================== THE STRING-LIGHT POSTS + festoons (swagged OUTWARD + forward: never across the middle)
    {
      const I = "#24242e", bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.65, 1.05), fog: false });
      const wire = (a: THREE.Vector3, b: THREE.Vector3, sag: number, n: number) => {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push(a.clone().lerp(b, u).add(V(0, -sag * 4 * u * (1 - u), 0))); }
        B.tube(mIron, pts, 0.006, 48, "#2a2a30", 5);
        for (let k = 1; k < n; k++) {
          const u = k / n, p = a.clone().lerp(b, u).add(V(0, -sag * 4 * u * (1 - u) - 0.05, 0));
          if (WM(p.x, p.y, p.z, 0.08)) continue;
          ROOF_BULBS.push(WP(p.x, p.y, p.z));
          B.rod(mIron, p.clone().add(V(0, 0.05, 0)), p.clone().add(V(0, 0.025, 0)), 0.012, 6, "#2a2a30");
          const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), bulbM); m.position.copy(p); m.scale.set(1, 1.25, 1); m.layers.set(NOINK); G.add(m);
        }
      };
      for (const P of D.posts) {
        const s = Math.sign(P[0]) || 1, top = V(P[0], D.postH, P[2]);
        // the post: a foot block, a square iron post, a ball finial
        B.box(mPaint, P[0] - 0.13, 0, P[2] - 0.13, P[0] + 0.13, 0.12, P[2] + 0.13, "#8a8a92");
        B.box(mIron, P[0] - 0.035, 0.12, P[2] - 0.035, P[0] + 0.035, D.postH, P[2] + 0.035, I);
        B.sph(mIron, TRS(P[0], D.postH + 0.05, P[2], 0, 0, 0, 0.055), 12, I);
        const hook = top.clone().add(V(s * 0.02, -0.08, 0));
        wire(hook, V(s * (SX - 0.05), 2.05, PZ1 + 0.2), 0.22, 7);           // out to the side wall (its bracket)
        wire(hook, V(s * (SX - 0.05), 2.05, 3.4), 0.3, 9);                 // forward to the front corner
        for (const z of [PZ1 + 0.2, 3.4]) B.box(mIron, s * (SX - 0.06) - 0.02, 1.0, z - 0.02, s * (SX - 0.06) + 0.02, 2.1, z + 0.02, I);
      }
    }
    // ================================================== THE PLANTERS (terracotta troughs, round lavender clumps + grass tufts)
    D.planters.forEach((P, i) => {
      const w = 0.62, d = 0.34, h = 0.4, x = P[0], z = P[2];
      B.box(mPaint, x - w / 2, 0, z - d / 2, x + w / 2, h - 0.05, z + d / 2, "#d0784a");
      B.box(mPaint, x - w / 2 - 0.02, h - 0.05, z - d / 2 - 0.02, x + w / 2 + 0.02, h, z + d / 2 + 0.02, "#e08a5a");
      B.box(mPaint, x - w / 2 + 0.03, h, z - d / 2 + 0.03, x + w / 2 - 0.03, h + 0.01, z + d / 2 - 0.03, "#5a3a2a");
      const rr = rng(611 + i);
      for (let k = 0; k < 14; k++) {
        const px = x + (rr() - 0.5) * (w - 0.1), pz = z + (rr() - 0.5) * (d - 0.08), lav = k % 3 !== 0;
        const s = lav ? 0.05 + 0.02 * rr() : 0.06 + 0.02 * rr(), py = h + (lav ? 0.12 + 0.12 * rr() : 0.04 + 0.04 * rr());
        B.sph(mPaint, TRS(px, py, pz, rr() * 3, 0, 0, lav ? [s, s * 1.5, s] : [s * 1.4, s * 0.8, s * 1.4]), 10, lav ? ["#9a7ad8", "#a68ad8", "#8a6ac8"][k % 3] : ["#7cb04a", "#6aa040"][k % 2]);
        if (lav) B.sph(mPaint, TRS(px, h + 0.04, pz, 0, 0, 0, [0.035, 0.07, 0.035]), 8, "#6a9a4a");
      }
    });
    // ================================================== FAR LEFT: a vent box + the stair hut (out of the front cameras; glides only)
    B.box(mPaint, -3.95, 0, -0.4, -3.35, 0.55, 0.1, "#a8a8b4");
    B.box(mPaint, -4.0, 0.55, -0.45, -3.3, 0.6, 0.15, "#c8c8d0");
    B.box(mBrick, -SX, 0, 1.6, -3.3, 2.3, 3.1, "#f0d0c8");
    B.box(mPaint, -3.3, 0.02, 2.0, -3.27, 1.95, 2.8, "#3a6a8a");
    B.box(mStone, -SX - 0.05, 2.3, 1.55, -3.25, 2.38, 3.15, "#fbecd2");
    // ================================================== THE CITY: neighbouring roofs, chimneys, the water tower, the far skyline blocks
    {
      const mCity = hm("chRfCity", { map: rep2(cityWinTex(false), 0.25, 0.25), emissiveMap: rep2(cityWinTex(true), 0.25, 0.25), emissive: new THREE.Color(0.9, 0.62, 0.36), vertexColors: true });
      const walls = ["#f6d8c0", "#f2c0b0", "#e8c0d8", "#f8e4c8", "#f0b898", "#dcc4e4", "#f4d0b8"];
      const placed: [number, number, number][] = [];
      const block = (x: number, z: number, w: number, dd: number, top: number, yaw: number, wall: string) => {
        B.box(mCity, -w / 2, -40, -dd / 2, w / 2, top, dd / 2, wall, TRS(x, 0, z, yaw));
        B.box(mPaint, -w / 2 - 0.08, top, -dd / 2 - 0.08, w / 2 + 0.08, top + 0.22, dd / 2 + 0.08, "#" + C(wall).multiplyScalar(0.86).getHexString(), TRS(x, 0, z, yaw));
        placed.push([x, z, Math.max(w, dd) / 2]);
      };
      const free = (x: number, z: number, rad: number) => placed.every(([px, pz, pr]) => Math.hypot(x - px, z - pz) > pr + rad + 0.6);
      // THE WATER TOWER on a neighbour's roof, left of the sun (round tank on legs, a cone hat)
      {
        const b = THREE.MathUtils.degToRad(243), d = 15, x = EYE0.x + Math.cos(b) * d, z = EYE0.z + Math.sin(b) * d;
        const roofY = -1.4;
        block(x, z, 7, 6, roofY, 0.3, "#f2c0b0");
        const tankY = roofY + 1.1;
        if (underSky(x, z, tankY + 2.6, 1.1)) {
          for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2; B.rod(mIron, V(x + Math.cos(a) * 0.9, roofY + 0.22, z + Math.sin(a) * 0.9), V(x + Math.cos(a) * 0.7, tankY, z + Math.sin(a) * 0.7), 0.06, 6, "#5a4038"); }
          B.cyl(mPaint, 1.0, 1.0, 1.9, 24, TRS(x, tankY + 0.95, z), "#b07850");
          for (const y of [0.35, 1.0, 1.6]) B.torus(mIron, 1.01, 0.025, TRS(x, tankY + y, z, 0, Math.PI / 2), "#4a3a34");
          B.cyl(mPaint, 0.05, 1.15, 0.7, 24, TRS(x, tankY + 2.25, z), "#8a5a40");
        }
      }
      // the NEAR ring: neighbouring flat roofs just below the parapet line (chimneys + vents on them)
      for (let i = 0; i < 46; i++) {
        const b = 190 + 160 * r(), d = 8 + 26 * r() * r(), br = THREE.MathUtils.degToRad(b);
        const x = EYE0.x + Math.cos(br) * d, z = EYE0.z + Math.sin(br) * d;
        if (z > PZ0 - 3.5) continue;
        const w = 4 + 4 * r(), dd = 4 + 4 * r();
        if (!free(x, z, Math.max(w, dd) / 2)) continue;
        const el = -4.5 + 3.2 * r(), top = EYE0.y + d * Math.tan(el / DEG);
        if (!underSky(x, z, top + 1.6, Math.max(w, dd) / 2)) continue;
        block(x, z, w, dd, top, Math.atan2(EYE0.x - x, EYE0.z - z), walls[Math.floor(r() * walls.length)]);
        // a brick chimney or a round vent cowl on it
        const cx = x + (r() - 0.5) * w * 0.6, cz = z + (r() - 0.5) * dd * 0.6, ch = 0.9 + 0.8 * r(), kind = r();
        if (underSky(cx, cz, top + ch + 0.25, 0.4)) {
          if (kind < 0.6) { B.box(mBrick, cx - 0.3, top, cz - 0.22, cx + 0.3, top + ch, cz + 0.22, "#ffffff"); B.box(mStone, cx - 0.35, top + ch, cz - 0.27, cx + 0.35, top + ch + 0.1, cz + 0.27, "#f0dcc0"); for (const ox of [-0.13, 0.13]) B.cyl(mPaint, 0.07, 0.07, 0.25, 10, TRS(cx + ox, top + ch + 0.22, cz), "#b8604a"); }
          else { B.cyl(mIron, 0.18, 0.18, ch * 0.6, 14, TRS(cx, top + ch * 0.3, cz), "#a8a8b8"); B.cyl(mIron, 0.02, 0.32, 0.22, 14, TRS(cx, top + ch * 0.6 + 0.12, cz), "#c0c0cc"); }
        }
      }
      // the FAR skyline blocks (peach / lilac / cream, warm windows), every top under skyCeil
      for (let i = 0; i < 150; i++) {
        const b = 180 + 180 * r(), d = 36 + 150 * r() * r(), br = THREE.MathUtils.degToRad(b);
        const x = EYE0.x + Math.cos(br) * d, z = EYE0.z + Math.sin(br) * d;
        if (z > -20) continue;
        const w = 6 + 9 * r(), dd = 6 + 8 * r();
        if (!free(x, z, Math.max(w, dd) / 2)) continue;
        const ceil = skyCeil(b), el = Math.min(ceil - 0.4, -1.5 + (ceil + 1.0) * Math.pow(r(), 0.8)), top = EYE0.y + d * Math.tan(el / DEG);
        if (!underSky(x, z, top + 0.3, Math.max(w, dd) / 2)) continue;
        block(x, z, w, dd, top, Math.atan2(EYE0.x - x, EYE0.z - z), walls[Math.floor(r() * walls.length)]);
      }
      // the street / ground far below (warm, fogged)
      const vg = new THREE.PlaneGeometry(1400, 1400, 1, 1).rotateX(-Math.PI / 2).translate(0, -40, -500);
      const vm = new THREE.Mesh(vg, hm("chRfGround", { color: "#9a8a90" })); vm.receiveShadow = true; vm.frustumCulled = false; G.add(vm);
    }
    // ================================================== two hazy RIDGES (fogged, self-lit) round the skyline, low on the sun line
    {
      const ridge = (dist: number, col: string, el0: number, el1: number, seed: number) => {
        const pos: number[] = [], idx: number[] = [], rr = rng(seed);
        let n = 0;
        for (let bd = 150; bd <= 390; bd += 1.5) {
          const b = THREE.MathUtils.degToRad(bd);
          const el = Math.min(skyCeil(bd) - 0.3, (Math.abs(angDiff(bd, D.sunBearing)) < 12 ? el0 : el1) * (0.6 + 0.4 * Math.sin(bd * 0.13 + seed)) + 0.25 * rr());
          const top = EYE0.y + dist * Math.tan(el / DEG);
          pos.push(EYE0.x + Math.cos(b) * dist, -40, EYE0.z + Math.sin(b) * dist, EYE0.x + Math.cos(b) * dist, top, EYE0.z + Math.sin(b) * dist);
          if (n > 0) { const a = (n - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
          n++;
        }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
        const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: C(col), fog: true, side: THREE.DoubleSide }));
        m.layers.set(NOINK); m.frustumCulled = false; G.add(m);
      };
      ridge(240, "#b898b8", 0.6, 2.2, 7);
      ridge(330, "#c8a8c8", 1.0, 3.2, 13);
    }
    // ================================================== THE SKY: thin gold clouds off the sun + off the hook view
    {
      const cl: [number, number, number][] = [[226, 9.5, 300], [236, 13, 260], [304, 9, 340], [314, 13.5, 300], [205, 8.0, 320]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 1500;
        const cp = new THREE.Vector3(EYE0.x + Math.cos(b) * Math.cos(e) * d, EYE0.y + Math.sin(e) * d, EYE0.z + Math.sin(b) * Math.cos(e) * d);
        if (WM(cp.x, cp.y, cp.z, w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(2981 + i, CLOUD_GOLD), transparent: true, opacity: 0.7, depthWrite: false, fog: false }), 0, true));
        m.position.copy(cp); m.lookAt(EYE0.x, cp.y, EYE0.z); m.scale.set(w, w * 0.45, 1); m.layers.set(NOINK); m.renderOrder = -0.5; m.frustumCulled = false; G.add(m);
      });
    }
    B.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* nothing moves: THE LOOP is seamless */ }
}
