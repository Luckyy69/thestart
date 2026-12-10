// OWNER: agent b (interior / props). The PROPS of "Floating Arm", pure functions of (id, t):
//   THE PODIUM + THE SOUND BLOCK (6, THE AUCTION ROOM; story PODIUM_L, PODIUM_H, BLOCK_L): a carved dark-wood auction podium on the riser
//     (a plinth, a panelled body with a gold-framed recessed front panel + a gold rosette, two fluted corner pilasters with gold capitals, a
//     gold band under the overhanging top); a small brass reading LAMP on the screen-right front corner (away from the auctioneer's face +
//     the gavel side), its hood over a visible warm bulb (+ a soft glow); NO crest, NO words, NO logo. The round wooden SOUND BLOCK sits ON
//     the top at BLOCK_L (its top centre = the gavel's landing point); on the BANG (1061, memeAt.bang) it squashes (1 frame) and hops ~1.5 cm.
//   THE BENCH PLATE (5, THE HALLWAY): a cream plate with a blue rim on the bench top at PLATE_L (screen-left of seated BEAN, on his
//     sandwich-hand side), the OTHER triangle-sandwich half on it (bread / lettuce / tomato / bread: a TRIANGLE, never long), crumbs.
//   HALL DRESSING (HALL_DRESS, still): a side table (a potted leafy plant + a fruit bowl) at SIDE_TABLE_L and a coat-hook board with a
//     striped scarf at COAT_L, screen-right of the sconce: far from BEAN's spots + hips, out of the watermark corner, loop-safe (static).
//     NOTE sets_hall's header also lists "a coat hook with a scarf": if sets builds one, set HALL_DRESS.coat = false at merge.
// Rules: nothing pops; text: none here; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, AUCTION, HOME, FPS, V3, Place, FA_PAL, PODIUM_L, PODIUM_H, BLOCK_L, RISER_H, HALL_BACK_Z, WALL_T, BENCH_H, SEAT_L, memeAt } from "./story";
import { Batch, cylY, sph, torusZ, glowSprite, rod3 } from "./body_mat";
import { rbox, merge, tint, lmat } from "./body_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** hall dressing switches (merge: turn one off if sets builds the same thing) */
export const HALL_DRESS = { table: true, coat: true };
/** the bench plate centre ON the bench top (local to HOME) */
export const PLATE_L: V3 = [SEAT_L[0] - 0.4, BENCH_H, SEAT_L[2]];
/** the side table foot centre + the coat board centre (local to HOME) */
export const SIDE_TABLE_L: V3 = [1.62, 0, HALL_BACK_Z + WALL_T / 2 + 0.2];
export const COAT_L: V3 = [2.4, 1.64, HALL_BACK_Z + WALL_T / 2 + 0.0125];
// ---------------- CONTRACTS (world metres) ----------------
/** THE SOUND BLOCK (6): C its top centre (world: the gavel lands here), bang (envelope 1061) */
export const blockAt = (id: number, t: number) => ({ C: at(AUCTION, ...BLOCK_L), bang: memeAt(id, t).bang });

const woodMat = () => lmat("wood", { vc: true, ox: 2000, spec: 0.32, shin: 45, glow: 0.14 });
const place = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.translate(x, y, z); return g; };

