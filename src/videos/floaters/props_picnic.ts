// OWNER: agent b (interior). THE PICNIC on the hill (built in WORLD coordinates by props.ts; everything stands on sets_layout
// hillY): the checked BLANKET (soft folds round the edges, a rolled-back corner, flat where BEAN sits + under the basket), the
// wicker HAMPER (lid open, gingham lining, leather straps; a baguette, apples, a cloudy lemonade bottle with NO label, a blue
// gingham napkin), a tartan THERMOS + two enamel camp mugs, a little transistor RADIO (no text, no brand), GRANDPA's striped
// DECK CHAIR (in the plane of his card: every part sits BEHIND the card plane so his legs + belly read in front of it).
import * as THREE from "three";
import { HILL, BLANKET_W, BLANKET_D } from "./story";
import { hillY } from "./sets_layout";
import { Batch, tmat, sweep, cylY, sph, boxG } from "./body_mat";
import { rbox, rodGeo } from "./body_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const gY = (x: number, z: number) => HILL[1] + hillY(x - HILL[0], z - HILL[2]);

// ============================== textures ==============================
const RED = "#d42f37", CREAM = "#fbf2e2";
/** red-and-white gingham across the WHOLE blanket (17 x 14 checks of 10 cm) with a stitched hem */
const ginghamTex = () => ctex("fl_gingham", 2048, 1688, (g, r) => {
  const W = 2048, H = 1688, nx = 17, cw = W / nx, ny = Math.round(H / cw), ch = H / ny;
  g.fillStyle = CREAM; g.fillRect(0, 0, W, H);
  g.globalAlpha = 0.52; g.fillStyle = RED;
  for (let i = 0; i < nx; i += 2) g.fillRect(i * cw + cw * 0.5, 0, cw, H);
  for (let j = 0; j < ny; j += 2) g.fillRect(0, j * ch + ch * 0.5, W, ch);
  g.globalAlpha = 1;
  // woven thread texture: fine cross-hatching
  g.globalAlpha = 0.07; g.strokeStyle = "#5a1018"; g.lineWidth = 1.2;
  for (let x = 0; x < W; x += 6) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 0; y < H; y += 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.globalAlpha = 1;
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.08)" : "rgba(90,16,24,0.06)"; g.fillRect(r() * W, r() * H, 3 + r() * 10, 2); }
  // the hem: a solid red border band + white running stitches
  const hb = 34;
  g.fillStyle = "#b8232c"; g.fillRect(0, 0, W, hb); g.fillRect(0, H - hb, W, hb); g.fillRect(0, 0, hb, H); g.fillRect(W - hb, 0, hb, H);
  g.strokeStyle = "#fff6ea"; g.lineWidth = 5; g.setLineDash([22, 16]);
  g.strokeRect(hb + 14, hb + 14, W - 2 * hb - 28, H - 2 * hb - 28);
  g.setLineDash([]);
});
/** the blanket's underside (cream with a faint red bleed-through) */
const blanketBackTex = () => ctex("fl_blanketback", 512, 512, (g, r) => {
  g.fillStyle = "#f3e2cf"; g.fillRect(0, 0, 512, 512);
  g.globalAlpha = 0.12; g.fillStyle = RED;
  for (let i = 0; i < 8; i += 2) { g.fillRect(i * 64 + 32, 0, 64, 512); g.fillRect(0, i * 64 + 32, 512, 64); }
  g.globalAlpha = 1;
  for (let i = 0; i < 400; i++) { g.fillStyle = "rgba(120,60,40,0.05)"; g.fillRect(r() * 512, r() * 512, 2 + r() * 6, 2); }
});
/** basket weave: horizontal willow strands over/under vertical stakes (tiles) */
const wickerTex = () => ctex("fl_wicker", 512, 512, (g, r) => {
  g.fillStyle = "#5a3416"; g.fillRect(0, 0, 512, 512);
  const rows = 12, rh = 512 / rows, cols = 8, cw = 512 / cols;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const over = (i + j) % 2 === 0, x = i * cw, y = j * rh;
    const gr = g.createLinearGradient(0, y, 0, y + rh);
    const base = over ? ["#f0c27a", "#d99a4e", "#a86a2c"] : ["#c98a46", "#a86c30", "#7c4a1c"];
    gr.addColorStop(0, base[0]); gr.addColorStop(0.55, base[1]); gr.addColorStop(1, base[2]);
    g.fillStyle = gr;
    g.beginPath(); g.roundRect(x + (over ? -3 : 4), y + 3, cw + (over ? 6 : -8), rh - 6, rh * 0.45); g.fill();
    g.strokeStyle = "rgba(60,30,10,0.55)"; g.lineWidth = 2.5; g.stroke();
    // fibre streaks
    g.strokeStyle = "rgba(255,240,200,0.25)"; g.lineWidth = 1.5;
    for (let k = 0; k < 3; k++) { const yy = y + 8 + r() * (rh - 16); g.beginPath(); g.moveTo(x + 6, yy); g.lineTo(x + cw - 6, yy + (r() - 0.5) * 3); g.stroke(); }
  }
  // the vertical stakes peeking between strands
  for (let i = 0; i < cols; i++) { g.fillStyle = "rgba(70,38,14,0.9)"; g.fillRect(i * cw - 3, 0, 6, 512); }
});
/** tartan for the thermos */
const tartanTex = () => ctex("fl_tartan", 512, 512, (g) => {
  g.fillStyle = "#1d5a3c"; g.fillRect(0, 0, 512, 512);
  const band = (p: number, w: number, c: string, a: number) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect(p, 0, w, 512); g.fillRect(0, p, 512, w); };
  for (const o of [0, 256]) { band(o + 30, 70, "#1b2a5c", 0.75); band(o + 130, 18, "#d63a34", 0.9); band(o + 190, 6, "#f2c84a", 0.95); band(o + 220, 34, "#0f1f40", 0.6); }
  g.globalAlpha = 1;
  g.globalAlpha = 0.1; g.strokeStyle = "#000"; g.lineWidth = 1;
  for (let k = -512; k < 512; k += 5) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 512, 512); g.stroke(); }
  g.globalAlpha = 1;
});
/** deck chair canvas: bold stripes running along the sling */
const stripeTex = () => ctex("fl_deckstripe", 512, 256, (g, r) => {
  const cols = ["#2d68c8", CREAM, "#f2c23c", CREAM, "#2d68c8", "#e9503c", "#2d68c8", CREAM, "#f2c23c", CREAM, "#2d68c8"];
  const ws = [70, 30, 22, 30, 40, 26, 40, 30, 22, 30, 70];
  const tot = ws.reduce((a, b) => a + b, 0);
  let x = 0;
  cols.forEach((c, i) => { const w = (ws[i] / tot) * 512; g.fillStyle = c; g.fillRect(x, 0, w + 1, 256); x += w; });
  g.globalAlpha = 0.06; g.fillStyle = "#000";
  for (let i = 0; i < 600; i++) g.fillRect(r() * 512, r() * 256, 1 + r() * 3, 1);
  for (let y = 0; y < 256; y += 4) g.fillRect(0, y, 512, 1);
  g.globalAlpha = 1;
  // the hemmed side edges
  g.fillStyle = "rgba(20,30,60,0.35)"; g.fillRect(0, 0, 8, 256); g.fillRect(504, 0, 8, 256);
});
/** the radio face: a speaker grille of holes + a tuning window with ticks (no text) */
const radioFaceTex = () => ctex("fl_radioface", 512, 320, (g) => {
  g.fillStyle = "#f4ead4"; g.beginPath(); g.roundRect(0, 0, 512, 320, 30); g.fill();
  g.fillStyle = "#e7d9bb"; g.beginPath(); g.roundRect(22, 22, 290, 276, 22); g.fill();
  for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) {
    const cx = 48 + x * 24 + (y % 2 ? 12 : 0), cy = 44 + y * 24;
    if (cx > 296) continue;
    g.fillStyle = "#3a2a22"; g.beginPath(); g.arc(cx, cy, 6.5, 0, Math.PI * 2); g.fill();
  }
  // the tuning window
  g.fillStyle = "#ffe9a8"; g.beginPath(); g.roundRect(336, 40, 150, 120, 14); g.fill();
  g.strokeStyle = "#3a2a22"; g.lineWidth = 6; g.stroke();
  g.lineWidth = 3; for (let i = 0; i < 9; i++) { const x = 352 + i * 15; g.beginPath(); g.moveTo(x, 60); g.lineTo(x, i % 2 ? 80 : 92); g.stroke(); }
  g.strokeStyle = "#e23a30"; g.lineWidth = 6; g.beginPath(); g.moveTo(420, 52); g.lineTo(420, 148); g.stroke();
  g.strokeStyle = "#3a2a22"; g.lineWidth = 8; g.beginPath(); g.roundRect(4, 4, 504, 312, 28); g.stroke();
});
/** a baguette crust with the scored slashes */
const breadTex = () => ctex("fl_baguette", 512, 128, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, "#a8601e"); gr.addColorStop(0.5, "#d99545"); gr.addColorStop(1, "#a8601e");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 92;
    g.fillStyle = "#f6dc9c"; g.beginPath(); g.ellipse(x, 64, 34, 12, -0.5, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#7a3e12"; g.lineWidth = 3; g.stroke();
  }
  for (let i = 0; i < 300; i++) { g.fillStyle = "rgba(255,240,200,0.25)"; g.fillRect(r() * 512, r() * 128, 2, 2); }
});

