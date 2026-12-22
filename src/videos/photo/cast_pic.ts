// OWNER: agent c (cast). THE PICTURE CONTRACT: drawInPic draws one person of a PICTURE (mirror, photo, portrait) with the SAME drawing code as the 3D cards (cast_ph_body drawFigure /
// cast_ph_rac drawRac). props_pic.ts calls it after the background; the caller mirrors the WHOLE canvas for a mirror (flip), so sides, faces and costumes always match.
import { Pen } from "../bridge/toon";
import { PicActor, PicId, HEAD_Y, FPS, picAt, hookSide, loopF } from "./story";
import { UM } from "./cast_ph_kit";
import { still, actAt, picSpring, Act } from "./cast_ph_act";
import { sitState, drawFigure, FLAT, Sitter } from "./cast_ph_body";
import { racState, drawRac, RAC_FACE } from "./cast_ph_rac";
/** what a PHOTO does to him: the flash flattens his hair, the tuft bends, one lid stays half shut (story `odd` = the crook mouth; it fades with the lids when he smiles at 680) */
const oddLook = (o: Act): Act => { const k = Math.min(1, Math.max(o.lidL, o.lidR) / 0.62); return { ...o, hy: -1.7 * k, hl: 0.24 * k, lidL: Math.min(1, o.lidL * 1.1), bL: o.bL - 6 * k, bR: o.bR + 15 * k, blush: o.blush + 0.15 * k }; };
/** LIVE mirrors: the hair of the reflection follows through as well (the pose history of the same picture, read back from story picAt); beside the real BEAN it copies him exactly */
const alive = (a: PicActor, o: Act, f: number): Act => {
  const hist = (id: PicId, back: (g: number) => boolean) => picSpring(o, (i) => { const g = loopF(f - i); return back(g) ? picAt(id, g).actors.find((q) => q.who === a.who && (a.who === "rac" || q.k === a.k))?.pose ?? null : null; });
  if (hookSide(f)) return a.k === 1.36 || (a.who === "rac" && a.k < 1 && picAt("hook", f).actors.some((q) => q.who === "rac" && q.k === a.k)) ? hist("hook", hookSide) : o;
  if (a.who === "pal" && f >= 311 && f < 339) return { ...actAt("pal", f / FPS), hop: 0 };
  if (a.who !== "bean") return o;
  if (f >= 339 && f < 395 && a.k <= 0.9) return { ...actAt("bean", f / FPS), hop: 0 };
  if ((f >= 148 && f < 168 && a.k === 1) || (f >= 189 && f < 311 && (a.k === 1.12 || a.k === 0.76))) { const q = actAt("bean", f / FPS); return { ...q, hop: 0, lean: 0.4 * q.lean, bend: 0.4 * q.bend, turn: a.pose.turn, look: a.pose.look }; }   // (a mirror copies his real face)
  if (a.k === 1.12) { const c = f >= 270 ? 270 : f >= 168 ? 168 : 148; return hist("m2", (g) => g >= c); }
  return o;
};
/** (cx, cy) = the picture's centre on the canvas (px), ppm = canvas px per metre of the picture, f = the frame (0 for a photo), lt = the light angle on the canvas */
export const drawInPic = (p: Pen, a: PicActor, f: number, cx: number, cy: number, ppm: number, lt = -2.3, rim = "#ffd89a") => {
  const g = p.g, k = (ppm * a.k) / UM, s0 = still(a.pose), o = a.who === "bean" && a.pose.mouth === "crook" ? oddLook(s0) : alive(a, s0, f), hy = a.who === "rac" ? RAC_FACE : HEAD_Y;
  g.save(); g.translate(cx + a.x * ppm, cy - a.y * ppm); g.scale(k, k); g.translate(-300, -(975 - hy * UM));
  if (a.who === "rac") drawRac(p, racState(o, f, lt), rim); else drawFigure(p, sitState(a.who as Sitter, 1, f, o, FLAT, lt, rim));
  g.restore();
};
/** a soft movie-star SPARKLE: one round-cornered four-point star + a small one (r = its radius, px; k 0..1) */
export const drawSpark = (g: CanvasRenderingContext2D, x: number, y: number, r: number, k: number, ink = true) => {
  if (k <= 0.02) return;
  const star = (cx: number, cy: number, q: number, rot: number) => { g.save(); g.translate(cx, cy); g.rotate(rot); g.beginPath(); g.moveTo(0, -q); for (let i = 0; i < 4; i++) { const a = (i + 1) * (Math.PI / 2) - Math.PI / 2; g.quadraticCurveTo(q * 0.16 * Math.cos(a - Math.PI / 4), q * 0.16 * Math.sin(a - Math.PI / 4), q * Math.cos(a), q * Math.sin(a)); } g.closePath(); g.lineJoin = "round"; if (ink) { g.strokeStyle = "#241726"; g.lineWidth = q * 0.2; g.stroke(); } g.fillStyle = "#fffbe0"; g.fill(); g.strokeStyle = "#fffbe0"; g.lineWidth = q * 0.08; g.stroke(); g.restore(); };
  star(x, y, r * k, 0.2 * (1 - k)); star(x + r * 0.85, y + r * 0.62, r * 0.42 * k, 0.3);
};
