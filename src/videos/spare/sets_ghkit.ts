// OWNER: agent a (sets). "Ghost Colours" ROOM KIT shared by sets_eye / sets_den / sets_studio: painted canvas textures (plaster, wood boards,
// wainscot panels, wallpaper, rugs), the closed ROOM SHELL (floor, four walls with a wainscot + dado rail + skirting, a COVED ceiling that
// curves down into the walls: never a flat band that reads as a hole) and small helpers. Every surface uses the place's own imat light rig
// (sets_kit lset / imat: soft point lamps + the low sun through a window aperture, room AO = blue-violet shade in the corners).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { Bat, TRS, LSet, imat, flat, shapeWall, rectPts } from "./sets_kit";

export const TAU = Math.PI * 2;
export const INK = "#241726";
type G = CanvasRenderingContext2D;
const rgba = (h: string, a: number) => { const c = new THREE.Color(h); return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`; };
/** soft seamless blots (wrapped) */
const blots = (g: G, W: number, H: number, r: () => number, n: number, cols: string[], a0: number, a1: number, r0: number, r1: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, s = r0 + (r1 - r0) * r(), c = cols[Math.floor(r() * cols.length)], a = a0 + (a1 - a0) * r();
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
      const cx = x + dx, cy = y + dy;
      if (cx + s < 0 || cx - s > W || cy + s < 0 || cy - s > H) continue;
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, s); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0));
      g.fillStyle = gr; g.fillRect(cx - s, cy - s, 2 * s, 2 * s);
    }
  }
};
/** warm painted PLASTER (soft mottling only: calm at phone size, 1 tile = 1.6 m) */
export const plasterTex = (key: string, base: string, dk: string, lt: string) => ctex("ghPl" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 36, [dk, lt], 0.06, 0.14, 60, 160);
  blots(g, 512, 512, r, 60, [dk, lt], 0.03, 0.06, 14, 40);
});
/** WOOD BOARDS (along v): planks 0.16 m wide per 1 m tile = 6 boards, staggered butt joints, soft grain (1 tile = 1 m) */
export const boardsTex = (key: string, base: string, dk: string, lt: string) => ctex("ghBd" + key, 1024, 1024, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  g.translate(1024, 0); g.rotate(Math.PI / 2);   // the boards run along v (= along -z on a flat(): toward the camera)
  const n = 6, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const y = i * h, sh = (r() - 0.5) * 0.14;
    g.fillStyle = rgba(sh > 0 ? lt : dk, Math.abs(sh) * 3); g.fillRect(0, y, 1024, h);
    for (let k = 0; k < 14; k++) { g.strokeStyle = rgba(r() < 0.5 ? dk : lt, 0.1 + 0.12 * r()); g.lineWidth = 2 + 3 * r(); const yy = y + 10 + (h - 20) * r(); g.beginPath(); g.moveTo(0, yy); for (let x = 0; x <= 1024; x += 64) g.lineTo(x, yy + 4 * Math.sin(x / 90 + k)); g.stroke(); }
    g.fillStyle = rgba(dk, 0.75); g.fillRect(0, y, 1024, 4);
    const j = (i % 2 ? 0.3 : 0.8) * 1024 + (r() - 0.5) * 120; g.fillRect(j, y, 4, h);
  }
});
/** WAINSCOT panels (1 tile = 0.8 m wide x the wainscot height): framed raised panels */
export const wainTex = (key: string, base: string, dk: string, lt: string) => ctex("ghWn" + key, 512, 512, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  g.lineWidth = 14; g.strokeStyle = rgba(lt, 0.45); g.strokeRect(46, 60, 420, 392);
  g.lineWidth = 10; g.strokeStyle = rgba(dk, 0.5); g.strokeRect(58, 72, 420, 392);
  g.fillStyle = rgba(lt, 0.12); g.fillRect(64, 78, 384, 356);
});
/** a round / oval RUG: concentric rings + a ring of dots + a scalloped border (transparent outside) */
export const rugTex = (key: string, rings: [number, string][], dots: [number, string, number] | null) => ctex("ghRug" + key, 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024);
  for (const [rr, c] of rings) { g.fillStyle = c; g.beginPath(); g.arc(512, 512, rr, 0, TAU); g.fill(); }
  if (dots) { const [rr, c, n] = dots; g.fillStyle = c; for (let k = 0; k < n; k++) { const a = (k / n) * TAU; g.beginPath(); g.arc(512 + Math.cos(a) * rr, 512 + Math.sin(a) * rr, 15, 0, TAU); g.fill(); } }
});
/** a rectangular RUG: border + field + a soft medallion pattern */
export const rugRectTex = (key: string, field: string, border: string, acc: string, acc2: string) => ctex("ghRugR" + key, 1024, 640, (g) => {
  g.fillStyle = border; g.fillRect(0, 0, 1024, 640);
  g.fillStyle = acc; g.fillRect(30, 30, 964, 580);
  g.fillStyle = field; g.fillRect(52, 52, 920, 536);
  g.strokeStyle = acc2; g.lineWidth = 10; g.strokeRect(84, 84, 856, 472);
  g.fillStyle = acc; g.beginPath(); g.ellipse(512, 320, 190, 120, 0, 0, TAU); g.fill();
  g.fillStyle = field; g.beginPath(); g.ellipse(512, 320, 150, 90, 0, 0, TAU); g.fill();
  g.fillStyle = acc2; g.beginPath(); g.ellipse(512, 320, 70, 42, 0, 0, TAU); g.fill();
  g.fillStyle = acc; for (const [x, y] of [[180, 160], [844, 160], [180, 480], [844, 480]]) { g.beginPath(); g.moveTo(x, y - 50); g.lineTo(x + 38, y); g.lineTo(x, y + 50); g.lineTo(x - 38, y); g.closePath(); g.fill(); }
  g.fillStyle = "#fff2d8"; for (let x = 60; x < 980; x += 40) for (const y of [14, 626]) { g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); }
});

/** a plane w x h whose uv runs in METRES (so a material's rep = tiles per metre) */
export const pm = (w: number, h: number) => { const g = new THREE.PlaneGeometry(w, h), uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * h); return g; };
export type RoomDef = {
  x0: number; x1: number; back: number; front: number; ceil: number; cove: number; wainH: number;
  /** holes in the BACK wall: (u, v) outlines (u = x, v = y), ccw */
  backHoles?: THREE.Vector2[][];
};
export type RoomMats = { floor: THREE.Material; wall: THREE.Material; wain: THREE.Material; ceil: THREE.Material; trim: THREE.Material; skirt: THREE.Material };
/** the CLOSED room shell into b (local coords): floor, four walls (plaster above a wainscot + a dado rail + skirting; the back wall may
 *  have holes and is plaster down to the floor where a hole cuts the wainscot line), a COVED ceiling (a quarter-round cove of radius
 *  `cove` into every wall, a flat field in the middle) */
export const roomShell = (b: Bat, M: RoomMats, R: RoomDef, trimCol = "#a8683c", skirtCol = "#5a3424") => {
  const { x0, x1, back, front, ceil, cove, wainH } = R, top = ceil - cove;
  b.add(flat(x0, back, x1, front, 0), M.floor);
  // the back wall (plaster; with holes) + its wainscot strips outside the holes' x range
  const hx = (R.backHoles ?? []).flat();
  const hxa = hx.length ? Math.min(...hx.map((p) => p.x)) : 0, hxb = hx.length ? Math.max(...hx.map((p) => p.x)) : 0, hya = hx.length ? Math.min(...hx.map((p) => p.y)) : 99;
  const holeLow = hya < wainH + 0.1;
  b.add(shapeWall(rectPts(x0, x1, holeLow ? 0 : wainH, top), R.backHoles ?? [], (u, v) => new THREE.Vector3(u, v, back)), M.wall);
  const wz = (xa: number, xb: number) => { if (xb - xa > 0.01) b.add(pm(xb - xa, wainH), M.wain, TRS((xa + xb) / 2, wainH / 2, back + 0.004)); };
  if (holeLow) { wz(x0, hxa - 0.3); wz(hxb + 0.3, x1); } else wz(x0, x1);
  // side + front walls: plaster above the wainscot
  const side = (x: number, ry: number) => {
    b.add(pm(front - back, top - wainH), M.wall, TRS(x, (wainH + top) / 2, (back + front) / 2, ry));
    b.add(pm(front - back, wainH), M.wain, TRS(x, wainH / 2, (back + front) / 2, ry));
  };
  side(x0, Math.PI / 2); side(x1, -Math.PI / 2);
  b.add(pm(x1 - x0, top - wainH), M.wall, TRS((x0 + x1) / 2, (wainH + top) / 2, front, Math.PI));
  b.add(pm(x1 - x0, wainH), M.wain, TRS((x0 + x1) / 2, wainH / 2, front, Math.PI));
  // the dado rail + skirting round all four walls (the back wall's rail stops at the holes)
  const rails = (y0: number, y1: number, d: number, mat: THREE.Material, col: string) => {
    const segs: [number, number][] = holeLow ? [[x0, hxa - 0.3], [hxb + 0.3, x1]] : [[x0, x1]];
    for (const [a, c] of segs) if (c - a > 0.01) b.box(mat, a, y0, back, c, y1, back + d, col);
    b.box(mat, x0, y0, back, x0 + d, y1, front, col); b.box(mat, x1 - d, y0, back, x1, y1, front, col); b.box(mat, x0, y0, front - d, x1, y1, front, col);
  };
  rails(wainH - 0.02, wainH + 0.045, 0.035, M.trim, trimCol);
  rails(0, 0.11, 0.028, M.skirt, skirtCol);
  // the COVED ceiling: one grid; y = ceil - cove + sqrt(cove^2 - (cove - d)^2) within `cove` of a wall (d = distance to the nearest wall)
  const nx = 72, nz = 96, pos: number[] = [], uvs: number[] = [], idx: number[] = [];
  const xs: number[] = [], zs: number[] = [];
  const axis = (a: number, c: number, n: number, out: number[]) => { for (let i = 0; i <= n; i++) { const u = i / n, e = 0.5 - 0.5 * Math.cos(Math.PI * u); out.push(a + (c - a) * (0.55 * u + 0.45 * e)); } };
  axis(x0, x1, nx, xs); axis(back, front, nz, zs);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = xs[i], z = zs[j], d = Math.min(x - x0, x1 - x, z - back, front - z);
    let y = ceil;
    if (d < cove) { const q = cove - d; y = top + Math.sqrt(Math.max(0, cove * cove - q * q)); }
    pos.push(x, y, z); uvs.push(x, z);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, c = a + 1, d = a + nx + 1, e = d + 1; idx.push(a, d, c, c, d, e); }
  const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); cg.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  cg.setIndex(idx); cg.computeVertexNormals();
  b.add(cg, M.ceil);
};
/** a cached-per-rig imat helper: plain coloured / mapped / emissive materials on one LSet */
export const mats = (S: LSet) => {
  const C = new Map<string, THREE.ShaderMaterial>();
  const get = (k: string, mk: () => THREE.ShaderMaterial) => { let m = C.get(k); if (!m) { m = mk(); C.set(k, m); } return m; };
  return {
    /** a vertex-coloured plain surface (spec 0 = matte) */
    plain: (spec = 0, specK = 0.2, rim = 0.04) => get(`p${spec}_${specK}_${rim}`, () => imat(S, spec ? { spec, specK, rim } : { rim })),
    /** a mapped surface, rep = tiles per metre */
    map: (key: string, t: THREE.Texture, rep: [number, number], spec = 0, specK = 0.2, rim = 0.04, cut = false) => get("m" + key, () => imat(S, { map: t, rep, rim, cut, ...(spec ? { spec, specK } : {}) })),
    /** a self-lit (emissive) surface: colour x em (set uEm per frame for a dimmer) */
    glow: (key: string, em: [number, number, number]) => get("g" + key, () => imat(S, { em, col: "#000000" })),
  };
};
export const wrap = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; };
