// OWNER: agent a (sets). THE ROOFTOPS outside THE ROUND-ARCHED WINDOW: three painted roofline layers of the old town (near / mid / far
// planes from ROOF_Z back), drawn on canvases in the channel's ink style (warm stucco house fronts with round-topped windows, terracotta +
// slate tiled roofs with scalloped tile rows, FAT ROUND chimney pots, a round copper DOME on the mid row right under THE SUN), each with:
//   main  the painted layer (alpha = the sky shows above the crest), tinted per look (golden: backlit, warm hazy; dusk: blue-violet)
//   rim   a soft warm GLOW along the crests nearest the sun (golden only: the low sun just behind the roofs)
//   lit   the windows lit WARM (dusk only)
// The layers sit in front of THE SUN DISC (sky plane SKY_Z) and write depth, so the crest occludes it cleanly as it slides down 375-392.
// Crest heights are set by ANGLE as seen from SUN_EYE (story ROOF_EL): near <= ROOF_EL, mid + the dome just under the sun's lower rim, so
// the disc sits JUST OVER the rooftops (golden) and is fully hidden at the end of the dip.
import * as THREE from "three";
import { SUN_EYE, SKY_Z, ROOF_Z, ROOF_EL, TG_SUN_BEARING, TG_SUN_EL } from "./story";
import { ctex, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const INK = "#2a1c2e";
/** world y (local) of an elevation angle (deg) on a plane at z, seen from SUN_EYE */
const yAt = (z: number, el: number) => SUN_EYE[1] + (SUN_EYE[2] - z) * Math.tan((el * Math.PI) / 180);
/** x (local) where the sun's bearing line crosses a plane at z, seen from the main camera region (x ~ 0.05, z ~ 4.5) */
const sunXAt = (z: number) => {
  const b = (TG_SUN_BEARING * Math.PI) / 180, dz = SKY_Z - SUN_EYE[2], s = dz / Math.sin(b), sx = SUN_EYE[0] + Math.cos(b) * s;
  const cx = 0.05, cz = 4.5, k = (cz - z) / (cz - SKY_Z);
  return cx + (sx - cx) * k;
};

type Spec = {
  key: string; z: number; x0: number; x1: number; y0: number; y1: number; W: number;
  wMin: number; wMax: number; elLo: number; elHi: number; roofH: [number, number]; haze: number; hazeCol: string; ink: number;
  walls: string[]; roofs: string[]; chim: number; dome?: { x: number; r: number; top: number }; clear: [number, number]; seed: number;
  winW: number; winH: number; litK: number;
};
type Bld = { x: number; w: number; ridge: number; eave: number; type: "gable" | "hip" | "flat"; wall: string; roof: string; chim: number[]; wins: [number, number, boolean][] };

const plan = (S: Spec): Bld[] => {
  const r = rng(S.seed), out: Bld[] = [];
  let x = S.x0 - 1;
  while (x < S.x1 + 1) {
    const w = S.wMin + (S.wMax - S.wMin) * r();
    const cx = x + w / 2;
    const nearDome = S.dome && Math.abs(cx - S.dome.x) < S.dome.r + w / 2 + 0.2;
    if (nearDome && S.dome) { x = S.dome.x + S.dome.r + 0.25; continue; }
    const inClear = cx > S.clear[0] - w / 2 && cx < S.clear[1] + w / 2;
    let el = S.elLo + (S.elHi - S.elLo) * r();
    if (inClear) el = S.elLo + (S.elHi - S.elLo) * 0.35 * r();
    const ridge = yAt(S.z, el), rh = S.roofH[0] + (S.roofH[1] - S.roofH[0]) * r(), eave = ridge - rh;
    const tr = r(), type: Bld["type"] = tr < 0.55 ? "gable" : tr < 0.9 ? "hip" : "flat";
    const chim: number[] = [];
    if (!inClear && r() < S.chim) chim.push(x + w * (0.2 + 0.6 * r()));
    const wins: [number, number, boolean][] = [];
    const cols = Math.max(1, Math.floor(w / (S.winW * 2.2))), rows = 3;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const wx = x + (w * (i + 0.5)) / cols, wy = eave - 0.35 - S.winH * 0.5 - j * S.winH * 1.9;
      if (wy < S.y0 + 0.3) continue;
      wins.push([wx, wy, r() < S.litK]);
    }
    out.push({ x, w, ridge, eave, type, wall: S.walls[Math.floor(r() * S.walls.length)], roof: S.roofs[Math.floor(r() * S.roofs.length)], chim, wins });
    x += w - 0.12;
  }
  return out;
};

