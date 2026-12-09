// OWNER: agent a (sets). BRAIN HQ (local to HQ; shots 3 "MAP" + 7 "TRUST THE MAP"; look "hq"). Contract: sets_layout HQD; story HQ_*,
// MAP_*, MAPPER_L, DESK_L, REPORT_L, TUBE_L.
//   A CLOSED, cosy cartoon MAP ROOM inside BEAN's head (never anatomy): warm wood boards + a round rug, navy dotted wallpaper over a teal
//   wainscot, a soft PINK "brain-fold" plaster CEILING (long wiggly cartoon ridges, low relief, a plain border cove at the walls). Walls,
//   floor + ceiling fill every camera (a front wall closes the room behind the cameras).
//   - THE MAP PANEL: a dark-navy panel in a chunky rounded BRASS frame round MAP_W x MAP_H at map (rivets at the corners). Its face sits
//     at z <= map.z - 0.005 (body draws the glowing FINGER MAP + pins + NEVER 1-5 cm in front of it); the frame bars stay OUTSIDE the map.
//   - THE STAMP DESK: a slanted pedestal lectern at desk (top deskH, its top sloped 48 deg through REPORT_L for the report / TRUTH note:
//     body's), a stamp rack on its right edge. A round side table under the tube with a brass banker's lamp.
//   - THE PNEUMATIC TUBE: a brass pipe from a ceiling flange down to a flared bell mouth opening DOWN at tube (the note drops out of it,
//     body's), collars + a little pressure gauge (a dial, no numbers).
//   - Dressing: a filing cabinet (drawer cards with drawn finger icons, no text) + a potted fern left of the map, a barrel of rolled maps in
//     the back-right corner, a floor lamp left, a wall sconce on the back wall (left, below the watermark corner), a clock (no numbers, its
//     hand ticks once a second) on the right wall. A MOTH circles the floor lamp (period 68).
//   - The WATERMARK corner (top-left in C3hq / C3pins / C7trust) = calm wallpaper / plain ceiling: the folds only fill the ceiling's
//     front-right (x > -0.7, z > -0.9); nothing busy above y ~2.6 on the left.
//   - The hq key light comes from the front-LEFT (looks: bearing 115), so the reader's + the desk's soft shadows fall to the RIGHT, never
//     onto the map.
import * as THREE from "three";
import { HQ } from "./story";
import { HQD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { tm, rep2, vnoise } from "./sets_tnmat";
import { ctex, planksHD } from "../bridge/paint";

const TAU = Math.PI * 2;
/** the room's front wall (behind every camera) */
const FRONT_Z = 6.2;
/** the brass frame bar width round the map */
const FRAME_W = 0.11;

const wallpaperTex = () => ctex("tnHqPaper", 512, 512, (g, r) => {
  g.fillStyle = "#26305e"; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 30; k++) { const x = r() * 512, y = r() * 512, rad = 60 + r() * 100, gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, r() < 0.5 ? "rgba(70,90,160,0.18)" : "rgba(20,26,70,0.16)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - rad, y - rad, 2 * rad, 2 * rad); }
  // a soft pattern of tiny gold dots + faint teal stripes (calm: reads as texture, never as lines at phone size)
  g.fillStyle = "rgba(120,150,210,0.14)"; for (let x = 0; x < 512; x += 64) g.fillRect(x + 30, 0, 4, 512);
  g.fillStyle = "rgba(240,200,110,0.4)"; for (let y = 16; y < 512; y += 64) for (let x = 0; x < 512; x += 64) { g.beginPath(); g.arc(x + (Math.floor(y / 64) % 2) * 32 + 8, y, 3.2, 0, TAU); g.fill(); }
});
const wainTex = () => ctex("tnHqWain", 512, 256, (g) => {
  g.fillStyle = "#2a5a66"; g.fillRect(0, 0, 512, 256);
  for (let x = 0; x < 512; x += 128) { g.strokeStyle = "rgba(120,190,190,0.45)"; g.lineWidth = 5; g.strokeRect(x + 14, 30, 100, 196); g.strokeStyle = "rgba(10,30,40,0.35)"; g.lineWidth = 4; g.strokeRect(x + 20, 36, 100, 196); }
});
const rugTex = () => ctex("tnHqRug", 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024);
  const ring = (r0: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(512, 512, r0, 0, TAU); g.fill(); };
  ring(508, "#6a3040"); ring(470, "#d8a858"); ring(452, "#a84858"); ring(330, "#e0c080"); ring(312, "#4a5a8a"); ring(160, "#d8a858"); ring(140, "#a84858");
  g.fillStyle = "#f0d088"; for (let k = 0; k < 24; k++) { const a = (k / 24) * TAU; g.beginPath(); g.arc(512 + Math.cos(a) * 391, 512 + Math.sin(a) * 391, 16, 0, TAU); g.fill(); }
  g.fillStyle = "#e8c070"; for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; g.beginPath(); g.ellipse(512 + Math.cos(a) * 236, 512 + Math.sin(a) * 236, 40, 18, a, 0, TAU); g.fill(); }
});
/** a drawer label card with a drawn finger icon (thumb / index / middle / ring: no text) */
const cardTex = (k: number) => ctex("tnHqCard" + k, 128, 64, (g) => {
  g.fillStyle = "#f6ecd4"; g.fillRect(0, 0, 128, 64); g.strokeStyle = "#8a6a3a"; g.lineWidth = 4; g.strokeRect(2, 2, 124, 60);
  g.fillStyle = "#f2b088"; g.strokeStyle = "#241726"; g.lineWidth = 3;
  const x = 64, y0 = 56, h = 30 + k * 3;
  g.beginPath(); g.moveTo(x - 9, y0); g.lineTo(x - 9, y0 - h); g.arc(x, y0 - h, 9, Math.PI, 0); g.lineTo(x + 9, y0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#fff4ec"; g.beginPath(); g.ellipse(x, y0 - h + 1, 5, 6, 0, 0, TAU); g.fill(); g.stroke();
});
const dialTex = () => ctex("tnHqDial", 256, 256, (g) => {
  g.fillStyle = "#fff6e4"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = 8; g.stroke();
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; g.lineWidth = k % 3 ? 5 : 9; g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110); g.stroke(); }
  g.fillStyle = "#241726"; g.beginPath(); g.arc(128, 128, 10, 0, TAU); g.fill();
});

