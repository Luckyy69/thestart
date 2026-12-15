// OWNER: agent b (overlays). THE GUARD INSERT (THE MEME "THE NIGHT-GUARD NOD", shot 3, 526-586 on the still C3meme: story saluteAt; global
// frame; wired by the lead in Hotel.tsx UNDER the wipe, the hook text, the captions and the watermark). The spec (lead):
//   - A round cream "brain window" porthole (insertRim warm cream rim, a thin ink ring) at INSERT_SCR (x, y fractions; r = fraction of the
//     frame WIDTH), screen-RIGHT of BEAN's head, never over his face or the FOLLOW board, never in the watermark corner; puffs in 526-532
//     (k with its overshoot), held, pops away 580-586 (round filled puffs).
//   - INSIDE it (insertBg night-navy + the warm desk-lamp glow): LEFTY at his desk, from the chest up (the SAME design as cast_ht_chars:
//     the periwinkle round blob, the navy security cap + gold star + the little headlamp lit), very serious: ON 545-551 he raises ONE open
//     flat mitten to his cap brim (salute: the mitten flat + level at the brim, the arm short + bent; NO fingers, NO thumb), held to 570,
//     down by 576; a tiny 4-point sparkle "ding" at the brim ON 551 (ding). Determined little flat mouth, eyes forward to the lens.
//   - It says: "your brain hired a security guard". Deterministic; pixel sizes at 1080 x 1920 and scaled; nothing pops on one frame.
// BUILT (agent b): svg in porthole units (1 = the porthole radius). The saluting arm is a SHORT, BENT, FAT stub (upper arm tucked behind the
// body, a fat forearm with a navy uniform CUFF, a flat oval mitten: no fingers, no thumb), both segments the same length (IK-clamped), the
// mitten travelling up the screen-LEFT side (never across the eyes) and landing level at the brim's left end. The other mitten rests on
// the desk. Pop-away: 6 filled cream puffs round the rim.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { saluteAt, HT_PAL, INSERT_SCR } from "./story";

const W = 1080, H = 1920;
const INK = "#241726";
type Pt = [number, number];
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lp = (a: Pt, b: Pt, u: number): Pt => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const star4 = (r: number) => `M0 ${-r} Q${r * 0.16} ${-r * 0.16} ${r} 0 Q${r * 0.16} ${r * 0.16} 0 ${r} Q${-r * 0.16} ${r * 0.16} ${-r} 0 Q${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`;
const star5 = (R: number, r: number) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R; return `${(Math.cos(a) * q).toFixed(4)},${(Math.sin(a) * q).toFixed(4)}`; }).join(" ");

// the arm (porthole units; y down): shoulder (inside the body), elbow + mitten at REST (on the desk) and at the SALUTE (level at the brim)
const SH: Pt = [-0.44, 0.4];
const E0: Pt = [-0.78, 0.52], H0: Pt = [-0.46, 0.7];
const E1: Pt = [-0.64, 0.14], H1: Pt = [-0.33, -0.13];   // (fix B7) the salute lands fully inside the rim, at the brim's left-centre
const UP = 0.36;   // the upper arm's length (both segments ~ equal)
/** a 2-bone IK elbow for shoulder S -> hand Hd, lengths a = b = UP, bending OUTWARD (screen-left) */
const elbowOf = (Hd: Pt, hint: Pt): Pt => {
  const dx = Hd[0] - SH[0], dy = Hd[1] - SH[1], d = Math.min(Math.hypot(dx, dy), 2 * UP - 1e-3), mx = SH[0] + dx / 2, my = SH[1] + dy / 2;
  const h = Math.sqrt(Math.max(0, UP * UP - (d / 2) ** 2)), nx = -dy / Math.hypot(dx, dy), ny = dx / Math.hypot(dx, dy);
  const c1: Pt = [mx + nx * h, my + ny * h], c2: Pt = [mx - nx * h, my - ny * h];
  return Math.hypot(c1[0] - hint[0], c1[1] - hint[1]) < Math.hypot(c2[0] - hint[0], c2[1] - hint[1]) ? c1 : c2;
};