const draw = (S: Spec, B: Bld[], layer: "main" | "rim" | "lit") => {
  const H = Math.round((S.W * (S.y1 - S.y0)) / (S.x1 - S.x0)), ppm = S.W / (S.x1 - S.x0);
  return ctex(`tgRoof_${S.key}_${layer}`, S.W, H, (g) => {
    const X = (x: number) => (x - S.x0) * ppm, Y = (y: number) => (S.y1 - y) * ppm, lw = S.ink * ppm;
    g.clearRect(0, 0, S.W, H);
    g.lineJoin = "round"; g.lineCap = "round";
    const roofPath = (b: Bld, open = false) => {
      const o = 0.18, l = b.x - o, rr = b.x + b.w + o;
      g.beginPath();
      if (b.type === "gable") { g.moveTo(X(l), Y(b.eave)); g.lineTo(X(b.x + b.w / 2), Y(b.ridge)); g.lineTo(X(rr), Y(b.eave)); }
      else if (b.type === "hip") { const ins = Math.min(b.w * 0.3, (b.ridge - b.eave) * 1.1); g.moveTo(X(l), Y(b.eave)); g.lineTo(X(b.x + ins), Y(b.ridge)); g.lineTo(X(b.x + b.w - ins), Y(b.ridge)); g.lineTo(X(rr), Y(b.eave)); }
      else { g.moveTo(X(b.x - 0.05), Y(b.eave)); g.lineTo(X(b.x - 0.05), Y(b.ridge - 0.25)); g.lineTo(X(b.x + b.w + 0.05), Y(b.ridge - 0.25)); g.lineTo(X(b.x + b.w + 0.05), Y(b.eave)); }
      if (!open) g.closePath();
    };
    const chimney = (cx: number, base: number, roof: string) => {
      const cw = 0.42, chH = 0.75, top = base + chH;
      if (layer === "main") {
        g.fillStyle = roof === "#5f6f8a" ? "#c8805a" : "#b86a4a"; g.strokeStyle = INK; g.lineWidth = lw;
        g.beginPath(); g.roundRect(X(cx - cw / 2), Y(top), cw * ppm, chH * ppm + 2, 0.04 * ppm); g.fill(); g.stroke();
        g.fillStyle = "#e8c8a0"; g.beginPath(); g.roundRect(X(cx - cw / 2 - 0.05), Y(top + 0.06), (cw + 0.1) * ppm, 0.12 * ppm, 0.05 * ppm); g.fill(); g.stroke();
        for (const dx of [-0.1, 0.1]) { g.fillStyle = "#e0885a"; g.beginPath(); g.roundRect(X(cx + dx - 0.085), Y(top + 0.3), 0.17 * ppm, 0.26 * ppm, 0.085 * ppm); g.fill(); g.stroke(); }
      } else if (layer === "rim") {
        g.beginPath(); g.moveTo(X(cx - cw / 2 - 0.1), Y(top + 0.12)); g.lineTo(X(cx + cw / 2 + 0.1), Y(top + 0.12)); g.stroke();
      }
    };
    const win = (wx: number, wy: number, lit: boolean) => {
      const ww = S.winW, wh = S.winH, x0 = X(wx - ww / 2), y0 = Y(wy + wh / 2), rad = (ww / 2) * ppm;
      const path = () => { g.beginPath(); g.moveTo(x0, Y(wy - wh / 2)); g.lineTo(x0, y0 + rad); g.arc(x0 + rad, y0 + rad, rad, Math.PI, 0); g.lineTo(x0 + ww * ppm, Y(wy - wh / 2)); g.closePath(); };
      if (layer === "main") {
        path(); g.fillStyle = "#4a5a82"; g.fill(); g.strokeStyle = INK; g.lineWidth = lw * 0.8; g.stroke();
        g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(x0 + rad * 0.4, y0 + rad * 0.8, rad * 0.35, wh * ppm * 0.5);
        g.fillStyle = "#f4e6cc"; g.beginPath(); g.roundRect(x0 - 0.05 * ppm, Y(wy - wh / 2) - 1, (ww + 0.1) * ppm, 0.09 * ppm, 0.04 * ppm); g.fill();
      } else if (layer === "lit" && lit) {
        g.save(); path(); g.shadowColor = "rgba(255,190,90,0.9)"; g.shadowBlur = 0.35 * ppm;
        const gr = g.createLinearGradient(0, y0, 0, Y(wy - wh / 2)); gr.addColorStop(0, "#fff0b0"); gr.addColorStop(1, "#ffb850");
        g.fillStyle = gr; g.fill(); g.restore();
      }
    };
    // ---- buildings ----
    for (const b of B) {
      if (layer === "main") {
        g.fillStyle = b.wall; g.strokeStyle = INK; g.lineWidth = lw;
        g.beginPath(); g.rect(X(b.x), Y(b.eave), b.w * ppm, (b.eave - S.y0 + 1) * ppm); g.fill(); g.stroke();
        // a soft shade under the eaves (backlit fronts)
        const sh = g.createLinearGradient(0, Y(b.eave), 0, Y(b.eave - 0.6)); sh.addColorStop(0, "rgba(60,40,80,0.28)"); sh.addColorStop(1, "rgba(60,40,80,0)");
        g.fillStyle = sh; g.fillRect(X(b.x), Y(b.eave), b.w * ppm, 0.6 * ppm);
      }
      for (const [wx, wy, lit] of b.wins) win(wx, wy, lit);
      for (const c of b.chim) chimney(c, b.ridge - 0.35, b.roof);
      if (layer === "main") {
        roofPath(b); g.fillStyle = b.roof; g.fill();
        // scalloped tile rows (clipped to the roof)
        g.save(); roofPath(b); g.clip();
        g.strokeStyle = "rgba(40,20,30,0.28)"; g.lineWidth = Math.max(1, lw * 0.55);
        const tile = 0.24;
        for (let y = b.eave + 0.12, row = 0; y < b.ridge; y += tile * 0.9, row++) {
          g.beginPath();
          for (let x = b.x - 0.3 + (row % 2) * tile * 0.5; x < b.x + b.w + 0.3; x += tile) { g.moveTo(X(x), Y(y)); g.arc(X(x + tile / 2), Y(y), (tile / 2) * ppm, Math.PI, 0, true); }
          g.stroke();
        }
        // a warm top light along the ridge (backlit) + a cooler underside
        const rg = g.createLinearGradient(0, Y(b.ridge), 0, Y(b.eave)); rg.addColorStop(0, "rgba(255,210,150,0.28)"); rg.addColorStop(0.5, "rgba(255,210,150,0)"); rg.addColorStop(1, "rgba(40,30,80,0.18)");
        g.fillStyle = rg; g.fillRect(X(b.x - 0.3), Y(b.ridge + 0.1), (b.w + 0.6) * ppm, (b.ridge - b.eave + 0.2) * ppm);
        g.restore();
        roofPath(b); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
      } else if (layer === "rim") {
        g.save(); g.strokeStyle = "rgba(255,220,150,1)"; g.lineWidth = 0.09 * ppm; g.shadowColor = "rgba(255,190,110,1)"; g.shadowBlur = 0.25 * ppm;
        roofPath(b, true); g.stroke(); g.restore();
      }
    }
    // ---- THE DOME (mid row, right under the sun: the disc sets behind it) ----
    if (S.dome) {
      const d = S.dome, cy = d.top - d.r - 0.35, drumTop = cy, drumBot = S.y0 - 1;
      if (layer === "main") {
        g.strokeStyle = INK; g.lineWidth = lw;
        g.fillStyle = "#f2dcc0"; g.beginPath(); g.rect(X(d.x - d.r * 0.92), Y(drumTop), d.r * 1.84 * ppm, (drumTop - drumBot) * ppm); g.fill(); g.stroke();
        for (const u of [-0.5, 0, 0.5]) win(d.x + u * d.r, drumTop - 0.6, false);
        g.fillStyle = "#5aa89a"; g.beginPath(); g.arc(X(d.x), Y(cy), d.r * ppm, Math.PI, 0); g.closePath(); g.fill();
        g.save(); g.beginPath(); g.arc(X(d.x), Y(cy), d.r * ppm, Math.PI, 0); g.closePath(); g.clip();
        g.strokeStyle = "rgba(30,60,60,0.35)"; g.lineWidth = lw * 0.6;
        for (const k of [-0.6, -0.2, 0.2, 0.6]) { g.beginPath(); g.ellipse(X(d.x), Y(cy), Math.abs(k) * d.r * ppm, d.r * ppm, 0, Math.PI, 0); g.stroke(); }
        const hl = g.createRadialGradient(X(d.x - d.r * 0.3), Y(cy + d.r * 0.7), 0, X(d.x), Y(cy + d.r * 0.5), d.r * ppm); hl.addColorStop(0, "rgba(255,230,170,0.45)"); hl.addColorStop(1, "rgba(255,230,170,0)");
        g.fillStyle = hl; g.fillRect(X(d.x - d.r), Y(cy + d.r), 2 * d.r * ppm, d.r * ppm);
        g.restore();
        g.strokeStyle = INK; g.lineWidth = lw; g.beginPath(); g.arc(X(d.x), Y(cy), d.r * ppm, Math.PI, 0); g.closePath(); g.stroke();
        g.fillStyle = "#e8c050"; g.beginPath(); g.arc(X(d.x), Y(cy + d.r + 0.16), 0.15 * ppm, 0, Math.PI * 2); g.fill(); g.stroke();
      } else if (layer === "rim") {
        g.save(); g.strokeStyle = "rgba(255,220,150,1)"; g.lineWidth = 0.1 * ppm; g.shadowColor = "rgba(255,190,110,1)"; g.shadowBlur = 0.3 * ppm;
        g.beginPath(); g.arc(X(d.x), Y(cy), d.r * ppm, Math.PI * 1.05, -0.05 * Math.PI); g.stroke(); g.restore();
      } else {
        for (const u of [-0.5, 0.5]) win(d.x + u * d.r, drumTop - 0.6, true);
      }
    }
    if (layer === "main") {
      // aerial haze (stronger low down + on the farther layers): painted only over what is drawn
      g.globalCompositeOperation = "source-atop";
      const hz = g.createLinearGradient(0, 0, 0, H); hz.addColorStop(0, S.hazeCol + Math.round(S.haze * 0.7 * 255).toString(16).padStart(2, "0")); hz.addColorStop(1, S.hazeCol + Math.round(Math.min(1, S.haze * 1.5) * 255).toString(16).padStart(2, "0"));
      g.fillStyle = hz; g.fillRect(0, 0, S.W, H);
      g.globalCompositeOperation = "source-over";
    }
    if (layer === "rim") {
      // the rim glows only near the sun (soft falloff across x)
      g.globalCompositeOperation = "destination-in";
      const sx = X(sunXAt(S.z)), gr = g.createLinearGradient(0, 0, S.W, 0);
      for (let i = 0; i <= 20; i++) { const px = (i / 20) * S.W, d = (px - sx) / (5 * ppm); gr.addColorStop(i / 20, `rgba(0,0,0,${Math.exp(-d * d).toFixed(3)})`); }
      g.fillStyle = gr; g.fillRect(0, 0, S.W, H);
      g.globalCompositeOperation = "source-over";
    }
  });
};

