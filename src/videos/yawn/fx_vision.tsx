// OWNER: cast + fx. The full-frame overlays, drawn by Yawn.tsx OVER the 3D layers (under the captions + watermark):
//   ChillOverlay (story chillAt(f)): chill (0..1) a frost VIGNETTE (icy crystals creeping in from the four corners, a cold
//     rim) + frosty WIND STREAKS. In the mouth garage's icy blast (432-478) the streaks rush OUT from the centre toward the
//     lens (the air pours in at us); at the peak yawn (528-556) they pour INTO BEAN's mouth (they converge on its screen
//     point, kept to the outer ring: the face stays clear). The AHHH burst's rect is masked out (dizzy QA B #18). Every
//     streak glides for >= 10 frames and fades in + out along its path (never a strobe).
//   BlinkWipe (story blinkAt(f)): lids (0..1) two big cartoon EYELIDS (BEAN's skin, a lid crease, a thick ink rim, chunky
//     lashes) close from the top + bottom of the frame with a sleepy droop to ~0.55 first; at lids >= 0.98 the frame is
//     FULLY covered (a closed eye: the two lash lines meet at the middle); they open again on the dusk room 802-814.
// Deterministic: a pure function of the frame.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BEAT, FPS } from "./story";
import { ahhhRect, screenOf } from "./fx";
import { beanMouthAt } from "./cast";

const W = 1080, H = 1920;
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

/** a frost crystal cluster at a corner (cx, cy), growing outward by k, pointing into the frame along angle a */
const crystal = (cx: number, cy: number, a: number, k: number, seed: number) => {
  const out: React.ReactNode[] = [];
  for (let b = 0; b < 7; b++) {
    const an = a + (b - 3) * 0.24 + (hh(b, seed) - 0.5) * 0.12, L = (150 + 200 * hh(b, seed + 1)) * k;
    const x1 = cx + Math.cos(an) * L, y1 = cy + Math.sin(an) * L;
    let d = `M ${cx} ${cy} L ${x1} ${y1}`;
    for (let j = 1; j <= 3; j++) {
      const u = j / 4, px = cx + Math.cos(an) * L * u, py = cy + Math.sin(an) * L * u, l = L * 0.22 * (1 - u * 0.5);
      for (const sd of [-1, 1]) d += ` M ${px} ${py} L ${px + Math.cos(an + sd * 0.7) * l} ${py + Math.sin(an + sd * 0.7) * l}`;
    }
    out.push(<path key={`c${seed}${b}`} d={d} stroke="#7ab8e8" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.55} />);
    out.push(<path key={`d${seed}${b}`} d={d} stroke="#f4fcff" strokeWidth={6} strokeLinecap="round" fill="none" />);
  }
  return out;
};

export const ChillOverlay: React.FC<{ f: number; chill: number; ang: number }> = ({ f, chill, ang }) => {
  if (chill <= 0.001) return null;
  const peak = f >= BEAT.cut && f < 560;
  // the convergence point: the peak = BEAN's mouth on screen; the blast = the frame centre (a little high: the jaw opening)
  let mx = W / 2, my = H * 0.46;
  if (peak) { const s = screenOf(3, f, beanMouthAt(3, f / FPS)); if (s) { mx = s[0] * W; my = s[1] * H; } }
  const R = (peak ? 0.5 : 0.36) * W; // the clear zone round the point
  const rect = ahhhRect(f);
  const streaks: React.ReactNode[] = [];
  const n = 22;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 + hh(i, 4) * 0.25 + ang * 0.3, life = 12, u = (((f - (peak ? BEAT.cut : 432)) / life + hh(i, 7)) % 1 + 1) % 1;
    const far = 1250, near = R;
    // peak: from the edge IN toward the mouth; blast: from near the centre OUT toward the lens
    const r0 = peak ? far - (far - near) * u : near + (far - near) * u, r1 = peak ? Math.max(near, r0 - 150) : r0 + 170;
    const x0 = mx + Math.cos(a0) * r0, y0 = my + Math.sin(a0) * r0 * 1.15, x1 = mx + Math.cos(a0) * r1, y1 = my + Math.sin(a0) * r1 * 1.15;
    const op = Math.sin(Math.PI * u) * 0.75 * chill;
    if (rect) { const inR = (x: number, y: number) => x > rect[0] * W - 40 && x < rect[2] * W + 40 && y > rect[1] * H - 40 && y < rect[3] * H + 40; if (inR(x0, y0) || inR(x1, y1) || inR((x0 + x1) / 2, (y0 + y1) / 2)) continue; }
    // a tapered comet streak: thick at its head (the end nearer the mouth / the lens), a thin tail
    const hx = peak ? x1 : x1, hy = peak ? y1 : y1, tx = peak ? x0 : x0, ty = peak ? y0 : y0, nx = -(hy - ty), ny = hx - tx, nl = Math.hypot(nx, ny) || 1, wd = 4 + 3 * hh(i, 9);
    streaks.push(<path key={i} d={`M ${tx} ${ty} L ${hx + (nx / nl) * wd} ${hy + (ny / nl) * wd} Q ${hx + ((hx - tx) / nl) * wd * 2} ${hy + ((hy - ty) / nl) * wd * 2} ${hx - (nx / nl) * wd} ${hy - (ny / nl) * wd} Z`} fill="#f2fbff" opacity={op} />);
  }
  const k = Math.min(1, chill * 1.25);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="ywFrost" cx="50%" cy="50%" r="72%"><stop offset="0.58" stopColor="#dff4ff" stopOpacity="0" /><stop offset="0.86" stopColor="#d4eeff" stopOpacity="0.35" /><stop offset="1" stopColor="#f2fbff" stopOpacity="0.75" /></radialGradient>
          <mask id="ywAhhh">
            <rect x="0" y="0" width={W} height={H} fill="white" />
            {rect && <rect x={rect[0] * W - 30} y={rect[1] * H - 30} width={(rect[2] - rect[0]) * W + 60} height={(rect[3] - rect[1]) * H + 60} rx={60} fill="black" />}
          </mask>
        </defs>
        <g mask="url(#ywAhhh)">
          <rect x="0" y="0" width={W} height={H} fill="url(#ywFrost)" opacity={chill} />
          <g opacity={Math.min(1, chill * 1.3)}>
            {crystal(0, H * 0.22, Math.PI * 0.2, k * 0.55, 1) /* (qa) below the watermark band (y 150-215) */}{crystal(W, 0, Math.PI * 0.7, k, 2)}{crystal(0, H, -Math.PI * 0.3, k, 3)}{crystal(W, H, -Math.PI * 0.7, k, 4)}
          </g>
          {streaks}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const SKIN = "#ffdcc0", SKIN_DK = "#e8a888", INK = "#241726";
