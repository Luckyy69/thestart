// OWNER: agent b (interior / props). THE TEST CARD: the full-frame SCREEN-SPACE overlay of shot 3 (story TC / TC_HINTS / tcAt), drawn by
// Blind.tsx OVER the 3D layer and UNDER the captions + watermark. THE HEART OF THE VIDEO: the viewer really does the blind-spot test on
// it (LEFT eye closed, RIGHT eye on the cross, phone closer: the dot VANISHES at ~20 cm). Built to WORK on a phone:
//   - ONE static SVG in the 1440 x 2560 viewBox (= the final output pixels; exact at every render scale), OPAQUE over the whole frame,
//     built ONCE (module constant): nothing in it depends on the frame. Only the slide-in transform (110-126) changes; from TC.locked to
//     TC.f1 the DOM is identical on every frame (no transform at all) = PIXEL-IDENTICAL.
//   - THE CARD (TC.card, y 330 .. 2130, edge to edge, its rounded corners off-screen): ONE flat warm off-white (TC.paper): no gradient,
//     texture, vignette or grain anywhere on the card. A thin ink edge top + bottom; a soft static shadow onto the bottom band only.
//   - THE CROSS (TC.cross, total span crossLen, stroke crossW, square ends) + THE DOT (TC.dot, a solid disc dotD): TC.ink. NOTHING within
//     TC.clear of the dot except plain card (checked at module load: a hint box inside the clear circle throws).
//   - THE BANDS (y < 330: the watermark; y > 2130: the captions): a calm static dark-blue gradient + a few dim static dots (none in the
//     watermark corner, none on the caption line).
//   - THE HINTS (TC_HINTS boxes; Inter Display Black / DejaVu Sans Bold, TC.ink): a DRAWN closed eye + "LEFT EYE CLOSED"; an arrow up to
//     the cross + "STARE HERE"; a drawn phone + a double arrow + "MOVE YOUR PHONE CLOSER"; a small static BEAN (hair cap, coral striped
//     tee) with his LEFT hand slapped over his LEFT eye (screen-right), his right eye open, looking up at the cross.
//   - THE SLIDE (tcAt(f).y, 110-126): the whole overlay translates up from below; its leading edge = an inked line on the band's top with
//     a soft shadow onto the street (scaled in with the rise: no pop at 110); the band continues below the frame (the 24 px overshoot
//     never exposes the street at the bottom).
import React from "react";
import { AbsoluteFill } from "remotion";
import { TC, TC_HINTS, tcAt } from "./story";

const FONT = "'Inter Display', Inter, 'DejaVu Sans', 'Liberation Sans', sans-serif";
const INK = TC.ink;
const SKIN = "#ffdcc0", HAIR = "#6a3b22", TEE = "#ff6a4a", STRIPE = "#fff0d8", IRIS = "#b8742a";

// ---- the clear-circle guard (a layout mistake must never ship: it would break the test) ----
const boxDist = (b: [number, number, number, number], p: [number, number]) => Math.hypot(Math.max(b[0] - p[0], 0, p[0] - b[2]), Math.max(b[1] - p[1], 0, p[1] - b[3]));
for (const k of Object.keys(TC_HINTS) as (keyof typeof TC_HINTS)[]) {
  if (boxDist(TC_HINTS[k].box, TC.dot) < TC.clear) throw new Error(`test card: hint "${k}" inside the dot's clear circle`);
}
if (Math.min(TC.dot[1] - TC.card[1], TC.card[3] - TC.dot[1]) < TC.clear) throw new Error("test card: the card edge is inside the dot's clear circle");

// ---- small static band dots (seeded; never near the watermark corner or the caption line) ----
const rnd = (i: number, k: number) => { const s = Math.sin(i * 91.7 + k * 47.3) * 31871.519; return s - Math.floor(s); };
const BAND_DOTS: [number, number, number, number][] = [];
for (let i = 0; BAND_DOTS.length < 34 && i < 400; i++) {
  const top = i % 2 === 0, x = 30 + rnd(i, 1) * 1380, y = top ? 30 + rnd(i, 2) * 260 : 2190 + rnd(i, 2) * 340;
  if (top && x < 640 && y > 150 && y < 330) continue;           // the watermark
  if (!top && y > 2220 && y < 2400) continue;                   // the caption line
  BAND_DOTS.push([x, y, 2 + rnd(i, 3) * 3.5, 0.12 + rnd(i, 4) * 0.16]);
}

