// OWNER: lead (sets). Painted signs.
export const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** big display letters with a thick ink edge, centred on (x, y), at most maxW wide */
export const sign = (g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, fill: string, ink = "#241736", sw = 0.16, maxW = 1e4) => { g.save(); g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = px * sw; g.strokeStyle = ink; if (sw > 0) g.strokeText(s, x, y, maxW); g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore(); };
