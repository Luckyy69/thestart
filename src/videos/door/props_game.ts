// OWNER: agent b (interior). The TV's PIXEL-ART GAME: a 186 x 108 cell side-scroller drawn cell by cell into a canvas the
// size of the grid, shown with NearestFilter (one canvas pixel = one 3.33 mm cell on the 0.62 x 0.36 m screen). A sunset-
// blue level (dithered sky, sun, hills, drifting clouds, spinning coins, ? blocks, brick ground, a bush), a HUD ("LEVEL 3",
// score, coins, hearts), BEAN's little pixel hero (striped tee, green headset round his neck, 2-frame walk, a tiny "spoon"
// thought bubble that POPS), and the pixel DOOR (18 x 37 cells centred EXACTLY on story GDOOR): the hero steps into it, it
// closes, then it grows a smug pixel face and WINKS. Sprites are filled shapes + an automatic 1-cell ink outline.
import * as THREE from "three";

export const GW = 186, GH = 108;
export const CELL = 0.62 / GW;                       // metres per cell (the screen is 0.62 m wide)
export const GROUND = 83;                            // the ground's top row (the door's bottom edge + the hero's soles)
export const DOOR_CX = 144, DOOR_X0 = 135, DOOR_Y0 = 46, DOOR_WC = 18, DOOR_HC = 37;
const INK = 0x1b1226;
const rgb = (h: number) => 0xff000000 | ((h & 0xff) << 16) | (h & 0xff00) | ((h >> 16) & 0xff);   // 0xRRGGBB -> ABGR (little endian)
const PAL = (h: number) => rgb(h);
const lerpC = (a: number, b: number, k: number) => {
  const r = Math.round(((a >> 16) & 255) * (1 - k) + ((b >> 16) & 255) * k), g = Math.round(((a >> 8) & 255) * (1 - k) + ((b >> 8) & 255) * k), bb = Math.round((a & 255) * (1 - k) + (b & 255) * k);
  return (r << 16) | (g << 8) | bb;
};
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x: number, y: number) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const hh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------------------------------------------------------------- 3x5 pixel font
const FONT: Record<string, string> = {
  A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111", F: "111100110100100",
  G: "011100101101011", H: "101101111101101", I: "111010010010111", J: "001001001101010", K: "101101110101101", L: "100100100100111",
  M: "101111111101101", N: "110101101101101", O: "010101101101010", P: "110101110100100", Q: "010101101111011", R: "110101110101101",
  S: "011100010001110", T: "111010010010010", U: "101101101101111", V: "101101101101010", W: "101101111111101", X: "101101010101101",
  Y: "101101010010010", Z: "111001010100111", "0": "111101101101111", "1": "010110010010111", "2": "110001010100111", "3": "110001010001110",
  "4": "101101111001001", "5": "111100110001110", "6": "011100111101111", "7": "111001010010010", "8": "111101111101111", "9": "111101111001110",
  ":": "000010000010000", "-": "000000111000000", "!": "010010010000010", "?": "110001010000010", x: "000101010101000", ".": "000000000000010", " ": "000000000000000",
};

/** a cell buffer */
class Buf {
  d: Uint32Array;
  constructor(public w = GW, public h = GH) { this.d = new Uint32Array(w * h); }
  put(x: number, y: number, c: number) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; }
  get(x: number, y: number) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  rect(x: number, y: number, w: number, h: number, c: number) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.put(x + i, y + j, c); }
  ell(cx: number, cy: number, rx: number, ry: number, c: number) {
    for (let j = Math.floor(cy - ry); j <= Math.ceil(cy + ry); j++) for (let i = Math.floor(cx - rx); i <= Math.ceil(cx + rx); i++) {
      const dx = (i + 0.5 - cx) / rx, dy = (j + 0.5 - cy) / ry; if (dx * dx + dy * dy <= 1) this.put(i, j, c);
    }
  }
  text(s: string, x: number, y: number, c: number, shadow = 0) {
    let cx = x;
    for (const ch of s.toUpperCase().replace("×", "x")) {
      const g = FONT[ch] ?? FONT[" "];
      for (let k = 0; k < 15; k++) if (g[k] === "1") { const px = cx + (k % 3), py = y + Math.floor(k / 3); if (shadow) this.put(px + 1, py + 1, shadow); this.put(px, py, c); }
      cx += 4;
    }
    return cx - x - 1;
  }
  clear() { this.d.fill(0); }
}