/** a drawn CLOSED eye (a lid arc with lashes), centre (x, y), half-width w */
const ClosedEye: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const h = w * 0.42, lash = (a: number) => {
    const px = x + Math.cos(a) * w * 0.98, py = y - h * 0.35 + Math.sin(a) * h * 1.25;
    return <line key={a} x1={px} y1={py} x2={px + Math.cos(a) * w * 0.32} y2={py + Math.sin(a) * w * 0.32} stroke={INK} strokeWidth={w * 0.11} strokeLinecap="round" />;
  };
  return (
    <g>
      <path d={`M ${x - w} ${y - h * 0.35} Q ${x} ${y + h * 1.6} ${x + w} ${y - h * 0.35}`} fill="none" stroke={INK} strokeWidth={w * 0.15} strokeLinecap="round" />
      {[0.62, 0.95, 1.29, 1.62, 1.95].map((d) => lash(Math.PI * 0.5 + (d - 1.29) * 0.9))}
    </g>
  );
};

/** a drawn phone (rounded body, screen, a speaker slot; a tiny cross + dot on its screen) */
const Phone: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => {
  const w = h * 0.52;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={w * 0.2} fill="#3a5ad8" stroke={INK} strokeWidth={8} />
      <rect x={x - w / 2 + 11} y={y - h / 2 + 22} width={w - 22} height={h - 46} rx={6} fill="#dff0ff" stroke={INK} strokeWidth={4} />
      <line x1={x - 10} y1={y - h / 2 + 11} x2={x + 10} y2={y - h / 2 + 11} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <line x1={x - w * 0.2} y1={y - 7} x2={x - w * 0.2} y2={y + 7} stroke={INK} strokeWidth={4} />
      <line x1={x - w * 0.2 - 7} y1={y} x2={x - w * 0.2 + 7} y2={y} stroke={INK} strokeWidth={4} />
      <circle cx={x + w * 0.2} cy={y} r={5} fill={INK} />
    </g>
  );
};

/** a double-headed arrow from (x0, y0) to (x1, y1) */
const DArrow: React.FC<{ x0: number; y0: number; x1: number; y1: number; w?: number }> = ({ x0, y0, x1, y1, w = 12 }) => {
  const a = Math.atan2(y1 - y0, x1 - x0), L = w * 2.6, hw = w * 1.9;
  const head = (x: number, y: number, d: number) => {
    const bx = x - Math.cos(a) * L * d, by = y - Math.sin(a) * L * d, nx = -Math.sin(a) * hw, ny = Math.cos(a) * hw;
    return <path d={`M ${x} ${y} L ${bx + nx} ${by + ny} L ${bx - nx} ${by - ny} Z`} fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
  };
  return (
    <g>
      <line x1={x0 + Math.cos(a) * L * 0.8} y1={y0 + Math.sin(a) * L * 0.8} x2={x1 - Math.cos(a) * L * 0.8} y2={y1 - Math.sin(a) * L * 0.8} stroke={INK} strokeWidth={w} />
      {head(x1, y1, 1)}{head(x0, y0, -1)}
    </g>
  );
};

/** the small static BEAN: his LEFT hand slapped over his LEFT eye (screen-right), his right eye (screen-left) open, looking up-left at
 *  the cross. Drawn in the TC_HINTS.bean box. */
