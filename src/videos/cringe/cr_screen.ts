// OWNER: lead. THE PICTURE OVER THE BED, drawn flat on top of the finished frame: a square thought with a soft white edge (54 - 86) or the owl's big square roller screen (781 - 828). Both show the memory (cr_feed.ts); full = 1: the picture IS the frame.
import { FEED, SQ_Y } from "./cr_feed";
import { Rect4 } from "./story";
type G = CanvasRenderingContext2D;
const INK = "#241736", rr = (g: G, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, r)); };
export const paintScreen = (cv: HTMLCanvasElement, W: number, H: number, f: number, R: Rect4 | null) => {
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const g = cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); if (!R || !FEED.cv) return;
  const k = W / 1080, u = R.full, b = (R.kind === "thought" ? 26 : 22) * (1 - u) + (u >= 0.999 ? 0 : 6 * u), { x, y, w, h } = R; g.setTransform(k, 0, 0, k, 0, 0); g.lineJoin = "round"; g.imageSmoothingQuality = "high";
  const box = (d: number, c: string, dy = 0) => { rr(g, x - d, y - d + dy, w + 2 * d, h + 2 * d, R.r + d); g.fillStyle = c; g.fill(); };
  if (u < 0.999) {
    g.save(); g.shadowColor = "rgba(20,10,60,0.45)"; g.shadowBlur = 46 * k; g.shadowOffsetY = 22 * k; box(b + 9, INK); g.restore();
    if (R.kind === "screen") { // the roller: a broad flat box above, two short straps to the ceiling, a broad flat foot bar
      const a = 1 - u; g.globalAlpha = Math.min(1, a * 3); for (const q of [0.2, 0.8]) { g.fillStyle = INK; g.fillRect(x + w * q - 17, -40, 34, Math.max(0, y)); g.fillStyle = "#e8246c"; g.fillRect(x + w * q - 9, -40, 18, Math.max(0, y)); }
      g.globalAlpha = 1; box(b + 9, INK); box(b, "#ffd23c"); const bar = (yy: number, hh: number, c: string, e: number) => { rr(g, x - b - e - 8, yy - 8, w + 2 * (b + e) + 16, hh + 16, 20); g.fillStyle = INK; g.fill(); rr(g, x - b - e, yy, w + 2 * (b + e), hh, 14); g.fillStyle = c; g.fill(); }; g.globalAlpha = Math.min(1, a * 4); bar(y - b - 44, 50, "#e8246c", 10); bar(y + h + b - 10, 30, "#e8246c", 4); g.globalAlpha = 1;
    } else { box(b + 9, INK); box(b, "#ffffff"); // the tail: two soft squares that lead down to his head
      const a = Math.min(1, (1 - u) * 3); for (const [dx, dy, s] of [[0.52, 46, 27], [0.505, 92, 17]]) { const X = x + w * dx, Y = y + h + b + dy - 8, q = s * a; rr(g, X - q - 8, Y - q - 8, 2 * q + 16, 2 * q + 16, q * 0.5 + 6); g.fillStyle = INK; g.fill(); rr(g, X - q, Y - q, 2 * q, 2 * q, q * 0.5); g.fillStyle = "#ffffff"; g.fill(); } }
  }
  // the picture: from the square middle of the frame to the whole frame
  const S = FEED.cv, sw = S.width, sh0 = sw * (h / w), sy0 = SQ_Y * S.height, uu = Math.max(0, Math.min(1, (h / w - 1) / (1920 / 1080 - 1))), sh = Math.min(S.height, sh0), sy = Math.min(S.height - sh, sy0 * (1 - uu)); g.save(); rr(g, x, y, w, h, R.r); g.clip(); g.drawImage(S, 0, sy, sw, sh, x, y, w, h);
  if (u < 0.6) { const q = g.createLinearGradient(x, y, x + w, y + h); q.addColorStop(0, `rgba(255,255,255,${0.2 * (1 - u)})`); q.addColorStop(0.3, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(x, y, w, h); } g.restore();
  if (u < 0.999) { rr(g, x, y, w, h, R.r); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); } void f;
};
