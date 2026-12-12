// OWNER: agent b (interior). CHUNKY EXTRUDED 3D LETTERS from a real font: the glyph is drawn on a canvas (heavy font + a round-joined
// stroke = soft, bubbly, chunky), traced with marching squares on its anti-aliased alpha (sub-pixel contours), simplified, split into
// outlines + holes, and extruded with a rounded bevel (THREE.ExtrudeGeometry). Unit: CAP HEIGHT = 1, baseline y = 0, centred on x = 0,
// the front face at z = +depth/2 (+ bevel). Cached per glyph.
import * as THREE from "three";

const FONT = "900 200px 'Inter Display', 'Inter', 'DejaVu Sans', sans-serif";
const CW = 300, CH = 300, BASE = 250, STROKE = 14; // (QA-B B6) a thinner round stroke: the gaps of E / S stay open
type P2 = [number, number];

const trace = (a: Float32Array, W: number, H: number): P2[][] => {
  const v = (i: number, j: number) => (i < 0 || j < 0 || i >= W || j >= H ? 0 : a[j * W + i]);
  const pt = new Map<number, P2>();
  const hId = (i: number, j: number) => 2 * (j * (W + 1) + i), vId = (i: number, j: number) => 2 * (j * (W + 1) + i) + 1;
  const hP = (i: number, j: number): number => { const id = hId(i, j); if (!pt.has(id)) { const A = v(i, j), B = v(i + 1, j); pt.set(id, [i + (0.5 - A) / (B - A), j]); } return id; };
  const vP = (i: number, j: number): number => { const id = vId(i, j); if (!pt.has(id)) { const A = v(i, j), B = v(i, j + 1); pt.set(id, [i, j + (0.5 - A) / (B - A)]); } return id; };
  const adj = new Map<number, number[]>();
  const seg = (p: number, q: number) => { (adj.get(p) ?? adj.set(p, []).get(p)!).push(q); (adj.get(q) ?? adj.set(q, []).get(q)!).push(p); };
  for (let j = -1; j < H; j++) for (let i = -1; i < W; i++) {
    const tl = v(i, j) > 0.5 ? 8 : 0, tr = v(i + 1, j) > 0.5 ? 4 : 0, br = v(i + 1, j + 1) > 0.5 ? 2 : 0, bl = v(i, j + 1) > 0.5 ? 1 : 0, c = tl | tr | br | bl;
    if (c === 0 || c === 15) continue;
    const T = () => hP(i, j), B = () => hP(i, j + 1), L = () => vP(i, j), R = () => vP(i + 1, j);
    const ctr = (v(i, j) + v(i + 1, j) + v(i + 1, j + 1) + v(i, j + 1)) / 4 > 0.5;
    switch (c) {
      case 1: case 14: seg(L(), B()); break;
      case 2: case 13: seg(B(), R()); break;
      case 3: case 12: seg(L(), R()); break;
      case 4: case 11: seg(T(), R()); break;
      case 6: case 9: seg(T(), B()); break;
      case 7: case 8: seg(L(), T()); break;
      case 5: if (ctr) { seg(L(), T()); seg(B(), R()); } else { seg(L(), B()); seg(T(), R()); } break;
      case 10: if (ctr) { seg(L(), B()); seg(T(), R()); } else { seg(L(), T()); seg(B(), R()); } break;
    }
  }
  const used = new Set<number>(), loops: P2[][] = [];
  for (const s of adj.keys()) {
    if (used.has(s)) continue;
    const loop: P2[] = []; let prev = -1, cur = s;
    while (!used.has(cur)) {
      used.add(cur); loop.push(pt.get(cur)!);
      const n = adj.get(cur)!.find((x) => x !== prev && !used.has(x)) ?? -1;
      if (n < 0) break;
      prev = cur; cur = n;
    }
    if (loop.length > 8) loops.push(loop);
  }
  return loops;
};
/** Ramer-Douglas-Peucker on a closed loop */
const rdp = (P: P2[], eps: number): P2[] => {
  const rec = (a: number, b: number, out: P2[]) => {
    let md = 0, mi = -1;
    const [ax, ay] = P[a], [bx, by] = P[b], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((P[i][0] - ax) * dy - (P[i][1] - ay) * dx) / L; if (d > md) { md = d; mi = i; } }
    if (md > eps && mi > 0) { rec(a, mi, out); rec(mi, b, out); } else out.push(P[a]);
  };
  const out: P2[] = [], h = Math.floor(P.length / 2);
  rec(0, h, out); rec(h, P.length - 1, out);
  return out;
};
const area = (P: P2[]) => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const inside = (p: P2, P: P2[]) => {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < ((P[j][0] - P[i][0]) * (p[1] - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
  return c;
};

const SHAPES = new Map<string, THREE.Shape[]>();
const MASKS = new Map<string, { a: Float32Array; cap: number; bottom: number; cx: number }>();
/** the glyph's outline shapes (unit: cap height 1, baseline 0, centred on x) */
export const glyphShapes = (ch: string): THREE.Shape[] => {
  let S = SHAPES.get(ch);
  if (S) return S;
  const cv = document.createElement("canvas"); cv.width = CW; cv.height = CH;
  const g = cv.getContext("2d")!;
  g.font = FONT; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const ST = ch === "E" || ch === "S" ? 2 : STROKE; // the E / S arm gaps are narrow: almost no stroke
  g.lineJoin = "round"; g.lineWidth = ST; g.strokeStyle = "#000"; g.fillStyle = "#000";
  if (ch === "E") {
    // (QA-B B6) a hand-built chunky E: the font's E arms closed up into a slab; wide gaps between the arms
    const R = (x: number, y: number, w: number, h: number) => { g.beginPath(); g.roundRect(x, y, w, h, 9); g.fill(); g.stroke(); };
    R(96, 104, 46, 146); R(96, 104, 112, 38); R(96, 158, 98, 36); R(96, 212, 116, 38);
  } else { g.fillText(ch, CW / 2, BASE); g.strokeText(ch, CW / 2, BASE); }
  const d = g.getImageData(0, 0, CW, CH).data, a = new Float32Array(CW * CH);
  let top = CH;
  for (let i = 0; i < CW * CH; i++) { a[i] = d[i * 4 + 3] / 255; if (a[i] > 0.5) top = Math.min(top, Math.floor(i / CW)); }
  const cap = BASE + ST / 2 - top; // the outline's height above its (stroked) bottom
  const bottom = BASE + ST / 2;
  const loops = trace(a, CW, CH).map((L) => rdp(L, 0.45).map(([x, y]) => [(x - CW / 2) / cap, (bottom - y) / cap] as P2)).filter((L) => L.length >= 3);
  // (QA-B B6) outer vs hole by NESTING depth (the traced loops' winding is not consistent: counters of O / B / D / A / E were filled)
  const depthOf = (L: P2[]) => loops.reduce((n, M) => (M !== L && Math.abs(area(M)) > Math.abs(area(L)) && inside(L[0], M) ? n + 1 : n), 0);
  const outers = loops.filter((L) => depthOf(L) % 2 === 0), holes = loops.filter((L) => depthOf(L) % 2 === 1);
  let x0 = 1e9, x1 = -1e9;
  for (const L of outers) for (const [x] of L) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
  const cx = (x0 + x1) / 2, v2 = (L: P2[]) => L.map(([x, y]) => new THREE.Vector2(x - cx, y));
  S = outers.map((O) => {
    const sh = new THREE.Shape(v2(O));
    for (const Hh of holes) if (inside(Hh[0], O)) sh.holes.push(new THREE.Path(v2(Hh)));
    return sh;
  });
  MASKS.set(ch, { a, cap, bottom, cx });
  SHAPES.set(ch, S); return S;
};
/** the glyph's width (unit: cap height 1) */
export const glyphWidth = (ch: string) => { let x0 = 1e9, x1 = -1e9; for (const s of glyphShapes(ch)) for (const p of s.getPoints()) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); } return x1 - x0; };
const GEOS = new Map<string, THREE.BufferGeometry>();
/** the extruded glyph (unit cap height; depth along z, centred on z = 0) */
export const glyphGeo = (ch: string, depth = 0.26, bevel = 0.07) => {
  const k = ch + depth + bevel;
  let G = GEOS.get(k);
  if (G) return G;
  G = new THREE.ExtrudeGeometry(glyphShapes(ch), { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelOffset: -bevel * 0.8, bevelSegments: 3, curveSegments: 4 });
  G.translate(0, 0, -depth / 2); G.computeVertexNormals();
  GEOS.set(k, G); return G;
};
/** where to stick the googly eyes + the smile on solid paint (unit coords: eye centres cx +- sp at cy, the mouth at (cx, cy - 0.15)) */
const FACES = new Map<string, { cx: number; cy: number; sp: number }>();
export const glyphFace = (ch: string) => {
  let F = FACES.get(ch);
  if (F) return F;
  glyphShapes(ch);
  const M = MASKS.get(ch)!;
  const solid = (x: number, y: number) => { const X = Math.round(CW / 2 + (x + M.cx) * M.cap), Y = Math.round(M.bottom - y * M.cap); return X >= 0 && Y >= 0 && X < CW && Y < CH && M.a[Y * CW + X] > 0.5 ? 1 : 0; };
  const disc = (x: number, y: number, r: number) => { let n = 0, k = 0; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; n += solid(x + r * Math.cos(a), y + r * Math.sin(a)); k++; } n += solid(x, y) * 2; return n / (k + 2); };
  let best = -1e9; F = { cx: 0, cy: 0.62, sp: 0.16 };
  for (const sp of [0.2, 0.17, 0.14]) for (let cy = 0.4; cy <= 0.9; cy += 0.02) for (let cx = -0.35; cx <= 0.35; cx += 0.025) {
    const e = disc(cx - sp, cy, 0.075) + disc(cx + sp, cy, 0.075), m = disc(cx, cy - 0.15, 0.05);
    const sc = 2 * e + m - 0.4 * Math.abs(cx) + 0.4 * cy + 0.6 * sp;
    if (sc > best) { best = sc; F = { cx, cy, sp }; }
  }
  FACES.set(ch, F); return F;
};