// ============================== the BLANKET ==============================
/** the blanket's local height above the ground at (u, v) metres from its centre (u = +x, v = +z) + the rolled corner */
export const buildBlanket = (root: THREE.Object3D, c: THREE.Vector3) => {
  const W = BLANKET_W, D = BLANKET_D, NX = 120, NZ = 100;
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  // the corner roll: front-right corner (toward the camera, grandpa's side), folded back along a diagonal
  const n = V(1, 0, 1).normalize(), cMax = (W / 2) * n.x + (D / 2) * n.z, cFold = cMax - 0.27, rho = 0.022;
  // BEAN's seat (world 0,0) and the basket footprint stay flat
  const seat = [-c.x, -c.z], bask = [-0.62 - c.x, 0.25 - c.z];
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
    let u = -W / 2 + (W * i) / NX, v = -D / 2 + (D * j) / NZ, h = 0.018;
    // soft folds: diagonal ripples, strongest near the edges, none on the seat / under the basket
    const edge = Math.max(sm(0.35, 0.82, Math.abs(u) / (W / 2)), sm(0.35, 0.82, Math.abs(v) / (D / 2)));
    const calm = sm(0.38, 0.62, Math.hypot(u - seat[0], v - seat[1])) * sm(0.3, 0.42, Math.max(Math.abs(u - bask[0]) - 0.1, Math.abs(v - bask[1])));
    h += calm * edge * (0.016 * Math.max(0, Math.sin(u * 7.5 + v * 4.0 + 0.6)) ** 2 + 0.01 * Math.max(0, Math.sin(-u * 5.0 + v * 9.0 + 2.0)) ** 3);
    h += 0.004 * Math.sin(u * 13 + v * 3) * Math.sin(v * 11 - u * 2) * calm;
    // the hem lies a hair lower (it drapes onto the grass)
    const rim = Math.min(W / 2 - Math.abs(u), D / 2 - Math.abs(v));
    h -= 0.008 * (1 - sm(0, 0.05, rim));
    // the rolled corner
    const e = u * n.x + v * n.z - cFold;
    let x = u, z = v;
    if (e > 0) {
      const back = (p: number) => { x = u - n.x * (e + p); z = v - n.z * (e + p); };
      if (e < Math.PI * rho) { const th = e / rho; back(0); x += n.x * rho * Math.sin(th); z += n.z * rho * Math.sin(th); h += rho * (1 - Math.cos(th)); }
      else { back(e - Math.PI * rho); h += 2 * rho; }
      x = x; z = z;
    }
    const wx = c.x + x, wz = c.z + z;
    pos.push(wx, gY(wx, wz) + h, wz); uv.push(i / NX, 1 - j / NZ);
  }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, cc = a + NX + 1, d = cc + 1; idx.push(a, cc, b, b, cc, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const top = new THREE.Mesh(g, tmat(ginghamTex(), "matte", 0.06)); top.receiveShadow = true; top.castShadow = true;
  const bt = blanketBackTex(); bt.repeat.set(3, 2.5);
  const bot = new THREE.Mesh(g, tmat(bt, "matte", 0.06, { side: THREE.BackSide })); bot.receiveShadow = true; bot.castShadow = false;
  root.add(top, bot);
};