/** one eyelid: top (dir 1: from the top edge down) or bottom (dir -1); edge = the lid rim's centre y; sag = how much the rim
 *  bows toward the middle */
const lid = (dir: 1 | -1, edge: number, sag: number, key: string, lashes: boolean) => {
  const y0 = dir > 0 ? -40 : H + 40, e = (x: number) => edge + dir * sag * (1 - ((x - W / 2) / (W / 2)) ** 2);
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) { const x = -40 + ((W + 80) * i) / 24; pts.push(`${x} ${e(x)}`); }
  const d = `M -40 ${y0} L ${pts.join(" L ")} L ${W + 40} ${y0} Z`;
  const rim = `M ${pts.join(" L ")}`;
  const crease: string[] = [];
  for (let i = 0; i <= 24; i++) { const x = 60 + ((W - 120) * i) / 24; crease.push(`${x} ${e(x) - dir * (70 + 10 * Math.sin((i / 24) * Math.PI))}`); }
  const ls: React.ReactNode[] = [];
  if (lashes) for (let i = 0; i < 13; i++) {
    const x = 90 + ((W - 180) * i) / 12, y = e(x), out = (x - W / 2) / (W / 2), len = dir > 0 ? 70 + 25 * (1 - Math.abs(out)) : 34;
    const tx = x + out * len * 0.7, ty = y + dir * len, cx = x + out * len * 0.1, cy = y + dir * len * 0.8;
    ls.push(<path key={`${key}l${i}`} d={`M ${x} ${y} Q ${cx} ${cy} ${tx} ${ty}`} stroke={INK} strokeWidth={dir > 0 ? 15 : 10} strokeLinecap="round" fill="none" />);
  }
  return (
    <g key={key}>
      <defs><linearGradient id={`g${key}`} x1="0" y1={dir > 0 ? "0" : "1"} x2="0" y2={dir > 0 ? "1" : "0"}><stop offset="0" stopColor={SKIN_DK} /><stop offset="1" stopColor={SKIN} /></linearGradient></defs>
      <path d={d} fill={`url(#g${key})`} />
      <path d={`M ${crease.join(" L ")}`} stroke="#c88a76" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
      {ls}
      <path d={rim} stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const BlinkWipe: React.FC<{ f: number; lids: number }> = ({ lids }) => {
  if (lids <= 0.001) return null;
  const k = Math.min(1, lids), full = lids >= 0.98;
  // the upper lid does most of the work (a sleepy droop), the lower lid rises to meet it at the middle
  const top = full ? H / 2 + 6 : (H / 2 + 6) * Math.min(1, k * 1.0), bot = full ? H / 2 - 6 : H - (H / 2 - 6) * k;
  const sagT = 90 * (1 - 0.6 * k), sagB = 40 * (1 - 0.6 * k);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute" }}>
        {full && <rect x="0" y="0" width={W} height={H} fill={SKIN} />}
        {lid(-1, bot + sagB * 0, sagB, "bl", true)}
        {lid(1, top - sagT, sagT, "tl", true)}
      </svg>
    </AbsoluteFill>
  );
};