const C = {
  sky: [[0, 0x14194f], [18, 0x252f86], [34, 0x4a49b4], [48, 0x8a56b8], [60, 0xd8689a], [70, 0xff8f6a], [78, 0xffc277], [83, 0xffe39a]] as [number, number][],
  sun: 0xfff2a8, sunHalo: 0xffd070,
  farHill: 0x5a3f9e, farHill2: 0x6b4eae, nearHill: 0x3c2f88, nearHill2: 0x4b3b9c,
  grass: 0x6ee05a, grass2: 0x2fa84a, dirt: 0xc8683a, dirt2: 0xa8502a, mortar: 0x5a2a1c, dirtHi: 0xe2884e,
  skin: 0xffdcae, hair: 0x5a3a22, red: 0xe8453c, white: 0xfff6e8, jeans: 0x3a5ab0, shoe: 0xf0a030, green: 0x3acf70, gold: 0xffd23a, goldD: 0xd8901c,
};

/** static background (sky, sun, hills, ground, blocks, HUD frame) drawn once */
const buildBg = () => {
  const b = new Buf();
  for (let y = 0; y < GROUND; y++) {
    let k = 0; while (k < C.sky.length - 2 && y >= C.sky[k + 1][0]) k++;
    const [y0, c0] = C.sky[k], [y1, c1] = C.sky[k + 1], u = Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));
    for (let x = 0; x < GW; x++) b.d[y * GW + x] = PAL(u > bay(x, y) ? c1 : c0);
  }
  // stars in the dark top
  for (let i = 0; i < 26; i++) { const x = Math.floor(hh(i, 1) * GW), y = 3 + Math.floor(hh(i, 2) * 28); b.put(x, y, PAL(i % 3 === 0 ? 0xffffff : 0xb8c0ff)); }
  // the sun, half behind the hills (dithered halo)
  const sx = 46, sy = 66;
  for (let y = sy - 22; y < GROUND; y++) for (let x = sx - 22; x < sx + 22; x++) {
    const d = Math.hypot(x + 0.5 - sx, y + 0.5 - sy);
    if (d < 12) b.put(x, y, PAL(C.sun)); else if (d < 12 + 9 * bay(x, y) + 2) b.put(x, y, PAL(C.sunHalo));
  }
  // far + near hills
  for (let x = 0; x < GW; x++) {
    const far = Math.round(71 + 5 * Math.sin(x * 0.065 + 1) + 3 * Math.sin(x * 0.17 + 0.4)), near = Math.round(77 + 3 * Math.sin(x * 0.1 + 2.4) + 2 * Math.sin(x * 0.29));
    for (let y = far; y < GROUND; y++) b.put(x, y, PAL(y < far + 2 && (x + y) % 2 ? C.farHill2 : C.farHill));
    for (let y = near; y < GROUND; y++) b.put(x, y, PAL(y < near + 2 && (x + y) % 2 ? C.nearHill2 : C.nearHill));
  }
  // ground: grass lip + brick dirt
  for (let x = 0; x < GW; x++) { b.put(x, GROUND, PAL(C.grass)); b.put(x, GROUND + 1, PAL(C.grass2)); if ((x * 7) % 5 < 2) b.put(x, GROUND + 2, PAL(C.grass2)); }
  for (let y = GROUND + 2; y < GH; y++) {
    const row = Math.floor((y - GROUND - 2) / 6);
    for (let x = 0; x < GW; x++) {
      const bx = (x + (row % 2) * 6) % 12, by = (y - GROUND - 2) % 6, m = bx === 0 || by === 0;
      if (y < GROUND + 3 && b.get(x, y)) continue;
      b.put(x, y, PAL(m ? C.mortar : by === 1 ? C.dirtHi : (bx + row) % 5 === 3 ? C.dirt2 : C.dirt));
    }
  }
  // floating blocks: brick, ?, brick, ?, brick
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 11, y = 36, q = i % 2 === 1;
    b.rect(x, y, 11, 11, PAL(INK)); b.rect(x + 1, y + 1, 9, 9, PAL(q ? C.gold : C.dirt));
    if (q) { b.rect(x + 1, y + 1, 9, 1, PAL(0xfff0a0)); b.rect(x + 1, y + 9, 9, 1, PAL(C.goldD)); b.text("?", x + 4, y + 3, PAL(0x7a3a10)); }
    else { b.rect(x + 1, y + 5, 9, 1, PAL(C.mortar)); b.rect(x + 5, y + 1, 1, 4, PAL(C.mortar)); b.rect(x + 2, y + 6, 1, 4, PAL(C.mortar)); b.rect(x + 8, y + 6, 1, 4, PAL(C.mortar)); b.rect(x + 1, y + 1, 9, 1, PAL(C.dirtHi)); }
  }
  // a bush + a sign post with an arrow
  const bush = (cx: number, r: number) => { for (const [dx, rr] of [[-r * 0.8, r * 0.7], [0, r], [r * 0.8, r * 0.7]]) b.ell(cx + dx, GROUND - rr * 0.55, rr, rr * 0.75, PAL(0x2f9a4a)); b.ell(cx, GROUND - r * 0.7, r * 0.6, r * 0.4, PAL(0x4cc85a)); };
  bush(12, 7); bush(112, 5);
  b.rect(104, GROUND - 11, 2, 11, PAL(0x8a5a2a)); b.rect(99, GROUND - 16, 13, 6, PAL(0xe8c27a)); b.rect(99, GROUND - 16, 13, 1, PAL(0xfff0c0)); b.text("-x", 101, GROUND - 14, PAL(0x7a3a10));
  b.rect(104, GROUND - 11, 1, 11, PAL(0x6a4420));
  // the EXIT sign over the door (a little hanging board)
  b.rect(DOOR_X0 + 1, DOOR_Y0 - 9, 16, 7, PAL(INK)); b.rect(DOOR_X0 + 2, DOOR_Y0 - 8, 14, 5, PAL(0x33c060)); b.text("EXIT", DOOR_X0 + 2, DOOR_Y0 - 7, PAL(0xffffff));
  b.rect(DOOR_X0 + 4, DOOR_Y0 - 2, 1, 2, PAL(INK)); b.rect(DOOR_X0 + 13, DOOR_Y0 - 2, 1, 2, PAL(INK));
  return b;
};

