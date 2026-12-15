// OWNER: agent a (sets). THE DREAM CINEMA (local to CINEMA; shot 2, looks "house" -> "show" 252-262). World-lit (bridge two-tone: the
// look's lit / shade colours + the world key) with gentle emissive lifts so the plum never goes murky. A COSY CARTOON PICTURE HOUSE (CLOSED,
// a ceiling; warm + cute, NEVER anatomical: no folds of tissue, no pink brain, no vessels, no wet look; NO cables, pipes, hoses, ropes or
// wires anywhere):
//   - plum QUILTED VELVET walls (tufted diamonds + gold buttons) over a dark cherry WAINSCOT with a gold dado rail, a cream + gold CORNICE,
//     a deep plum STARRY ceiling with a gold ROSETTE + three soft round CEILING LIGHTS (houseAt: up 245-252, dimming 252-262);
//   - a red patterned CARPET (little gold stars);
//   - THE SCREEN WALL: a low plum STAGE with a gold lip under the screen, a dark plum backing round the screen area (the screen surface +
//     the dream are body's: SCREEN_C +- SCREEN_W/2 x SCREEN_H/2 stays EMPTY in front of the backing), a gold PROSCENIUM (two fluted pillars
//     + a top beam) with a little SHELL SCONCE on each pillar (the visible house lights: houseAt dims their bulbs; their glow is lightfx's),
//     red VELVET CURTAINS drawn to both sides + gathered by chunky gold CLASP medallions (no ropes / tassels / cords), a scalloped crimson
//     PELMET with a gold edge;
//   - the side walls: more shell sconces; a closed panelled DOOR on the left wall (no sign).
//   Keep clear: every body machine (screen, console, rocker, REC lamp, box, projector), the crew, the seats, every camera path, the
//   watermark corner (inWatermarkOf [2] held: sconces / medallions / ceiling lights there are dropped).
import * as THREE from "three";
import { CINEMA, houseAt } from "./story";
import { CIND, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, flat, wallZ, wallX } from "./sets_kit";
import { hm, hp } from "./sets_mat";
import * as T from "./sets_dmtex";

const H = CIND;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CE = H.ceil, Lz = FZ - BZ, DADO = 0.9;
const W = (x: number, y: number, z: number) => new THREE.Vector3(CINEMA[0] + x, CINEMA[1] + y, CINEMA[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2], W(x, y, z), rad, true);
/** the screen area (local) */
const SX = H.screenW / 2, SY0 = H.screen[1] - H.screenH / 2, SY1 = H.screen[1] + H.screenH / 2;
/** the stage under the screen: top STAGE_Y, front edge STAGE_Z */
export const STAGE_Y = 0.4, STAGE_Z = BZ + 0.62;
/** the proscenium pillars (inner x, outer x) */
const PX0 = SX + 0.12, PX1 = SX + 0.32, PZ = BZ + 0.16;
let SCON: { p: [number, number, number]; wall: "pillar" | "side"; s: number }[] | null = null;
/** THE SCONCES (LOCAL bulb centres; the ones that would show in the watermark corner are dropped): lightfx blooms their bulbs */
export const cinemaSconces = () => {
  if (!SCON) {
    SCON = [];
    for (const s of [-1, 1]) { const p: [number, number, number] = [s * (PX0 + PX1) / 2, 2.12, PZ + 0.13]; if (!corner(...p, 0.3)) SCON.push({ p, wall: "pillar", s }); }
    for (const x of [X0, X1]) for (const z of [-1.6, 0.9, 3.2]) { const p: [number, number, number] = [x + (x < 0 ? 0.12 : -0.12), 2.2, z]; if (!corner(...p, 0.3)) SCON.push({ p, wall: "side", s: x < 0 ? 1 : -1 }); }
  }
  return SCON;
};
/** THE CEILING LIGHTS (LOCAL centres, radius 0.32): soft round panels, dimmed with the house */
export const CEIL_LIGHTS: [number, number, number][] = [[0, CE - 0.02, -2.0], [0, CE - 0.02, 0.4], [0, CE - 0.02, 2.8]].filter((p) => !corner(p[0], p[1], p[2], 0.45)) as [number, number, number][];

