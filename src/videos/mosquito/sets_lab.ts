// OWNER: agent a (sets). THE LAB (local to LAB; shot 2 "lab"): a cosy CLOSED cartoon lab lit by the world rig + lightfx (see sets_layout
// LABD):
//   SHELL        a soft cream / mint checker floor, pale mint striped wallpaper over a darker beadboard DADO (a cream chair rail, a baseboard,
//                a crown moulding), side walls, a front wall behind every camera, a ceiling: never a floating box set. The shell's walls
//                cast NO sun shadow (the warm window light reaches the floor: warm floor, the cabinet's long soft shadow toward the lens,
//                cool lilac shade on every face turned from the window).
//   SHELVES      two wall shelves screen-left (little brackets) with round-bellied flasks (round corks), squat jars, a potted plant
//                (flaskA / B / C: round bellies, NO labels, NO text, nothing tube-shaped).
//   LAMPS        two round globe SCONCES on the back wall flanking THE TALLY BOARD (warm, self-lit: the lab's visible lamps) + a round paper
//                ceiling lamp near the lens (out of every frame; no cord).
//   THE WINDOW   THE ROUND LAB WINDOW in the back wall (LAB_WIN_C, radius LAB_WIN_R): a thick cream round frame + an inner ring + a soft
//                cross of muntins + a sill, the PAINTED golden view behind it (NOINK, unlit): the warm sky, soft clouds, lilac + green
//                hills, THE SUN DISC low in it at LAB_SUN_UV (the visible light source; lightfx blooms it).
//   A ROUND CLOCK (no numbers: dots + two short hands) high on the wall screen-left, only where it clears the watermark corner.
// THE CHOICE BOX + THE START JAR + THE BUTTON are props', THE TALLY BOARD body's, DOC cast's. The watermark corner (inWatermarkLab) = plain wall.
import * as THREE from "three";
import { LAB, MQ_PAL } from "./story";
import { LABD, inWatermarkLab } from "./sets_layout";
import { shapeWall, rectPts, ellPts, lump } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

const H = LABD, P = MQ_PAL;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const [WX, WY] = H.win;
/** the dado (beadboard) top + the two sconces (local, on the back wall) */
const DADO_Y = 0.92;
/** the lab's own richer paint (MQ_PAL's pale labWall / labFloor* read milky at phone size) */
const LP = { tileA: "#f6ead8", tileB: "#b2dfcc", paper: "#b4e2cc", stripe: "rgba(255,255,248,0.28)", bead: "#6eb89c" };
export const SCONCES: [number, number][] = [[-1.36, 2.62], [1.36, 2.62]];