const Bean: React.FC = () => {
  const [x0, y0, x1, y1] = TC_HINTS.bean.box, cx = (x0 + x1) / 2;
  const hx = cx - 6, hy = y0 + 150, rx = 112, ry = 100;
  const torsoY = hy + ry - 14, lw = 7;
  const torso = `M ${cx - 150} ${y1 + 40} C ${cx - 150} ${torsoY + 40}, ${cx - 110} ${torsoY + 8}, ${cx} ${torsoY + 6} C ${cx + 110} ${torsoY + 8}, ${cx + 150} ${torsoY + 40}, ${cx + 150} ${y1 + 40}`;
  const arm = `M ${cx + 112} ${y1 + 20} C ${cx + 160} ${torsoY + 40}, ${cx + 150} ${hy + 70}, ${hx + 70} ${hy + 30}`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <clipPath id="tcBeanClip"><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={28} /></clipPath>
      <g clipPath="url(#tcBeanClip)">
        <path d={torso + " Z"} fill={TEE} stroke={INK} strokeWidth={lw} />
        <clipPath id="tcBeanTee"><path d={torso + " Z"} /></clipPath>
        <g clipPath="url(#tcBeanTee)">{[0, 1, 2].map((i) => <path key={i} d={`M ${cx - 160} ${torsoY + 66 + i * 44} Q ${cx} ${torsoY + 52 + i * 44} ${cx + 160} ${torsoY + 66 + i * 44}`} fill="none" stroke={STRIPE} strokeWidth={16} />)}</g>
        <path d={torso} fill="none" stroke={INK} strokeWidth={lw} />
        {/* his LEFT arm (screen-right): a coral sleeve + skin forearm up to the eye */}
        <path d={arm} fill="none" stroke={INK} strokeWidth={52} />
        <path d={arm} fill="none" stroke={SKIN} strokeWidth={38} />
        <path d={`M ${cx + 112} ${y1 + 20} C ${cx + 150} ${torsoY + 70}, ${cx + 150} ${torsoY + 50}, ${cx + 148} ${torsoY + 34}`} fill="none" stroke={INK} strokeWidth={64} />
        <path d={`M ${cx + 112} ${y1 + 20} C ${cx + 150} ${torsoY + 70}, ${cx + 150} ${torsoY + 50}, ${cx + 148} ${torsoY + 34}`} fill="none" stroke={TEE} strokeWidth={50} />
      </g>
      {/* ears */}
      <ellipse cx={hx - rx + 2} cy={hy + 14} rx={20} ry={26} fill={SKIN} stroke={INK} strokeWidth={lw} />
      <ellipse cx={hx + rx - 2} cy={hy + 14} rx={20} ry={26} fill={SKIN} stroke={INK} strokeWidth={lw} />
      {/* the head */}
      <ellipse cx={hx} cy={hy} rx={rx} ry={ry} fill={SKIN} stroke={INK} strokeWidth={lw} />
      {/* the hair cap + a tuft */}
      <path d={`M ${hx - rx + 2} ${hy - 8} C ${hx - rx + 6} ${hy - ry - 16}, ${hx + rx - 6} ${hy - ry - 16}, ${hx + rx - 2} ${hy - 8} C ${hx + rx - 22} ${hy - 50}, ${hx + 56} ${hy - 60}, ${hx + 32} ${hy - 44} C ${hx + 10} ${hy - 64}, ${hx - 30} ${hy - 48}, ${hx - 46} ${hy - 58} C ${hx - 72} ${hy - 44}, ${hx - rx + 16} ${hy - 40}, ${hx - rx + 2} ${hy - 8} Z`} fill={HAIR} stroke={INK} strokeWidth={lw} />
      <path d={`M ${hx - 12} ${hy - ry - 2} L ${hx - 30} ${hy - ry - 36} L ${hx + 10} ${hy - ry} Z`} fill={HAIR} stroke={INK} strokeWidth={6} />
      {/* his RIGHT eye (screen-left): open, looking up-left at the cross */}
      <ellipse cx={hx - 40} cy={hy + 6} rx={27} ry={31} fill="#fffaf2" stroke={INK} strokeWidth={6} />
      <circle cx={hx - 49} cy={hy - 4} r={15} fill={IRIS} stroke={INK} strokeWidth={3} />
      <circle cx={hx - 51} cy={hy - 6} r={8} fill={INK} />
      <circle cx={hx - 46} cy={hy - 11} r={3.5} fill="#ffffff" />
      <path d={`M ${hx - 70} ${hy - 38} Q ${hx - 42} ${hy - 50} ${hx - 16} ${hy - 36}`} fill="none" stroke={INK} strokeWidth={7} />
      {/* the cheeky grin */}
      <path d={`M ${hx - 44} ${hy + 56} Q ${hx - 6} ${hy + 82} ${hx + 22} ${hy + 52}`} fill="none" stroke={INK} strokeWidth={7} />
      {/* his LEFT hand flat over his LEFT eye (screen-right): four fingers + a palm + the thumb */}
      <g transform={`translate(${hx + 44} ${hy + 2}) rotate(-14)`}>
        {[-27, -9, 9, 27].map((dx, i) => <rect key={i} x={dx - 9.5} y={-62 + Math.abs(dx - 4) * 0.4} width={19} height={58} rx={9.5} fill={SKIN} stroke={INK} strokeWidth={5} />)}
        <ellipse cx={0} cy={8} rx={43} ry={36} fill={SKIN} stroke={INK} strokeWidth={6} />
        <path d="M -36 2 Q -58 -6 -62 -30" fill="none" stroke={INK} strokeWidth={22} />
        <path d="M -36 2 Q -58 -6 -62 -30" fill="none" stroke={SKIN} strokeWidth={11} />
      </g>
    </g>
  );
};