// ---------------------------------------------------------------- dynamic sprites (filled shapes + automatic outline)
type Hero = { frame: number; x: number; y: number; s: number; face?: number };
const layer = new Buf();
/** flush the layer onto dst with a 1-cell ink outline; `s` scales around (ox, oy); clip = [x0, y0, x1, y1] (exclusive) */
const flush = (dst: Buf, ox: number, oy: number, s: number, clip?: [number, number, number, number]) => {
  const L = layer, o = new Buf();
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    if (L.d[y * GW + x]) { o.d[y * GW + x] = L.d[y * GW + x]; continue; }
    if (L.get(x - 1, y) || L.get(x + 1, y) || L.get(x, y - 1) || L.get(x, y + 1)) o.d[y * GW + x] = PAL(INK);
  }
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const sx = Math.floor(ox + (x - ox) / s + 0.0001), sy = Math.floor(oy + (y - oy) / s + 0.0001);
    if (s === 1) { if (clip && (x < clip[0] || y < clip[1] || x >= clip[2] || y >= clip[3])) continue; const c = o.d[y * GW + x]; if (c) dst.d[y * GW + x] = c; continue; }
    // scaled blit: destination (x, y) samples the source at (sx, sy); only a small box matters but this is cheap at 186 x 108
    if (clip && (x < clip[0] || y < clip[1] || x >= clip[2] || y >= clip[3])) continue;
    const c = o.get(sx, sy); if (c) dst.d[y * GW + x] = c;
  }
  L.clear();
};