export class HqShell {
  root = new THREE.Group();
  private clockHand: THREE.Group = new THREE.Group(); private minute: THREE.Group = new THREE.Group(); private gauge: THREE.Group = new THREE.Group();
  private moth: THREE.Group = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...HQ); this.root.add(g);
    const { backZ, hw, ceil, map, mapW, mapH, desk, deskH, tube } = HQD;
    const S = new Bat(), N = new Bat();   // S casts shadows (furniture), N does not (the shell)
    const paper = tm("tnHqPaper", { vertexColors: true, map: rep2(wallpaperTex(), 1.6, 1.6) });
    const wain = tm("tnHqWain", { vertexColors: true, map: rep2(wainTex(), 1, 1) });
    const wood = tm("tnHqWood", { vertexColors: true, map: rep2(planksHD(), 0.5, 0.5) });
    const trim = tm("tnHqTrim", { vertexColors: true });
    const brass = tm("tnHqBrass", { color: "#d8a85a", emissive: "#2a1a00" });
    const WAIN_H = 0.62;
    // ================================================== THE SHELL: floor, walls (wainscot + wallpaper), front wall, ceiling
    {
      const fl = new THREE.PlaneGeometry(2 * hw, FRONT_Z - backZ).rotateX(-Math.PI / 2).translate(0, 0, (FRONT_Z + backZ) / 2);
      const uv = fl.getAttribute("uv") as THREE.BufferAttribute, p = fl.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getZ(i) * 0.9, p.getX(i) * 0.9);
      N.add(fl, wood, undefined, "#d89a6a");
      // walls as planes facing into the room: [centre, rotation, width]; wallpaper above the wainscot
      const wall = (cx: number, cz: number, ry: number, w: number) => {
        const up = new THREE.PlaneGeometry(w, ceil - WAIN_H), uu = up.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < uu.count; i++) uu.setXY(i, uu.getX(i) * w * 0.7, uu.getY(i) * (ceil - WAIN_H) * 0.7);
        N.add(up, paper, TRS(cx, WAIN_H + (ceil - WAIN_H) / 2, cz, ry), "#ffffff");
        const lo = new THREE.PlaneGeometry(w, WAIN_H), lu = lo.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < lu.count; i++) lu.setXY(i, lu.getX(i) * w * 0.9, lu.getY(i));
        N.add(lo, wain, TRS(cx, WAIN_H / 2, cz, ry), "#ffffff");
      };
      wall(0, backZ, 0, 2 * hw); wall(-hw, (FRONT_Z + backZ) / 2, Math.PI / 2, FRONT_Z - backZ); wall(hw, (FRONT_Z + backZ) / 2, -Math.PI / 2, FRONT_Z - backZ);
      wall(0, FRONT_Z, Math.PI, 2 * hw);
      // the dado rail + skirting (low: far below the watermark corner), the map's breaks in neither (the map frame sits above the dado)
      for (const [x0, z0, x1, z1] of [[-hw, backZ, hw, backZ + 0.04], [-hw, backZ, -hw + 0.04, FRONT_Z], [hw - 0.04, backZ, hw, FRONT_Z]]) {
        N.box(trim, x0, WAIN_H - 0.02, z0, x1, WAIN_H + 0.04, z1, "#b07a4a");
        N.box(trim, x0, 0, z0, x1, 0.1, z1, "#5a3a2a");
      }
      // THE CEILING: pink brain-fold plaster relief (wiggly cartoon ridges), flat + plain within 0.45 m of the walls
      const nx = 130, nz = 200, pos: number[] = [], col: number[] = [], idx: number[] = [];
      const c0 = new THREE.Color("#ffd8c8"), c1 = new THREE.Color("#e8a0a0"), c = new THREE.Color(), dusk = new THREE.Color("#3a3466");
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = -hw + (2 * hw * i) / nx, z = backZ + ((FRONT_Z - backZ) * j) / nz;
        const edge = Math.min(x + hw, hw - x, z - backZ, FRONT_Z - z), ek = Math.max(0, Math.min(1, (edge - 0.6) / 0.6)) * Math.max(0, Math.min(1, (x + 0.7) / 0.9)) * Math.max(0, Math.min(1, (z + 0.9) / 1.0));
        const u = x * 4.0 + 4.0 * vnoise(x * 0.9 + 3, z * 0.9) + 1.6 * Math.sin(z * 2.1);
        const ridge = Math.pow(Math.abs(Math.cos(u)), 0.5);
        const d = 0.06 * ridge * ek * ek * (3 - 2 * ek);
        pos.push(x, ceil - d - 0.002, z);
        c.copy(c1).lerp(c0, 0.35 + 0.65 * (ek < 1 ? 1 - ek * (1 - ridge) : ridge));
        // (QA fix B10) the plain margin round the walls is a dusky shadowed cove (blue-violet, like the room's corners), never a flat bright
        // pink band that reads as a hole over the wall
        c.lerp(dusk, 0.8 * (1 - ek)); col.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
      const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); cg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      cg.setIndex(idx); cg.computeVertexNormals();
      const cm = new THREE.Mesh(cg, tm("tnHqCeil", { vertexColors: true, side: THREE.DoubleSide })); cm.receiveShadow = true; cm.frustumCulled = false; g.add(cm);
    }
    // ================================================== THE MAP PANEL (navy face + a chunky rounded brass frame OUTSIDE the map area)
    {
      const [mx, my, mz] = map, faceZ = mz - 0.012;
      N.box(tm("tnHqMapFace", { vertexColors: true }), mx - mapW / 2 - 0.02, my - mapH / 2 - 0.02, backZ, mx + mapW / 2 + 0.02, my + mapH / 2 + 0.02, faceZ, "#10284a");
      const W = mapW / 2 + FRAME_W / 2, H = mapH / 2 + FRAME_W / 2;
      for (const [cx, cy, w, h] of [[mx, my + H, 2 * W + FRAME_W, FRAME_W], [mx, my - H, 2 * W + FRAME_W, FRAME_W], [mx - W, my, FRAME_W, 2 * H - FRAME_W], [mx + W, my, FRAME_W, 2 * H - FRAME_W]])
        S.rbox(brass, w, h, 0.08, 0.03, TRS(cx, cy, backZ + 0.045), "#ffffff", 3);
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) S.sph(brass, TRS(mx + sx * W, my + sy * H, backZ + 0.09, 0, 0, 0, 0.035), 12, "#fff0c0");
    }
    // ================================================== THE STAMP DESK (a slanted pedestal lectern) + its stamp rack
    {
      // (cam pass) the slanted top slopes at the REPORT's 48 deg THROUGH REPORT_L (the sheet lies ON it, never buried in it)
      const [dx, , dz] = desk, tilt = (48 * Math.PI) / 180, [rx, ry, rz] = HQD.report, nY = Math.cos(tilt), nZ = Math.sin(tilt);
      const cy = ry - 0.035 * nY, cz = rz - 0.035 * nZ, nearY = cy - 0.24 * Math.sin(tilt), nearZ = cz + 0.24 * Math.cos(tilt);
      S.rbox(wood, 0.62, 0.045, 0.48, 0.012, TRS(dx, cy, cz, 0, tilt), "#c07a48", 2);
      S.box(wood, dx - 0.31, nearY - 0.03, nearZ - 0.01, dx + 0.31, nearY + 0.035, nearZ + 0.03, "#a8683c");
      S.box(wood, dx - 0.05, 0.06, cz - 0.05, dx + 0.05, nearY + 0.02, cz + 0.05, "#a8683c");
      S.box(wood, dx - 0.16, nearY - 0.12, cz - 0.1, dx + 0.16, nearY - 0.04, cz + 0.1, "#b8723f");
      S.rbox(wood, 0.42, 0.06, 0.36, 0.02, TRS(dx, 0.03, cz), "#8a5030", 2);
      // the stamp rack (two little pegs + a brass rail) on the desk's right end, clear of the report
      S.box(brass, dx + 0.33, deskH - 0.06, dz - 0.12, dx + 0.36, deskH + 0.02, dz + 0.12, "#ffffff");
      for (const k of [-1, 1]) S.cyl(tm("tnHqStampWood", { vertexColors: true }), 0.018, 0.018, 0.07, 10, TRS(dx + 0.345, deskH + 0.05, dz + k * 0.06), "#8a3a2a");
    }
    // ================================================== THE PNEUMATIC TUBE (ceiling flange -> pipe -> a bell mouth opening DOWN at tube)
    {
      const [tx, ty, tz] = tube;
      S.cyl(brass, 0.045, 0.045, ceil - (ty + 0.16), 20, TRS(tx, (ceil + ty + 0.16) / 2, tz), "#ffffff");
      S.cyl(brass, 0.13, 0.13, 0.03, 24, TRS(tx, ceil - 0.015, tz), "#ffd890");
      for (const y of [ty + 0.25, ty + 0.75, ty + 1.2]) S.torus(brass, 0.05, 0.012, TRS(tx, y, tz, 0, Math.PI / 2), "#ffd890");
      S.lathe(brass, [[0.045, 0.16], [0.05, 0.12], [0.065, 0.07], [0.095, 0.025], [0.115, 0.0], [0.105, 0.0], [0.085, 0.02], [0.055, 0.07], [0.04, 0.12], [0.04, 0.16]], TRS(tx, ty, tz), 32, "#ffffff");
      // a pressure gauge on a short stub (the needle wobbles a little: update)
      S.rod(brass, V3(tx, ty + 0.55, tz), V3(tx - 0.1, ty + 0.55, tz + 0.06), 0.015, 8, "#ffffff");
      S.cyl(brass, 0.065, 0.065, 0.03, 24, TRS(tx - 0.12, ty + 0.55, tz + 0.07, 0, Math.PI / 2), "#ffffff");
      g.add(this.gauge); this.gauge.position.set(tx - 0.12, ty + 0.55, tz + 0.087);
      const df = new THREE.Mesh(new THREE.CircleGeometry(0.052, 24), tm("tnHqDial", { map: dialTex() })); this.gauge.add(df);
      const nd = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.042, 0.004).translate(0, 0.02, 0.004), tm("tnHqNeedle", { color: "#c0302a" })); nd.name = "needle"; this.gauge.add(nd);
    }
    // ================================================== THE SIDE TABLE + BANKER'S LAMP (under the tube, right of the desk)
    {
      const cx = 1.85, cz = -0.75;
      S.cyl(wood, 0.24, 0.24, 0.04, 28, TRS(cx, 0.6, cz), "#b8723f");
      S.cyl(wood, 0.03, 0.04, 0.58, 10, TRS(cx, 0.29, cz), "#8a5030");
      S.cyl(wood, 0.16, 0.18, 0.03, 20, TRS(cx, 0.015, cz), "#8a5030");
      S.cyl(brass, 0.07, 0.08, 0.025, 20, TRS(cx + 0.05, 0.635, cz), "#ffffff");
      S.rod(brass, V3(cx + 0.05, 0.64, cz), V3(cx + 0.05, 0.86, cz), 0.012, 8, "#ffffff");
      S.add(new THREE.CylinderGeometry(0.05, 0.11, 0.09, 24, 1, true), tm("tnHqShade", { color: "#3a8a5a", side: THREE.DoubleSide, emissive: "#0a2a14" }), TRS(cx + 0.05, 0.88, cz), "#ffffff");
    }
    // ================================================== THE FILING CABINET (left of the map) + a potted fern
    {
      const x0 = -2.45, x1 = -1.62, z0 = backZ + 0.02, z1 = backZ + 0.52;
      S.box(wood, x0, 0, z0, x1, 1.28, z1, "#a8683c");
      S.box(wood, x0 - 0.02, 1.28, z0, x1 + 0.02, 1.32, z1 + 0.02, "#c07a48");
      for (let k = 0; k < 4; k++) {
        const y = 0.12 + k * 0.29;
        S.box(wood, x0 + 0.05, y, z1, x1 - 0.05, y + 0.25, z1 + 0.02, "#b8723f");
        S.rod(brass, V3((x0 + x1) / 2 - 0.08, y + 0.08, z1 + 0.04), V3((x0 + x1) / 2 + 0.08, y + 0.08, z1 + 0.04), 0.01, 6, "#ffffff");
        N.add(new THREE.PlaneGeometry(0.16, 0.08), tm("tnHqCard" + k, { map: cardTex(k) }), TRS((x0 + x1) / 2, y + 0.17, z1 + 0.024), "#ffffff");
      }
      const pot = (x: number, z: number) => {
        S.lathe(tm("tnHqPot", { vertexColors: true }), [[0.001, 0], [0.09, 0], [0.12, 0.18], [0.13, 0.2], [0.001, 0.2]], TRS(x, 1.32, z), 18, "#d0703a");
        const fern = tm("tnHqFern", { vertexColors: true, side: THREE.DoubleSide });
        for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU; S.add(new THREE.SphereGeometry(1, 10, 6), fern, TRS(x + Math.cos(a) * 0.12, 1.6 + 0.05 * (k % 2), z + Math.sin(a) * 0.12, -a, 0, 0.9, [0.22, 0.03, 0.06]), k % 2 ? "#4aa05a" : "#3a8a4a"); }
      };
      pot(-2.0, backZ + 0.27);
    }
    // ================================================== THE MAP BARREL (back-right corner) + the FLOOR LAMP (left) + a SCONCE + the CLOCK
    {
      const bx = 2.2, bz = backZ + 0.4;
      S.lathe(wood, [[0.001, 0], [0.2, 0], [0.23, 0.2], [0.23, 0.4], [0.2, 0.6], [0.001, 0.6]], TRS(bx, 0, bz), 22, "#9a5a34");
      for (const y of [0.12, 0.48]) S.torus(brass, 0.226, 0.012, TRS(bx, y, bz, 0, Math.PI / 2), "#ffffff");
      const paperM = tm("tnHqRoll", { vertexColors: true });
      for (let k = 0; k < 6; k++) { const a = k * 1.1, rr = 0.1 * Math.sqrt((k + 1) / 6); S.cyl(paperM, 0.035, 0.035, 0.6 + 0.12 * (k % 3), 12, TRS(bx + Math.cos(a) * rr, 0.6 + 0.08 * (k % 3), bz + Math.sin(a) * rr, 0, 0.12 * Math.cos(a), 0.12 * Math.sin(a)), ["#f6ecd4", "#e8dcc0", "#f2e2b8"][k % 3]); }
      // the floor lamp (left, mid-room): a brass pole + a warm drum shade
      const lx = -2.05, lz = -0.55;
      S.cyl(brass, 0.16, 0.18, 0.03, 20, TRS(lx, 0.015, lz), "#ffffff");
      S.rod(brass, V3(lx, 0.03, lz), V3(lx, 1.62, lz), 0.016, 8, "#ffffff");
      S.add(new THREE.CylinderGeometry(0.17, 0.22, 0.26, 28, 1, true), tm("tnHqDrum", { color: "#f8d8a0", side: THREE.DoubleSide, emissive: "#6a3a10" }), TRS(lx, 1.68, lz), "#ffffff");
      // the sconce on the back wall (left of the map, low enough to stay out of the watermark corner)
      const sx = -1.95, sy = 2.05;
      S.box(brass, sx - 0.05, sy - 0.1, backZ, sx + 0.05, sy + 0.04, backZ + 0.03, "#ffffff");
      S.rod(brass, V3(sx, sy - 0.04, backZ + 0.03), V3(sx, sy - 0.02, backZ + 0.14), 0.012, 8, "#ffffff");
      S.add(new THREE.CylinderGeometry(0.06, 0.1, 0.12, 20, 1, true), tm("tnHqDrum", { color: "#f8d8a0", side: THREE.DoubleSide, emissive: "#6a3a10" }), TRS(sx, sy + 0.04, backZ + 0.15), "#ffffff");
      // the clock on the right wall (a round face, ticks, no numbers)
      const cx = hw - 0.03, cy = 2.35, cz = 0.4;
      S.cyl(wood, 0.2, 0.2, 0.05, 32, TRS(cx - 0.02, cy, cz, 0, 0, Math.PI / 2), "#8a5030");
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), tm("tnHqClock", { map: dialTex() })); face.position.set(cx - 0.048, cy, cz); face.rotation.y = -Math.PI / 2; g.add(face);
      for (const [grp, L, w] of [[this.clockHand, 0.14, 0.008], [this.minute, 0.1, 0.014]] as [THREE.Group, number, number][]) {
        grp.position.set(cx - 0.052 - (grp === this.minute ? 0.003 : 0), cy, cz); grp.rotation.y = -Math.PI / 2;
        grp.add(new THREE.Mesh(new THREE.BoxGeometry(w, L, 0.004).translate(0, L / 2 - 0.02, 0), tm("tnHqHand", { color: "#241726" }))); g.add(grp);
      }
    }
    // ================================================== THE RUG
    {
      const rm = tm("tnHqRug", { map: rugTex(), transparent: true, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      N.add(new THREE.CircleGeometry(1.35, 64).rotateX(-Math.PI / 2), rm, TRS(0.25, 0.004, 0.7, 0, 0, 0, [1.25, 1, 1]), "#ffffff");
    }
    // ================================================== THE MOTH (circles the floor lamp's shade)
    {
      const wm = new THREE.MeshBasicMaterial({ color: "#d8c8a8", side: THREE.DoubleSide });
      const wg = new THREE.CircleGeometry(0.018, 10, 0, Math.PI).rotateZ(-Math.PI / 2).translate(0.002, 0, 0);
      const l = new THREE.Mesh(wg, wm), r = new THREE.Mesh(wg, wm); r.scale.x = -1; l.name = "l"; r.name = "r";
      this.moth.add(l, r); g.add(this.moth);
    }
    S.build(g, true); N.build(g, false);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, f: number) {
    // the clock: the second hand ticks once a second (a hold, a little overshoot), the big hand creeps
    const sec = Math.floor(t), u = t - sec, tick = sec + Math.min(1, u * 8) + 0.08 * Math.sin(Math.min(1, u * 6) * Math.PI) * (u < 0.2 ? 1 : 0);
    this.clockHand.rotation.z = -(tick / 60) * TAU;
    this.minute.rotation.z = -(t / 600) * TAU - 1.2;
    const nd = this.gauge.getObjectByName("needle"); if (nd) nd.rotation.z = -0.6 + 0.08 * Math.sin((f / 17) * TAU);
    // the moth: a lazy loop round the floor lamp shade (period 68), wings every 4 frames
    const a = (f / 68) * TAU;
    this.moth.position.set(-2.05 + 0.32 * Math.cos(a), 1.72 + 0.06 * Math.sin(2 * a), -0.55 + 0.26 * Math.sin(a));
    this.moth.rotation.set(0, -a, 0);
    const fl = 0.9 * Math.sin(((f % 4) / 4) * TAU);
    const l = this.moth.getObjectByName("l"), r = this.moth.getObjectByName("r"); if (l && r) { l.rotation.y = fl; r.rotation.y = -fl; }
  }
}