// ============================== the HAMPER ==============================
/** base centre (world) on the ground; yaw (radians); lid open angle */
export const buildBasket = (root: THREE.Object3D, base: THREE.Vector3, yaw: number) => {
  const G = new THREE.Group(); G.position.copy(base); G.rotation.y = yaw; root.add(G);
  const W = 0.46, H = 0.25, Dp = 0.31, B = new Batch(0.12);
  // the woven body (textured), a darker base band, the rolled rim
  const wt = wickerTex(); wt.repeat.set(3, 1.6);
  const body = new THREE.Mesh(rbox(W, H, Dp, 0.035, 4).translate(0, H / 2, 0), tmat(wt, "paint", 0.05)); body.castShadow = body.receiveShadow = true; G.add(body);
  const rimC = new THREE.CatmullRomCurve3([V(-W / 2 + 0.03, 0, -Dp / 2), V(W / 2 - 0.03, 0, -Dp / 2), V(W / 2, 0, -Dp / 2 + 0.03), V(W / 2, 0, Dp / 2 - 0.03), V(W / 2 - 0.03, 0, Dp / 2), V(-W / 2 + 0.03, 0, Dp / 2), V(-W / 2, 0, Dp / 2 - 0.03), V(-W / 2, 0, -Dp / 2 + 0.03)], true, "catmullrom", 0.2);
  const ring: [number, number][] = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; ring.push([Math.cos(a) * 0.016, Math.sin(a) * 0.016]); }
  B.add(sweep(rimC, 120, ring, true).translate(0, H + 0.004, 0), "#c7843c", "paint");
  B.add(sweep(rimC, 120, ring, true).translate(0, 0.012, 0), "#8a5424", "paint");
  // the fill: a blue gingham napkin puffed over the contents
  const nap = new THREE.Mesh(sph(1, 0, 0, 0, W * 0.47, 0.05, Dp * 0.44, 24).translate(0, H - 0.015, 0), tmat(napkinTex(), "matte", 0.06)); nap.castShadow = nap.receiveShadow = true; G.add(nap);
  // the lid, hinged at the back edge, flipped open (gingham lining toward the camera) + its rim
  const lid = new THREE.Group(); lid.position.set(0, H + 0.012, -Dp / 2); lid.rotation.x = -1.92; G.add(lid);
  const lidBody = new THREE.Mesh(rbox(W, 0.035, Dp, 0.015, 3).translate(0, 0.0175, Dp / 2), tmat(wt, "paint", 0.05)); lidBody.castShadow = true; lid.add(lidBody);
  const lining = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.05, Dp - 0.05).rotateX(Math.PI / 2).translate(0, -0.003, Dp / 2), tmat(ginghamSmallTex(), "matte", 0.08)); lid.add(lining);
  // two leather straps on the front + brass buckles; side handles
  for (const sx of [-0.12, 0.12]) {
    B.add(boxG(0.035, H * 0.75, 0.008, sx, H * 0.55, Dp / 2 + 0.004), "#7a3a1c", "paint");
    B.add(rbox(0.05, 0.04, 0.012, 0.005).translate(sx, H * 0.42, Dp / 2 + 0.01), "#e2b04a", "brass");
  }
  for (const sx of [-1, 1]) {
    const hc = new THREE.CatmullRomCurve3([V(sx * W / 2, H * 0.62, -0.06), V(sx * (W / 2 + 0.035), H * 0.72, -0.04), V(sx * (W / 2 + 0.035), H * 0.72, 0.04), V(sx * W / 2, H * 0.62, 0.06)]);
    const r2: [number, number][] = []; for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; r2.push([Math.cos(a) * 0.01, Math.sin(a) * 0.01]); }
    B.add(sweep(hc, 16, r2, true), "#b77634", "paint");
  }
  // the contents: a baguette leaning out to the LEFT (away from BEAN), two red apples + a green one, the lemonade bottle
  const bc = new THREE.CatmullRomCurve3([V(0.02, H - 0.03, -0.04), V(-0.14, H + 0.08, -0.07), V(-0.3, H + 0.2, -0.1)]);
  const prof: [number, number][] = []; for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; prof.push([Math.cos(a) * 0.034, Math.sin(a) * 0.03]); }
  const bread = new THREE.Mesh(sweep(bc, 24, prof, true, (u) => Math.min(1, Math.sin(Math.min(1, u * 1.05) * Math.PI) * 2.2 + 0.18)), tmat(breadTex(), "paint", 0.08)); bread.castShadow = true;
  { const uvA: number[] = []; for (let i = 0; i <= 24; i++) for (let k = 0; k < 14; k++) uvA.push(i / 24, k / 13); bread.geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvA, 2)); }
  G.add(bread);
  const apple = (x: number, y: number, z: number, hex: string, rr = 0.042) => {
    B.add(sph(rr, x, y, z, 1, 0.9, 1, 20), hex, "gloss");
    B.add(cylY(0.004, 0.025, x + 0.002, y + rr * 0.9, z, 6), "#5a3418", "paint");
    B.add(sph(0.016, x + 0.016, y + rr * 0.95, z, 1, 0.25, 0.55, 10), "#4fa03a", "paint");
  };
  apple(0.06, H + 0.03, 0.08, "#d8282e"); apple(0.135, H + 0.026, 0.045, "#e23a2a"); apple(-0.03, H + 0.022, 0.1, "#8cc63e", 0.038);
  // the lemonade bottle (cloudy yellow lemonade inside clear glass; a white swing-top stopper; NO label)
  const bx = 0.14, bz = -0.07, by = H - 0.06;
  const pts = [V(0, 0, 0), V(0.034, 0, 0), V(0.037, 0.01, 0), V(0.037, 0.15, 0), V(0.03, 0.19, 0), V(0.016, 0.23, 0), V(0.014, 0.27, 0), V(0.016, 0.28, 0), V(0, 0.28, 0)];
  const lathe = (sc: number, top: number) => { const q = pts.filter((p) => p.y <= top + 1e-6).map((p) => new THREE.Vector2(p.x * sc, p.y)); if (q[q.length - 1].x > 0) q.push(new THREE.Vector2(0, top)); return new THREE.LatheGeometry(q, 28); };
  const lem = new THREE.Mesh(lathe(0.9, 0.19).translate(bx, by + 0.004, bz), new THREE.MeshPhongMaterial({ color: "#f6dc5a", emissive: new THREE.Color("#f6dc5a").multiplyScalar(0.2), shininess: 60 })); twoTone(lem.material as THREE.MeshPhongMaterial); G.add(lem);
  const glassM = new THREE.MeshPhongMaterial({ color: "#e8fff0", transparent: true, opacity: 0.28, specular: new THREE.Color(1, 1, 1), shininess: 120, depthWrite: false, side: THREE.DoubleSide });
  const bottle = new THREE.Mesh(lathe(1, 0.28).translate(bx, by, bz), glassM); bottle.layers.set(NOINK); bottle.renderOrder = 3; G.add(bottle);
  B.add(cylY(0.017, 0.022, bx, by + 0.292, bz, 14), "#f6f2ea", "gloss");
  B.add(new THREE.TorusGeometry(0.019, 0.0025, 6, 18).rotateX(Math.PI / 2).translate(bx, by + 0.275, bz), "#c8ccd4", "chrome");
  // a glint stripe on the bottle (NOINK)
  const glint = new THREE.Mesh(new THREE.PlaneGeometry(0.008, 0.11), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.3, 1.3), transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false }));
  glint.position.set(bx - 0.022, by + 0.09, bz + 0.031); glint.layers.set(NOINK); glint.renderOrder = 5; G.add(glint);
  B.build(G);
};
const napkinTex = () => ctex("fl_napkin", 512, 512, (g) => {
  g.fillStyle = "#f6f4ef"; g.fillRect(0, 0, 512, 512);
  g.globalAlpha = 0.5; g.fillStyle = "#3a72c8";
  for (let i = 0; i < 16; i += 2) { g.fillRect(i * 32 + 16, 0, 32, 512); g.fillRect(0, i * 32 + 16, 512, 32); }
  g.globalAlpha = 1;
});
const ginghamSmallTex = () => ctex("fl_gingham_s", 512, 512, (g) => {
  g.fillStyle = CREAM; g.fillRect(0, 0, 512, 512);
  g.globalAlpha = 0.52; g.fillStyle = RED;
  for (let i = 0; i < 10; i += 2) { g.fillRect(i * 51.2 + 25, 0, 51.2, 512); g.fillRect(0, i * 51.2 + 25, 512, 51.2); }
  g.globalAlpha = 1;
});