/** BEAN's pixel hero, feet at (x, y), facing right; frame 0/1 = the two walk poses; back = seen from behind (stepping into the door) */
const drawHero = (dst: Buf, h: Hero, back = false, clip?: [number, number, number, number]) => {
  const L = layer, x = h.x, y = h.y, f = h.frame;
  const R = (dx: number, dy: number, w: number, hh2: number, c: number) => L.rect(x + dx, y + dy, w, hh2, PAL(c));
  // legs + shoes (two walk poses)
  if (f === 0) { R(-3, -4, 3, 3, C.jeans); R(1, -4, 3, 3, C.jeans); R(-4, -1, 4, 1, C.shoe); R(1, -1, 5, 1, C.shoe); R(-3, -2, 3, 1, 0x2a4688); }
  else { R(-2, -4, 3, 3, C.jeans); R(0, -4, 3, 3, C.jeans); R(-3, -1, 4, 1, C.shoe); R(0, -1, 4, 1, C.shoe); R(-1, -2, 3, 1, 0x2a4688); }
  // torso: red / white stripes
  for (let j = 0; j < 7; j++) R(-4, -11 + j, 8, 1, j % 2 ? C.white : C.red);
  // arms swing opposite
  if (f === 0) { R(2, -10, 2, 5, C.red); R(3, -5, 2, 2, C.skin); R(-5, -10, 2, 4, C.white); R(-6, -6, 2, 2, C.skin); }
  else { R(-1, -10, 2, 5, C.white); R(-1, -5, 2, 2, C.skin); R(2, -10, 2, 4, C.red); R(3, -6, 2, 2, C.skin); }
  // the green headset round his neck
  R(-4, -12, 8, 1, C.green); R(-4, -11, 1, 2, C.green); R(3, -11, 1, 2, C.green);
  // head
  L.ell(x, y - 17, 5, 5, PAL(C.skin));
  if (!back) {
    R(2, -18, 1, 2, INK); R(4, -18, 1, 2, INK);                                               // two eyes (facing right)
    R(2, -14, 2, 1, 0xc0503a); R(4, -16, 1, 1, 0xff9a8a);
  } else { L.ell(x, y - 18, 5, 4, PAL(C.hair)); }
  // hair tuft
  L.ell(x - 1, y - 21, 4, 2, PAL(C.hair)); R(-1, -24, 2, 2, C.hair); R(1, -23, 1, 1, C.hair);
  flush(dst, h.x, h.y, h.s, clip);
};

/** the tiny "GET SPOON" thought bubble (a spoon icon) above the hero; pop 0 = whole, 1..3 = the burst frames */
const drawBubble = (dst: Buf, cx: number, cy: number, pop: number, bob: number) => {
  const L = layer, y = cy + bob;
  if (pop === 0) {
    L.ell(cx, y, 8, 5.5, PAL(0xffffff)); L.ell(cx - 5, y + 8, 1.6, 1.4, PAL(0xffffff)); L.ell(cx - 7, y + 12, 1, 1, PAL(0xffffff));
    // spoon icon: bowl + diagonal handle
    L.ell(cx - 2.5, y - 1.5, 2.3, 1.8, PAL(0xb8c0d8)); for (let i = 0; i < 6; i++) L.put(Math.round(cx - 1 + i), Math.round(y - 0.5 + i * 0.8), PAL(0x8a92b0));
    L.put(cx - 3, y - 2, PAL(0xffffff));
    flush(dst, cx, y, 1);
  } else {
    const r = 3 + pop * 3, col = pop === 3 ? 0xdde4ff : 0xffffff;
    for (let a = 0; a < 8; a++) { const ang = a * Math.PI / 4 + 0.3; L.rect(Math.round(cx + Math.cos(ang) * r), Math.round(y + Math.sin(ang) * r * 0.75), pop === 3 ? 1 : 2, pop === 3 ? 1 : 2, PAL(col)); }
    flush(dst, cx, y, 1);
  }
};