const txt = (k: "eye" | "stare" | "closer", x: number, size: number) => {
  const [, b, , d] = TC_HINTS[k].box;
  return <text x={x} y={(b + d) / 2} fontFamily={FONT} fontWeight={900} fontSize={size} letterSpacing={1} fill={INK} textAnchor="start" dominantBaseline="central">{TC_HINTS[k].text}</text>;
};

/** THE CARD: built ONCE (a module constant), so the locked overlay is the same DOM on every frame */
const CARD = (() => {
  const [, cy0, , cy1] = TC.card, [cx, cy] = TC.cross, [dx, dy] = TC.dot, L = TC.crossLen / 2;
  const eb = TC_HINTS.eye.box, sb = TC_HINTS.stare.box, cb = TC_HINTS.closer.box;
  const eyeMidY = (eb[1] + eb[3]) / 2, clMidY = (cb[1] + cb[3]) / 2;
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${TC.w} ${TC.h}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0, display: "block" }}>
      <defs>
        <linearGradient id="tcBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={TC.backdropDk} /><stop offset="0.13" stopColor={TC.backdrop} /><stop offset="0.87" stopColor={TC.backdrop} /><stop offset="1" stopColor={TC.backdropDk} />
        </linearGradient>
        <linearGradient id="tcShadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.45} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient>
      </defs>
      {/* the bands */}
      <rect x={0} y={0} width={TC.w} height={TC.h} fill="url(#tcBand)" />
      {BAND_DOTS.map(([x, y, r, a], i) => <circle key={i} cx={x} cy={y} r={r} fill="#dfe8ff" opacity={a} />)}
      <rect x={0} y={0} width={TC.w} height={7} fill={INK} />
      {/* the card's static shadow on the bottom band */}
      <rect x={0} y={cy1} width={TC.w} height={46} fill="url(#tcShadow)" />
      {/* THE CARD: one flat colour */}
      <rect x={-TC.radius - 10} y={cy0} width={TC.w + 2 * TC.radius + 20} height={cy1 - cy0} rx={TC.radius} fill={TC.paper} stroke={INK} strokeWidth={6} />
      {/* THE CROSS + THE DOT */}
      <rect x={cx - L} y={cy - TC.crossW / 2} width={TC.crossLen} height={TC.crossW} fill={INK} />
      <rect x={cx - TC.crossW / 2} y={cy - L} width={TC.crossW} height={TC.crossLen} fill={INK} />
      <circle cx={dx} cy={dy} r={TC.dotD / 2} fill={INK} />
      {/* LEFT EYE CLOSED */}
      <ClosedEye x={eb[0] + 62} y={eyeMidY - 8} w={58} />
      {txt("eye", eb[0] + 150, 68)}
      {/* STARE HERE + an arrow up to the cross */}
      <line x1={cx} y1={sb[1] + 34} x2={cx} y2={cy + L + 40} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d={`M ${cx} ${cy + L + 18} L ${cx - 20} ${cy + L + 48} L ${cx + 20} ${cy + L + 48} Z`} fill={INK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {txt("stare", sb[0] + 30, 62)}
      {/* MOVE YOUR PHONE CLOSER: a phone + a double arrow (closer <-> away) */}
      <Phone x={cb[0] + 46} y={clMidY} h={140} />
      <DArrow x0={cb[0] + 112} y0={clMidY + 44} x1={cb[0] + 160} y1={clMidY - 44} w={9} />
      {txt("closer", cb[0] + 196, 56)}
      {/* the small BEAN covering his left eye */}
      <Bean />
    </svg>
  );
})();

/** the overlay at global frame f (null when off). Locked (126 .. 345): no transform, the same static DOM = pixel-identical frames. */
export const TestCard: React.FC<{ f: number }> = ({ f }) => {
  const s = tcAt(f);
  if (!s.on) return null;
  const k = TC.h / 1920; // final px -> the composition's CSS px (the comp is 1080 x 1920; the viewBox is 1440 x 2560)
  if (s.locked) return <AbsoluteFill>{CARD}</AbsoluteFill>;
  const sh = Math.max(0, Math.min(1, (TC.h - s.y) / 300));
  return (
    <AbsoluteFill style={{ transform: `translateY(${(s.y / k).toFixed(2)}px)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: -90, height: 90, background: "linear-gradient(to bottom, rgba(10,8,20,0), rgba(10,8,20,0.42))", opacity: sh }} />
      {CARD}
      <div style={{ position: "absolute", left: 0, right: 0, top: "100%", height: 120, background: TC.backdropDk }} />
    </AbsoluteFill>
  );
};
