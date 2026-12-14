// OWNER: agent b (interior / props). The PROP MESHES + canvases of "Own Grey" (props.ts holds the contracts + the Props class):
//   chipCardTex   a cream paint-chip card: a big square swatch (PURE BLACK / the fuzzy eigengrau GREY with a faint grain) over a label
//                 band "BLACK" / "GREY" in chunky ink caps (spelled exactly), a punched hang hole, an ink border.
//   tagTex        a cream luggage-style tag with ink caps ("SHIRT" / "IN SUN", "TOTAL" / "DARKNESS"), a reinforced hole + string knot.
//   stand()       THE PAINT-CHIP STAND: a wooden base + post, a pegboard head, a header with a little fan of colour chips (no words),
//                 a chrome J-hook under the board (the tee's hook).
//   teeGroup()    THE BLACK TEE on its wooden hanger: an extruded puffy tee (near-zero albedo, a tight warm sheen, charcoal seams +
//                 folds so its shape reads), the hanger bar + a chrome hook whose TOP is the group's origin (= shirtAt().P).
//   lidsChip()    the BLACK chip card on a thin wooden stick (the eyelid view).
// Black things use a NO-LIFT material (twoTone liftK 0, fog off): they stay TRUE BLACK in every look (THE TWIST'S COLOUR RULE).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { EG_PAL } from "./story";
import { Batch, cylY, sph, boxG, rod3, sweep } from "./body_mat";
import { rbox } from "./body_kit";

export const INK = EG_PAL.ink;
export const FONT = "'Arial Black', 'Inter Display', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };
const hs = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
export const rrect = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
/** one line of chunky ink caps centred at (x, y), fitted to maxW (condensed, never clipped) */
export const caps = (g: G, s: string, x: number, y: number, size: number, maxW: number, fill = INK, spacing = 0.04) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillStyle = fill;
  const ws = s.split("").map((c) => g.measureText(c).width), sp = size * spacing, W = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  const k = Math.min(1, maxW / W); g.translate(x - (W * k) / 2, y + size * 0.36); g.scale(k, 1);
  let cx = 0; s.split("").forEach((c, i) => { g.fillText(c, cx, 0); cx += ws[i] + sp; });
  g.restore();
};

// ---------------- materials ----------------
const MM = new Map<string, THREE.MeshPhongMaterial>();
/** a painted card / textured part: a faint self-glow so the paper + text read in the dim looks; liftK 0 so black print stays black */
export const cardMat = (map: THREE.Texture, glow = 0.22, side: THREE.Side = THREE.FrontSide) => {
  const key = map.uuid + glow + side; let m = MM.get(key);
  if (!m) {
    m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map, specular: new THREE.Color(0.05, 0.05, 0.05), shininess: 12, emissive: new THREE.Color(glow, glow, glow), emissiveMap: map, side, fog: false }), 0);
    MM.set(key, m);
  }
  return m;
};
/** TRUE BLACK cloth / paint: near-zero albedo, a tight sheen colour, no shade lift, no fog */
export const blackMat = (map: THREE.Texture | null, sheen: string, shin = 18) => {
  const key = "blk" + (map ? map.uuid : "") + sheen + shin; let m = MM.get(key);
  if (!m) {
    m = twoTone(new THREE.MeshPhongMaterial({ color: map ? "#ffffff" : EG_PAL.shirt, map, specular: new THREE.Color(sheen), shininess: shin, fog: false }), 0);
    MM.set(key, m);
  }
  return m;
};