const WALLS = ["#f6dcb4", "#f0c8a0", "#f4b8a0", "#e8dcc0", "#f8e8c8", "#e8c0b0", "#dcd0b0"];
const ROOFS = ["#c8604a", "#b8503e", "#d8744e", "#a85a4a", "#5f6f8a", "#c86a50"];
const zN = ROOF_Z, zM = ROOF_Z - 15, zF = ROOF_Z - 32;
const SUN_LOW = TG_SUN_EL - 1.9; // the disc's lower rim (deg) at rest
export const ROOF_LAYERS: Spec[] = [
  { key: "far", z: zF, x0: -28, x1: 30, y0: 0.5, y1: yAt(zF, 6.5), W: 2048, wMin: 3, wMax: 5.5, elLo: 2.3, elHi: 3.1, roofH: [1.1, 1.6], haze: 0.5, hazeCol: "#ffd0b0",
    ink: 0.07, walls: WALLS, roofs: ["#d88a70", "#c87a6a", "#9aa0b8"], chim: 0.35, clear: [sunXAt(zF) - 3.5, sunXAt(zF) + 3.5], seed: 71, winW: 0.6, winH: 0.9, litK: 0.45 },
  { key: "mid", z: zM, x0: -21, x1: 23, y0: -1.2, y1: yAt(zM, 5.2), W: 2048, wMin: 2.6, wMax: 4.2, elLo: 1.7, elHi: 2.6, roofH: [1.0, 1.4], haze: 0.26, hazeCol: "#ffc8a8",
    ink: 0.06, walls: WALLS, roofs: ROOFS, chim: 0.5, dome: { x: sunXAt(zM) + 0.25, r: 1.25, top: yAt(zM, Math.min(SUN_LOW - 0.35, 3.15)) }, clear: [sunXAt(zM) - 2.2, sunXAt(zM) + 2.2], seed: 53, winW: 0.5, winH: 0.78, litK: 0.55 },
  { key: "near", z: zN, x0: -14, x1: 16, y0: -3, y1: yAt(zN, 3.6), W: 2048, wMin: 2.2, wMax: 3.5, elLo: 0.7, elHi: ROOF_EL, roofH: [0.95, 1.25], haze: 0.08, hazeCol: "#ffc0a0",
    ink: 0.05, walls: WALLS, roofs: ROOFS, chim: 0.6, clear: [sunXAt(zN) - 1.2, sunXAt(zN) + 1.2], seed: 29, winW: 0.45, winH: 0.72, litK: 0.6 },
];

