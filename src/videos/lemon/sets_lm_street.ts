// OWNER: agent a (sets). THE MARKET STREET's builders (used by sets_market.ts): painted 3D house fronts with gables, shop fronts + wall-mounted
// scalloped striped awnings (NO poles), flower boxes, round planters, round trees, the painted far square (golden + dusk), the sun disc
// texture, warm cobbles. Every house front carries its own painted canvas (no text, no signs) + a window EMISSIVE mask (the dusk lit windows).
import * as THREE from "three";
import { LM_PAL, MK_X0, MK_X1 } from "./story";
import { ctex, rng } from "../bridge/paint";
import { Batch } from "../bridge/build";
import { hm } from "./sets_mat";
import { inWatermarkOf } from "./sets_layout";

const P = LM_PAL;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- the house list (deterministic)
export type HouseSpec = {
  side: -1 | 1; z0: number; w: number; h: number; gh: number; off: number; wall: string; shutter: string; trim: string;
  shop: boolean; shopCol: string; awn: [string, string] | null; floors: number; seed: number; roof: string;
};
const WALLS = [P.houseA, P.houseB, P.houseC, P.houseD, "#f6e2c0", "#c8d8f0", "#f2c4d4", "#ffd8a0", "#bfe0d0"];
const SHUTTERS = [P.shutter, "#2f6a9a", "#9a3a4a", "#4a8a4a", "#d07a2a"];
const SHOPS = ["#2a5a6a", "#8a2e3a", "#2e4a7a", "#3a6a3a", "#6a3a5a"];
const AWN: [string, string][] = [[P.awningA, P.awningB], [P.awningC, P.awningB], ["#3aa86a", P.awningB], ["#ff7aa0", P.awningB], ["#e8503a", "#ffe8b0"]];
const ROOFS = [P.roofA, P.roofB, "#d8784a", "#9a4a3a"];
/** the street's last house ends here (the street then opens onto the painted little square) */
export const ROW_END = -24.5;
export const HOUSE_D = 4.5;
export const houseList = (): HouseSpec[] => {
  const out: HouseSpec[] = [];
  for (const side of [-1, 1] as const) {
    const r = rng(side < 0 ? 17 : 53);
    let z = 9.5, i = 0;
    while (z > ROW_END + 1.6) {
      let w = 2.5 + r() * 1.0;
      if (z - w < ROW_END) w = z - ROW_END;
      const floors = r() < 0.45 ? 2 : 3, h = 0.6 + floors * 2.55 + (r() * 0.3);
      const gable = r() < 0.7;
      const shop = r() < 0.8;
      out.push({
        side, z0: z, w, h, gh: gable ? w * (0.38 + r() * 0.12) : 0, off: (i % 2) * 0.12 + r() * 0.06,
        wall: WALLS[(i * 4 + (side < 0 ? 0 : 2) + Math.floor(r() * 3)) % WALLS.length], shutter: SHUTTERS[Math.floor(r() * SHUTTERS.length)],
        trim: "#fff6e6", shop, shopCol: SHOPS[Math.floor(r() * SHOPS.length)], awn: shop ? AWN[(i + (side < 0 ? 0 : 3)) % AWN.length] : null,
        floors, seed: Math.floor(r() * 9999), roof: ROOFS[Math.floor(r() * ROOFS.length)],
      });
      z -= w; i++;
    }
  }
  return out;
};