const floorTex = () => ctex("mqLabFloor2", 512, 512, (g, r) => {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? LP.tileA : LP.tileB; g.fillRect(x * 64, y * 64, 64, 64); }
  for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(90,110,100,0.05)"; g.fillRect(r() * 512, r() * 512, 3, 3); }
  g.strokeStyle = "rgba(120,140,130,0.25)"; g.lineWidth = 1.5;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
});
/** the wallpaper: pale mint with soft wide stripes + tiny cream dots (1 tile = 1.2 m) */
const paperTex = () => ctex("mqLabPaper", 256, 256, (g) => {
  g.fillStyle = LP.paper; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) { g.fillStyle = LP.stripe; g.fillRect(i * 64 + 8, 0, 26, 256); }
  g.fillStyle = "rgba(255,250,235,0.55)";
  for (let y = 0; y < 8; y++) for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(i * 64 + 50, y * 32 + (i % 2) * 16 + 8, 2.4, 0, 7); g.fill(); }
});
/** the dado: darker mint beadboard (vertical boards) */
const beadTex = () => ctex("mqLabBead", 256, 128, (g) => {
  g.fillStyle = LP.bead; g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 8; i++) { const x = i * 32; g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(x + 2, 0, 6, 128); g.fillStyle = "rgba(40,90,80,0.28)"; g.fillRect(x + 29, 0, 3, 128); }
});
/** the painted view out of the round window: warm sky, soft clouds, lilac + green hills, THE SUN DISC at LAB_SUN_UV */
const viewTex = () => ctex("mqLabView2", 512, 512, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#7e9ce6"); sky.addColorStop(0.36, "#e8b8c4"); sky.addColorStop(0.58, "#ffc888"); sky.addColorStop(0.75, "#ffb45a"); sky.addColorStop(1, "#ffa850");
  g.fillStyle = sky; g.fillRect(0, 0, 512, 512);
  const [su, sv] = H.sunUV, sx = su * 512, sy = (1 - sv) * 512;
  const halo = g.createRadialGradient(sx, sy, 20, sx, sy, 190); halo.addColorStop(0, "rgba(255,240,190,0.95)"); halo.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = halo; g.fillRect(0, 0, 512, 512);
  // soft golden clouds (flat bottoms)
  const cloud = (x: number, y: number, s: number) => {
    g.fillStyle = "rgba(255,214,190,0.9)";
    for (const [dx, dy, r] of [[-1, 0, 0.55], [-0.35, -0.35, 0.7], [0.4, -0.2, 0.6], [1, 0.05, 0.45]] as number[][]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); }
    g.fillStyle = "rgba(255,240,225,0.9)"; g.beginPath(); g.arc(x - 0.4 * s, y - 0.5 * s, 0.45 * s, 0, 7); g.fill();
  };
  cloud(120, 120, 46); cloud(390, 175, 34);
  g.fillStyle = "#fff8dc"; g.beginPath(); g.arc(sx, sy, 38, 0, 7); g.fill();
  g.strokeStyle = "rgba(255,170,70,0.9)"; g.lineWidth = 5; g.beginPath(); g.arc(sx, sy, 38, 0, 7); g.stroke();
  // the hills (their tops under the sun)
  g.fillStyle = P.hillFar; g.beginPath(); g.ellipse(80, 470, 250, 115, 0, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(470, 480, 200, 105, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#7ab05a"; g.beginPath(); g.ellipse(360, 520, 300, 120, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#86bc62"; g.beginPath(); g.ellipse(40, 540, 230, 110, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#4e8e46"; for (const [x, y, r] of [[300, 412, 16], [322, 418, 12], [120, 440, 14]] as number[][]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
});
/** the clock face: cream, 12 dots, no numbers */
const clockTex = () => ctex("mqLabClock", 256, 256, (g) => {
  g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
  g.fillStyle = "#2a1c3a";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.arc(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100, i % 3 ? 5 : 9, 0, 7); g.fill(); }
  g.lineCap = "round"; g.lineWidth = 14; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 48, 128 - 26); g.stroke();
  g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 18, 128 - 76); g.stroke();
  g.fillStyle = "#ff5a5a"; g.beginPath(); g.arc(128, 128, 12, 0, 7); g.fill();
});