/** the pixel DOOR at its cells (DOOR_X0, DOOR_Y0; 18 x 37). open: 0 closed .. 3 wide open (dark inside); face: 0..4 (grows: none, shut lids,
 *  half lids, smirk, smirk looking left); wink 0/1; glance -1..1 (pupils) */
const drawDoor = (dst: Buf, open: number, face: number, wink: number, glance: number) => {
  const x0 = DOOR_X0, y0 = DOOR_Y0, L = layer;
  const R = (dx: number, dy: number, w: number, h: number, c: number) => L.rect(x0 + dx, y0 + dy, w, h, PAL(c));
  R(0, 0, 18, 37, 0x6a3418);                                       // frame
  if (open > 0) {                                                  // the dark doorway + the leaf swung open (narrower, hinged right)
    R(1, 1, 16, 35, 0x120a24);
    for (let i = 0; i < 7; i++) L.put(x0 + 3 + Math.floor(hh(i, 5) * 12), y0 + 3 + Math.floor(hh(i, 6) * 28), PAL(0x5a4a9a));
    const lw = [0, 9, 5, 3][open];
    if (lw) { R(17 - lw, 1, lw, 35, 0xc46f34); R(17 - lw, 1, 1, 35, 0xf2b66e); if (lw > 4) { R(18 - lw + 1, 4, lw - 3, 12, 0xde9150); R(18 - lw + 1, 21, lw - 3, 12, 0xde9150); } }
    flush(dst, x0, y0, 1); return;
  }
  R(1, 1, 16, 35, 0xc46f34);                                       // leaf
  R(1, 1, 16, 1, 0xe0904f); R(1, 1, 1, 35, 0xe0904f);
  for (const [px, py, pw, ph] of [[3, 3, 5, 15], [10, 3, 5, 15], [3, 22, 5, 11], [10, 22, 5, 11]]) {
    R(px, py, pw, ph, 0xde9150); R(px, py, pw, 1, 0xf5c07c); R(px, py, 1, ph, 0xf5c07c); R(px, py + ph - 1, pw, 1, 0x9a5522); R(px + pw - 1, py, 1, ph, 0x9a5522);
  }
  if (face < 2) { R(6, 19, 6, 2, C.gold); R(6, 20, 6, 1, C.goldD); }                 // the letterbox (it becomes the mouth)
  R(14, 23, 2, 2, C.gold); R(14, 24, 2, 1, C.goldD);              // the knob
  if (face >= 1) {
    // eyes in the two upper panels: (cols 3..7 / 10..14, rows 3..17); the lids close from the top
    const eye = (ex: number, shut: boolean, lid: number) => {
      const ey = 8;
      if (shut) { R(ex - 1, ey + 3, 5, 1, INK); R(ex + 3, ey + 2, 1, 1, INK); R(ex - 1, ey + 2, 1, 1, INK); return; }
      R(ex - 1, ey, 5, 7, 0xffffff);
      const gx = glance < -0.3 ? 0 : glance > 0.3 ? 2 : 1;
      R(ex - 1 + gx, ey + 2, 2, 3, INK);
      R(ex - 1, ey, 5, lid, 0xc46f34); R(ex - 1, ey + lid, 5, 1, INK);                               // the lid with its edge
    };
    const lid = face === 1 ? 7 : face === 2 ? 3 : 2;
    if (face === 1) { eye(4, true, 0); eye(11, true, 0); }
    else { eye(4, wink > 0.5, lid); eye(11, false, face >= 3 ? 2 : lid); }
    if (face >= 3) { R(10, 4, 5, 1, INK); R(14, 3, 1, 1, INK); R(3, 6, 4, 1, INK); }                  // a raised brow + a flat one: smug
    if (face >= 2) { R(5, 20, 8, 1, INK); R(4, 19, 1, 1, INK); R(13, 19, 1, 1, INK); R(14, 18, 1, 1, INK); if (face >= 3) { R(6, 19, 6, 1, 0xffffff); R(12, 19, 1, 1, C.gold); } }    // the slot is a smirk (teeth + a gold glint)
  }
  flush(dst, x0, y0, 1);
  if (wink > 0.5) { const sx = x0 + 16, sy = y0 + 5; for (const [dx, dy] of [[0, 0], [1, 0], [2, 0], [1, -1], [1, 1], [-1, 0], [1, -2], [1, 2]]) dst.put(sx + dx, sy + dy, PAL(0xffffff)); dst.put(sx + 1, sy, PAL(0xfff2a8)); }
};