export class Props {
  root = new THREE.Group();
  private groups: Partial<Record<Place, THREE.Group>> = { auction: new THREE.Group(), home: new THREE.Group() };
  private block = new THREE.Group();
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g!);
    this.buildPodium(); this.buildHall();
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private buildPodium() {
    const g = this.groups.auction!; g.position.set(...AUCTION);
    const P = new THREE.Group(); P.position.set(PODIUM_L[0], RISER_H, PODIUM_L[2]); g.add(P);
    const H = PODIUM_H, wd: THREE.BufferGeometry[] = [];
    const W = (geo: THREE.BufferGeometry, hex: string) => { wd.push(tint(geo, hex)); };
    W(place(rbox(0.88, 0.08, 0.6, 0.02), 0, 0.04, 0), "#4a2014");                               // plinth
    W(place(rbox(0.72, H - 0.2, 0.48, 0.03), 0, 0.08 + (H - 0.2) / 2, 0), "#6e3020");          // body
    W(place(rbox(0.5, 0.6, 0.03, 0.012), 0, 0.53, 0.24), "#55241a");                             // the recessed front panel
    W(place(rbox(0.9, 0.06, 0.62, 0.02), 0, H - 0.03, 0.01), "#5a2618");                         // the overhanging top
    for (const x of [-0.37, 0.37]) W(cylY(0.046, H - 0.26, x, 0.08 + (H - 0.26) / 2 + 0.03, 0.235, 20), "#7a3824");   // pilasters
    const wood = new THREE.Mesh(merge(wd, true), woodMat()); wood.castShadow = wood.receiveShadow = true; P.add(wood);
    const G = new Batch(0.25);
    for (const [x, y, w, h] of [[0, 0.53 + 0.31, 0.52, 0.018], [0, 0.53 - 0.31, 0.52, 0.018], [-0.26, 0.53, 0.018, 0.64], [0.26, 0.53, 0.018, 0.64]] as const)
      G.add(place(rbox(w, h, 0.02, 0.006), x, y, 0.258), FA_PAL.gold, "brass");                   // the gold frame moulding
    G.add(torusZ(0.06, 0.014, 0, 0.53, 0.258, 32, 8), FA_PAL.gold, "brass");                       // the rosette
    G.add(sph(0.028, 0, 0.53, 0.262, 1, 1, 0.6, 16), FA_PAL.gold, "brass");
    for (const a of [0, 1, 2, 3]) { const ang = (a * Math.PI) / 2 + Math.PI / 4; G.add(sph(0.016, Math.cos(ang) * 0.1, 0.53 + Math.sin(ang) * 0.1, 0.258, 1, 1, 0.6, 12), FA_PAL.gold, "brass"); }
    G.add(place(rbox(0.91, 0.026, 0.63, 0.008), 0, H - 0.072, 0.01), FA_PAL.gold, "brass");         // the band under the top
    for (const x of [-0.37, 0.37]) {
      G.add(place(rbox(0.12, 0.05, 0.12, 0.01), x, H - 0.11, 0.235), FA_PAL.gold, "brass");          // capitals
      G.add(place(rbox(0.12, 0.04, 0.12, 0.01), x, 0.1, 0.235), FA_PAL.goldDk, "brass");             // bases
    }
    // the reading lamp (screen-right front corner)
    const LX = 0.36, LZ = 0.17;
    G.add(cylY(0.055, 0.016, LX, H + 0.008, LZ - 0.06, 24), FA_PAL.goldDk, "brass");
    G.add(rod3([LX, H + 0.01, LZ - 0.06], [LX, H + 0.2, LZ - 0.04], 0.011, 10), FA_PAL.gold, "brass");
    G.add(rod3([LX, H + 0.2, LZ - 0.04], [LX - 0.02, H + 0.23, LZ + 0.08], 0.011, 10), FA_PAL.gold, "brass");
    const hood = new THREE.SphereGeometry(0.068, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2); hood.scale(1.25, 0.8, 1); hood.translate(LX - 0.02, H + 0.205, LZ + 0.1);
    G.add(hood, "#2f6a4a", "gloss", THREE.DoubleSide);
    G.build(P);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.9, 0.62).multiplyScalar(1.5), toneMapped: false }));
    bulb.position.set(LX - 0.02, H + 0.19, LZ + 0.1); bulb.layers.set(3); P.add(bulb);
    const glow = glowSprite("fa_podlamp", "rgba(255,236,190,0.95)", "rgba(255,180,90,0.35)"); glow.scale.setScalar(0.34); glow.position.copy(bulb.position); (glow.material as THREE.SpriteMaterial).opacity = 0.7; P.add(glow);
    // THE SOUND BLOCK (origin = its top centre)
    const bw: THREE.BufferGeometry[] = [];
    bw.push(tint(cylY(0.088, 0.024, 0, -0.018, 0, 40, 0.092), "#8a4a22"));
    bw.push(tint(cylY(0.08, 0.008, 0, -0.003, 0, 40, 0.086), "#b8743a"));
    const blk = new THREE.Mesh(merge(bw, true), woodMat()); blk.castShadow = blk.receiveShadow = true; this.block.add(blk);
    this.block.position.set(...BLOCK_L); g.add(this.block);
  }
  private buildHall() {
    const h = this.groups.home!; h.position.set(...HOME);
    // ---- THE BENCH PLATE + the other sandwich half + crumbs ----
    const B = new Batch(0.2), [px, py, pz] = PLATE_L;
    B.add(cylY(0.11, 0.012, px, py + 0.006, pz, 40, 0.085), "#fff8ec", "gloss");
    B.add(torusZ(0.102, 0.007, 0, 0, 0, 48, 8).rotateX(Math.PI / 2).translate(px, py + 0.013, pz), FA_PAL.runner, "gloss");
    const tri = (th: number, k: number) => {
      const s = new THREE.Shape(); s.moveTo(-0.075 * k, -0.05 * k); s.lineTo(0.085 * k, -0.05 * k); s.lineTo(-0.075 * k, 0.085 * k); s.closePath();
      const e = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.004, bevelSegments: 2, curveSegments: 1 });
      e.rotateX(-Math.PI / 2); e.rotateY(0.5); return e;
    };
    let y = py + 0.016;
    for (const [th, k, col] of [[0.016, 1, "#f2d49a"], [0.005, 1.07, "#6cc24a"], [0.005, 0.98, "#e8453c"], [0.016, 1, "#f2d49a"]] as const) {
      B.add(tri(th, k).translate(px + 0.005, y, pz), col, "paint"); y += th + 0.004;
    }
    for (let i = 0; i < 9; i++) {
      const a = i * 2.39, r = i < 5 ? 0.06 + 0.035 * ((i * 37) % 7) / 7 : 0.13 + 0.05 * ((i * 53) % 5) / 5;
      const cy = r < 0.1 ? py + 0.016 : py + 0.004;
      B.add(rbox(0.009, 0.006, 0.008, 0.002).translate(px + Math.cos(a) * r, cy, pz + Math.sin(a) * r * 0.7), i % 2 ? "#e8c07a" : "#c8884a", "paint");
    }
    // ---- THE SIDE TABLE + the plant + the bowl ----
    if (HALL_DRESS.table) {
      const [tx, , tz] = SIDE_TABLE_L;
      const tw: THREE.BufferGeometry[] = [];
      tw.push(tint(place(rbox(0.52, 0.035, 0.34, 0.01), tx, 0.715, tz), "#8a5a3a"));
      tw.push(tint(place(rbox(0.46, 0.06, 0.28, 0.008), tx, 0.67, tz), "#7a4a2a"));
      for (const [dx, dz] of [[-0.22, -0.13], [0.22, -0.13], [-0.22, 0.13], [0.22, 0.13]]) tw.push(tint(cylY(0.018, 0.69, tx + dx, 0.345, tz + dz, 12, 0.024), "#7a4a2a"));
      const tm = new THREE.Mesh(merge(tw, true), lmat("wood", { vc: true, ox: 0, spec: 0.25, shin: 40, glow: 0.1 })); tm.castShadow = tm.receiveShadow = true; h.add(tm);
      B.add(cylY(0.075, 0.15, tx - 0.11, 0.808, tz, 28, 0.095), "#d8703a", "paint");
      B.add(torusZ(0.095, 0.012, 0, 0, 0, 32, 8).rotateX(Math.PI / 2).translate(tx - 0.11, 0.882, tz), "#c85a2a", "paint");
      const leaves: [number, number, number, number][] = [[0, 0.99, 0, 0.1], [-0.08, 0.95, 0.03, 0.08], [0.08, 0.96, -0.02, 0.085], [-0.03, 1.07, -0.02, 0.08], [0.05, 1.05, 0.04, 0.075], [-0.07, 1.03, -0.05, 0.07], [0.02, 0.93, 0.08, 0.07]];
      leaves.forEach(([lx, ly, lz, r], i) => B.add(sph(r, tx - 0.11 + lx, ly, tz + lz, 1.15, 0.8, 1.0, 18), i % 2 ? "#4aa24a" : "#5ab85a", "paint"));
      const bowl = new THREE.SphereGeometry(0.075, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); bowl.scale(1, 0.6, 1); bowl.translate(tx + 0.13, 0.778, tz + 0.02);
      B.add(bowl, "#3a6ab8", "gloss", THREE.DoubleSide);
      for (const [fx, fz, c] of [[0.11, 0.0, "#ff8a2a"], [0.155, 0.04, "#e8453c"], [0.14, -0.02, "#ffd23a"]] as const) B.add(sph(0.032, tx + fx, 0.775, tz + fz, 1, 1, 1, 14), c, "gloss");
    }
    // ---- THE COAT HOOKS + the striped scarf ----
    if (HALL_DRESS.coat) {
      const [cx, cy, cz] = COAT_L;
      const cw = [tint(place(rbox(0.62, 0.1, 0.025, 0.008), cx, cy, cz), "#8a5a3a")];
      const cm = new THREE.Mesh(merge(cw, true), lmat("wood", { vc: true, ox: 0, spec: 0.25, shin: 40, glow: 0.1 })); cm.castShadow = cm.receiveShadow = true; h.add(cm);
      for (const dx of [-0.2, 0, 0.2]) {
        B.add(rod3([cx + dx, cy - 0.01, cz + 0.01], [cx + dx, cy + 0.02, cz + 0.08], 0.008, 8), FA_PAL.brass, "brass");
        B.add(sph(0.014, cx + dx, cy + 0.025, cz + 0.085, 1, 1, 1, 10), FA_PAL.brass, "brass");
      }
      // the scarf: two tails hanging off the right hook (blue / yellow stripes), a fringe at each end
      const hx = cx + 0.2, hy = cy + 0.015, hz = cz + 0.06;
      for (const [len, dx, dz] of [[0.52, -0.045, 0.012], [0.4, 0.05, 0.03]] as const) {
        const n = 8;
        for (let i = 0; i < n; i++) {
          const y0 = hy - (i * len) / n, sw = 0.1 + 0.004 * i;
          B.add(rbox(sw, len / n + 0.002, 0.016, 0.006).translate(hx + dx + 0.004 * i, y0 - len / n / 2, hz + dz - 0.006 * i), i % 2 ? "#ffd23a" : "#3a6ab8", "paint");
        }
        for (let k = 0; k < 5; k++) B.add(rbox(0.008, 0.035, 0.008, 0.003).translate(hx + dx + 0.03 - 0.032 + k * 0.016 + 0.004 * n, hy - len - 0.016, hz + dz - 0.006 * n), "#3a6ab8", "paint");
      }
    }
    B.build(h);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g!.visible = k === pl;
    if (pl === "auction") {
      const f = t * FPS, tau = f - 1061;
      const sq = tau >= 0 && tau < 2 ? 1 - 0.35 * (1 - tau / 2) : 1;
      const hop = tau >= 1 && tau < 7 ? 0.016 * Math.sin(((tau - 1) / 6) * Math.PI) : 0;
      this.block.scale.set(1 + (1 - sq) * 0.4, sq, 1 + (1 - sq) * 0.4);
      this.block.position.y = BLOCK_L[1] - 0.03 * (1 - sq) + hop;   // the bottom stays on the top while squashed
      void blockAt;
    }
  }
}