export const GuardInsert: React.FC = () => {
  const f = useCurrentFrame();
  const S = saluteAt(f), P = HT_PAL;
  if (!S.on || S.k <= 0.01) return null;
  const cx = INSERT_SCR[0] * W, cy = INSERT_SCR[1] * H, r = INSERT_SCR[2] * W;
  const px = 1 / r;   // one 1080-px pixel in porthole units
  const sal = sm(S.salute);
  // the mitten path bows outward (screen-left) on the way up: never across the face
  const Hd: Pt = lp(H0, H1, sal); Hd[0] -= 0.1 * Math.sin(Math.PI * sal);
  const El = elbowOf(Hd, lp(E0, E1, sal));
  const dir: Pt = [Hd[0] - El[0], Hd[1] - El[1]], dl = Math.hypot(dir[0], dir[1]), ux = dir[0] / dl, uy = dir[1] / dl;
  const cuffA: Pt = [Hd[0] - ux * 0.17, Hd[1] - uy * 0.17], cuffB: Pt = [Hd[0] - ux * 0.08, Hd[1] - uy * 0.08];
  const mitRot = lerp(Math.atan2(uy, ux) * 180 / Math.PI, -6, sal);
  const breathe = 0.008 * Math.sin((f / 26) * Math.PI);
  const popU = f >= 580 ? Math.max(0, Math.min(1, (f - 580) / 6)) : 0;
  const ink = (w: number) => w * px;
  const seg = (a: Pt, b: Pt, w: number, col: string) => (
    <g>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={w + ink(14)} strokeLinecap="round" />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={col} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
  const eye = (sd: number) => {
    const ex = sd * 0.2, ey = 0.13;
    return (
      <g key={sd}>
        <ellipse cx={ex} cy={ey} rx={0.085} ry={0.11} fill="#fffaf2" stroke={INK} strokeWidth={ink(6)} />
        <ellipse cx={ex + 0.005} cy={ey + 0.02} rx={0.06} ry={0.075} fill="#2a1a3a" />
        <circle cx={ex - 0.018} cy={ey - 0.012} r={0.022} fill="#ffffff" />
        <circle cx={ex + 0.025} cy={ey + 0.05} r={0.01} fill="#ffffff" />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <clipPath id="htInsClip"><circle cx={0} cy={0} r={0.9} /></clipPath>
          <radialGradient id="htInsBg" cx={-0.55} cy={-0.1} r={1.5} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#c89a8a" /><stop offset="0.45" stopColor="#7a68a0" /><stop offset="1" stopColor={P.insertBg} />
          </radialGradient>
          <radialGradient id="htInsLamp" cx={0.16} cy={-0.25} r={0.3} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff6d0" stopOpacity={0.85} /><stop offset="1" stopColor="#fff0b0" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="htInsBody" x1={0} y1={-0.1} x2={0} y2={1.1} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={P.lefty} /><stop offset="1" stopColor={P.leftyDk} />
          </linearGradient>
        </defs>
        <g transform={`translate(${cx} ${cy}) scale(${r * S.k})`}>
          {/* the porthole rim (cream, ink rings, rivets) */}
          <circle cx={0} cy={0} r={1.04} fill={P.insertRim} stroke={INK} strokeWidth={ink(10)} />
          {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; return <circle key={i} cx={Math.cos(a) * 0.97} cy={Math.sin(a) * 0.97} r={0.022} fill="#d8b878" stroke={INK} strokeWidth={ink(3)} />; })}
          <g clipPath="url(#htInsClip)">
            <circle cx={0} cy={0} r={0.92} fill="url(#htInsBg)" />
            {/* the left room behind him: the round window with two stars, a wall line */}
            <circle cx={0.52} cy={-0.42} r={0.2} fill="#24306a" stroke={INK} strokeWidth={ink(6)} />
            <path d={star4(0.035)} transform="translate(0.47 -0.47)" fill={P.star} />
            <path d={star4(0.022)} transform="translate(0.58 -0.36)" fill={P.star} />
            <line x1={-1} y1={0.36} x2={1} y2={0.36} stroke="rgba(36,23,38,0.25)" strokeWidth={ink(4)} />
            <g transform={`translate(0 ${0.2 + breathe}) scale(1.18) translate(0 -0.2)`}>
              {/* the saluting arm's upper part (tucked behind the body) */}
              {seg(SH, El, 0.25, P.lefty)}
              {/* LEFTY's round wide body */}
              <ellipse cx={0} cy={0.56} rx={0.74} ry={0.63} fill="url(#htInsBody)" stroke={INK} strokeWidth={ink(10)} />
              {[-1, 1].map((sd) => <ellipse key={`b${sd}`} cx={sd * 0.36} cy={0.3} rx={0.1} ry={0.06} fill="#ff8a9a" opacity={0.5} />)}
              {[-1, 1].map(eye)}
              {/* the flat determined mouth */}
              <line x1={-0.07} y1={0.36} x2={0.07} y2={0.36} stroke={INK} strokeWidth={ink(8)} strokeLinecap="round" />
              {/* THE SECURITY CAP: a navy crown, a stiff peak, a gold star badge, the round HEADLAMP (lit: a soft glow, no beam) */}
              <path d="M -0.46 -0.04 Q -0.44 -0.42 0 -0.44 Q 0.44 -0.42 0.46 -0.04 Z" fill={P.guardCap} stroke={INK} strokeWidth={ink(8)} strokeLinejoin="round" />
              <path d="M -0.4 -0.3 Q 0 -0.36 0.4 -0.3" fill="none" stroke={P.guardCapDk} strokeWidth={ink(6)} />
              <path d="M -0.56 -0.06 Q 0 -0.12 0.56 -0.06 Q 0.58 0.0 0.5 0.02 Q 0 -0.02 -0.5 0.02 Q -0.58 0.0 -0.56 -0.06 Z" fill={P.guardCapDk} stroke={INK} strokeWidth={ink(7)} strokeLinejoin="round" />
              <polygon points={star5(0.07, 0.03)} transform="translate(-0.13 -0.22)" fill={P.capStar} stroke={INK} strokeWidth={ink(4)} strokeLinejoin="round" />
              <circle cx={0.16} cy={-0.25} r={0.3} fill="url(#htInsLamp)" />
              <circle cx={0.16} cy={-0.25} r={0.075} fill={P.headlamp} stroke={INK} strokeWidth={ink(5)} />
              <circle cx={0.16} cy={-0.25} r={0.048} fill={P.headlampLens} />
              {/* the desk edge in front of him + the other mitten resting on it */}
              <rect x={-1} y={0.74} width={2} height={0.3} fill={P.desk} stroke={INK} strokeWidth={ink(8)} />
              <rect x={-1} y={0.74} width={2} height={0.05} fill={P.deskDk} />
              <ellipse cx={0.5} cy={0.72} rx={0.14} ry={0.1} fill={P.lefty} stroke={INK} strokeWidth={ink(7)} />
              {/* the saluting forearm (a fat stub) + its navy uniform CUFF + ONE flat oval mitten (no fingers, no thumb) */}
              {seg(El, cuffB, 0.22, P.lefty)}
              {seg(cuffA, cuffB, 0.235, P.guardCap)}
              <ellipse cx={Hd[0]} cy={Hd[1]} rx={0.14} ry={lerp(0.1, 0.075, sal)} transform={`rotate(${mitRot} ${Hd[0]} ${Hd[1]})`} fill={P.lefty} stroke={INK} strokeWidth={ink(7)} />
              {S.ding > 0.02 ? (
                <g transform={`translate(${H1[0] + 0.16} ${H1[1] - 0.16})`} opacity={Math.min(1, S.ding * 1.4)}>
                  <path d={star4(0.11 * (0.6 + 0.4 * S.ding))} fill="#fffbe0" stroke={INK} strokeWidth={ink(3)} />
                  <circle cx={0.12} cy={-0.06} r={0.018 * S.ding} fill="#fffbe0" />
                </g>
              ) : null}
            </g>
            {/* a soft glass glint */}
            <path d="M -0.7 -0.42 A 0.82 0.82 0 0 1 -0.32 -0.76" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={ink(12)} strokeLinecap="round" />
          </g>
          <circle cx={0} cy={0} r={0.9} fill="none" stroke={INK} strokeWidth={ink(7)} />
        </g>
        {/* the pop-away: 6 round FILLED cream puffs round the rim (580-586) */}
        {popU > 0 && popU < 1 ? Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2 + 0.3, d = r * (0.5 + 0.45 * popU), s = r * 0.2 * Math.sin(Math.PI * popU);
          return <circle key={i} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} r={s} fill={P.insertRim} stroke={INK} strokeWidth={5} />;
        }) : null}
      </svg>
    </AbsoluteFill>
  );
};