const coin = (dst: Buf, cx: number, cy: number, fr: number) => {
  const w = [3, 2, 1, 2][fr];
  layer.ell(cx, cy, w, 3.6, PAL(C.gold)); if (w > 1) layer.rect(cx - 1, cy - 2, 1, 4, PAL(0xfff0a0)); flush(dst, cx, cy, 1);
};
const cloud = (dst: Buf, cx: number, cy: number, s: number) => {
  const L = layer; L.ell(cx, cy, 7 * s, 3 * s, PAL(0xffd8e8)); L.ell(cx - 5 * s, cy + 1, 4 * s, 2.5 * s, PAL(0xffd8e8)); L.ell(cx + 5 * s, cy + 1, 5 * s, 2.5 * s, PAL(0xffd8e8)); L.ell(cx - 1, cy - 2 * s, 4 * s, 2.5 * s, PAL(0xffeef4));
  // clouds carry no ink outline in this game: copy as is
  for (let i = 0; i < L.d.length; i++) if (L.d[i]) { dst.d[i] = L.d[i]; L.d[i] = 0; }
};
const heart = (dst: Buf, x: number, y: number, full: boolean) => {
  const rows = ["01101100", "11111110", "11111110", "01111100", "00111000", "00010000"];
  rows.forEach((r, j) => { for (let i = 0; i < 7; i++) if (r[i] === "1") dst.put(x + i, y + j, PAL(full ? 0xff4a5a : 0x5a3a6a)); });
};

// ---------------------------------------------------------------- the screen
export type GameState = { hx: number; frame: number; moving: boolean; bub: number; thru: number; gface: number; wink: number; glance: number; cloud: number; coin: number; score: number };

