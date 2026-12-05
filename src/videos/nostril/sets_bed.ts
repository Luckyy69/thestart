// OWNER: agent a (sets). THE BEDROOM at NIGHT (local to BED, sets_layout BEDD; shot 9 "night", the NOSE IRIS out 642-656).
// BEAN's cosy bedroom, lit by the WORLD rig (two-tone + the world "sun" = the MOON, looks SUN_BEARING bed: from behind-left, 28 deg):
//   THE BACK WALL (z BEDD.backZ): soft periwinkle wallpaper (tiny pale dots, calm + low contrast) over a plain painted dado (y < 0.9,
//     a cap rail): the area behind the pillow / BEAN's head (C9nose: x 0.3 .. 1.15, y 0 .. 1.45) stays CALM. A REAL window HOLE at
//     WINDOW_L: a big round-topped casement (white frame, glazing bars + the sill all CAST the moon's shadow: the moonlight lays a cool
//     window-shaped pool with its cross of bars across the bed + the floor), star-print CURTAINS tied back on a brass rod.
//   OUTSIDE: a painted night (a navy sky, the MOON + halo, stars, a soft cloud, the garden fence, a round tree, far roofs with two warm
//     windows) on an unlit backdrop behind the window.
//   THE ROOM: warm honey floorboards, a round braided RUG, a framed wordless picture (left), glow-in-the-dark STARS high on the back
//     wall right (pale green-gold, softly self-lit), a little toy SHELF right (a rocket, a ball, books without words), skirting.
// Props own the bed, pillow, bedside table + LAMP, slippers, teddy. BEDD's camera space stays EMPTY. No words.
import * as THREE from "three";
import { BED } from "./story";
import { BEDD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { boardsTex } from "./sets_hq";
import { ctex, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const TAU = Math.PI * 2, D = BEDD, BZ = D.backZ, WH = 2.8, X0 = -3.0, X1 = 3.0, FZ2 = 3.4;
/** the window: centre x, the sill y, half width, the spring line (the arch above) */
const WX = D.window[0], WY0 = 1.12, WHW = 0.52, WSP = 2.0;
/** BED-local points for lightfx: the window's centre (the moon's shaft enters here), the glow stars' centre */
export const BED_WIN: [number, number, number] = [WX, (WY0 + WSP + WHW) / 2, BZ];
export const BED_WIN_HW = WHW, BED_WIN_H = WSP + WHW - WY0;
export const BED_GLOWSTARS: [number, number, number] = [0.95, 2.25, BZ + 0.02];

const wallTex = () => ctex("ncBdWall", 256, 256, (g, r) => {
  g.fillStyle = "#9aa8e0"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 30; i++) {
    const x = r() * 256, y = r() * 256, rad = 20 + r() * 60;
    for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad); gr.addColorStop(0, r() < 0.5 ? "rgba(255,255,255,0.06)" : "rgba(60,60,140,0.05)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2); }
  }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(240,244,255,0.4)"; g.beginPath(); g.arc(i * 64 + 32 + (j % 2) * 32, j * 64 + 32, 4, 0, TAU); g.fill(); }
});
const dadoTex = () => ctex("ncBdDado", 256, 128, (g, r) => {
  g.fillStyle = "#7c8cc8"; g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "40,40,100"},${0.04 * r()})`; g.fillRect(r() * 256, r() * 128, 2, 2); }
});
/** the curtains: navy cotton with little gold stars + moons */
const curtainTex = () => ctex("ncBdCurt", 256, 256, (g, r) => {
  g.fillStyle = "#30407e"; g.fillRect(0, 0, 256, 256);
  const star = (x: number, y: number, R: number) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU - Math.PI / 2, rr = k % 2 ? R * 0.45 : R; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 64 + 32 + (j % 2) * 32, y = j * 64 + 32;
    g.fillStyle = "#f4cf5a";
    if ((i + j) % 3 === 0) { g.beginPath(); g.arc(x, y, 10, 0, TAU); g.fill(); g.fillStyle = "#30407e"; g.beginPath(); g.arc(x + 5, y - 3, 9, 0, TAU); g.fill(); }
    else star(x, y, 9);
  }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${0.04 * r()})`; g.fillRect(r() * 256, r() * 256, 2, 2); }
});
/** the night outside the window */
const nightTex = () => ctex("ncBdNight", 768, 768, (g, r) => {
  const sky = g.createLinearGradient(0, 0, 0, 768); sky.addColorStop(0, "#0c1640"); sky.addColorStop(0.55, "#1e3274"); sky.addColorStop(1, "#3a5296");
  g.fillStyle = sky; g.fillRect(0, 0, 768, 768);
  for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + 0.65 * r()})`; g.beginPath(); g.arc(r() * 768, r() * 520, 0.8 + r() * 2.2, 0, TAU); g.fill(); }
  const mx = 440, my = 330;
  const hal = g.createRadialGradient(mx, my, 20, mx, my, 220); hal.addColorStop(0, "rgba(220,235,255,0.55)"); hal.addColorStop(1, "rgba(120,150,230,0)");
  g.fillStyle = hal; g.fillRect(0, 0, 768, 560);
  g.fillStyle = "#fff6d6"; g.beginPath(); g.arc(mx, my, 58, 0, TAU); g.fill();
  g.fillStyle = "rgba(210,200,170,0.45)"; for (const [x, y, s] of [[-14, -16, 13], [18, 10, 10], [-4, 22, 7], [22, -22, 6]]) { g.beginPath(); g.arc(mx + x, my + y, s, 0, TAU); g.fill(); }
  g.fillStyle = "rgba(150,170,230,0.5)"; g.beginPath(); g.ellipse(520, 410, 140, 18, 0, 0, TAU); g.fill();
  g.fillStyle = "rgba(190,205,250,0.35)"; g.beginPath(); g.ellipse(500, 402, 90, 9, 0, 0, TAU); g.fill();
  g.fillStyle = "#18214a"; let x = -30; const q = rng(77);
  while (x < 800) { const w = 110 + q() * 80, h = 70 + q() * 50; g.beginPath(); g.moveTo(x, 768); g.lineTo(x, 610 - h * 0.3); g.lineTo(x + w / 2, 560 - h * 0.5); g.lineTo(x + w, 610 - h * 0.3); g.lineTo(x + w, 768); g.fill(); g.fillRect(x + w * 0.7, 540 - h * 0.5, 16, 40); x += w + 6; }
  g.fillStyle = "#ffc86a"; g.fillRect(120, 640, 16, 20); g.fillRect(560, 628, 16, 20);
  g.fillStyle = "#16244a"; for (const [cx, cy, s] of [[640, 560, 90], [700, 600, 70], [590, 610, 60]]) { g.beginPath(); g.arc(cx, cy, s, 0, TAU); g.fill(); }
  g.fillStyle = "#24305e"; g.fillRect(0, 690, 768, 10);
  for (let i = 0; i < 26; i++) { const fx = i * 30 + 6; g.beginPath(); g.moveTo(fx, 768); g.lineTo(fx, 672); g.lineTo(fx + 9, 662); g.lineTo(fx + 18, 672); g.lineTo(fx + 18, 768); g.fill(); }
  const hz = g.createLinearGradient(0, 520, 0, 768); hz.addColorStop(0, "rgba(70,90,160,0)"); hz.addColorStop(1, "rgba(70,90,160,0.3)"); g.fillStyle = hz; g.fillRect(0, 520, 768, 248);
});
/** a wordless framed picture: a little sailing boat under a sun */
const pictureTex = () => ctex("ncBdPic", 256, 320, (g) => {
  g.fillStyle = "#a8d8f0"; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#ffd25a"; g.beginPath(); g.arc(190, 80, 34, 0, TAU); g.fill();
  g.fillStyle = "#3a7ac8"; g.fillRect(0, 210, 256, 110);
  g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 4; for (const y of [236, 262, 290]) { g.beginPath(); g.moveTo(20, y); g.bezierCurveTo(80, y - 8, 160, y + 8, 236, y); g.stroke(); }
  g.fillStyle = "#c84a3a"; g.beginPath(); g.moveTo(70, 205); g.lineTo(180, 205); g.lineTo(160, 232); g.lineTo(88, 232); g.closePath(); g.fill();
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(124, 90); g.lineTo(124, 198); g.lineTo(70, 198); g.closePath(); g.fill();
  g.fillStyle = "#ffe8a0"; g.beginPath(); g.moveTo(130, 110); g.lineTo(130, 198); g.lineTo(172, 198); g.closePath(); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = 6; g.strokeRect(3, 3, 250, 314);
});
const rugTex = () => ctex("ncBdRug", 512, 512, (g) => {
  g.fillStyle = "#e86a6a"; g.fillRect(0, 0, 512, 512);
  const cols = ["#b88a84", "#d0b08a", "#b89a8a", "#e0d0b8", "#a8909a", "#c8a088", "#d8c0a0", "#b8988c", "#e8dcc4"];
  for (let i = 0; i < cols.length; i++) { const rr = 256 - i * 27; g.fillStyle = cols[i]; g.beginPath(); g.arc(256, 256, rr, 0, TAU); g.fill(); g.strokeStyle = "rgba(60,30,30,0.25)"; g.lineWidth = 3; g.stroke(); }
  for (let k = 0; k < 160; k++) { const a = (k / 160) * TAU; g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 2; g.beginPath(); g.moveTo(256 + Math.cos(a) * 30, 256 + Math.sin(a) * 30); g.lineTo(256 + Math.cos(a) * 250, 256 + Math.sin(a) * 250); g.stroke(); }
});
const glowStarTex = () => ctex("ncBdGStar", 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128); g.fillStyle = "#ffffff"; g.beginPath();
  for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU - Math.PI / 2, rr = k % 2 ? 24 : 58; g.lineTo(64 + Math.cos(a) * rr, 64 + Math.sin(a) * rr); }
  g.closePath(); g.fill();
});

/** the window outline (u = x, v = y), counter-clockwise: the sill line, up the right, the round top, down the left */
const winPath = (hw: number, n = 28): THREE.Vector2[] => {
  const p = [new THREE.Vector2(WX - hw, WY0), new THREE.Vector2(WX + hw, WY0), new THREE.Vector2(WX + hw, WSP)];
  for (let i = 1; i < n; i++) { const a = (Math.PI * i) / n; p.push(new THREE.Vector2(WX + Math.cos(a) * hw, WSP + Math.sin(a) * hw)); }
  p.push(new THREE.Vector2(WX - hw, WSP));
  return p;
};

export class BedShell {
  root = new THREE.Group();
  private stars: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...BED);
    const B = new Bat(), plain = hm("ncBdPlain", { vertexColors: true }), brass = hp("ncBdBrass", { vertexColors: true, shininess: 70, specular: "#fff0c0" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    const wallM = hm("ncBdWallM", { map: rep2(wallTex(), 1, 1), side: THREE.DoubleSide });
    const uvXY = (g: THREE.BufferGeometry, fu: (x: number, y: number, z: number) => [number, number]) => {
      const p = g.getAttribute("position") as THREE.BufferAttribute, u = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) u.setXY(i, ...fu(p.getX(i), p.getY(i), p.getZ(i)));
      return g;
    };
    // ---- the floor (boards along z), the ceiling, the side walls (all cast: they close the moon's shadow box)
    addM(uvXY(new THREE.PlaneGeometry(X1 - X0, FZ2 - BZ).rotateX(-Math.PI / 2).translate(0, 0, (BZ + FZ2) / 2), (x, _y, z) => [x / 2.4, -z / 2.4]),
      hm("ncBdFloor", { map: rep2(boardsTex(), 1, 1), color: "#e8c8a8" }), false);
    addM(new THREE.PlaneGeometry(X1 - X0, FZ2 - BZ).rotateX(Math.PI / 2).translate(0, WH, (BZ + FZ2) / 2), hm("ncBdCeil", { color: "#aab4e0", side: THREE.DoubleSide }));
    for (const sd of [-1, 1]) addM(uvXY(new THREE.PlaneGeometry(FZ2 - BZ, WH).rotateY(-sd * Math.PI / 2).translate(sd * X1, WH / 2, (BZ + FZ2) / 2), (_x, y, z) => [z / 0.8, y / 0.8]), wallM);
    // ---- THE BACK WALL with the window hole: wallpaper above the dado rail, the plain dado below
    {
      const sh = new THREE.Shape([new THREE.Vector2(X0, 0.9), new THREE.Vector2(X1, 0.9), new THREE.Vector2(X1, WH), new THREE.Vector2(X0, WH)]);
      sh.holes.push(new THREE.Path(winPath(WHW).reverse()));
      const g = new THREE.ShapeGeometry(sh, 28), p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) p.setZ(i, BZ);
      addM(uvXY(g, (x, y) => [x / 0.8, y / 0.8]), wallM);
      addM(uvXY(new THREE.PlaneGeometry(X1 - X0, 0.9).translate(0, 0.45, BZ), (x, y) => [x / 1.6, y / 0.8]), hm("ncBdDadoM", { map: rep2(dadoTex(), 1, 1) }));
      B.box(plain, X0, 0.88, BZ, X1, 0.95, BZ + 0.045, "#f2ece0");                                            // the dado rail
      B.box(plain, X0, 0, BZ, X1, 0.12, BZ + 0.025, "#f2ece0");                                               // the skirting
      for (const sd of [-1, 1]) B.box(plain, sd > 0 ? X1 - 0.025 : X0, 0, BZ, sd > 0 ? X1 : X0 + 0.025, 0.12, FZ2, "#f2ece0");
      // the window: a deep reveal (the wall's thickness, 0.18 m), the frame, glazing bars (they cast the moon's shadow), the sill
      const rev = winPath(WHW, 28), rp: number[] = [], ri: number[] = [];
      for (const v of rev) rp.push(v.x, v.y, BZ, v.x, v.y, BZ - 0.18);
      for (let i = 0; i < rev.length; i++) { const a = i * 2, b = ((i + 1) % rev.length) * 2; ri.push(a, a + 1, b, b, a + 1, b + 1); }
      const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute(rp, 3)); rg.setIndex(ri); rg.computeVertexNormals();
      addM(rg, hm("ncBdReveal", { color: "#c8d0f0", side: THREE.DoubleSide }));
      const fr = winPath(WHW - 0.025, 28).map((v) => V3(v.x, v.y, BZ - 0.12)); fr.push(fr[0].clone());
      const frame = hm("ncBdFrame", { vertexColors: true });
      for (let i = 0; i < fr.length - 1; i++) B.rod(frame, fr[i], fr[i + 1], 0.032, 6, "#fbf6ee");
      B.box(frame, WX - 0.025, WY0, BZ - 0.14, WX + 0.025, WSP + WHW - 0.03, BZ - 0.1, "#fbf6ee");             // the centre stile
      B.box(frame, WX - WHW, WSP - 0.02, BZ - 0.14, WX + WHW, WSP + 0.02, BZ - 0.1, "#fbf6ee");                // the transom
      B.box(frame, WX - WHW, WY0 + 0.43, BZ - 0.135, WX + WHW, WY0 + 0.455, BZ - 0.105, "#fbf6ee");            // a glazing bar
      B.rbox(frame, 2 * WHW + 0.22, 0.06, 0.26, 0.02, TRS(WX, WY0 - 0.03, BZ + 0.01), "#fbf6ee");               // the sill (proud)
      // the star CURTAINS on a brass rod (tied back, soft pleats), brass tie-backs
      const rodY = WSP + WHW + 0.2;
      B.cyl(brass, 0.022, 0.022, 2 * WHW + 1.1, 12, TRS(WX, rodY, BZ + 0.12, 0, 0, Math.PI / 2), "#d8a83a");
      for (const s of [-1, 1]) B.sph(brass, TRS(WX + s * (WHW + 0.57), rodY, BZ + 0.12, 0, 0, 0, 0.045), 12, "#e0b850");
      for (const s of [-1, 1]) B.box(brass, WX + s * (WHW + 0.42) - 0.015, rodY - 0.02, BZ, WX + s * (WHW + 0.42) + 0.015, rodY + 0.02, BZ + 0.12, "#c8982a");
      const cm = hm("ncBdCurtM", { map: rep2(curtainTex(), 1, 1 / 0.36), side: THREE.DoubleSide });
      for (const s of [-1, 1]) {
        const nx = 24, ny = 30, w0 = 0.5, h = rodY - 0.27, pos: number[] = [], uv: number[] = [], idx: number[] = [];
        for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
          const u = i / nx, v = j / ny, y = 0.25 + v * h;
          const tie = Math.exp(-Math.pow((y - 1.15) / 0.28, 2));                                              // pinched at the tie-back
          const wy = w0 * (1 - 0.55 * tie) * (0.85 + 0.15 * v);
          const x = WX + s * (WHW + 0.03 - 0.03 * v) + s * u * wy;
          const pleat = 0.035 * Math.sin(u * TAU * 3.5) * (1 - 0.6 * tie);
          pos.push(x, y, BZ + 0.08 + pleat + 0.03 * (1 - u)); uv.push(u * 1.4, y);
        }
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
        const g2 = new THREE.BufferGeometry(); g2.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g2.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g2.setIndex(idx); g2.computeVertexNormals();
        addM(g2, cm);
        B.torus(brass, 0.07, 0.014, TRS(WX + s * (WHW + 0.17), 1.15, BZ + 0.13, 0, Math.PI / 2, 0, [1.5, 1, 1]), "#d8a83a");
      }
      // the outside (unlit), well behind the hole
      const om = new THREE.MeshBasicMaterial({ map: nightTex(), fog: false, color: new THREE.Color(1.15, 1.15, 1.2) });
      const bd = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), om); bd.position.set(WX - 0.25, 1.95, BZ - 1.7); bd.layers.set(NOINK); R.add(bd);
    }
    // ---- dressing: the round rug, the framed picture (left), the toy shelf (right), the glow stars
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(0.85, 64).rotateX(-Math.PI / 2), hm("ncBdRugM", { map: rugTex() }));
      rug.scale.set(1.2, 1, 0.7); rug.position.set(-0.1, 0.006, -0.3); rug.receiveShadow = true; R.add(rug);
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.52), hm("ncBdPicM", { map: pictureTex() })); pic.position.set(-2.0, 1.55, BZ + 0.045); pic.receiveShadow = true; R.add(pic);
      B.box(plain, -2.25, 1.27, BZ, -1.75, 1.3, BZ + 0.05, "#c8884a"); B.box(plain, -2.25, 1.8, BZ, -1.75, 1.83, BZ + 0.05, "#c8884a");
      B.box(plain, -2.25, 1.3, BZ, -2.22, 1.8, BZ + 0.05, "#c8884a"); B.box(plain, -1.78, 1.3, BZ, -1.75, 1.8, BZ + 0.05, "#c8884a");
      // the toy shelf high on the right: a ball, three wordless books, a little rocket
      const sx = 2.05, sy = 1.72;
      B.box(plain, sx - 0.5, sy - 0.03, BZ, sx + 0.5, sy, BZ + 0.24, "#d89a6a");
      for (const s of [-1, 1]) B.box(plain, sx + s * 0.38 - 0.02, sy - 0.18, BZ, sx + s * 0.38 + 0.02, sy - 0.03, BZ + 0.2, "#c8844a");
      B.sph(plain, TRS(sx - 0.3, sy + 0.09, BZ + 0.12, 0, 0, 0, 0.09), 16, "#e8504a");
      for (let k = 0; k < 3; k++) B.box(plain, sx - 0.1 + k * 0.07, sy, BZ + 0.04, sx - 0.05 + k * 0.07, sy + 0.24 - k * 0.02, BZ + 0.2, ["#4a8ad8", "#f4c24a", "#5aa870"][k]);
      const rx = sx + 0.28;
      B.lathe(plain, [[0.001, 0], [0.05, 0.02], [0.055, 0.2], [0.035, 0.28], [0.001, 0.33]], TRS(rx, sy, BZ + 0.12), 16, "#f2ece0");
      B.box(plain, rx - 0.09, sy, BZ + 0.11, rx + 0.09, sy + 0.08, BZ + 0.13, "#e8504a");
      B.box(plain, rx - 0.01, sy, BZ + 0.04, rx + 0.01, sy + 0.08, BZ + 0.2, "#e8504a");
      B.sph(plain, TRS(rx, sy + 0.17, BZ + 0.17, 0, 0, 0, 0.022), 10, "#4ac8f0");
      // the glow-in-the-dark stars: flat pale shapes on the wall (self-lit softly)
      this.stars = new THREE.MeshBasicMaterial({ map: glowStarTex(), transparent: true, alphaTest: 0.4, color: new THREE.Color(0.85, 1.0, 0.7), fog: false });
      const q = rng(4242);
      for (let i = 0; i < 9; i++) {
        const s = 0.06 + q() * 0.06, m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), this.stars);
        m.position.set(BED_GLOWSTARS[0] - 0.75 + q() * 1.5, BED_GLOWSTARS[1] - 0.15 + q() * 0.45, BZ + 0.004 + i * 0.0004); m.rotation.z = q() * TAU; m.layers.set(NOINK); R.add(m);
      }
    }
    B.build(R, true);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number) {
    // the glow stars breathe very slowly (a 3 s cycle: never a strobe)
    const k = 0.8 + 0.12 * Math.sin(t * 2.1);
    this.stars.color.setRGB(0.85 * k, 1.0 * k, 0.7 * k);
  }
}
