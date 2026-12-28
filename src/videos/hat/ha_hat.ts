// OWNER: cast. THE YELLOW HAT: broad, flat, square-crowned, sunflower yellow with a cobalt band. One drawing for everybody. Units: k = half the brim (card units); the origin = the middle of the brim's lower edge, y down.
import { Pen } from "../bridge/toon";
import { P2, rgba, rrect } from "./ha_kit";
import { HA_PAL } from "./story";
export type HatO = { /** 0 new .. 1 worn for years */ old?: number; /** a light sweep -0.2..1.2 */ sheen?: number; bow?: number; /** where the bow sits round the crown (0 = front) */ bowA?: number; ink?: number };
export const HAT_H = 0.8;
export const drawHat = (p: Pen, k: number, lt: number, o: HatO = {}) => {
  const X = (x: number, y: number): P2 => [x * k, y * k], ink = o.ink ?? 5, Q = (x0: number, y0: number, x1: number, y1: number, c: string) => p.poly([X(x0, y0), X(x1, y0), X(x1, y1), X(x0, y1)], c, 0), C = HA_PAL, old = o.old ?? 0;
  const bow = () => { const a = o.bowA ?? 0, b = Math.sin(a) * 0.62, w = Math.max(0.3, Math.cos(a)), y = -0.47, u = o.bow ?? 0; const S = (x: number, dy: number): P2 => X(b + x * w * u, y + dy * u); for (const sd of [-1, 1]) { const q = [S(sd * 0.07, -0.09), S(sd * 0.29, -0.155), S(sd * 0.29, 0.155), S(sd * 0.07, 0.09)]; p.poly(q, C.bow, ink); p.clip(q, () => p.poly([S(sd * 0.0, 0.02), S(sd * 0.32, 0.05), S(sd * 0.32, 0.2), S(0, 0.2)], C.bowDk, 0)); p.poly(q, null, ink); } const q = [S(-0.09, -0.1), S(0.09, -0.1), S(0.09, 0.1), S(-0.09, 0.1)]; p.poly(q, C.bowHi, ink); };
  const T: P2[] = [X(-0.62, -0.06), X(-0.675, -0.72), X(-0.65, -0.775), X(0.65, -0.775), X(0.675, -0.72), X(0.62, -0.06)];
  p.poly(T, C.hat, 0); p.clip(T, () => {
    p.gradFill(T, C.hat, C.hatDk, lt, 0.5); const lit = Math.cos(lt) < 0 ? -1 : 1;
    p.poly([X(lit * 0.7, -0.8), X(lit * 0.34, -0.8), X(lit * 0.3, 0), X(lit * 0.7, 0)], rgba("#ffe862", 0.75), 0); p.poly([X(-lit * 0.7, -0.8), X(-lit * 0.44, -0.8), X(-lit * 0.4, 0), X(-lit * 0.7, 0)], rgba("#e07a14", 0.42), 0);
    Q(-0.8, -0.8, 0.8, -0.7, C.hatHi); Q(-0.8, -0.7, 0.8, -0.685, "#d88a14");
    if (old) { Q(-0.8, -0.8, 0.8, 0, rgba("#a8783a", 0.2)); p.poly([X(0.2, -0.64), X(0.46, -0.62), X(0.45, -0.42), X(0.19, -0.44)], C.teal, ink * 0.8); for (const [a, b] of [[0.26, -0.67], [0.4, -0.655], [0.25, -0.39], [0.39, -0.375]]) Q(a - 0.012, b - 0.035, a + 0.012, b + 0.035, "#fff0c8"); }
    Q(-0.8, -0.325, 0.8, -0.05, C.band); Q(-0.8, -0.325, 0.8, -0.285, "#5f86f4"); Q(-0.8, -0.165, 0.8, 0, C.bandDk); p.stroke([X(-0.8, -0.325), X(0.8, -0.325)], ink);
    if (o.sheen !== undefined && o.sheen > -0.3 && o.sheen < 1.3) { const s = -1.0 + 2.0 * o.sheen; p.poly([X(s, -0.85), X(s + 0.3, -0.85), X(s + 0.06, 0), X(s - 0.24, 0)], "rgba(255,255,240,0.72)", 0); }
  }); p.poly(T, null, ink);
  if ((o.bow ?? 0) > 0.02 && Math.cos(o.bowA ?? 0) > -0.12) bow();
  const B = rrect(-k, -0.135 * k, k, 0, 0.05 * k); p.gradFill(B, C.hat, C.hatDk, lt, 0.5); p.clip(B, () => { Q(-1.1, -0.14, 1.1, -0.088, C.hatHi); Q(-1.1, -0.042, 1.1, 0.02, "#d87e10"); if (old) { Q(-0.62, -0.09, -0.36, 0.01, "#c89a3a"); } if (o.sheen !== undefined && o.sheen > -0.3 && o.sheen < 1.3) { const s = -1.1 + 2.2 * o.sheen; p.poly([X(s, -0.2), X(s + 0.22, -0.2), X(s + 0.18, 0.05), X(s - 0.04, 0.05)], "rgba(255,255,240,0.8)", 0); } }); p.poly(B, null, ink);
};