export class GameScreen {
  cv = document.createElement("canvas"); tex: THREE.CanvasTexture; key = "";
  private bg = buildBg(); private img: ImageData; private out: Uint32Array; private frame = new Buf();
  constructor() {
    this.cv.width = GW; this.cv.height = GH;
    this.img = new ImageData(GW, GH); this.out = new Uint32Array(this.img.data.buffer);
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.magFilter = THREE.NearestFilter; this.tex.minFilter = THREE.LinearFilter; this.tex.generateMipmaps = false; this.tex.wrapS = this.tex.wrapT = THREE.ClampToEdgeWrapping;
    this.draw(this.stateKey({ hx: 21, frame: 0, moving: false, bub: 1, thru: 0, gface: 0, wink: 0, glance: 0, cloud: 0, coin: 0, score: 420 }), { hx: 21, frame: 0, moving: false, bub: 1, thru: 0, gface: 0, wink: 0, glance: 0, cloud: 0, coin: 0, score: 420 });
  }
  private stateKey(s: GameState) { return `${s.hx}|${s.frame}|${s.bub}|${s.thru}|${s.gface}|${s.wink}|${s.glance}|${s.cloud}|${s.coin}|${s.score}`; }
  set(s: GameState) { const k = this.stateKey(s); if (k !== this.key) this.draw(k, s); }
  private draw(key: string, s: GameState) {
    this.key = key;
    const F = this.frame; F.d.set(this.bg.d);
    // clouds drift right 1 cell per `cloud` tick
    cloud(F, ((12 + s.cloud) % 230) - 22, 18, 1); cloud(F, ((96 + s.cloud * 0.6) % 230) - 22, 27, 0.8); cloud(F, ((160 + s.cloud * 0.8) % 230) - 22, 13, 1.1);
    for (let i = 0; i < 5; i++) if (i % 2 === 1) { /* ? block */ }
    coin(F, 71, 28, s.coin); coin(F, 82, 28, (s.coin + 2) % 4); coin(F, 93, 28, (s.coin + 1) % 4);
    coin(F, 52, 77, (s.coin + 1) % 4); coin(F, 120, 77, (s.coin + 3) % 4);
    // HUD
    F.text("LEVEL 3", 5, 4, PAL(0xffffff), PAL(INK)); F.text("SCORE " + String(s.score).padStart(6, "0"), 62, 4, PAL(0xffffff), PAL(INK));
    layer.ell(160, 6, 2, 3, PAL(C.gold)); flush(F, 160, 6, 1); F.text("x07", 165, 4, PAL(0xffffff), PAL(INK));
    for (let i = 0; i < 3; i++) heart(F, 5 + i * 9, 12, i < 2 || s.thru === 0);
    // door (the hero walks in front of it until he steps in)
    const hero = (clip?: [number, number, number, number], back = false, sc = 1, lift = 0) => drawHero(F, { frame: s.frame, x: s.hx, y: GROUND - lift, s: sc }, back, clip);
    const thruStage = s.thru; // 0 closed, 1-2 opening, 3-6 hero enters, 7 hero gone (open), 8 closing, 9 closed
    const open = thruStage === 0 || thruStage >= 9 ? 0 : thruStage <= 2 ? thruStage : thruStage <= 7 ? 3 : 2;
    drawDoor(F, open, s.gface, s.wink, s.glance);
    const bub = (pop: number) => drawBubble(F, s.hx + 3, GROUND - 41, pop, pop ? 0 : s.cloud % 2);
    if (thruStage <= 2) { hero(); if (s.bub === 1) bub(0); else if (s.bub <= 4) bub(s.bub - 1); }
    else if (thruStage <= 6) {
      const k = thruStage - 3, sc = [1, 0.78, 0.55, 0.32][k];
      hero([DOOR_X0 + 1, DOOR_Y0 + 1, DOOR_X0 + 17, GROUND], true, sc, [0, 2, 5, 8][k]);
      if (s.bub >= 2 && s.bub <= 4) bub(s.bub - 1);
    }
    for (let i = 0; i < GW * GH; i++) this.out[i] = F.d[i];
    this.cv.getContext("2d")!.putImageData(this.img, 0, 0); this.tex.needsUpdate = true;
  }
}

/** CRT mask textures (scanlines + pixel grid; glass sheen) drawn once */
export const crtMask = () => {
  const cv = document.createElement("canvas"); cv.width = GW * 4; cv.height = GH * 4; const g = cv.getContext("2d")!;
  for (let y = 0; y < GH; y++) { g.fillStyle = "rgba(10,6,24,0.20)"; g.fillRect(0, y * 4 + 3, GW * 4, 1); g.fillStyle = "rgba(10,6,24,0.07)"; g.fillRect(0, y * 4 + 2, GW * 4, 1); }
  for (let x = 0; x < GW; x++) { g.fillStyle = "rgba(10,6,24,0.10)"; g.fillRect(x * 4 + 3, 0, 1, GH * 4); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
export const crtSheen = () => {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 296; const g = cv.getContext("2d")!;
  const v = g.createRadialGradient(256, 148, 120, 256, 148, 330); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(6,3,16,0.42)"); g.fillStyle = v; g.fillRect(0, 0, 512, 296);
  g.save(); g.beginPath(); g.moveTo(22, 20); g.quadraticCurveTo(150, 8, 250, 14); g.lineTo(210, 34); g.quadraticCurveTo(110, 36, 30, 52); g.closePath(); g.fillStyle = "rgba(255,255,255,0.09)"; g.fill(); g.restore();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
export const lerpHex = lerpC;