// ============================== thermos + mugs + radio ==============================
export const buildThermos = (root: THREE.Object3D, p: THREE.Vector3) => {
  const B = new Batch(0.12), h = 0.2, r = 0.043;
  const tt = tartanTex(); tt.repeat.set(1.5, 1);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28, 1, false).translate(p.x, p.y + h / 2 + 0.012, p.z), tmat(tt, "paint", 0.06)); body.castShadow = body.receiveShadow = true; root.add(body);
  B.add(cylY(r + 0.003, 0.014, p.x, p.y + 0.007, p.z, 28), "#b9bec8", "chrome");
  B.add(cylY(r + 0.002, 0.016, p.x, p.y + h + 0.02, p.z, 28), "#b9bec8", "chrome");
  B.add(cylY(r + 0.006, 0.055, p.x, p.y + h + 0.055, p.z, 28, r + 0.004), "#d63a34", "gloss");     // the cup-lid
  B.add(new THREE.TorusGeometry(r + 0.006, 0.004, 6, 28).rotateX(Math.PI / 2).translate(p.x, p.y + h + 0.083, p.z), "#a82a26", "gloss");
  B.build(root);
};
/** an enamel camp mug: white with a blue rim + handle (lathe, hollow) */
export const buildMug = (root: THREE.Object3D, p: THREE.Vector3, yaw: number) => {
  const B = new Batch(0.14), r = 0.04, h = 0.07;
  const prof = [new THREE.Vector2(0.0001, 0), new THREE.Vector2(r - 0.004, 0), new THREE.Vector2(r, 0.004), new THREE.Vector2(r, h), new THREE.Vector2(r - 0.004, h), new THREE.Vector2(r - 0.004, 0.006), new THREE.Vector2(0.0001, 0.006)];
  const g = new THREE.LatheGeometry(prof, 32);
  B.add(g.rotateY(yaw).translate(p.x, p.y, p.z), "#f6f4f0", "gloss");
  B.add(new THREE.TorusGeometry(r - 0.002, 0.0035, 6, 32).rotateX(Math.PI / 2).translate(p.x, p.y + h, p.z), "#2d5fb8", "gloss");
  B.add(new THREE.TorusGeometry(0.022, 0.0055, 8, 16, Math.PI).rotateZ(-Math.PI / 2).rotateY(yaw).translate(p.x + Math.cos(yaw) * r, p.y + h * 0.5, p.z - Math.sin(yaw) * r), "#f6f4f0", "gloss");
  // a splash of tea inside
  B.add(cylY(r - 0.005, 0.004, p.x, p.y + h * 0.7, p.z, 24), "#b86a2a", "gloss");
  B.build(root);
};
export const buildRadio = (root: THREE.Object3D, p: THREE.Vector3, yaw: number) => {
  const G = new THREE.Group(); G.position.copy(p); G.rotation.y = yaw; root.add(G);
  const B = new Batch(0.12), w = 0.21, h = 0.13, d = 0.075;
  B.add(rbox(w, h, d, 0.022, 4).translate(0, h / 2 + 0.005, 0), "#3fb3a6", "gloss");
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.03, (w - 0.03) * 0.625).translate(0, h / 2 + 0.005, d / 2 + 0.0015), tmat(radioFaceTex(), "paint", 0.1)); G.add(face);
  // the tuning knob (side), the carry handle (an arc on top), the telescopic antenna, leaning back-right
  B.add(new THREE.CylinderGeometry(0.018, 0.018, 0.014, 20).rotateZ(Math.PI / 2).translate(w / 2 + 0.006, h * 0.6, 0.005), "#f4ead4", "gloss");
  const hc = new THREE.CatmullRomCurve3([V(-w * 0.32, h, 0), V(-w * 0.22, h + 0.05, 0), V(w * 0.22, h + 0.05, 0), V(w * 0.32, h, 0)]);
  const r2: [number, number][] = []; for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; r2.push([Math.cos(a) * 0.007, Math.sin(a) * 0.007]); }
  B.add(sweep(hc, 20, r2, true), "#2a7d74", "gloss");
  B.add(rodGeo(V(w * 0.38, h, -d * 0.3), V(w * 0.38 + 0.08, h + 0.24, -d * 0.3 - 0.08), 0.004, 8, 0.0025), "#c8ccd4", "chrome");
  B.add(sph(0.006, w * 0.38 + 0.08, h + 0.24, -d * 0.3 - 0.08, 1, 1, 1, 10), "#c8ccd4", "chrome");
  // little rubber feet
  for (const sx of [-1, 1]) B.add(boxG(0.03, 0.008, d * 0.8, sx * w * 0.34, 0.004, 0), "#2a2a2a", "rubber");
  B.build(G);
};