/** the three roofline layers (main + rim + lit meshes), parented to the shop root (local coords) */
export class Roofs {
  main: THREE.MeshBasicMaterial[] = []; rim: THREE.MeshBasicMaterial[] = []; lit: THREE.MeshBasicMaterial[] = [];
  constructor(parent: THREE.Object3D) {
    ROOF_LAYERS.forEach((S, i) => {
      const B = plan(S), geo = new THREE.PlaneGeometry(S.x1 - S.x0, S.y1 - S.y0);
      const mk = (layer: "main" | "rim" | "lit", dz: number, ro: number, add: boolean) => {
        const m = new THREE.MeshBasicMaterial({ map: draw(S, B, layer), transparent: true, depthWrite: layer === "main", alphaTest: layer === "main" ? 0.04 : 0, fog: false,
          blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
        const mesh = new THREE.Mesh(geo, m); mesh.position.set((S.x0 + S.x1) / 2, (S.y0 + S.y1) / 2, S.z + dz);
        mesh.layers.set(NOINK); mesh.frustumCulled = false; mesh.renderOrder = ro; parent.add(mesh);
        return m;
      };
      this.main.push(mk("main", 0, i * 3, false));
      this.rim.push(mk("rim", 0.02, i * 3 + 1, true));
      this.lit.push(mk("lit", 0.03, i * 3 + 2, false));
    });
  }
  private static G = [["#fff4ec", "#f6e4dc", "#ecd8d4"], ["#b8b4e8", "#9c9ad8", "#8682c4"]];
  /** D = dusk 0..1, dip = the sun dip 0..1 */
  look(D: number, dip: number) {
    const a = new THREE.Color(), b = new THREE.Color();
    this.main.forEach((m, i) => m.color.copy(a.set(Roofs.G[0][i])).lerp(b.set(Roofs.G[1][i]), D));
    this.rim.forEach((m, i) => { m.opacity = (1 - D) * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, dip * 1.1))) * (i === 0 ? 0.5 : 0.9); m.visible = m.opacity > 0.01; });
    this.lit.forEach((m) => { m.opacity = Math.min(1, D * 1.15); m.visible = m.opacity > 0.01; });
  }
}