// ---------------- canvases ----------------
export const CARD_PX = { w: 600, h: 654 };
/** the paint-chip card (m): the swatch square (sw) + a thin margin on one side + the label band on the other */
export const CARD = { w: 0.27, h: 0.294, sw: 0.2, m: 0.012 };
/** the swatch centre's offset from the card centre (m, +y up) when the label band is BELOW the swatch (negate for a label on top) */
export const CARD_SWY = CARD.h / 2 - CARD.m - CARD.sw / 2;
/** the paint-chip card: the swatch (PURE BLACK / the fuzzy eigengrau GREY) + the label band "BLACK" / "GREY" (on top or below) */
export const chipCardTex = (kind: "black" | "grey", labelTop: boolean) => clampT(ctex(`eg_chip_${kind}_${labelTop ? "t" : "b"}`, CARD_PX.w, CARD_PX.h, (g, r) => {
  const W = CARD_PX.w, H = CARD_PX.h, k = W / CARD.w; // px per metre
  g.fillStyle = EG_PAL.chipCard; rrect(g, 6, 6, W - 12, H - 12, 34); g.fill();
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,100,80,${0.04 + 0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.lineWidth = 12; g.strokeStyle = INK; rrect(g, 6, 6, W - 12, H - 12, 34); g.stroke();
  const s = CARD.sw * k, x0 = (W - s) / 2, y0 = labelTop ? H - CARD.m * k - s : CARD.m * k;
  if (kind === "black") { g.fillStyle = EG_PAL.black; g.fillRect(x0, y0, s, s); }
  else {
    // THE EIGENGRAU GREY: the lids' fuzz (soft blobs + a gentle grain), a mid charcoal
    g.fillStyle = "#9c9caa"; g.fillRect(x0, y0, s, s);
    g.save(); g.beginPath(); g.rect(x0, y0, s, s); g.clip();
    for (let i = 0; i < 26; i++) { const cx = x0 + r() * s, cy = y0 + r() * s, gr = g.createRadialGradient(cx, cy, 0, cx, cy, 40 + 60 * r()); gr.addColorStop(0, r() > 0.5 ? "rgba(176,176,192,0.2)" : "rgba(84,84,98,0.18)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x0, y0, s, s); }
    for (let i = 0; i < 2600; i++) { const v = 100 + Math.floor(80 * r()); g.fillStyle = `rgba(${v},${v},${v + 10},0.35)`; g.fillRect(x0 + r() * s, y0 + r() * s, 2, 2); }
    g.restore();
  }
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(x0, y0, s, s);
  const band = H - CARD.m * k - s, ly = labelTop ? band / 2 + 3 : y0 + s + band / 2 - 3;
  caps(g, kind === "black" ? "BLACK" : "GREY", W / 2, ly, 165, W - 56);
}));
export const TAG_PX = { w: 760, h: 500 };
/** the hole centre's distance from the tag's top edge (fraction of the tag height) */
export const TAG_HOLE = 58 / 500;
export const tagTex = (key: string, l1: string, l2: string) => clampT(ctex(`eg_tag_${key}`, TAG_PX.w, TAG_PX.h, (g, r) => {
  const W = TAG_PX.w, H = TAG_PX.h, c = 92;
  g.fillStyle = "#fff4dc";
  g.beginPath(); g.moveTo(c, 8); g.lineTo(W - c, 8); g.lineTo(W - 8, c); g.lineTo(W - 8, H - 8); g.lineTo(8, H - 8); g.lineTo(8, c); g.closePath(); g.fill();
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(150,120,80,${0.04 + 0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.lineWidth = 12; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  // the reinforced hole (top centre)
  g.beginPath(); g.arc(W / 2, 58, 30, 0, Math.PI * 2); g.fillStyle = "#f0c860"; g.fill(); g.lineWidth = 7; g.stroke();
  g.beginPath(); g.arc(W / 2, 58, 13, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  caps(g, l1, W / 2, 112 + (H - 112) * 0.27, 150, W - 70);
  caps(g, l2, W / 2, 112 + (H - 112) * 0.72, 150, W - 70);
}));
/** the stand's header: a little fan of colour chips + a paint drop (no words) */
const headerTex = () => clampT(ctex("eg_standhead", 640, 200, (g) => {
  const W = 640, H = 200;
  g.fillStyle = "#fff4dc"; rrect(g, 6, 6, W - 12, H - 12, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  const cols = ["#e8453c", "#ff9a3a", "#ffd23a", "#58c27a", "#3a8ae8", "#a86ae8"];
  cols.forEach((c, i) => {
    g.save(); g.translate(W / 2, H - 22); g.rotate(-0.75 + (i / (cols.length - 1)) * 1.5);
    g.fillStyle = c; rrect(g, -22, -150, 44, 120, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore();
  });
  g.beginPath(); g.arc(W / 2, H - 22, 16, 0, Math.PI * 2); g.fillStyle = "#c8a070"; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  for (const s of [-1, 1]) {
    g.save(); g.translate(W / 2 + s * 215, H / 2 + 6);
    g.beginPath(); g.moveTo(0, -48); g.bezierCurveTo(30, -10, 36, 14, 0, 40); g.bezierCurveTo(-36, 14, -30, -10, 0, -48); g.fillStyle = s < 0 ? "#3a8ae8" : "#e8453c"; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(-9, 6, 6, 11, -0.3, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.75)"; g.fill(); g.restore();
  }
}));
/** the pegboard: warm wood with rows of punched holes */
const pegTex = () => clampT(ctex("eg_pegboard", 512, 820, (g, r) => {
  const W = 512, H = 820;
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#e2b984"); gr.addColorStop(1, "#c99a62"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(140,90,40,${0.08 + 0.1 * r()})`; g.lineWidth = 2 + 3 * r(); g.beginPath(); const y = r() * H; g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 20 * (r() - 0.5), W * 0.7, y + 20 * (r() - 0.5), W, y + 10 * (r() - 0.5)); g.stroke(); }
  for (let y = 34; y < H; y += 46) for (let x = 34; x < W; x += 46) { g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fillStyle = "#6a4422"; g.fill(); }
  g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(0, 0, W, H);
}));
/** THE TEE's print-free face: black cloth, charcoal seams (collar rib, sleeve seams, hem stitches) + a few soft folds */
const TEE_BOX = { x0: -0.27, x1: 0.27, y0: -0.56, y1: 0.03 };
const teeTex = () => {
  const t = ctex("eg_tee", 1024, 1120, (g) => {
    const W = 1024, H = 1120, k = W / (TEE_BOX.x1 - TEE_BOX.x0);
    const X = (x: number) => (x - TEE_BOX.x0) * k, Y = (y: number) => (TEE_BOX.y1 - y) * k;
    g.fillStyle = "#060608"; g.fillRect(0, 0, W, H);
    const seam = (pts: [number, number][], w: number, col: string, dash: number[] = []) => {
      g.save(); g.setLineDash(dash); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = w; g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.stroke(); g.restore();
    };
    // collar rib (a band) + its stitch
    seam([[-0.075, -0.004], [-0.04, -0.042], [0, -0.052], [0.04, -0.042], [0.075, -0.004]], 22, "#24242c");
    seam([[-0.078, -0.022], [-0.04, -0.064], [0, -0.075], [0.04, -0.064], [0.078, -0.022]], 4, "#3a3a44", [10, 9]);
    // sleeve seams
    for (const s of [-1, 1]) seam([[s * 0.158, -0.02], [s * 0.15, -0.13]], 6, "#2a2a32");
    for (const s of [-1, 1]) seam([[s * 0.245, -0.1], [s * 0.2, -0.165]], 4, "#3a3a44", [10, 9]);
    // hem stitch
    seam([[-0.155, -0.5], [0.155, -0.5]], 4, "#3a3a44", [12, 10]);
    // soft folds (charcoal, low contrast: the tee stays black)
    seam([[-0.06, -0.2], [-0.085, -0.33], [-0.07, -0.47]], 9, "#17171c");
    seam([[0.07, -0.26], [0.095, -0.4], [0.08, -0.49]], 8, "#17171c");
    seam([[-0.13, -0.12], [-0.09, -0.16]], 7, "#17171c");
    seam([[0.13, -0.12], [0.09, -0.16]], 7, "#17171c");
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(1 / (TEE_BOX.x1 - TEE_BOX.x0), 1 / (TEE_BOX.y1 - TEE_BOX.y0)); t.offset.set(-TEE_BOX.x0 / (TEE_BOX.x1 - TEE_BOX.x0), -TEE_BOX.y0 / (TEE_BOX.y1 - TEE_BOX.y0));
  return t;
};

// ---------------- meshes ----------------
const mk = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
/** a flat card (w x h) facing +z, double-sided back (a cream back face so it never shows black from behind) */
export const cardMesh = (w: number, h: number, map: THREE.Texture, glow = 0.22, thick = 0.004) => {
  const grp = new THREE.Group();
  const front = mk(new THREE.PlaneGeometry(w, h), cardMat(map, glow), false); front.position.z = thick / 2 + 0.0005; grp.add(front);
  const B = new Batch(0.2); B.add(boxG(w * 0.985, h * 0.985, thick), "#e8dcc4"); B.build(grp, true);
  return grp;
};
/** THE PAINT-CHIP STAND (local: origin = STAND_L at the floor; the board's front face at z +0.0225 from the post line) */
export const BOARD = { w: 0.4, h: 0.68, cy: 1.37, z: -0.01, d: 0.025 };
export const stand = (hookLocal: [number, number, number]) => {
  const grp = new THREE.Group(), B = new Batch(0.22), wood = EG_PAL.stand, woodDk = "#9a6a3a";
  B.add(rbox(0.44, 0.05, 0.32, 0.018).translate(0, 0.03, 0), wood, "paint");
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(cylY(0.022, 0.012, sx * 0.18, 0.006, sz * 0.12, 10), "#3a2a2a", "rubber");
  B.add(cylY(0.05, 0.03, 0, 0.065, 0, 18), woodDk, "paint");
  B.add(rbox(0.05, BOARD.cy - BOARD.h / 2 + 0.02, 0.05, 0.012).translate(0, (BOARD.cy - BOARD.h / 2 + 0.02) / 2 + 0.05, -0.012), wood, "paint");
  // the board's wooden frame
  B.add(rbox(BOARD.w + 0.04, BOARD.h + 0.04, 0.03, 0.012).translate(0, BOARD.cy, BOARD.z - 0.008), woodDk, "paint");
  // the header post + plaque bracket
  B.add(rbox(0.04, 0.06, 0.03, 0.01).translate(0, BOARD.cy + BOARD.h / 2 + 0.04, BOARD.z - 0.008), woodDk, "paint");
  // THE J-HOOK (chrome) under the board: down from the frame, forward, up to a rounded tip
  const [hx, hy, hz] = hookLocal, bot = BOARD.cy - BOARD.h / 2 - 0.02;
  B.add(rbox(0.05, 0.02, 0.03, 0.006).translate(hx, bot + 0.004, BOARD.z - 0.004), "#b8b8c4", "chrome");
  B.add(rod3([hx, bot, BOARD.z], [hx, hy - 0.015, BOARD.z], 0.007, 10), "#d0d0dc", "chrome");
  B.add(rod3([hx, hy - 0.015, BOARD.z], [hx, hy - 0.015, hz + 0.02], 0.007, 10), "#d0d0dc", "chrome");
  B.add(sph(0.007, hx, hy - 0.015, BOARD.z, 1, 1, 1, 10), "#d0d0dc", "chrome");
  B.add(rod3([hx, hy - 0.015, hz + 0.02], [hx, hy + 0.012, hz + 0.024], 0.007, 10), "#d0d0dc", "chrome");
  B.add(sph(0.009, hx, hy + 0.014, hz + 0.024, 1, 1, 1, 10), "#d0d0dc", "chrome");
  B.build(grp, true);
  const board = mk(new THREE.PlaneGeometry(BOARD.w, BOARD.h), cardMat(pegTex(), 0.12)); board.position.set(0, BOARD.cy, BOARD.z + 0.008); grp.add(board);
  const bb = new Batch(0.2); bb.add(boxG(BOARD.w, BOARD.h, 0.014, 0, BOARD.cy, BOARD.z), "#c99a62"); bb.build(grp, true);
  const head = cardMesh(0.34, 0.106, headerTex(), 0.2, 0.012); head.position.set(0, BOARD.cy + BOARD.h / 2 + 0.105, BOARD.z + 0.004); grp.add(head);
  return grp;
};
/** the push-pin that holds a card (a red dome + a short chrome needle into the board) */
export const pin = (B: Batch, x: number, y: number, z: number, col = "#e8453c") => { B.add(sph(0.011, x, y, z + 0.008, 1, 1, 0.75, 12), col, "gloss"); B.add(cylY(0.006, 0.008, x, y, z + 0.002, 10), col, "gloss"); };
/** THE BLACK TEE on its hanger: origin = the hanger hook's TOP (shirtAt().P); the tee hangs below in the xy plane, front +z */
export const TEE = { top: 0.075, len: 0.56 };
export const teeGroup = () => {
  const grp = new THREE.Group(), body = new THREE.Group(); grp.add(body);
  const S = new THREE.Shape(), y0 = -TEE.top;
  const pts: [number, number][] = [[0.07, 0], [0.16, -0.012], [0.265, -0.085], [0.215, -0.175], [0.152, -0.14], [0.158, -0.51], [0.15, -0.53]];
  S.moveTo(-0.07, y0);
  S.quadraticCurveTo(0, y0 - 0.075, 0.07, y0);
  for (let i = 1; i < pts.length; i++) S.lineTo(pts[i][0], y0 + pts[i][1]);
  S.quadraticCurveTo(0, y0 - 0.545, -0.15, y0 - 0.53);
  for (let i = pts.length - 2; i >= 1; i--) S.lineTo(-pts[i][0], y0 + pts[i][1]);
  S.lineTo(-0.07, y0);
  const geo = new THREE.ExtrudeGeometry(S, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.016, bevelSegments: 4, curveSegments: 16 });
  geo.translate(0, TEE.top, -0.015);
  const tex = teeTex();
  // ExtrudeGeometry's front UVs are shape coords: re-base them on the tee box (its y0 offset)
  const uv = geo.getAttribute("uv") as THREE.BufferAttribute, pos = geo.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i), pos.getY(i) - TEE.top);
  geo.translate(0, -TEE.top, 0);
  const tee = mk(geo, blackMat(tex, EG_PAL.shirtSheen, 16)); tee.position.set(0, 0, 0.03); body.add(tee);
  // (QA-B 2) THE SUN RIM: a hot golden copy of the tee's outline a hair bigger + just behind it (NOINK, unlit): only a thin sunlit edge
  // shows round the true-black tee while it is held up in the beam (props sets its strength; never over the tee's face)
  const rimGeo = new THREE.ShapeGeometry(S, 16);
  const cy = -0.36, rk = 1.13; rimGeo.translate(0, -cy, 0); rimGeo.scale(rk, rk, 1); rimGeo.translate(0, cy, 0);
  const rimM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.08, 0.5), transparent: true, opacity: 0, depthWrite: false, fog: false });
  const rim = new THREE.Mesh(rimGeo, rimM); rim.position.set(0, 0, -0.012); rim.layers.set(NOINK); rim.renderOrder = 3; rim.visible = false; body.add(rim);
  // (QA-B 2) THE SUN SHEEN: thin warm highlight strokes ON the tee's shoulders, sun-side flank + a fold (clipped to its outline): the light
  // visibly FALLS on it while the cloth stays true black (props fades it in with the rim; mean luma stays far below the GREY swatch)
  const SX = 0.62, SY = 0.68, PX = 512, PY = Math.round((PX * SY) / SX), u = (x: number) => ((x + SX / 2) / SX) * PX, v = (y: number) => ((-y - 0.0) / SY) * PY;
  const sheenTex = clampT(ctex("eg_tee_sheen", PX, PY, (g) => {
    g.beginPath(); g.moveTo(u(-0.07), v(y0));
    for (let i = 1; i < pts.length; i++) g.lineTo(u(pts[i][0]), v(y0 + pts[i][1]));
    g.lineTo(u(0), v(y0 - 0.545)); for (let i = pts.length - 1; i >= 1; i--) g.lineTo(u(-pts[i][0]), v(y0 + pts[i][1]));
    g.closePath(); g.save(); g.clip();
    g.lineCap = "round"; g.shadowColor = "rgba(255,190,110,1)"; g.shadowBlur = 26; g.filter = "blur(5px)";
    const st = (P: [number, number][], w: number, a: number) => { g.strokeStyle = `rgba(255,214,140,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(u(P[0][0]), v(P[0][1])); for (let i = 1; i < P.length; i++) g.lineTo(u(P[i][0]), v(P[i][1])); g.stroke(); };
    st([[-0.075, y0 - 0.03], [-0.15, y0 - 0.035], [-0.235, y0 - 0.085]], 18, 0.6);                   // the sun-side shoulder
    st([[0.075, y0 - 0.03], [0.15, y0 - 0.04], [0.22, y0 - 0.085]], 12, 0.32);                      // the far shoulder
    st([[-0.14, y0 - 0.17], [-0.135, y0 - 0.33], [-0.14, y0 - 0.49]], 14, 0.42);                     // the sun-side flank
    st([[0.03, y0 - 0.16], [0.07, y0 - 0.26], [0.06, y0 - 0.38]], 10, 0.24);                         // a soft fold
    g.restore();
  }));
  const sheenM = new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(SX, SY), sheenM); sheen.position.set(0, -SY / 2, 0.072); sheen.layers.set(NOINK); sheen.renderOrder = 8; sheen.visible = false; body.add(sheen);
  // the hanger: a curved wooden bar across the shoulders + a chrome hook (its top = the origin)
  const B = new Batch(0.25);
  const bar = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.2, -0.105, 0.03), new THREE.Vector3(-0.1, -0.08, 0.035), new THREE.Vector3(0, -0.066, 0.036), new THREE.Vector3(0.1, -0.08, 0.035), new THREE.Vector3(0.2, -0.105, 0.03)]);
  const prof: [number, number][] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; prof.push([Math.cos(a) * 0.012, Math.sin(a) * 0.017]); }
  B.add(sweep(bar, 24, prof, true), "#c8945a", "paint");
  for (const s of [-1, 1]) B.add(sph(0.016, s * 0.2, -0.105, 0.03, 1, 1.1, 1, 12), "#b07a42", "paint");
  B.add(cylY(0.012, 0.02, 0, -0.06, 0.036, 12), "#d0d0dc", "chrome");
  const hook = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -0.055, 0.036), new THREE.Vector3(0, -0.025, 0.036), new THREE.Vector3(0, -0.006, 0.032), new THREE.Vector3(0, 0, 0.012), new THREE.Vector3(0, -0.008, -0.008), new THREE.Vector3(0, -0.026, -0.012)]);
  const hp: [number, number][] = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; hp.push([Math.cos(a) * 0.0055, Math.sin(a) * 0.0055]); }
  B.add(sweep(hook, 20, hp, true), "#d0d0dc", "chrome");
  B.add(sph(0.0065, 0, -0.026, -0.012, 1, 1, 1, 8), "#d0d0dc", "chrome");
  B.build(body, true);
  return { grp, body, rim, sheen };
};
/** a hanging tag on a string from its hole: origin = the string's top; the tag hangs straight below, its face +z */
export const hangTag = (map: THREE.Texture, w: number, strLen: number) => {
  const grp = new THREE.Group(), h = (w * TAG_PX.h) / TAG_PX.w;
  const card = cardMesh(w, h, map, 0.24, 0.004); card.position.set(0, -strLen - h / 2 + TAG_HOLE * h, 0); grp.add(card);
  const B = new Batch(0.2); B.add(rod3([0, 0.004, 0.006], [0, -strLen, 0.006], 0.0028, 6), "#f4ecd8", "matte"); B.add(sph(0.007, 0, -strLen, 0.007, 1, 0.7, 0.6, 8), "#f4ecd8", "matte"); B.build(grp, false);
  return { grp, h };
};
/** the lids chip on its stick: origin = the chip centre; the stick runs from the card bottom to `grip` (local) */
export const lidsChip = (map: THREE.Texture, grip: [number, number, number]) => {
  const grp = new THREE.Group();
  grp.add(cardMesh(CARD.w, CARD.h, map, 0.1, 0.005));
  const B = new Batch(0.2), a: [number, number, number] = [CARD.w * 0.12, -CARD.h / 2 + 0.03, -0.012];
  B.add(rod3(a, [grip[0], grip[1] - 0.04, grip[2]], 0.009, 10), "#d8a868", "paint");
  B.add(rbox(0.05, 0.05, 0.01, 0.004).translate(a[0], a[1] + 0.02, -0.008), "#c8945a", "paint");
  B.build(grp, true);
  return grp;
};
export { hs };