// ---------------------------------------------------------------- the painted house front (+ its emissive window mask)
const PXM = 96; // px per metre
type Win = { x: number; y: number; w: number; h: number; lit: boolean; shop?: boolean };
/** the window layout of a house (metres, y up from the ground; x from the house's local origin) */
const WCACHE = new Map<HouseSpec, Win[]>();
const windowsOf = (s: HouseSpec): Win[] => {
  let c = WCACHE.get(s);
  if (!c) { c = windowsRaw(s); WCACHE.set(s, c); }
  return c;
};
/** the watermark corner stays a PLAIN house front: an upper window a still camera would show inside it is left off (plain wall) */
const inWM = (s: HouseSpec, wd: Win) => {
  const p = new THREE.Vector3(wd.x + wd.w / 2, wd.y + wd.h / 2, 0).applyMatrix4(houseMatrix(s));
  return inWatermarkOf([1, 2, 3, 4, 5], p, 0.75, true);
};
const windowsRaw = (s: HouseSpec): Win[] => {
  const r = rng(s.seed + 7), out: Win[] = [];
  const n = s.w > 3.1 ? 3 : 2;
  for (let fl = 1; fl < s.floors; fl++) for (let k = 0; k < n; k++) {
    const cx = (s.w * (k + 0.5)) / n, y = 0.6 + fl * 2.55 + 0.55;
    out.push({ x: cx - 0.36, y, w: 0.72, h: 1.15, lit: r() < 0.6 });
  }
  if (s.gh > 0.9) out.push({ x: s.w / 2 - 0.26, y: s.h + s.gh * 0.25, w: 0.52, h: 0.52, lit: r() < 0.5 });
  if (s.shop) out.push({ x: s.w * 0.1, y: 0.5, w: s.w * 0.52, h: 1.75, lit: true, shop: true });
  else out.push({ x: s.w * 0.14, y: 0.95, w: 0.72, h: 1.15, lit: r() < 0.7 });
  return out.filter((wd) => wd.y < 2.5 || !inWM(s, wd));
};
const frontTex = (s: HouseSpec) => {
  const TH = s.h + s.gh;
  const W = Math.round(s.w * PXM), H = Math.round(TH * PXM), X = (m: number) => m * PXM, Y = (m: number) => H - m * PXM;
  return ctex(`lmHouse_${s.side}_${s.z0.toFixed(2)}`, W, H, (g) => {
    const r = rng(s.seed);
    // wall + soft painterly blotches + a warm late-sun wash catching the top
    g.fillStyle = s.wall; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) {
      const x = r() * W, y = r() * H, rr = X(0.3 + r() * 0.9), light = r() < 0.5;
      const gr = g.createRadialGradient(x, y, 0, x, y, rr);
      gr.addColorStop(0, light ? "rgba(255,255,255,0.10)" : "rgba(120,80,60,0.07)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    }
    const wash = g.createLinearGradient(0, 0, 0, H);
    wash.addColorStop(0, "rgba(255,200,120,0.32)"); wash.addColorStop(0.45, "rgba(255,190,120,0.06)"); wash.addColorStop(1, "rgba(80,90,160,0.08)");
    g.fillStyle = wash; g.fillRect(0, 0, W, H);
    // plinth + string courses + the cornice line
    g.fillStyle = "rgba(90,60,50,0.30)"; g.fillRect(0, Y(0.42), W, X(0.42));
    g.fillStyle = "rgba(60,40,40,0.45)"; g.fillRect(0, Y(0.42), W, 3);
    for (let fl = 1; fl < s.floors; fl++) { const y = Y(0.6 + fl * 2.55 - 0.05); g.fillStyle = s.trim; g.fillRect(0, y - X(0.07), W, X(0.12)); g.fillStyle = "rgba(60,40,40,0.25)"; g.fillRect(0, y + X(0.05), W, 3); }
    g.fillStyle = s.trim; g.fillRect(0, Y(s.h), W, X(0.18));
    g.fillStyle = "rgba(60,40,40,0.35)"; g.fillRect(0, Y(s.h) + X(0.18), W, 3);
    // corner quoins (painted, soft)
    g.fillStyle = "rgba(255,250,240,0.35)";
    for (let y = 0.5; y < s.h - 0.3; y += 0.5) { const w = X(y % 1 < 0.5 ? 0.22 : 0.14); g.fillRect(0, Y(y + 0.42), w, X(0.4)); g.fillRect(W - w, Y(y + 0.42), w, X(0.4)); }
    const wins = windowsOf(s);
    for (const wd of wins) {
      const x0 = X(wd.x), y0 = Y(wd.y + wd.h), ww = X(wd.w), wh = X(wd.h);
      if (wd.shop) {
        // shop front: painted wooden surround, a big glass display of round fruit + pots, a door
        g.fillStyle = s.shopCol; g.fillRect(x0 - X(0.12), y0 - X(0.32), ww + X(0.24), wh + X(0.32) + X(0.08));
        const gl = g.createLinearGradient(0, y0, 0, y0 + wh); gl.addColorStop(0, "#3a4a7a"); gl.addColorStop(1, "#5a6aa0");
        g.fillStyle = gl; g.fillRect(x0, y0, ww, wh);
        for (let k = 0; k < 7; k++) { // round fruit / pots on a shelf (no labels)
          const fx = x0 + ww * (0.1 + 0.13 * k), fy = y0 + wh * 0.78, fr = X(0.08 + 0.03 * (k % 2));
          g.fillStyle = [P.orange, P.lemon, P.apple, P.lime, "#ff9ab0", P.orange, P.plum][k]; g.beginPath(); g.arc(fx, fy, fr, 0, TAU); g.fill();
          g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(fx - fr * 0.35, fy - fr * 0.35, fr * 0.28, 0, TAU); g.fill();
        }
        g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(x0, y0 + wh * 0.84, ww, X(0.05));
        g.save(); g.beginPath(); g.rect(x0, y0, ww, wh); g.clip(); g.fillStyle = "rgba(255,255,255,0.22)";
        g.translate(x0 + ww * 0.3, y0); g.rotate(0.5); g.fillRect(0, -wh, X(0.12), wh * 3); g.fillRect(X(0.22), -wh, X(0.05), wh * 3); g.restore();
        g.strokeStyle = "rgba(36,23,38,0.75)"; g.lineWidth = 2.5; g.strokeRect(x0, y0, ww, wh);
        // the door
        const dx = X(s.w * 0.7), dw = X(Math.min(0.85, s.w * 0.22)), dh = X(2.05);
        g.fillStyle = s.shopCol; g.fillRect(dx - X(0.08), Y(2.05) - X(0.1), dw + X(0.16), dh + X(0.1));
        g.fillStyle = "#6a4030"; g.fillRect(dx, Y(2.05), dw, dh);
        g.fillStyle = "rgba(255,240,200,0.25)"; g.fillRect(dx + dw * 0.2, Y(1.9), dw * 0.6, X(0.7));
        g.fillStyle = "#e8c050"; g.beginPath(); g.arc(dx + dw * 0.82, Y(1.05), X(0.035), 0, TAU); g.fill();
        g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 2; g.strokeRect(dx, Y(2.05), dw, dh);
        continue;
      }
      const round = wd.w === wd.h;
      if (round) {
        const cx = x0 + ww / 2, cy = y0 + wh / 2;
        g.fillStyle = s.trim; g.beginPath(); g.arc(cx, cy, ww / 2 + X(0.07), 0, TAU); g.fill();
        g.fillStyle = "#5a6aa8"; g.beginPath(); g.arc(cx, cy, ww / 2, 0, TAU); g.fill();
        g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, ww / 2, 0, TAU); g.stroke();
        g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.arc(cx - ww * 0.15, cy - ww * 0.15, ww * 0.12, 0, TAU); g.fill();
        continue;
      }
      // shutters (louvred) + trim + glass + mullions + a FLOWER BOX with round blooms
      const sw = ww * 0.48;
      for (const sx of [x0 - sw - X(0.08), x0 + ww + X(0.08)]) {
        g.fillStyle = s.shutter; g.fillRect(sx, y0, sw, wh);
        g.fillStyle = "rgba(0,0,0,0.2)"; for (let ly = y0 + X(0.07); ly < y0 + wh - X(0.04); ly += X(0.075)) g.fillRect(sx + 3, ly, sw - 6, 2);
        g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = 2; g.strokeRect(sx, y0, sw, wh);
      }
      g.fillStyle = s.trim; g.fillRect(x0 - X(0.07), y0 - X(0.07), ww + X(0.14), wh + X(0.14));
      const gl = g.createLinearGradient(0, y0, 0, y0 + wh); gl.addColorStop(0, "#8a9ce0"); gl.addColorStop(1, "#4e5aa0");
      g.fillStyle = gl; g.fillRect(x0, y0, ww, wh);
      if (r() < 0.5) { g.fillStyle = r() < 0.5 ? "#ffe0e4" : "#fff0d0"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + ww * 0.4, y0); g.lineTo(x0, y0 + wh * 0.7); g.fill(); g.beginPath(); g.moveTo(x0 + ww, y0); g.lineTo(x0 + ww * 0.6, y0); g.lineTo(x0 + ww, y0 + wh * 0.7); g.fill(); }
      g.fillStyle = "rgba(255,255,255,0.4)"; g.save(); g.beginPath(); g.rect(x0, y0, ww, wh); g.clip(); g.translate(x0 + ww * 0.25, y0); g.rotate(0.6); g.fillRect(0, -wh, X(0.08), wh * 3); g.restore();
      g.fillStyle = s.trim; g.fillRect(x0 + ww / 2 - X(0.025), y0, X(0.05), wh); g.fillRect(x0, y0 + wh * 0.42, ww, X(0.05));
      g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 2; g.strokeRect(x0 - X(0.07), y0 - X(0.07), ww + X(0.14), wh + X(0.14));
      // flower box
      const by = y0 + wh + X(0.06);
      for (let k = 0; k < 9; k++) {
        const fx = x0 - X(0.04) + (ww + X(0.08)) * (k / 8), fy = by - X(0.04) - (k % 2) * X(0.05), fr = X(0.075 + (k % 3) * 0.015);
        g.fillStyle = k % 3 === 0 ? "#3a8a3a" : ["#ff5a7a", "#ffd23a", "#ff8a3a", "#ffffff", "#e04a8a"][(k + s.seed) % 5];
        g.beginPath(); g.arc(fx, fy, fr, 0, TAU); g.fill();
      }
      g.fillStyle = "#b8603a"; g.fillRect(x0 - X(0.08), by, ww + X(0.16), X(0.16));
      g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = 2; g.strokeRect(x0 - X(0.08), by, ww + X(0.16), X(0.16));
    }
    // the front door of a plain house
    if (!s.shop) {
      const dx = X(s.w * 0.62), dw = X(0.9), dh = X(2.1);
      g.fillStyle = s.trim; g.fillRect(dx - X(0.1), Y(2.1) - X(0.12), dw + X(0.2), dh + X(0.12));
      g.fillStyle = s.shutter; g.fillRect(dx, Y(2.1), dw, dh);
      g.fillStyle = "rgba(255,255,255,0.15)"; g.fillRect(dx + dw * 0.15, Y(2.0), dw * 0.3, X(1.8)); g.fillRect(dx + dw * 0.55, Y(2.0), dw * 0.3, X(1.8));
      g.fillStyle = "#e8c050"; g.beginPath(); g.arc(dx + dw * 0.85, Y(1.05), X(0.035), 0, TAU); g.fill();
      g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 2; g.strokeRect(dx, Y(2.1), dw, dh);
    }
  });
};
/** the dusk lit-window mask (black + warm glass) for a house front: emissiveMap */
const litTex = (s: HouseSpec) => {
  const TH = s.h + s.gh, K = 24;
  const W = Math.max(8, Math.round(s.w * K)), H = Math.round(TH * K), X = (m: number) => m * K, Y = (m: number) => H - m * K;
  return ctex(`lmHouseLit_${s.side}_${s.z0.toFixed(2)}`, W, H, (g) => {
    g.fillStyle = "#000000"; g.fillRect(0, 0, W, H);
    for (const wd of windowsOf(s)) {
      if (!wd.lit) continue;
      const x0 = X(wd.x), y0 = Y(wd.y + wd.h), ww = X(wd.w), wh = X(wd.h);
      const gr = g.createLinearGradient(0, y0, 0, y0 + wh); gr.addColorStop(0, "#ffb850"); gr.addColorStop(1, "#ffe0a0");
      g.fillStyle = gr;
      if (wd.w === wd.h) { g.beginPath(); g.arc(x0 + ww / 2, y0 + wh / 2, ww / 2, 0, TAU); g.fill(); } else g.fillRect(x0, y0, ww, wh);
    }
  });
};

