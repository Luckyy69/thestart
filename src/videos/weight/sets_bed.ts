// OWNER: agent a (sets). BEAN's BEDROOM (local to BED, sets_layout BEDD; shots 1-2 "night" (bedtime), 3 "dawn" (curtains closed), 4-6
// "night" (the sleep + THE TIME-LAPSE), 7 THE TURN "dawn" -> "morning" (468-486), 10 THE PEAK "meme").
// A cosy kid's bedroom, lit by the WORLD rig (two-tone + the world sun's shadow map: the walls + the window reveal CAST, so the moon /
// the morning sun reaches the room ONLY through the window hole: a window-shaped pool with the cross of its glazing bars across the bed
// + the floor; props' curtains must cast too, so at dawn only the curtain GAP lets a sliver through, and in THE TURN the pool widens
// WITH the curtains):
//   THE BACK WALL (z BEDD.backZ): buttermilk wallpaper (a faint stencil of moons + stars, calm) over a teal tongue-and-groove DADO (cap
//     rail at 0.9), skirting, a cornice. THE WINDOW (WINDOW_L, WINDOW_W x WINDOW_H) over the bed: a REAL hole in a 16 cm wall (deep
//     reveal, a proud sill, an architrave), a white casement frame with a centre stile + a transom (thin: the moon + the sun read
//     through it). Props own the curtain RAIL + the curtains (in front of the architrave: z >= backZ + 0.06).
//   OUTSIDE (unlit, NOINK, 1.75 m behind the hole): three painted views blended per look (night: navy sky, stars, roofs with warm
//     windows, a round tree, the fence; dawn: a pre-dawn blue going peach at the roofs; morning: a clear sky, a warm low-sun glow at
//     the left, sunny roofs + a green garden). THE MOON (a friendly sleepy disc) and THE MORNING SUN DISC are placed every frame ON
//     THE RAY from the camera through a point INSIDE the window opening, so from any camera they sit inside the opening: the moon ARCS
//     across it on sleepAt.moonU (0.12 low left -> 0.88 low right, the time-lapse 395-440).
//   THE ROOM: honey floorboards, the braided oval RUG (the scale + the jar + the search spot stand on it), glow-in-the-dark STARS on the
//     ceiling (they glow at night, plain pale stickers by day; none over the top-left watermark side of the frames), a flush ceiling
//     light, a wall SHELF high on the right (a ball, books without words, a toy rocket), a wordless PLANETS poster + a boat picture far
//     right / far left (edge dressing), skirting + dado + cornice on the side walls.
//   Calm plain wall behind BEAN's head in C1hook / C2scale (x -2.1 .. -0.75 above the dado) and around the window (C7turn / C10meme).
// Props own the bed, the curtains + rail, the bedside table + lamp + alarm clock, desk, basket; body the scale + the jar. No words.
import * as THREE from "three";
import { BED, Look, SHOTS, inSleep, sleepAt, smooth } from "./story";
import { BEDD } from "./sets_layout";
import { Bat, TRS, wallZ, wallX } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import * as TX from "./sets_wtex";
import { rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const TAU = Math.PI * 2, D = BEDD, BZ = D.backZ, WT = 0.16, OZ = BZ - WT, CY = D.h, X0 = -D.halfW, X1 = D.halfW, FZ = 3.4;
/** the window hole (local) */
export const BWIN = { x0: D.window[0] - D.winW / 2, x1: D.window[0] + D.winW / 2, y0: D.window[1] - D.winH / 2, y1: D.window[1] + D.winH / 2 };
/** BED-local points for lightfx: the window's centre on the wall plane + its half width / height */
export const BED_WIN: [number, number, number] = [D.window[0], D.window[1], BZ];
export const BED_WIN_HW = D.winW / 2, BED_WIN_HH = D.winH / 2;
const DADO = 0.9, TRIM = "#fbf4e6", TRANSOM = BWIN.y0 + 0.78;
/** how "morning" the bedroom is (0 night / dawn .. 1 morning / meme): THE TURN follows the look ramp (dawn -> morning 468-486) */
export const bedMorning = (id: number, f: number) => (id === 7 ? smooth((f - 468) / 18) : id === 10 ? 1 : 0);
const lookOf = (id: number): Look => SHOTS[id - 1].look;
const GND: Record<string, string> = { night: "#141e40", dawn: "#3a4a6a", morning: "#7cc86a" };

export class BedShell {
  root = new THREE.Group();
  private out: THREE.MeshBasicMaterial[] = [];
  private outM: THREE.Mesh[] = [];
  private gnd: THREE.MeshBasicMaterial;
  private moon: THREE.Mesh; private sun: THREE.Mesh;
  private stars: THREE.MeshBasicMaterial;
  private v = new THREE.Vector3(); private w = new THREE.Vector3();
  constructor() {
    const R = this.root;
    R.position.set(...BED);
    const B = new Bat();
    const plain = hm("wtBdPlain", { vertexColors: true }), brass = hp("wtBdBrass", { vertexColors: true, shininess: 70, specular: "#fff0c0" });
    const gloss = hp("wtBdGloss", { vertexColors: true, shininess: 50, specular: "#ffffff" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    const scaleUV = (g: THREE.BufferGeometry, su: number, sv: number) => { const u = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / su, u.getY(i) / sv); return g; };
    const wallM = hm("wtBdWall", { map: rep2(TX.bedWallTex(), 1, 1), side: THREE.DoubleSide });
    const dadoM = hm("wtBdDado", { map: rep2(TX.bedDadoTex(), 1, 1), side: THREE.DoubleSide });
    // ---------------- the FLOOR, the CEILING, the side walls (all cast: they close the moon's shadow box)
    {
      const fl = new THREE.PlaneGeometry(X1 - X0, FZ - BZ).rotateX(-Math.PI / 2).translate(0, 0, (BZ + FZ) / 2);
      const u = fl.getAttribute("uv") as THREE.BufferAttribute, p = fl.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 2.4, -p.getZ(i) / 2.4);
      addM(fl, hm("wtBdFloor", { map: rep2(TX.boardsTex(), 1, 1), color: "#f0d0b0" }), false);
      addM(new THREE.PlaneGeometry(X1 - X0 + 0.2, FZ - OZ).rotateX(Math.PI / 2).translate(0, CY, (OZ + FZ) / 2), hm("wtBdCeil", { color: "#f4ecdc", side: THREE.DoubleSide }));
      for (const sd of [-1, 1]) {
        addM(scaleUV(wallX(sd * X1, BZ, FZ, DADO, CY), 0.8, 0.8), wallM);
        addM(scaleUV(wallX(sd * X1, BZ, FZ, 0, DADO), 1.2, 0.9), dadoM);
        B.box(plain, sd * (X1 - 0.02), 0, BZ, sd * X1, 0.11, FZ, TRIM);                                         // skirting
        B.box(plain, sd * (X1 - 0.028), DADO - 0.012, BZ, sd * X1, DADO + 0.035, FZ, TRIM);                    // dado rail
        B.box(plain, sd * (X1 - 0.06), CY - 0.09, BZ, sd * X1, CY, FZ, TRIM);                                   // cornice
      }
    }
    // ---------------- THE BACK WALL with the window hole: wallpaper above the dado rail, the teal dado below
    {
      const hole = [BWIN.x0, BWIN.x1, BWIN.y0, BWIN.y1];
      addM(scaleUV(wallZ(X0, X1, DADO, CY, BZ, [hole]), 0.8, 0.8), wallM);
      addM(scaleUV(wallZ(X0, X1, 0, DADO, BZ), 1.2, 0.9), dadoM);
      // the wall's thickness round the hole (the reveal) + the back face of the wall (it CASTS: the hole is the only way in)
      const rev = hm("wtBdReveal", { vertexColors: true, side: THREE.DoubleSide });
      B.box(rev, BWIN.x0 - 0.01, BWIN.y0, OZ, BWIN.x0, BWIN.y1, BZ - 0.002, "#f8e4c0"); B.box(rev, BWIN.x1, BWIN.y0, OZ, BWIN.x1 + 0.01, BWIN.y1, BZ - 0.002, "#f8e4c0");
      B.box(rev, BWIN.x0 - 0.01, BWIN.y1, OZ, BWIN.x1 + 0.01, BWIN.y1 + 0.01, BZ - 0.002, "#f8e4c0");
      addM(wallZ(X0, X1, 0, CY, OZ, [hole]), hm("wtBdBackFace", { color: "#d8c8a8", side: THREE.DoubleSide }));
      // trims: the dado rail, the skirting, the cornice (all proud; no coplanar faces)
      B.box(plain, X0, DADO - 0.012, BZ, X1, DADO + 0.035, BZ + 0.028, TRIM);
      B.box(plain, X0, 0, BZ, X1, 0.11, BZ + 0.02, TRIM);
      B.box(plain, X0, CY - 0.09, BZ, X1, CY, BZ + 0.06, TRIM);
      B.box(plain, X0, CY - 0.12, BZ, X1, CY - 0.09, BZ + 0.035, "#f2e2c4");
      // the SILL (deep, proud, rounded) + its apron; the ARCHITRAVE round the opening (4 mm back from the reveal: no coplanar jambs)
      B.rbox(gloss, BWIN.x1 - BWIN.x0 + 0.24, 0.045, WT + 0.11, 0.012, TRS(D.window[0], BWIN.y0 - 0.0225, OZ + (WT + 0.11) / 2 - 0.004), TRIM, 2);
      B.box(plain, BWIN.x0 - 0.07, BWIN.y0 - 0.15, BZ, BWIN.x1 + 0.07, BWIN.y0 - 0.046, BZ + 0.022, TRIM);
      for (const [x0, y0, x1, y1] of [[BWIN.x0 - 0.09, BWIN.y0, BWIN.x0 - 0.004, BWIN.y1 + 0.09], [BWIN.x1 + 0.004, BWIN.y0, BWIN.x1 + 0.09, BWIN.y1 + 0.09], [BWIN.x0 - 0.09, BWIN.y1 + 0.004, BWIN.x1 + 0.09, BWIN.y1 + 0.09]]) B.box(gloss, x0, y0, BZ, x1, y1, BZ + 0.028, TRIM);
      // the casement FRAME inside the reveal (10-12 cm back): perimeter, a centre stile, a transom (thin: the moon + the sun read through)
      const fz0 = BZ - 0.125, fz1 = BZ - 0.095, fw = 0.035;
      B.box(gloss, BWIN.x0, BWIN.y0, fz0, BWIN.x1, BWIN.y0 + fw, fz1, TRIM); B.box(gloss, BWIN.x0, BWIN.y1 - fw, fz0, BWIN.x1, BWIN.y1, fz1, TRIM);
      B.box(gloss, BWIN.x0, BWIN.y0 + fw, fz0, BWIN.x0 + fw, BWIN.y1 - fw, fz1, TRIM); B.box(gloss, BWIN.x1 - fw, BWIN.y0 + fw, fz0, BWIN.x1, BWIN.y1 - fw, fz1, TRIM);
      B.box(gloss, D.window[0] - 0.016, BWIN.y0 + fw, fz0 - 0.004, D.window[0] + 0.016, BWIN.y1 - fw, fz1 + 0.004, TRIM);
      B.box(gloss, BWIN.x0 + fw, TRANSOM - 0.016, fz0 - 0.002, D.window[0] - 0.016, TRANSOM + 0.016, fz1 + 0.002, TRIM);
      B.box(gloss, D.window[0] + 0.016, TRANSOM - 0.016, fz0 - 0.002, BWIN.x1 - fw, TRANSOM + 0.016, fz1 + 0.002, TRIM);
      // little brass casement handles beside the stile
      for (const s of [-1, 1]) B.box(brass, D.window[0] + s * 0.035 - 0.008, BWIN.y0 + 0.4, fz1 + 0.004, D.window[0] + s * 0.035 + 0.008, BWIN.y0 + 0.5, fz1 + 0.022, "#e0b048");
    }
    // ---------------- the OUTSIDE (unlit, NOINK): three painted views blended per look; the MOON + the SUN disc (placed per frame)
    {
      (["night", "dawn", "morning"] as const).forEach((kind, i) => {
        const m = new THREE.MeshBasicMaterial({ map: TX.outsideTex(kind), fog: false, transparent: i > 0, depthWrite: i === 0, color: new THREE.Color(1.12, 1.12, 1.16) });
        const ms = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.9), m); ms.position.set(D.window[0] - 0.2, 1.55, BZ - 1.75 + 0.03 * i); ms.layers.set(NOINK); ms.renderOrder = -1 + i * 0.01; R.add(ms);
        this.out.push(m); this.outM.push(ms);
      });
      // the far ground under the backdrop (no gap under it from a high camera)
      this.gnd = new THREE.MeshBasicMaterial({ color: GND.night, fog: false });
      const gnd = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.8).rotateX(-Math.PI / 2), this.gnd); gnd.position.set(0, -0.01, BZ - 0.9); gnd.layers.set(NOINK); R.add(gnd);
      this.moon = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: TX.moonTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.15, 1.15, 1.12) }));
      this.moon.layers.set(NOINK); this.moon.renderOrder = 1; R.add(this.moon);
      this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: TX.sunTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.6, 1.45, 1.2) }));
      this.sun.layers.set(NOINK); this.sun.renderOrder = 1; R.add(this.sun);
    }
    // ---------------- the RUG (braided oval: the scale + the jar + the search spot stand on it; receives, never casts)
    {
      const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.2).rotateX(-Math.PI / 2), hm("wtBdRug", { map: TX.bedRugTex(), alphaTest: 0.5 }));
      rug.position.set(-0.68, 0.006, -0.74); rug.receiveShadow = true; R.add(rug);
    }
    // ---------------- the SHELF high on the right (a ball, wordless books, a toy rocket) + edge dressing far left / far right
    {
      const sx = 1.78, sy = 1.74;
      B.box(plain, sx - 0.46, sy - 0.03, BZ, sx + 0.46, sy, BZ + 0.22, "#d89a6a");
      for (const s of [-1, 1]) B.box(plain, sx + s * 0.34 - 0.02, sy - 0.17, BZ, sx + s * 0.34 + 0.02, sy - 0.03, BZ + 0.18, "#c8844a");
      B.sph(gloss, TRS(sx - 0.3, sy + 0.085, BZ + 0.11, 0, 0, 0, 0.085), 16, "#e8504a");
      const bc = ["#4a8ad8", "#f4c24a", "#5aa870", "#e87aa0"];
      for (let k = 0; k < 4; k++) B.box(plain, sx - 0.14 + k * 0.055, sy, BZ + 0.035, sx - 0.1 + k * 0.055, sy + 0.22 - (k % 3) * 0.025, BZ + 0.19, bc[k]);
      const rx = sx + 0.25;
      B.lathe(gloss, [[0.001, 0], [0.048, 0.02], [0.055, 0.2], [0.035, 0.28], [0.001, 0.33]], TRS(rx, sy, BZ + 0.11), 16, "#f2ece0");
      B.lathe(gloss, [[0.001, 0.2], [0.0555, 0.2], [0.035, 0.281], [0.001, 0.331]], TRS(rx, sy + 0.002, BZ + 0.11), 16, "#e8504a");
      B.box(plain, rx - 0.085, sy, BZ + 0.1, rx + 0.085, sy + 0.08, BZ + 0.12, "#e8504a");
      B.sph(gloss, TRS(rx, sy + 0.16, BZ + 0.163, 0, 0, 0, 0.02), 10, "#4ac8f0");
      // the planets poster (far right) + the framed boat picture (far left): edge dressing, never behind a framed face
      addM(new THREE.PlaneGeometry(0.42, 0.55), hm("wtBdPlanets", { map: TX.planetsTex() }), false).position.set(2.55, 1.5, BZ + 0.006);
      addM(new THREE.PlaneGeometry(0.4, 0.5), hm("wtBdBoat", { map: TX.boatPicTex() }), false).position.set(-2.5, 1.62, BZ + 0.02);
      for (const [a, b, c, d] of [[-2.73, 1.34, -2.27, 1.37], [-2.73, 1.87, -2.27, 1.9], [-2.73, 1.37, -2.7, 1.87], [-2.3, 1.37, -2.27, 1.87]]) B.box(plain, a, b, BZ, c, d, BZ + 0.045, "#c8884a");
      // the flush ceiling light (a white dome on a brass ring)
      B.lathe(gloss, [[0.001, 0], [0.2, 0], [0.18, -0.06], [0.12, -0.1], [0.001, -0.11]], TRS(0.2, CY - 0.012, 0.35), 28, "#fff8ec");
      B.cyl(brass, 0.21, 0.21, 0.012, 28, TRS(0.2, CY - 0.006, 0.35), "#d8c8a0");
    }
    // ---------------- the GLOW STARS on the ceiling (pale, self-lit softly at night; none over the left of the frames)
    {
      this.stars = new THREE.MeshBasicMaterial({ map: TX.glowStarTex(), transparent: true, alphaTest: 0.4, color: new THREE.Color(0.85, 1.0, 0.7), fog: false, side: THREE.DoubleSide });
      const q = rng(4242);
      for (let i = 0; i < 30; i++) {
        const x = -0.4 + q() * 2.6, z = -2.2 + q() * 3.0, s = 0.07 + q() * 0.06, rot = q() * TAU;
        if (Math.hypot(x - 0.2, z - 0.35) < 0.35) continue;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s).rotateX(Math.PI / 2), this.stars);
        m.position.set(x, CY - 0.004 - i * 0.0003, z); m.rotation.y = rot; m.layers.set(NOINK); R.add(m);
      }
    }
    B.build(R, true);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  /** put a camera-facing disc of apparent radius r (as if on the window plane) on the ray from the camera through the window point
   *  (wx, wy) (BED-local), at depth z = backZ - depth */
  private pin(m: THREE.Mesh, cam: THREE.Camera, wx: number, wy: number, r: number, depth: number) {
    const c = this.w.copy(cam.position).sub(this.root.position);
    const p = this.v.set(wx, wy, BZ - 0.13).sub(c);
    const k = (BZ - depth - c.z) / p.z;
    m.position.set(c.x + p.x * k, c.y + p.y * k, BZ - depth);
    m.scale.setScalar(2 * r * k);
    m.quaternion.copy(cam.quaternion);
  }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    const look = lookOf(id), mo = bedMorning(id, f), night = look === "night";
    // the outside: night (1, 2, 4-6), dawn (3, 7 until the ramp), morning (7 ramp -> 10)
    this.outM[0].visible = night;
    this.outM[1].visible = !night && mo < 0.999;
    this.outM[2].visible = !night && mo > 0.001; this.out[2].opacity = mo;
    this.gnd.color.set(night ? GND.night : GND.dawn).lerp(new THREE.Color(GND.morning), mo);
    // THE MOON: night only; in the sleep it arcs on moonU (0.12 low left -> 0.88 low right), at bedtime it waits high left
    const u = inSleep(id) ? sleepAt(id, t).moonU : 0.3;
    this.moon.visible = night && !!cam;
    if (cam && this.moon.visible) this.pin(this.moon, cam, D.window[0] + (u - 0.5) * 0.9, BWIN.y0 + 0.32 + 0.56 * Math.sin(Math.PI * u), 0.19, 0.9);
    // THE MORNING SUN: low over the roofs at the left of the window (THE TURN: it rises in with the look ramp; the meme keeps the window
    // calm behind BEAN's head: no disc)
    // (QA-B fix B13) THE PEAK: a hot sun disc high in the window's top-left pane (clear of his head: the cause of the golden key)
    this.sun.visible = ((id === 7 && mo > 0.001) || id === 10) && !!cam;
    if (cam && this.sun.visible) {
      if (id === 10) this.pin(this.sun, cam, BWIN.x0 + 0.24, BWIN.y0 + 0.86, 0.17, 1.2);
      else this.pin(this.sun, cam, BWIN.x0 + 0.27, BWIN.y0 + 0.2 + 0.1 * mo, 0.2, 1.2);
      (this.sun.material as THREE.MeshBasicMaterial).opacity = mo;
    }
    // the glow stars: a soft green glow at night (a slow 3.0 s breath, never a strobe), plain pale stickers by day
    if (night) { const k = 0.8 + 0.12 * Math.sin(t * 2.1); this.stars.color.setRGB(0.85 * k, 1.0 * k, 0.7 * k); }
    else { const k = 0.6 + 0.08 * mo; this.stars.color.setRGB(1.0 * k, 0.96 * k, 0.82 * k); }
  }
}
