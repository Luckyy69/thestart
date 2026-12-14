// OWNER: lead. THE SHARED GLYPHS of "Name Gone" (every name bubble, the "?" and the meme's loading spinners are drawn by these, so they all
// match: fx (the name bubbles of nameBubbleAt, the "?"), cast (the spinner eyes of the meme), body (nothing: its labels are its own)):
//   drawNameBubble THE NAME BUBBLE: a ROUNDED-RECT white speech bubble with a THICK ink edge + a small triangular tail at the bottom (toward
//                  the speaker), holding bold ink capitals (the name word in coral): "SAM", "HI, I'M SAM!", "SAM!". It can be typed word by
//                  word (typed), SEALED (a cream tape strip across it + the text swapped for "…": unopened), squashed (the bonk) and dusty.
//                  NEVER a tube / tail / worm: the tail is a short blunt triangle.
//   drawAsk        THE "?": a bold yellow question mark with a thick ink edge (the frame-0 + loop "?" over BEAN's crown).
//   drawSpinner    THE LOADING SPINNER (THE MEME's eyes): a ring of 8 round dots on a white disc, one bright dot chasing round (angle), the
//                  others fading behind it; `ping` turns it into a small green check (the reboot at 500).
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { NM_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const NAMES = ["SAM", "SAM!"];
/** draw a NAME BUBBLE centred on (cx, cy), `w` px wide (height 0.62 w), its tail at the bottom-left (tail -1) or bottom-right (tail +1),
 *  holding `text` (upper case). o.typed 0..1 = the fraction of the WORDS shown (word by word, the bubble keeps its full size); o.seal 0..1 =
 *  the tape strip across it + the text replaced by "…" (unopened); o.squash 0..1 = the bonk squash (wider + flatter); o.dust 0..1 = a grey
 *  dust film + specks; o.alpha. The words "SAM" / "SAM!" are drawn in coral (bubbleName), the rest in ink; the text auto-fits the width. */
export const drawNameBubble = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w0: number,
  o: { tail?: -1 | 1; typed?: number; seal?: number; squash?: number; dust?: number; alpha?: number } = {}) => {
  const sq = Math.max(0, Math.min(1, o.squash ?? 0)), w = w0 * (1 + 0.18 * sq), h = w0 * 0.62 * (1 - 0.25 * sq), lw = Math.max(2, w0 * 0.045);
  const r = h * 0.42, tail = o.tail ?? -1, x0 = cx - w / 2, y0 = cy - h / 2, seal = Math.max(0, Math.min(1, o.seal ?? 0));
  g.save();
  g.globalAlpha *= o.alpha ?? 1;
  const shape = () => {
    g.beginPath();
    g.moveTo(x0 + r, y0); g.lineTo(x0 + w - r, y0); g.arcTo(x0 + w, y0, x0 + w, y0 + r, r); g.lineTo(x0 + w, y0 + h - r); g.arcTo(x0 + w, y0 + h, x0 + w - r, y0 + h, r);
    const tx = cx + tail * w * 0.24;
    g.lineTo(tx + w * 0.07, y0 + h); g.lineTo(tx + tail * w * 0.1, y0 + h + h * 0.32); g.lineTo(tx - w * 0.07, y0 + h);
    g.lineTo(x0 + r, y0 + h); g.arcTo(x0, y0 + h, x0, y0 + h - r, r); g.lineTo(x0, y0 + r); g.arcTo(x0, y0, x0 + r, y0, r); g.closePath();
  };
  shape(); g.lineJoin = "round"; g.strokeStyle = NM_PAL.bubbleInk; g.lineWidth = lw * 2; g.stroke();
  g.fillStyle = NM_PAL.bubble; g.fill();
  g.save(); shape(); g.clip(); g.fillStyle = "rgba(120,130,170,0.16)"; g.fillRect(x0, y0 + h * 0.74, w, h * 0.3); g.restore();
  // the words (typed word by word) or "…" when sealed
  g.textAlign = "center"; g.textBaseline = "middle";
  if (seal > 0.5) {
    for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx + (i - 1) * w * 0.16, cy, h * 0.09, 0, Math.PI * 2); g.fillStyle = NM_PAL.bubbleInk; g.fill(); }
  } else {
    const words = text.split(" "), nShow = Math.max(1, Math.round(Math.max(0, Math.min(1, o.typed ?? 1)) * words.length));
    let px = h * 0.56;
    g.font = `900 ${px}px ${FONT}`;
    const full = g.measureText(text).width;
    if (full > w * 0.84) { px *= (w * 0.84) / full; g.font = `900 ${px}px ${FONT}`; }
    const sp = g.measureText(" ").width;
    let x = cx - g.measureText(text).width / 2;
    words.forEach((wd, i) => {
      const ww = g.measureText(wd).width;
      if (i < nShow) {
        g.fillStyle = NAMES.includes(wd.replace(/[^A-Z!]/g, "")) ? NM_PAL.bubbleName : NM_PAL.bubbleInk;
        g.textAlign = "left"; g.fillText(wd, x, cy + h * 0.03);
      }
      x += ww + sp;
    });
    g.textAlign = "center";
  }
  // the tape strip (sealed): a cream band across the bubble, slightly tilted, ink-edged
  if (seal > 0.02) {
    g.save(); g.globalAlpha *= seal; g.translate(cx, cy); g.rotate(-0.25);
    g.fillStyle = NM_PAL.tape; g.strokeStyle = NM_PAL.bubbleInk; g.lineWidth = lw * 0.6;
    g.fillRect(-w * 0.6, -h * 0.12, w * 1.2, h * 0.24); g.strokeRect(-w * 0.6, -h * 0.12, w * 1.2, h * 0.24); g.restore();
  }
  // dust: a grey film + specks (deterministic)
  const dust = Math.max(0, Math.min(1, o.dust ?? 0));
  if (dust > 0.02) {
    g.save(); shape(); g.clip(); g.fillStyle = `rgba(150,140,140,${0.35 * dust})`; g.fillRect(x0, y0, w, h);
    for (let i = 0; i < 18; i++) { const a = Math.sin(i * 91.7) * 0.5 + 0.5, b = Math.sin(i * 37.3 + 1) * 0.5 + 0.5; g.beginPath(); g.arc(x0 + a * w, y0 + b * h, lw * 0.5, 0, Math.PI * 2); g.fillStyle = `rgba(110,100,100,${0.7 * dust})`; g.fill(); }
    g.restore();
  }
  g.restore();
};