export class LabShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...LAB);
    const add = <T extends THREE.Object3D>(o: T, cast = true): T => { o.castShadow = cast; o.receiveShadow = true; R.add(o); return o; };
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => add(new THREE.Mesh(g, m), cast);
    const D = H.frontZ - H.backZ, cz = (H.frontZ + H.backZ) / 2, Wd = H.x1 - H.x0;
    // ---- floor (checker) + ceiling ----
    const ft = floorTex().clone(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(Wd / 2.4, D / 2.4); ft.needsUpdate = true;
    const floor = mesh(new THREE.PlaneGeometry(Wd, D), hm("mqLabFloor2", { color: "#ffffff", map: ft }), false);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, cz);
    const ceil = mesh(new THREE.PlaneGeometry(Wd, D), hm("mqLabCeil", { color: "#fff2e0", side: THREE.DoubleSide }), false);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H.ceil, cz);
    // ---- the walls: wallpaper above the dado, beadboard below; the back wall has the round window hole ----
    const pt = paperTex().clone(); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.needsUpdate = true;
    const paper = hm("mqLabPaperM", { color: "#ffffff", map: pt, side: THREE.DoubleSide });
    // world-scaled UVs so the stripes keep one width on every wall (1 tile = 1.2 m)
    const uvScale = (g: THREE.BufferGeometry, w: number, h: number) => { const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / 1.2, (uv.getY(i) * h) / 1.2); return g; };
    const back = shapeWall(rectPts(H.x0, H.x1, DADO_Y, H.ceil), [ellPts(WX, WY, H.winR, H.winR, 64)], (u, v) => V(u, v, H.backZ));
    const buv = back.getAttribute("uv") as THREE.BufferAttribute, bpos = back.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < buv.count; i++) buv.setXY(i, bpos.getX(i) / 1.2, bpos.getY(i) / 1.2);
    mesh(back, paper, false);
    const bt = beadTex().clone(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.needsUpdate = true;
    const bead = hm("mqLabBeadM", { color: "#ffffff", map: bt, side: THREE.DoubleSide });
    mesh(uvScale(new THREE.PlaneGeometry(Wd, DADO_Y), Wd, 1.2), bead, false).position.set(0, DADO_Y / 2, H.backZ);
    for (const [x, ry] of [[H.x0, Math.PI / 2], [H.x1, -Math.PI / 2]] as [number, number][]) {
      const up = mesh(uvScale(new THREE.PlaneGeometry(D, H.ceil - DADO_Y), D, H.ceil - DADO_Y), paper, false); up.position.set(x, (H.ceil + DADO_Y) / 2, cz); up.rotation.y = ry;
      const lo = mesh(uvScale(new THREE.PlaneGeometry(D, DADO_Y), D, 1.2), bead, false); lo.position.set(x, DADO_Y / 2, cz); lo.rotation.y = ry;
    }
    const front = mesh(new THREE.PlaneGeometry(Wd, H.ceil), hm("mqLabWallF", { color: LP.paper, side: THREE.DoubleSide }), false); front.position.set(0, H.ceil / 2, H.frontZ); front.rotation.y = Math.PI;
    // trims along the back + side walls: the chair rail, the baseboard, the crown moulding (cream)
    const trim = hm("mqLabTrim", { color: "#fff4e4" });
    const trims = (y: number, h: number, d: number) => {
      mesh(new THREE.BoxGeometry(Wd, h, d), trim, false).position.set(0, y, H.backZ + d / 2);
      for (const x of [H.x0 + d / 2, H.x1 - d / 2]) mesh(new THREE.BoxGeometry(d, h, D), trim, false).position.set(x, y, cz);
    };
    trims(DADO_Y, 0.06, 0.05); trims(0.07, 0.14, 0.04); trims(H.ceil - 0.06, 0.12, 0.08);
    // ---- THE ROUND WINDOW: a thick cream frame + an inner ring + muntins + a sill + the painted view ----
    const frameM = hm("mqLabFrame", { color: P.labFrame });
    mesh(new THREE.TorusGeometry(H.winR + 0.04, 0.075, 16, 72), frameM).position.set(WX, WY, H.backZ + 0.03);
    mesh(new THREE.TorusGeometry(H.winR - 0.03, 0.025, 10, 72), frameM).position.set(WX, WY, H.backZ - 0.01);
    for (const rz of [0, Math.PI / 2]) { const m = mesh(new THREE.BoxGeometry(H.winR * 2 - 0.04, 0.035, 0.035), frameM); m.position.set(WX, WY, H.backZ - 0.03); m.rotation.z = rz; }
    mesh(new THREE.BoxGeometry(0.62, 0.07, 0.16), frameM).position.set(WX, WY - H.winR - 0.1, H.backZ + 0.08);
    // the window's reveal (a short cream ring tunnel so the hole never shows the void)
    const rev = new THREE.Mesh(new THREE.CylinderGeometry(H.winR, H.winR, 0.12, 64, 1, true), hm("mqLabReveal", { color: "#f4e8d4", side: THREE.DoubleSide }));
    rev.rotation.x = Math.PI / 2; rev.position.set(WX, WY, H.backZ - 0.05); add(rev, false);
    const view = new THREE.Mesh(new THREE.CircleGeometry(H.winR + 0.02, 64), um("mqLabView2", { map: viewTex(), fog: false }));
    view.position.set(WX, WY, H.backZ - 0.1); view.layers.set(NOINK); R.add(view);
    // ---- the shelves (little brackets) + round-bellied flasks (round corks), squat jars, a potted plant ----
    const shelfM = hm("mqLabShelf", { color: P.shelf }), corkM = hm("mqLabCork", { color: "#d8a060" }), glassM = (c: string) => hm("mqFlask" + c, { color: c });
    [1.45, 2.05].forEach((y, row) => {
      mesh(new THREE.BoxGeometry(1.4, 0.05, 0.3), shelfM).position.set(-2.25, y, H.backZ + 0.16);
      for (const bx of [-2.8, -1.7]) mesh(new THREE.BoxGeometry(0.05, 0.16, 0.22), shelfM).position.set(bx, y - 0.1, H.backZ + 0.12);
      const items = row === 0 ? ["f", "j", "f", "f"] : ["f", "f", "p", "j"];
      items.forEach((it, i) => {
        const x = -2.75 + i * 0.33, c = [P.flaskA, P.flaskB, P.flaskC][(i + row) % 3], zz = H.backZ + 0.16;
        if (it === "f") {
          const r = 0.085 + 0.02 * ((i + row) % 2);
          mesh(new THREE.SphereGeometry(r, 20, 14), glassM(c)).position.set(x, y + 0.025 + r * 0.95, zz);
          mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.05, 12), glassM(c)).position.set(x, y + 0.025 + r * 1.9 + 0.02, zz);
          mesh(new THREE.SphereGeometry(0.04, 12, 8), corkM).position.set(x, y + 0.025 + r * 1.9 + 0.06, zz);
        } else if (it === "j") {
          mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 18), glassM(c)).position.set(x, y + 0.095, zz);
          mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.035, 18), hm("mqJarLid", { color: P.jarLid })).position.set(x, y + 0.18, zz);
        } else {
          mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.12, 16), hm("mqPot", { color: "#e8906a" })).position.set(x, y + 0.085, zz);
          mesh(lump(0.13, 0.12, 0.12, 9, 0.12, 14, false), hm("mqPlant", { color: "#5aa84a" })).position.set(x, y + 0.24, zz);
        }
      });
    });
    // ---- the two round globe SCONCES (warm, self-lit) on little brass cups ----
    const globe = um("mqLabGlobe", { color: new THREE.Color(1.45, 1.3, 1.05) }), brass = hm("mqLabBrass", { color: P.brass });
    for (const [sx, sy] of SCONCES) {
      mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.05, 14), brass).position.set(sx, sy - 0.13, H.backZ + 0.1);
      mesh(new THREE.BoxGeometry(0.04, 0.04, 0.1), brass).position.set(sx, sy - 0.15, H.backZ + 0.05);
      const g = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 14), globe); g.position.set(sx, sy, H.backZ + 0.12); add(g, false);
    }
    // the round paper ceiling lamp near the lens (no cord: on a little ceiling rose; out of every frame)
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 16), um("mqLabLamp", { color: new THREE.Color(1.3, 1.2, 1.0) }));
    lamp.position.set(0, H.ceil - 0.26, 1.8); lamp.layers.set(NOINK); R.add(lamp);
    mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 16), trim, false).position.set(0, H.ceil - 0.015, 1.8);
    // ---- a round clock (no numbers), high on the wall screen-left (dropped if it would show in the watermark corner) ----
    const ck = V(LAB[0] - 2.25, LAB[1] + 2.72, LAB[2] + H.backZ + 0.03);
    if (!inWatermarkLab(ck, 0.26)) {
      mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 40), hm("mqLabClockRim", { color: "#ff8a6a" })).rotateX(Math.PI / 2).position.set(-2.25, 2.72, H.backZ + 0.03);
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.2, 40), hm("mqLabClockFace", { color: "#ffffff", map: clockTex() })); face.position.set(-2.25, 2.72, H.backZ + 0.058); add(face, false);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* static (the view is painted) */ }
}
/** (lightfx) THE SUN DISC in the round window (LOCAL to LAB) */
export const labSunLocal = (): THREE.Vector3 => V(WX + (H.sunUV[0] - 0.5) * 2 * H.winR, WY + (H.sunUV[1] - 0.5) * 2 * H.winR, H.backZ - 0.09);
/** (lightfx) the sconce globes (LOCAL to LAB) */
export const labSconcesLocal = (): THREE.Vector3[] => SCONCES.map(([x, y]) => V(x, y, H.backZ + 0.12));
