// OWNER: overlays. THE HOOK TEXT as one compact block on the calm wall (same letters, ink and yellow key word as common/HookText.tsx; every line has its own size). Fully visible on frame 0; a small settle; eases out by HOOK_OUT; back again over the last frames (the loop closes without a jump).
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { hookTextState } from "../common/HookText";
import { HOOK_LINES, HOOK_OUT, HOOK_TOP, HOOK_X, HOOK_PULSE, HOOK_BACK, smooth } from "./story";
export const Hook: React.FC = () => {
  const f0 = useCurrentFrame(), back = smooth((f0 - HOOK_BACK) / 5), f = back > 0 ? 0 : f0, { width } = useVideoConfig(), k = width / 1080, S = hookTextState(f, HOOK_OUT, 8, 7); if (!S.visible) return null;
  const d = f - HOOK_PULSE[0], KEY = [[0, 1], [2, 1.06], [5, 0.98], [8, 1.02], [12, 1]]; let q = 1; if (d >= 0 && d < 12) { let i = 0; while (i < 3 && d >= KEY[i + 1][0]) i++; q = KEY[i][1] + (KEY[i + 1][1] - KEY[i][1]) * smooth((d - KEY[i][0]) / (KEY[i + 1][0] - KEY[i][0])); }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: `${(HOOK_X - 0.5) * 100}%`, width: "100%", top: `${HOOK_TOP * 100}%`, textAlign: "center", transformOrigin: "50% 0%", transform: `translateY(${(f > 20 ? 0 : S.lift) * k}px) scale(${1 + (S.scale - 1) * 0.5})`, opacity: back > 0 ? back : S.opacity, fontFamily: "'Inter Display', 'Inter', 'Liberation Sans', Arial, sans-serif", fontWeight: 900, whiteSpace: "nowrap" }}>
        {HOOK_LINES.map(([parts, px], i) => <div key={i} style={{ fontSize: px * k, lineHeight: 1.0, letterSpacing: -0.024 * px * k, wordSpacing: 0.1 * px * k, color: "#ffffff", WebkitTextStroke: `${0.17 * px * k}px #1d1424`, paintOrder: "stroke fill", textShadow: `0 ${0.05 * px * k}px ${0.09 * px * k}px rgba(10,6,16,0.45)` }}>{parts.map(([s, key], j) => <span key={j} style={{ display: "inline-block", whiteSpace: "pre", color: key ? "#ffcf3a" : "#ffffff", transform: key ? `scale(${q})` : undefined }}>{s}</span>)}</div>)}
      </div>
    </AbsoluteFill>
  );
};