// ============================== GRANDPA's DECK CHAIR ==============================
/** local frame: origin on the ground under the card, x = card right, z = toward the camera (the card plane is z = 0);
 *  EVERY part is at z < -0.035 (behind the card) so grandpa's legs + belly read in front of it; seat line at seatY */
export const buildDeckChair = (root: THREE.Object3D, p: THREE.Vector3, yaw: number, seatY: number) => {
  const G = new THREE.Group(); G.position.copy(p); G.rotation.y = yaw; root.add(G);
  const B = new Batch(0.12), wood = "#b9783c", woodD = "#8f5528";
  const slat = (a: THREE.Vector3, b: THREE.Vector3, w: number, t: number, hex: string) => {
    const d = b.clone().sub(a), L = d.length(), g = rbox(w, L, t, Math.min(w, t) * 0.45, 2);
    // the slat's flat face toward +z (the camera) before tilting along the side plane (rotation about x only)
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()));
    g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); B.add(g, hex, "paint");
  };
  const xs = 0.3, xi = 0.255;
  const frontBarY = seatY + 0.05, topY = seatY + 0.52, sagY = seatY - 0.09;
  const fF = -0.06, backF = -0.74;                          // feet z: the back rails' front feet, the leg rails' back feet
  const top = V(0, topY, -0.6), frontBar = V(0, frontBarY, -0.1);
  for (const sx of [-1, 1]) {
    slat(V(sx * xs, 0, fF), V(sx * xs, topY + 0.03, top.z - 0.03), 0.026, 0.048, wood);        // back rail (leans back)
    slat(V(sx * xi, 0, backF), V(sx * xi, frontBarY + 0.02, frontBar.z - 0.01), 0.026, 0.044, woodD);   // leg rail
    B.add(new THREE.CylinderGeometry(0.009, 0.009, 0.075, 10).rotateZ(Math.PI / 2).translate(sx * (xs + xi) / 2, seatY - 0.02, -0.225), "#c8ccd4", "chrome");   // the pivot bolt
  }
  // cross bars: top + front (sling ends), the foot stretchers
  const bar = (y: number, z: number, half: number, r: number, hex: string) => B.add(new THREE.CylinderGeometry(r, r, half * 2, 14).rotateZ(Math.PI / 2).translate(0, y, z), hex, "paint");
  bar(topY, top.z, xs + 0.012, 0.016, wood); bar(frontBarY, frontBar.z, xi + 0.01, 0.015, wood);
  bar(0.06, fF - 0.02, xs, 0.012, woodD); bar(0.05, backF + 0.03, xi, 0.012, woodD);
  // the ratchet support bar (the notched rest that props the back)
  slat(V(-xi + 0.02, 0.18, backF + 0.1), V(-xs + 0.01, seatY + 0.05, -0.47), 0.02, 0.02, woodD);
  slat(V(xi - 0.02, 0.18, backF + 0.1), V(xs - 0.01, seatY + 0.05, -0.47), 0.02, 0.02, woodD);
  B.build(G);
  // the striped canvas sling: front bar -> sag -> up the back to the top bar (a curved strip, wrapped over both bars)
  const sc = new THREE.CatmullRomCurve3([V(0, frontBarY - 0.012, frontBar.z + 0.012), V(0, sagY + 0.04, -0.2), V(0, sagY, -0.3), V(0, seatY + 0.16, -0.45), V(0, topY - 0.02, top.z + 0.015)], false, "centripetal");
  const N = 40, M = 8, hw = xi - 0.02, P: number[] = [], UV: number[] = [], I: number[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, q = sc.getPointAt(u);
    for (let j = 0; j <= M; j++) { const v = j / M, x = -hw + 2 * hw * v, belly = -0.012 * Math.sin(v * Math.PI); P.push(x, q.y + belly, Math.min(q.z, -0.04)); UV.push(v, u * 2.2); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + 1, c = a + M + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); sg.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); sg.setIndex(I); sg.computeVertexNormals();
  const st = stripeTex(); st.wrapT = THREE.RepeatWrapping;
  const sling = new THREE.Mesh(sg, tmat(st, "matte", 0.08, { side: THREE.DoubleSide })); sling.castShadow = sling.receiveShadow = true; G.add(sling);
  G.traverse((o) => { o.frustumCulled = false; });
};
