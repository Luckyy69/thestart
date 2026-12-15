// OWNER: agent a (sets). THE CLUB (local to CLUB; shot 2, look "club"). A cheerful ALL-AGES neon dance club: a CLOSED room, world-lit (two-tone),
// the walls + ceiling cast NO sun shadow (the look's soft high stage key reaches the floor + the trio like a stage key).
//   SHELL: violet padded acoustic walls (reClubWallTex), a deep indigo ceiling with painted stars, a dark glittery floor, a low rounded STAGE
//     LIP along the back wall, a mint skirting; a front wall behind every camera.
//   THE LIGHT-UP DANCE FLOOR (DANCE_C, DANCE_W x DANCE_D): 10 x 7 square tiles (pink / cyan / lemon / lilac) that pulse SOFTLY on the beat
//     (beatPh: a slow diagonal wave, never a strobe: every tile stays >= 55 % lit).
//   NEON (wordless, soft rounded tubes, never laser-straight shafts): a double RAINBOW ARCH (pink over cyan) framing the scoreboard's spot on the
//     back wall, THE MUSIC NOTE (NEON_NOTE, pink) + THE STAR (NEON_STAR, cyan), little lime hearts. lightfx halos them.
//   THE MIRROR BALL (MIRROR_BALL: a faceted silver ball on a short hanger, a slow turn). Rounded speaker stacks on the stage at the sides, a balcony
//     ledge + rail high on the side walls.
//   Keep clear: THE SCOREBOARD (BOARD_C, BOARD_W x BOARD_H + 0.15: body's), the trio + the dancers, the watermark corner (inWatermarkClub).
//   NO bar, NO bottles, NO alcohol shapes, NO words.
import * as THREE from "three";
import { CLUB, RE_PAL, beatPh } from "./story";
import { CLUBD, inWatermarkClub } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex } from "../bridge/paint";
import * as T from "./sets_retex";

const H = CLUBD;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(CLUB[0] + x, CLUB[1] + y, CLUB[2] + z);
/** the tile grid of the dance floor */
const NX = 10, NZ = 7;
const TILE_COLS = [RE_PAL.tileA, RE_PAL.tileB, RE_PAL.tileC, RE_PAL.tileD];
/** the rainbow arch over the scoreboard (local, on the back wall): centre + radii of the outer (pink) tube */
export const CL_ARCH = { c: [0, 2.0] as [number, number], rx: 2.3, ry: 1.8 };
const ballTex = () => ctex("reMirrorBall", 512, 256, (g, r) => {
  g.fillStyle = "#5a6070"; g.fillRect(0, 0, 512, 256);
  for (let y = 0; y < 256; y += 16) for (let x = 0; x < 512; x += 16) {
    const v = 150 + Math.floor(r() * 105), b = Math.min(255, v + 20);
    g.fillStyle = r() < 0.08 ? "#ffffff" : `rgb(${v},${v},${b})`; g.fillRect(x + 1.5, y + 1.5, 13, 13);
  }
});