// ---------------------------------------------------------------- awning stripes + the scalloped valance
const stripeTex = (a: string, b: string) => ctex(`lmStripe_${a}_${b}`, 128, 16, (g) => {
  g.fillStyle = a; g.fillRect(0, 0, 64, 16); g.fillStyle = b; g.fillRect(64, 0, 64, 16);
  g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(62, 0, 2, 16); g.fillRect(126, 0, 2, 16);
});
const STRIPE_W = 0.26; // metres per stripe
const stripeMat = (a: string, b: string) => {
  const t = stripeTex(a, b).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / (2 * STRIPE_W), 1); t.needsUpdate = true;
  return hm(`lmAwn_${a}_${b}`, { map: t, side: THREE.DoubleSide });
};
/** a scalloped valance shape (x 0..w, top y 0, scallops hanging to -h) */
const valanceGeo = (w: number, h: number) => {
  const n = Math.max(2, Math.round(w / STRIPE_W)), sw = w / n, s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w, -h * 0.45);
  for (let i = n - 1; i >= 0; i--) s.absarc(sw * (i + 0.5), -h * 0.45, sw / 2, 0, -Math.PI, true);
  s.lineTo(0, 0);
  const g = new THREE.ShapeGeometry(s, 6);
  return g; // uv = shape coords (metres): the stripe map repeats 1 / (2 STRIPE_W) per metre
};