/** draw THE "?" centred on (cx, cy), `h` px tall: bold yellow with a thick ink edge + a pale highlight; k 0..1 its alpha */
export const drawAsk = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, k = 1) => {
  if (k < 0.01) return;
  g.save(); g.globalAlpha *= Math.min(1, k);
  g.font = `900 ${Math.round(h * 1.25)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.strokeStyle = NM_PAL.ink; g.lineWidth = h * 0.16; g.strokeText("?", cx, cy);
  g.fillStyle = NM_PAL.ask; g.fillText("?", cx, cy);
  g.restore();
};

/** draw a LOADING SPINNER centred on (cx, cy), radius r px: a white disc with an ink rim, a ring of 8 round dots; the bright dot sits at
 *  `angle` (rad, clockwise from up) and the dots behind it fade (a classic loading chase); ping 0..1 cross-fades it into a green check. */
export const drawSpinner = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, angle: number, ping = 0) => {
  g.save();
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = r * 0.1; g.strokeStyle = NM_PAL.ink; g.stroke();
  const p = Math.max(0, Math.min(1, ping));
  if (p < 0.99) {
    g.globalAlpha = 1 - p;
    const head = Math.round(((angle / (Math.PI * 2)) % 1 + 1) % 1 * 8) % 8;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2, back = (head - i + 8) % 8, k = back === 0 ? 1 : Math.max(0.18, 1 - back * 0.22);
      g.beginPath(); g.arc(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, r * 0.13, 0, Math.PI * 2);
      g.fillStyle = back === 0 ? NM_PAL.spinnerHi : NM_PAL.spinner; g.globalAlpha = (1 - p) * k; g.fill();
    }
  }
  if (p > 0.01) {
    g.globalAlpha = p; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = NM_PAL.check; g.lineWidth = r * 0.22;
    g.beginPath(); g.moveTo(cx - r * 0.42, cy + r * 0.02); g.lineTo(cx - r * 0.1, cy + r * 0.34); g.lineTo(cx + r * 0.46, cy - r * 0.32); g.stroke();
  }
  g.restore();
};