export class ClubShell {
  root = new THREE.Group();
  private tiles: { m: THREE.MeshLambertMaterial; c: THREE.Color; ph: number }[] = [];
  private ball = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...CLUB);
    const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, t = H.wallT;
    const S = new Bat(), D = new Bat(), N = new Bat();
    const drop = (x: number, y: number, z: number, rad: number) => inWatermarkClub(W(x, y, z), rad);
    // ================================================== SHELL (no sun shadows from the walls / ceiling)
    {
      S.box(hm("reClubFloor", { map: rep2(T.reClubFloorTex(), 0.5, 0.5), color: C("#ffffff") }), X0 - 0.3, -0.1, BZ - 0.3, X1 + 0.3, 0, FZ + 0.3);
      const wallM = hm("reClubWallM", { map: rep2(T.reClubWallTex(), 1, 1), color: C("#ffffff") });
      S.box(wallM, X0 - t, 0, BZ - t, X1 + t, CEIL, BZ);
      S.box(wallM, X0 - t, 0, BZ, X0, CEIL, FZ);
      S.box(wallM, X1, 0, BZ, X1 + t, CEIL, FZ);
      S.box(wallM, X0 - t, 0, FZ, X1 + t, CEIL, FZ + t);
      S.box(hm("reClubCeilM", { map: rep2(T.reClubCeilTex(), 0.5, 0.5), color: C("#ffffff") }), X0 - t, CEIL, BZ - t, X1 + t, CEIL + 0.12, FZ + t);
      // mint skirting + a cream cornice
      const skM = hm("reClubSkirt", { color: C("#4ad8b0") }), coM = hm("reClubCornice", { color: C("#5a3a8a") });
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.04], [X0, X0 + 0.04, BZ, FZ], [X1 - 0.04, X1, BZ, FZ]]) {
        S.box(skM, a0, 0, b0, a1, 0.12, b1);
        S.box(coM, a0 - 0.02, CEIL - 0.14, b0 - 0.02, a1 + 0.02, CEIL, b1 + 0.02);
      }
    }
    // ================================================== THE STAGE LIP (low, rounded) along the back wall + the side props on it
    {
      const stM = hm("reStage", { color: C("#4a2a7a") }), lipM = hm("reStageLip", { color: C("#ff7ac8"), emissive: C("#5a1a4a") });
      S.box(stM, X0, 0, BZ, X1, 0.16, BZ + 0.42);
      S.rbox(lipM, X1 - X0, 0.04, 0.06, 0.02, TRS(0, 0.15, BZ + 0.43));
      // rounded speaker stacks (far left / right, off the trio)
      const spM = hp("reSpeaker", { color: C("#2a1e3a"), shininess: 30 }), coneM = hp("reCone", { color: C("#4a3a6a"), shininess: 60 });
      for (const x of [X0 + 0.55, X1 - 0.55]) {
        for (const [y, h] of [[0.16, 0.8], [0.98, 0.7]] as [number, number][]) {
          S.rbox(spM, 0.8, h, 0.6, 0.07, TRS(x, y + h / 2, BZ + 0.4));
          D.cyl(coneM, 0.24, 0.16, 0.04, 24, TRS(x, y + h / 2, BZ + 0.71, 0, Math.PI / 2));
          D.torus(hm("reConeRim", { color: C("#8a7ab8") }), 0.25, 0.022, TRS(x, y + h / 2, BZ + 0.72), undefined, Math.PI * 2, 8);
        }
      }
      // (the empty DJ booth is interior's: props.ts)
      // a balcony ledge + a rounded rail high on both side walls
      const railM = hp("reRail", { color: C("#e8b0ff"), shininess: 60 });
      for (const s of [-1, 1]) {
        const x = s < 0 ? X0 : X1;
        S.box(hm("reLedge", { color: C("#3a2266") }), Math.min(x, x - s * 0.6), 2.75, BZ, Math.max(x, x - s * 0.6), 2.85, FZ - 0.5);
        D.rod(railM, V3(x - s * 0.58, 3.25, BZ + 0.05), V3(x - s * 0.58, 3.25, FZ - 0.55), 0.025, 8);
      }
    }
    // ================================================== THE LIGHT-UP DANCE FLOOR (each tile its own pulsing material)
    {
      const tex = T.reTileTex(), w = H.danceW / NX, d = H.danceD / NZ, x0 = H.dance[0] - H.danceW / 2, z0 = H.dance[2] - H.danceD / 2;
      const geo = new THREE.BoxGeometry(w - 0.02, 0.03, d - 0.02);
      for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
        const k = (i + 2 * j) % 4, c = C(TILE_COLS[k]);
        const m = hm(`reTile${i}_${j}`, { map: tex, emissiveMap: tex, color: c.clone().multiplyScalar(0.6), emissive: c.clone(), emissiveIntensity: 0.6 }) as THREE.MeshLambertMaterial;
        const mesh = new THREE.Mesh(geo, m); mesh.position.set(x0 + (i + 0.5) * w, 0.015, z0 + (j + 0.5) * d); mesh.receiveShadow = true; R.add(mesh);
        this.tiles.push({ m, c, ph: ((i + j) % 8) / 8 });
      }
      S.box(hm("reDanceRim", { color: C("#c8b8ff"), emissive: C("#3a2a6a") }), x0 - 0.06, 0, z0 - 0.06, x0 + H.danceW + 0.06, 0.02, z0 + H.danceD + 0.06);
    }
    // ================================================== NEON (soft rounded tubes; lightfx halos them)
    {
      const neon = (key: string, col: string, k = 1.3) => new THREE.MeshLambertMaterial({ color: C("#ffffff").lerp(C(col), 0.35), emissive: C(col), emissiveIntensity: k });
      const pink = neon("p", RE_PAL.neonPink), cyan = neon("c", RE_PAL.neonCyan), lime = neon("l", RE_PAL.neonLime, 1.1);
      const z = BZ + 0.07, tr = 0.028;
      // the double rainbow arch over the scoreboard's spot (clear of the board by > 0.15)
      const arc = (rx: number, ry: number, m: THREE.Material) => {
        const pts: THREE.Vector3[] = []; for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI; pts.push(V3(CL_ARCH.c[0] + Math.cos(a) * rx, CL_ARCH.c[1] + Math.sin(a) * ry, z)); }
        N.tube(m, pts, tr, 80, undefined, 8);
        for (const s of [-1, 1]) N.sph(m, TRS(CL_ARCH.c[0] + s * rx, CL_ARCH.c[1], z, 0, 0, 0, tr * 1.7), 10);
      };
      arc(CL_ARCH.rx, CL_ARCH.ry, pink); arc(CL_ARCH.rx - 0.13, CL_ARCH.ry - 0.13, cyan);
      // THE MUSIC NOTE (pink) at NEON_NOTE + THE STAR (cyan) at NEON_STAR
      {
        const [nx, ny] = H.note;
        const head = (cx: number, cy: number) => N.torus(pink, 0.09, tr, TRS(cx, cy, z, 0, 0, 0.45, [1.2, 0.85, 1]), undefined, Math.PI * 2, 8);
        head(nx - 0.17, ny - 0.22); head(nx + 0.17, ny - 0.16);
        N.rod(pink, V3(nx - 0.07, ny - 0.2, z), V3(nx - 0.07, ny + 0.22, z), tr, 8);
        N.rod(pink, V3(nx + 0.27, ny - 0.14, z), V3(nx + 0.27, ny + 0.28, z), tr, 8);
        N.rod(pink, V3(nx - 0.07, ny + 0.22, z), V3(nx + 0.27, ny + 0.28, z), tr * 1.5, 8);
        const [sx, sy] = H.star, pts: THREE.Vector3[] = [];
        for (let k = 0; k <= 10; k++) { const a = (k / 10) * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? 0.14 : 0.32; pts.push(V3(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr, z)); }
        for (let k = 0; k < 10; k++) N.rod(cyan, pts[k], pts[k + 1], tr, 8);
        for (let k = 0; k < 10; k++) N.sph(cyan, TRS(pts[k].x, pts[k].y, z, 0, 0, 0, tr), 8);
      }
      // little lime hearts high on the back wall either side of the arch
      for (const s of [-1, 1]) {
        const hx = s * 2.05, hy = 3.45, pts: THREE.Vector3[] = [];
        if (drop(hx, hy, z, 0.25)) continue;
        for (let k = 0; k <= 48; k++) { const a = (k / 48) * Math.PI * 2, x = 16 * Math.pow(Math.sin(a), 3), y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); pts.push(V3(hx + x * 0.011, hy + y * 0.011, z)); }
        N.tube(lime, pts, tr * 0.85, 96, undefined, 8);
      }
    }
    // ================================================== THE MIRROR BALL (on a short hanger)
    {
      const trM = hp("reTruss", { color: C("#c8c8d8"), shininess: 70 });
      // (no truss ring: it would sit in the watermark corner of C2floor; the soft spots are lightfx's)
      const [mx, my, mz] = H.mirrorBall;
      S.rod(trM, V3(mx, my + 0.2, mz), V3(mx, H.ceil, mz), 0.012, 6);
      const ballM = hp("reBall", { map: ballTex(), color: C("#ffffff"), shininess: 120, specular: "#ffffff", flatShading: true });
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 14), ballM); ball.castShadow = false; ball.receiveShadow = false;
      this.ball.add(ball); this.ball.position.set(mx, my, mz); R.add(this.ball);
    }
    S.build(R, false); D.build(R, true); N.build(R, false);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, f: number) {
    // the dance floor: a slow diagonal wave on the beat (soft: every tile 55-100 % lit, never a strobe)
    const ph = beatPh(f);
    for (const T0 of this.tiles) {
      const p = 0.5 + 0.5 * Math.cos(2 * Math.PI * (ph - T0.ph));
      T0.m.emissiveIntensity = 0.42 + 0.38 * p * p;
    }
    // the mirror ball turns slowly (shot 2 does not loop)
    this.ball.rotation.y = t * 0.55;
  }
}