// ---------------------------------------------------------------- build the house rows into a Batch
const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, uv = [0, 0, 1, 0, 1, 1, 0, 1]) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([a, b, c, a, c, d].flatMap((v) => [v.x, v.y, v.z]), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([uv[0], uv[1], uv[2], uv[3], uv[4], uv[5], uv[0], uv[1], uv[4], uv[5], uv[6], uv[7]], 2));
  g.computeVertexNormals(); return g;
};
const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([a, b, c].flatMap((v) => [v.x, v.y, v.z]), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2)); g.computeVertexNormals(); return g;
};
const UB = new THREE.BoxGeometry(1, 1, 1);
/** local -> world matrix of a house (local x along the row, local +z = out into the street, y up) */
export const houseMatrix = (s: HouseSpec) => {
  const m = new THREE.Matrix4();
  if (s.side < 0) m.makeRotationY(Math.PI / 2).setPosition(MK_X0 + s.off, 0, s.z0);
  else m.makeRotationY(-Math.PI / 2).setPosition(MK_X1 - s.off, 0, s.z0 - s.w);
  return m;
};
export type Lit = { mat: THREE.MeshLambertMaterial };
/** build every house: front (own painted material + lit-window emissive mask), side walls, gable verges + roof slopes, cornice, awning */
export const buildHouses = (root: THREE.Object3D, houses: HouseSpec[], b: Batch, skip: (s: HouseSpec) => boolean): Lit[] => {
  const lits: Lit[] = [];
  const roofM = (c: string) => hm("lmRoofC" + c, { color: c });
  const sideM = (c: string) => hm("lmSide" + c, { color: new THREE.Color(c).multiplyScalar(0.94) });
  const trimM = hm("lmTrim", { color: "#fff2e0" }), sillM = hm("lmSill", { color: "#efe0c8" });
  for (const s of houses) {
    if (skip(s)) continue;
    const M = houseMatrix(s), TH = s.h + s.gh, D = HOUSE_D, w = s.w;
    // front: a pentagon (gable) or a rectangle, uv over the painted canvas
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(w, 0); sh.lineTo(w, s.h); if (s.gh > 0) sh.lineTo(w / 2, TH); sh.lineTo(0, s.h); sh.lineTo(0, 0);
    const fg = new THREE.ShapeGeometry(sh); const uv = fg.attributes.uv as THREE.BufferAttribute, pos = fg.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / w, pos.getY(i) / TH);
    const mat = new THREE.MeshLambertMaterial({ map: frontTex(s), emissive: new THREE.Color("#ffffff"), emissiveMap: litTex(s), emissiveIntensity: 0 });
    // the two-tone shading (same compile as hm)
    const tt = hm("lmHouseProbe"); mat.onBeforeCompile = tt.onBeforeCompile; mat.customProgramCacheKey = tt.customProgramCacheKey;
    const fm = new THREE.Mesh(fg, mat); fm.applyMatrix4(M); fm.castShadow = true; fm.receiveShadow = true; fm.matrixAutoUpdate = false; fm.updateMatrix(); root.add(fm);
    lits.push({ mat });
    // side walls (back to the depth) + the gable roof slopes / a flat roof
    const sm = sideM(s.wall);
    b.add(quad(V(0, 0, -D), V(0, 0, 0), V(0, s.h, 0), V(0, s.h, -D)), sm, M);
    b.add(quad(V(w, 0, 0), V(w, 0, -D), V(w, s.h, -D), V(w, s.h, 0)), sm, M);
    if (s.gh > 0) {
      const rm = roofM(s.roof), o = 0.16;
      b.add(quad(V(-o, s.h - o * 0.8, 0.12), V(w / 2, TH + 0.05, 0.12), V(w / 2, TH + 0.05, -D), V(-o, s.h - o * 0.8, -D)), rm, M);
      b.add(quad(V(w / 2, TH + 0.05, 0.12), V(w + o, s.h - o * 0.8, 0.12), V(w + o, s.h - o * 0.8, -D), V(w / 2, TH + 0.05, -D)), rm, M);
      // the verge boards: chunky trims along both gable edges (a clean ink silhouette against the sky)
      const L = Math.hypot(w / 2 + o, s.gh + o * 0.8), a = Math.atan2(s.gh + o * 0.8, w / 2 + o);
      for (const sd of [-1, 1]) {
        const cx = sd < 0 ? (-o + w / 2) / 2 : (w + o + w / 2) / 2, cy = (s.h - o * 0.8 + TH + 0.05) / 2;
        const mm = M.clone().multiply(new THREE.Matrix4().compose(V(cx, cy + 0.03, 0.06), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, sd < 0 ? a : -a)), V(L + 0.06, 0.13, 0.2)));
        b.add(UB, rm, mm);
      }
    } else {
      const mm = M.clone().multiply(new THREE.Matrix4().compose(V(w / 2, s.h + 0.1, -D / 2 + 0.1), new THREE.Quaternion(), V(w + 0.06, 0.2, D + 0.2)));
      b.add(UB, trimM, mm);
      const pm = M.clone().multiply(new THREE.Matrix4().compose(V(w / 2, s.h + 0.42, -0.08), new THREE.Quaternion(), V(w, 0.5, 0.16)));
      b.add(UB, sideM(s.wall), pm);
      const cm = M.clone().multiply(new THREE.Matrix4().compose(V(w / 2, s.h + 0.7, -0.02), new THREE.Quaternion(), V(w + 0.14, 0.1, 0.3)));
      b.add(UB, trimM, cm);
    }
    // a little cornice ledge at the wall top + window sills (real relief: ink lines)
    b.add(UB, trimM, M.clone().multiply(new THREE.Matrix4().compose(V(w / 2, s.h + 0.02, 0.05), new THREE.Quaternion(), V(w, 0.12, 0.1))));
    for (const wd of windowsOf(s)) if (!wd.shop && wd.w !== wd.h) b.add(UB, sillM, M.clone().multiply(new THREE.Matrix4().compose(V(wd.x + wd.w / 2, wd.y - 0.05, 0.05), new THREE.Quaternion(), V(wd.w + 0.22, 0.06, 0.12))));
    // THE SHOP AWNING: wall-mounted (NO poles), sloping out, striped, a scalloped valance + closed sides
    if (s.shop && s.awn) {
      const x0 = s.w * 0.04, x1 = s.w * 0.96, yT = 2.78, yB = 2.38, out = 0.85, vh = 0.24, am = stripeMat(s.awn[0], s.awn[1]);
      const sl = quad(V(x0, yT, 0.02), V(x1, yT, 0.02), V(x1, yB, out), V(x0, yB, out), [0, 0, (x1 - x0) / 1, 0, (x1 - x0) / 1, 1, 0, 1]);
      b.add(sl, am, M); // stripe uv: u in metres along the row (the map repeats 1 / (2 STRIPE_W))
      const vg = valanceGeo(x1 - x0, vh); const vuv = vg.attributes.uv as THREE.BufferAttribute, vp = vg.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < vuv.count; i++) vuv.setXY(i, vp.getX(i), 0.5);
      b.add(vg, am, M.clone().multiply(new THREE.Matrix4().makeTranslation(x0, yB + 0.005, out + 0.002)));
      for (const xx of [x0, x1]) b.add(tri(V(xx, yT, 0.02), V(xx, yB, 0.02), V(xx, yB, out)), am, M);
      // a slim wall batten the awning hangs from
      b.add(UB, hm("lmBatten", { color: "#5a3a2a" }), M.clone().multiply(new THREE.Matrix4().compose(V((x0 + x1) / 2, yT + 0.04, 0.04), new THREE.Quaternion(), V(x1 - x0 + 0.06, 0.09, 0.08))));
    }
  }
  return lits;
};