/** a gathered theatre CURTAIN drawn aside: hangs from the pelmet (xa..xb at yTop) to the floor (yBot), pinched toward xt at yTie by a clasp;
 *  deep pleats (vertex colours darken the troughs), uv in metres */
const drape = (xa: number, xb: number, xt: number, yTop: number, yTie: number, yBot: number, z: number, seed: number) => {
  const nu = 40, nv = 26, pos: number[] = [], cl: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    const v = j / nv, y = yTop - (yTop - yBot) * v;
    const pinch = y > yTie ? 1 - ((yTop - y) / (yTop - yTie)) * 0.72 : 0.28 + 0.5 * ((yTie - y) / (yTie - yBot)) ** 1.3;
    const half = ((xb - xa) / 2) * pinch, cx = xt + ((xa + xb) / 2 - xt) * Math.min(1, pinch * 1.05);
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, x = cx - half + 2 * half * u, s = Math.sin(u * 15 + seed);
      pos.push(x, y, z + (0.03 + 0.05 * pinch) * s + 0.06 * Math.sin(u * Math.PI)); uv.push(u * (xb - xa), y);
      const c = 0.66 + 0.34 * (0.5 + 0.5 * s); cl.push(c, c * 0.96, c * 0.97);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, e, c, a, c, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
const MMy = (m: THREE.Matrix4, ry: number) => m.multiply(new THREE.Matrix4().makeRotationY(ry));

export class CinemaShell {
  root = new THREE.Group();
  private bulbs: THREE.MeshBasicMaterial; private panels: THREE.MeshBasicMaterial;
  constructor() {
    const g = new THREE.Group(); g.position.set(...CINEMA); this.root.add(g);
    // ---- materials (two-tone + small emissive lifts: never murky) ----
    const quiltM = hm("dmcQuilt", { map: T.repT(T.plumQuiltTex(), 1 / 0.6, 1 / 0.6), emissive: new THREE.Color("#2a1030"), side: THREE.DoubleSide });
    const wainM = hm("dmcWain", { map: T.repT(T.cnWainTex(), 1 / 0.8, 1 / DADO), emissive: new THREE.Color("#1a0806"), side: THREE.DoubleSide });
    const carpetM = hm("dmcCarpet", { map: T.repT(T.carpetTex(), 1 / 0.8, 1 / 0.8), emissive: new THREE.Color("#12020a") });
    const ceilM = hm("dmcCeil", { map: T.repT(T.cnCeilTex(), 1 / 1.2, 1 / 1.2), side: THREE.DoubleSide, emissive: new THREE.Color("#3a1c40") });
    const goldM = hp("dmcGold", { color: "#e8b84a", shininess: 70, specular: "#fff0b0", emissive: new THREE.Color("#3a2408") });
    const creamM = hm("dmcCream", { color: "#f4dcc0", emissive: new THREE.Color("#2a1a10") });
    const velM = hm("dmcVelvet", { map: T.repT(T.pleatTex(), 1 / 0.5, 1), vertexColors: true, emissive: new THREE.Color("#2a0610"), side: THREE.DoubleSide });
    const backM = hm("dmcBacking", { color: "#3a1838", emissive: new THREE.Color("#140610") });
    const stageM = hm("dmcStage", { color: "#7a3a6e", emissive: new THREE.Color("#1a0818") });
    const woodM = hp("dmcWood", { color: "#8a4a2a", shininess: 40, specular: "#4a2a1a", emissive: new THREE.Color("#140804") });
    const rosM = hm("dmcRosette", { map: T.rosetteTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, emissive: new THREE.Color("#3a2408") });
    this.bulbs = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.3, 0.85) });
    this.panels = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.1, 0.8) });
    const B = new THREE.Group(); g.add(B);
    const S = new Bat(), F = new Bat();   // S = the shell (casts no sun shadows: a closed room); F = fittings (cast)

    // ---------------- floor ----------------
    S.add(flat(X0, BZ, X1, FZ, 0), carpetM);
    // ---------------- the walls: wainscot + quilted velvet (the back wall's middle is the backing behind the screen) ----------------
    const bx0 = -(PX1 + 0.02), bx1 = PX1 + 0.02;
    S.add(wallZ(X0, X1, 0, DADO, BZ, [[bx0, bx1, 0, DADO]]), wainM);
    S.add(wallZ(X0, X1, DADO, CE, BZ, [[bx0, bx1, DADO, CE]]), quiltM);
    S.box(backM, bx0, 0, BZ - 0.02, bx1, CE, BZ);
    for (const x of [X0, X1]) {
      const holes = x < 0 ? [[1.9, 2.8, 0, 2.05]] : [];
      const wa = wallX(x, BZ, FZ, 0, DADO, holes), wb = wallX(x, BZ, FZ, DADO, CE, holes);
      S.add(wa, wainM); S.add(wb, quiltM);
    }
    // the front wall (behind every camera)
    S.add(wallZ(X0, X1, 0, DADO, FZ), wainM); S.add(wallZ(X0, X1, DADO, CE, FZ), quiltM);
    // ---------------- the ceiling + rosette + the round ceiling lights ----------------
    { const cg = new THREE.PlaneGeometry(X1 - X0, Lz); cg.rotateX(Math.PI / 2); const uv = cg.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (X1 - X0), uv.getY(i) * Lz); S.add(cg, ceilM, TRS(0, CE, (BZ + FZ) / 2)); }
    if (!corner(0, CE, -0.8, 0.6)) { const rg = new THREE.PlaneGeometry(0.9, 0.9); rg.rotateX(Math.PI / 2); S.add(rg, rosM, TRS(0, CE - 0.006, -0.8)); }
    for (const [x, y, z] of CEIL_LIGHTS) {
      F.cyl(goldM, 0.36, 0.36, 0.03, 32, TRS(x, y - 0.0, z));
      const pg = new THREE.CircleGeometry(0.3, 32); pg.rotateX(Math.PI / 2);
      const m = new THREE.Mesh(pg, this.panels); m.position.set(x, y - 0.02, z); g.add(m);
    }
    // ---------------- trims: cornice, dado rail, skirting ----------------
    S.rbox(creamM, X1 - X0, 0.16, 0.16, 0.05, TRS(0, CE - 0.08, BZ + 0.08)); S.rbox(creamM, X1 - X0, 0.16, 0.16, 0.05, TRS(0, CE - 0.08, FZ - 0.08));
    for (const x of [X0, X1]) S.rbox(creamM, Lz, 0.16, 0.16, 0.05, MMy(TRS(x + (x < 0 ? 0.08 : -0.08), CE - 0.08, (BZ + FZ) / 2), Math.PI / 2));
    S.rbox(goldM, X1 - X0, 0.04, 0.04, 0.015, TRS(0, CE - 0.18, BZ + 0.16)); S.rbox(goldM, X1 - X0, 0.04, 0.04, 0.015, TRS(0, CE - 0.18, FZ - 0.16));
    for (const x of [X0, X1]) S.rbox(goldM, Lz, 0.04, 0.04, 0.015, MMy(TRS(x + (x < 0 ? 0.16 : -0.16), CE - 0.18, (BZ + FZ) / 2), Math.PI / 2));
    for (const [z, a, b] of [[BZ + 0.02, X0, bx0], [BZ + 0.02, bx1, X1], [FZ - 0.02, X0, X1]] as [number, number, number][]) {
      S.rbox(goldM, b - a, 0.05, 0.04, 0.015, TRS((a + b) / 2, DADO, z)); S.rbox(woodM, b - a, 0.12, 0.04, 0.012, TRS((a + b) / 2, 0.06, z));
    }
    for (const x of [X0, X1]) { const o = x < 0 ? 0.02 : -0.02; S.rbox(goldM, Lz, 0.05, 0.04, 0.015, MMy(TRS(x + o, DADO, (BZ + FZ) / 2), Math.PI / 2)); S.rbox(woodM, Lz, 0.12, 0.04, 0.012, MMy(TRS(x + o, 0.06, (BZ + FZ) / 2), Math.PI / 2)); }
    // ---------------- THE STAGE under the screen: plum front, a gold lip, a warm wood top ----------------
    S.rbox(stageM, X1 - X0 - 0.4, STAGE_Y - 0.04, STAGE_Z - BZ, 0.03, TRS(0, (STAGE_Y - 0.04) / 2, (BZ + STAGE_Z) / 2));
    S.rbox(woodM, X1 - X0 - 0.36, 0.05, STAGE_Z - BZ + 0.04, 0.02, TRS(0, STAGE_Y - 0.025, (BZ + STAGE_Z) / 2));
    S.rbox(goldM, X1 - X0 - 0.36, 0.04, 0.04, 0.015, TRS(0, STAGE_Y - 0.06, STAGE_Z + 0.02));
    // ---------------- THE PROSCENIUM: two fluted gold pillars + a top beam round the screen ----------------
    const beamY0 = SY1 + 0.14, beamY1 = beamY0 + 0.22;
    for (const s of [-1, 1]) {
      const xc = s * (PX0 + PX1) / 2, pw = PX1 - PX0;
      F.rbox(goldM, pw, beamY1 - STAGE_Y, 0.16, 0.03, TRS(xc, (STAGE_Y + beamY1) / 2, PZ));
      for (const dx of [-0.055, 0, 0.055]) F.rbox(hp("dmcGoldDk", { color: "#c8902a", shininess: 50, emissive: new THREE.Color("#2a1804") }), 0.025, beamY1 - STAGE_Y - 0.5, 0.02, 0.01, TRS(xc + dx, (STAGE_Y + beamY1) / 2, PZ + 0.085));
      F.rbox(goldM, pw + 0.1, 0.12, 0.22, 0.03, TRS(xc, STAGE_Y + 0.06, PZ));   // base
      F.rbox(goldM, pw + 0.1, 0.1, 0.22, 0.03, TRS(xc, beamY1 - 0.05, PZ));      // capital
    }
    F.rbox(goldM, 2 * PX1 + 0.1, beamY1 - beamY0, 0.18, 0.03, TRS(0, (beamY0 + beamY1) / 2, PZ));
    F.rbox(hp("dmcGoldDk", {}), 2 * PX1 - 0.2, 0.05, 0.02, 0.01, TRS(0, (beamY0 + beamY1) / 2, PZ + 0.095));
    // a thin gold inner frame round the screen area (the screen is body's: it sits inside)
    for (const [w, h, x, y] of [[2 * SX + 0.16, 0.06, 0, SY1 + 0.05], [2 * SX + 0.16, 0.06, 0, SY0 - 0.05], [0.06, SY1 - SY0 + 0.16, -SX - 0.05, H.screen[1]], [0.06, SY1 - SY0 + 0.16, SX + 0.05, H.screen[1]]] as [number, number, number, number][])
      F.rbox(goldM, w, h, 0.05, 0.015, TRS(x, y, BZ + 0.03));
    // ---------------- THE CURTAINS (drawn to both sides, gathered by gold clasps) + THE PELMET ----------------
    const yTop = CE - 0.34;
    for (const s of [-1, 1]) {
      const xa = s < 0 ? X0 + 0.2 : PX1 - 0.1, xb = s < 0 ? -(PX1 - 0.1) : X1 - 0.2, xt = s * (PX1 + 0.35);
      S.add(drape(xa, xb, xt, yTop, 1.35, 0.02, PZ + 0.18, s * 3.1), velM);
      const cx = xt, cp = W(cx, 1.35, PZ + 0.3);
      if (!inWatermarkOf([2], cp, 0.14, true)) { F.cyl(goldM, 0.09, 0.09, 0.035, 22, TRS(cx, 1.35, PZ + 0.3, 0, Math.PI / 2)); F.sph(goldM, TRS(cx, 1.35, PZ + 0.325, 0, 0, 0, [0.05, 0.05, 0.03]), 12); }
    }
    {
      const pz = PZ + 0.24;
      S.rbox(hm("dmcVelPlain", { color: "#b02a46", emissive: new THREE.Color("#2a0610") }), X1 - X0 - 0.1, 0.3, 0.14, 0.03, TRS(0, CE - 0.15 - 0.17, pz));
      const n = 11;
      for (let i = 0; i < n; i++) {
        const x = X0 + 0.32 + i * ((X1 - X0 - 0.64) / (n - 1));
        S.add(new THREE.CircleGeometry(0.29, 24, Math.PI, Math.PI), velM, TRS(x, CE - 0.47, pz + 0.072));
        if (!corner(x, CE - 0.55, pz, 0.3)) F.add(new THREE.RingGeometry(0.27, 0.31, 24, 1, Math.PI, Math.PI), goldM, TRS(x, CE - 0.47, pz + 0.075));
      }
      S.rbox(goldM, X1 - X0 - 0.1, 0.05, 0.05, 0.015, TRS(0, CE - 0.17, pz + 0.075));
    }
    // ---------------- THE SCONCES (shell lamps: a gold half-dome opening upward + a frosted bulb) ----------------
    // a fluted gold TULIP cup opening upward (lathe) on a short bracket from its wall; the frosted bulb sits in the cup
    const cup: [number, number][] = [[0.0, -0.1], [0.03, -0.1], [0.05, -0.07], [0.085, -0.02], [0.11, 0.03], [0.118, 0.05], [0.1, 0.045], [0.0, -0.05]];
    for (const { p: [x, y, z], wall, s } of cinemaSconces()) {
      F.lathe(goldM, cup, TRS(x, y - 0.02, z, 0, 0, 0, 1.3), 16);
      if (wall === "pillar") F.rbox(goldM, 0.05, 0.05, 0.15, 0.015, TRS(x, y - 0.12, z - 0.08));
      else F.rbox(goldM, 0.15, 0.05, 0.05, 0.015, TRS(x - s * 0.08, y - 0.12, z));
      F.cyl(goldM, 0.02, 0.03, 0.05, 10, TRS(x, y - 0.13, z));
      const b = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), this.bulbs); b.position.set(x, y + 0.05, z); b.scale.set(0.07, 0.09, 0.07); g.add(b);
    }
    // ---------------- THE DOOR (left wall, closed, no sign): a cream architrave, a plum panelled leaf, a round brass knob ----------------
    {
      const x = X0 + 0.005, z0 = 1.9, z1 = 2.8, dh = 2.05;
      S.box(woodM, x, 0, z0, x + 0.03, dh, z1);
      for (const [zz, yy, hh] of [[z0 + 0.22, 0.25, 0.75], [z1 - 0.22, 0.25, 0.75], [z0 + 0.22, 1.15, 0.7], [z1 - 0.22, 1.15, 0.7]] as [number, number, number][])
        S.rbox(stageM, 0.02, hh, 0.3, 0.01, TRS(x + 0.035, yy + hh / 2, zz));
      for (const [za, zb] of [[z0 - 0.08, z0], [z1, z1 + 0.08]]) S.box(creamM, X0, 0, za, X0 + 0.05, dh + 0.08, zb);
      S.box(creamM, X0, dh, z0 - 0.08, X0 + 0.05, dh + 0.08, z1 + 0.08);
      F.sph(goldM, TRS(x + 0.07, 1.0, z1 - 0.12, 0, 0, 0, 0.04), 12);
    }
    S.build(B, false);
    F.build(B, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
    void V3;
  }
  update(_id: number, t: number, _f: number) {
    // the house lights: the bulbs + the ceiling panels follow story houseAt (1 up .. 0.25 dimmed); never fully black
    const h = houseAt(t), k = 0.35 + 0.65 * h;
    this.bulbs.color.setRGB(1.6 * k + 0.1, 1.3 * k + 0.06, 0.85 * k + 0.05);
    this.panels.color.setRGB(0.45 + 0.85 * h, 0.35 + 0.75 * h, 0.3 + 0.5 * h);
  }
}
