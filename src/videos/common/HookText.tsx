// Bean Stories HOOK TEXT (channel standard 2026-12-11, user-approved): every short opens with a BIG bold hook headline at the top of the
// frame for frames 0..~75 (2.5 s): 2-3 lines, <= 11 chars per line, WHITE with a thick dark outline, ONE key word YELLOW, the same look as
// the thumbnail headline (branding/thumb_*.html: "Inter Display" 900, line-height .95, letter-spacing -4px @150px, a 24px #1d1424 stroke
// painted under the fill, the key word #ffcf3a). It is ALREADY FULLY VISIBLE ON FRAME 0 (no fade-in: a scroll-stopper; a small punch-in
// settle 1.08 -> 1 over the first frames gives motion from frame 1), sits BELOW the watermark band (common/Watermark.tsx: 7.8-11.1 % of
// the frame height) and eases out (fade + lift + shrink) to be gone by `out`. Keep BEAN's face below its bottom edge (~26.5 % of the frame
// height with the defaults) on every frame it shows; captions stay hidden or at the bottom while it is up.
// Usage: <HookText lines={["YOUR HOUSE", "HAS A *SMELL*"]} out={75} pulseAt={[25]} wordGap={0.2} />   ("*WORD*" marks the yellow key word)
// Every size is specified at 1080 x 1920 and scales with the composition width (stills at --scale 0.4 match the 1440 x 2560 final).
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export type HookTextProps = {
  /** the lines, top to bottom; wrap the key word in asterisks: "HAS A *SMELL*" */
  lines: string[];
  /** the frame the ease-out ENDS (nothing is drawn from here on) */
  out?: number;
  /** the ease-out length in frames */
  outDur?: number;
  /** the block's top edge, fraction of the frame height (default 0.125: just under the watermark band) */
  top?: number;
  /** the max font size in px at 1080 wide (every line shares one size; it shrinks so the widest line fits `maxW`) */
  size?: number;
  /** the widest line's max width, fraction of the frame width */
  maxW?: number;
  /** the key-word colour (the thumbnail yellow) */
  accent?: string;
  /** frames where the key word punches (a quick 1 -> 1.12 -> 1 scale, e.g. on the spoken key word) */
  pulseAt?: number[];
  /** frames of the punch-in settle at the start (scale 1.08 -> 1, fully opaque throughout) */
  settle?: number;
  /** extra space between words (em; default 0 = the thumbnail spacing). (smell QA A#18: at phone size the gaps vanished: 0.2 for new shorts) */
  wordGap?: number;
  /** (Eyetwitch QA B13) a BIGGER punch with a bounce: 1 -> 1.18 -> 0.95 -> 1.03 -> 1 over 12 frames (default off: the 1.12 bump) */
  pulseBounce?: boolean;
};

const INK = "#1d1424";
// Inter Display Black advance widths (em), measured from InterDisplay-Black.otf: used to fit the widest line to maxW
const EM: Record<string, number> = {
  A: 0.764, B: 0.65, C: 0.73, D: 0.711, E: 0.632, F: 0.605, G: 0.74, H: 0.727, I: 0.281, J: 0.585, K: 0.729, L: 0.575, M: 0.925, N: 0.738,
  O: 0.746, P: 0.648, Q: 0.746, R: 0.666, S: 0.685, T: 0.656, U: 0.705, V: 0.75, W: 1.037, X: 0.741, Y: 0.73, Z: 0.652, " ": 0.184, "!": 0.27,
  "?": 0.605, ".": 0.266, ",": 0.266, "'": 0.286, "0": 0.682, "1": 0.413, "2": 0.63, "3": 0.638, "4": 0.69, "5": 0.618, "6": 0.646, "7": 0.579,
  "8": 0.642, "9": 0.646,
};
const LS = -4 / 150;     // letter-spacing (em), as the thumbnail
const STROKE = 24 / 150; // stroke width (em): half of it shows outside the glyph (paint-order: stroke under the fill)
const lineEm = (s: string, gap = 0) => { const t = s.replace(/\*/g, "").toUpperCase(); return [...t].reduce((a, c) => a + (EM[c] ?? 0.7) + LS + (c === " " ? gap : 0), 0) + STROKE; };
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

/** the hook headline's on-screen state at frame f (exported for tests / layout checks): opacity, scale, lift (px @1080), visible */
export const hookTextState = (f: number, out = 75, outDur = 13, settle = 7) => {
  if (f < 0 || f >= out) return { visible: false, opacity: 0, scale: 1, lift: 0 };
  const e = sm((f - (out - outDur)) / outDur);                         // 0 .. 1 over the ease-out
  const s0 = 1 + 0.08 * (1 - sm(f / Math.max(1, settle)));             // the punch-in settle (opaque from frame 0)
  return { visible: true, opacity: 1 - e, scale: s0 * (1 - 0.08 * e), lift: -46 * e };
};

export const HookText: React.FC<HookTextProps> = ({ lines, out = 75, outDur = 13, top = 0.125, size = 140, maxW = 0.92, accent = "#ffcf3a", pulseAt = [], settle = 7, wordGap = 0, pulseBounce = false }) => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const S = hookTextState(f, out, outDur, settle);
  if (!S.visible) return null;
  const k = width / 1080;
  const px = Math.min(size, (maxW * 1080) / Math.max(...lines.map((l) => lineEm(l, wordGap)), 0.1)) * k;
  // the key word's punch: a quick scale bump on each pulse frame (lasts 8 frames)
  const pulse = pulseAt.reduce((a, p) => { const d = f - p; return d >= 0 && d < 8 ? Math.max(a, Math.sin((d / 8) * Math.PI)) : a; }, 0);
  const BK = [[0, 1], [2, 1.18], [5, 0.95], [8, 1.03], [12, 1]];
  const bounce = pulseAt.reduce((a, p) => {
    const d = f - p;
    if (d < 0 || d >= 12) return a;
    let i = 0; while (i < BK.length - 2 && d >= BK[i + 1][0]) i++;
    const u = sm((d - BK[i][0]) / (BK[i + 1][0] - BK[i][0]));
    return BK[i][1] + (BK[i + 1][1] - BK[i][1]) * u;
  }, 1);
  const keyScale = pulseBounce ? bounce : 1 + 0.12 * pulse;
  const shadow = `0 ${0.05 * px}px ${0.09 * px}px rgba(10,6,16,0.45)`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{
        position: "absolute", left: 0, right: 0, top: `${top * 100}%`, textAlign: "center", transformOrigin: "50% 0%",
        transform: `translateY(${S.lift * k}px) scale(${S.scale})`, opacity: S.opacity,
        fontFamily: "'Inter Display', 'Inter', 'Liberation Sans', Arial, sans-serif", fontWeight: 900, fontSize: px, lineHeight: 0.95,
        letterSpacing: LS * px, wordSpacing: wordGap * px, color: "#ffffff", whiteSpace: "nowrap",
      }}>
        {lines.map((ln, i) => (
          <div key={i}>
            {ln.split(/(\*[^*]+\*)/).filter(Boolean).map((part, j) => {
              const key = part.startsWith("*") && part.endsWith("*");
              const txt = key ? part.slice(1, -1) : part;
              return (
                <span key={j} style={{
                  WebkitTextStroke: `${STROKE * px}px ${INK}`, paintOrder: "stroke fill", textShadow: shadow, color: key ? accent : "#ffffff",
                  display: key ? "inline-block" : "inline", transform: key ? `scale(${keyScale})` : undefined, transformOrigin: "50% 60%",
                  whiteSpace: "pre",
                }}>{txt}</span>
              );
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