// ---------------------------------------------------------------- round planters + round trees
/** a lumpy sphere (round bush / canopy) */
const lumpGeo = (r: number, seed: number, amp = 0.1) => {
  const g = new THREE.IcosahedronGeometry(r, 3), p = g.attributes.position as THREE.BufferAttribute, rr = rng(seed);
  const ph = [rr() * 6, rr() * 6, rr() * 6];
  for (let i = 0; i < p.count; i++) {
    const v = V(p.getX(i), p.getY(i), p.getZ(i)), n = v.clone().normalize();
    const k = 1 + amp * (Math.sin(n.x * 4 + ph[0]) * Math.sin(n.y * 4 + ph[1]) * Math.sin(n.z * 4 + ph[2]));
    v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return g;
};
export const buildPlants = (b: Batch, spots: { x: number; z: number; kind: "pot" | "tree"; seed: number }[]) => {
  const pot = hm("lmPot", { color: "#d8764a" }), potRim = hm("lmPotRim", { color: "#e8946a" }), soil = hm("lmSoil", { color: "#5a3a2a" });
  const leaf = [hm("lmLeafA", { color: P.tree }), hm("lmLeafB", { color: "#6ac060" }), hm("lmLeafC", { color: "#4a9a5a" })];
  const bark = hm("lmBark", { color: "#8a5a3a" });
  const bloomM = ["#ff5a7a", "#ffd23a", "#ffffff", "#ff8a3a"].map((c) => hm("lmBloom" + c, { color: c }));
  for (const s of spots) {
    const r = rng(s.seed);
    if (s.kind === "pot") {
      b.add(new THREE.CylinderGeometry(0.4, 0.3, 0.5, 20), pot, new THREE.Matrix4().makeTranslation(s.x, 0.25, s.z));
      b.add(new THREE.TorusGeometry(0.39, 0.05, 8, 24).rotateX(Math.PI / 2), potRim, new THREE.Matrix4().makeTranslation(s.x, 0.5, s.z));
      b.add(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 20), soil, new THREE.Matrix4().makeTranslation(s.x, 0.48, s.z));
      b.add(lumpGeo(0.42, s.seed), leaf[s.seed % 3], new THREE.Matrix4().makeTranslation(s.x, 0.82, s.z));
      for (let k = 0; k < 7; k++) {
        const a = r() * TAU, e = 0.2 + r() * 0.9, n = V(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
        b.add(new THREE.SphereGeometry(0.075, 10, 8), bloomM[(k + s.seed) % 4], new THREE.Matrix4().makeTranslation(s.x + n.x * 0.42, 0.82 + n.y * 0.42, s.z + n.z * 0.42));
      }
    } else {
      b.add(new THREE.CylinderGeometry(0.5, 0.42, 0.45, 20), pot, new THREE.Matrix4().makeTranslation(s.x, 0.225, s.z));
      b.add(new THREE.CylinderGeometry(0.11, 0.16, 2.4, 10), bark, new THREE.Matrix4().makeTranslation(s.x, 1.5, s.z));
      b.add(lumpGeo(1.05, s.seed, 0.12), leaf[s.seed % 3], new THREE.Matrix4().makeTranslation(s.x, 3.25, s.z));
      b.add(lumpGeo(0.65, s.seed + 3, 0.12), leaf[(s.seed + 1) % 3], new THREE.Matrix4().makeTranslation(s.x + 0.55 * (r() - 0.5), 4.05, s.z + 0.3 * (r() - 0.5)));
    }
  }
};

// ---------------------------------------------------------------- the warm cobbles
export const cobbleTex = () => ctex("lmCobbles2", 1024, 1024, (g, r) => {
  g.fillStyle = "#8a6656"; g.fillRect(0, 0, 1024, 1024);
  const rows = 10, cols = 9, ch = 1024 / rows, cw = 1024 / cols;
  for (let row = 0; row < rows; row++) for (let i = -1; i <= cols; i++) {
    const x = i * cw + (row % 2) * cw * 0.5 + (r() - 0.5) * 8, y = row * ch + (r() - 0.5) * 6;
    const base = new THREE.Color([P.cobbleA, P.cobbleB, "#d0b090", "#c09a80", "#b8a088"][Math.floor(r() * 5)]);
    const rx = cw * (0.42 + r() * 0.05), ry = ch * (0.4 + r() * 0.05);
    for (const dx of [-1024, 0, 1024]) for (const dy of [-1024, 0, 1024]) {
      const cx = x + cw / 2 + dx, cy = y + ch / 2 + dy;
      if (cx < -cw || cx > 1024 + cw || cy < -ch || cy > 1024 + ch) continue;
      g.fillStyle = "#" + base.clone().multiplyScalar(0.8).getHexString(); g.beginPath(); g.ellipse(cx + 2, cy + 3, rx, ry, 0, 0, TAU); g.fill();
      g.fillStyle = "#" + base.getHexString(); g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill();
      const hi = g.createRadialGradient(cx - rx * 0.3, cy - ry * 0.35, 0, cx - rx * 0.3, cy - ry * 0.35, rx * 0.8);
      hi.addColorStop(0, "rgba(255,240,210,0.42)"); hi.addColorStop(1, "rgba(255,240,210,0)");
      g.fillStyle = hi; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill();
      g.strokeStyle = "rgba(60,36,36,0.35)"; g.lineWidth = 2; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.stroke();
    }
  }
});

// ---------------------------------------------------------------- the painted far square (golden / dusk); the sky fades OUT at the top
/** u 0..1 across, v 0..1 up; base = the ground line. sun = (u, v) of the disc (kept clear: the roofs dip under it). */
export const farTex = (key: string, sunU: number, sunV: number, dk: boolean, W = 2048, H = 1024) => ctex(key, W, H, (g, r) => {
  const Y = (v: number) => (1 - v) * H, X = (u: number) => u * W;
  // the sky: a warm (golden) / pink-violet (dusk) horizon glow fading to transparent so world's dome shows above
  const sky = g.createLinearGradient(0, Y(0), 0, Y(0.62));
  if (!dk) { sky.addColorStop(0, "rgba(255,176,90,1)"); sky.addColorStop(0.35, "rgba(255,196,130,0.85)"); sky.addColorStop(1, "rgba(255,200,160,0)"); }
  else { sky.addColorStop(0, "rgba(255,160,150,1)"); sky.addColorStop(0.4, "rgba(200,160,220,0.75)"); sky.addColorStop(1, "rgba(150,160,230,0)"); }
  g.fillStyle = sky; g.fillRect(0, Y(0.62), W, Y(0) - Y(0.62));
  // soft painted clouds (warm streaks)
  for (let i = 0; i < 6; i++) {
    const cx = X(r()), cy = Y(0.3 + r() * 0.22), w = X(0.08 + r() * 0.12), h = w * 0.12;
    if (Math.abs(cx - X(sunU)) < X(0.08) && Math.abs(cy - Y(sunV)) < Y(0) * 0.12) continue;
    g.fillStyle = dk ? "rgba(255,190,200,0.35)" : "rgba(255,230,190,0.45)"; g.beginPath(); g.ellipse(cx, cy, w, h, 0, 0, TAU); g.fill();
  }
  // the far low roofs round the little square (hazy, aerial-perspective tones; a dip under the sun)
  const far = dk ? ["#a898d0", "#b4a2d4", "#9c90c8"] : ["#f0b890", "#f4c4a0", "#e8a888"];
  const near = dk ? ["#8a82c0", "#968cc6", "#8078b8"] : ["#e8a07a", "#f0b088", "#dc9474"];
  const row = (pal: string[], hMin: number, hMax: number, lit: boolean, seed: number) => {
    const rr = rng(seed);
    let u = -0.02;
    while (u < 1.02) {
      const w = 0.035 + rr() * 0.04, du = Math.abs(u + w / 2 - sunU);
      let h = hMin + rr() * (hMax - hMin);
      if (du < 0.07) h = Math.min(h, sunV - 0.1); // keep the disc clear
      const x0 = X(u), x1 = X(u + w), y = Y(h);
      g.fillStyle = pal[Math.floor(rr() * pal.length)]; g.fillRect(x0, y, x1 - x0 + 1, Y(0) - y);
      // a pitched roof (gable) on some
      if (rr() < 0.6) { g.beginPath(); g.moveTo(x0 - 2, y); g.lineTo((x0 + x1) / 2, y - (x1 - x0) * 0.4); g.lineTo(x1 + 2, y); g.closePath(); g.fillStyle = dk ? "#6e62a0" : "#d0805e"; g.fill(); }
      // tiny windows (lit warm at dusk)
      for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) {
        const wx = x0 + (x1 - x0) * (0.2 + 0.3 * k), wy = y + (Y(0) - y) * (0.2 + 0.35 * j);
        if (wy > Y(0.02)) continue;
        g.fillStyle = lit && rr() < 0.65 ? "#ffd88a" : dk ? "rgba(70,60,120,0.6)" : "rgba(150,110,120,0.45)"; g.fillRect(wx, wy, (x1 - x0) * 0.12, (Y(0) - y) * 0.14);
      }
      u += w;
    }
  };
  row(far, 0.12, 0.2, dk, 3);
  // round trees on the square
  for (let i = 0; i < 9; i++) {
    const u = r(), du = Math.abs(u - sunU); if (du < 0.08) continue;
    const cx = X(u), rr2 = X(0.018 + r() * 0.014), cy = Y(0.06) - rr2;
    g.fillStyle = dk ? "#4a6a7a" : "#8aa860"; g.beginPath(); g.arc(cx, cy, rr2, 0, TAU); g.fill();
    g.fillStyle = dk ? "rgba(140,160,220,0.25)" : "rgba(255,220,150,0.35)"; g.beginPath(); g.arc(cx - rr2 * 0.3, cy - rr2 * 0.3, rr2 * 0.55, 0, TAU); g.fill();
  }
  row(near, 0.05, 0.11, dk, 9);
  // the square's paving + a warm haze band over the ground line
  const pv = g.createLinearGradient(0, Y(0.03), 0, H); pv.addColorStop(0, dk ? "#9a8ab8" : "#e0b090"); pv.addColorStop(1, dk ? "#8a7aa8" : "#d0a080");
  g.fillStyle = pv; g.fillRect(0, Y(0.03), W, H - Y(0.03));
  const hz = g.createLinearGradient(0, Y(0.25), 0, H); hz.addColorStop(0, "rgba(255,255,255,0)"); hz.addColorStop(0.7, dk ? "rgba(200,170,230,0.35)" : "rgba(255,215,160,0.45)"); hz.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = hz; g.fillRect(0, Y(0.25), W, H - Y(0.25));
});
/** THE SUN DISC (a crisp painted disc: hot cream core, a warm rim, a soft inner glow; transparent outside) */
export const sunTex = () => ctex("lmSunDisc", 512, 512, (g) => {
  const c = 256, R = 150;
  const halo = g.createRadialGradient(c, c, R * 0.9, c, c, 256); halo.addColorStop(0, "rgba(255,220,140,0.55)"); halo.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = halo; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb040"; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  const core = g.createRadialGradient(c - 20, c - 20, 0, c, c, R * 0.94); core.addColorStop(0, "#fffff0"); core.addColorStop(0.6, "#fff2b0"); core.addColorStop(1, "#ffd060");
  g.fillStyle = core; g.beginPath(); g.arc(c, c, R * 0.9, 0, TAU); g.fill();
});
export { MK_X0, MK_X1 };
