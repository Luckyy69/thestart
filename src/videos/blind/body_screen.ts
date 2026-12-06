// OWNER: agent b (interior). THE SCREEN PICTURE (cinema; shots 6-9): the vertical 9:16 picture on SCREEN_AT (SCREEN_W x SCREEN_H), a
// crisp self-lit canvas (SW x SH <= 2048, mipmaps, anisotropy) in SCREEN UV (= screenPt's u, v). Redrawn ONLY when its content key
// changes (slide, hole, paint progress, drips, peel, seam).
//   - the slide (cinemaAt.slide: 0 blank, 1-3 BEAN's life, 4 THE STREET; body_slides.ts), the projector's brightness (proj) + the shutter
//     blink (slideK: dimmed for its 2 frames) on the material;
//   - THE HOLE at HOLE_UV (the same torn blot as the street's: holeShape): on the life slides it OPENS for a blink (holeK, 597 / 627),
//     then the painter's hand SLAPS a patch on it (600 / 629: the picture continued, a fresh seam + a wet sheen that fade in ~12 frames);
//     on slide 4 it is open (the raw feed) until THE PAINT;
//   - THE PAINT (734-760): exactly what strokeUV's brush tip has passed (4 bristly swaths, top -> bottom, each left -> right) shows the
//     picture CONTINUED (the stripes + sky carry on seamlessly) with a wet sheen + bristle streaks; at 760 the swaths become the neat
//     PATCH square (PATCH_UVH: they cover the hole completely, so the swap is invisible), a faint 1 px seam while the painter is there
//     (C8paint, < 773), none after; two DRIPS run down from the bottom swath (cinemaAt.drip, 748-758: 4-8 cm, wiped/flicked away);
//   - THE PEEL (9: cinemaAt.peel 830-842, smoothed back 850-858): the patch's top-right corner (PEEL_UV) folds back like a sticker: the
//     revealed triangle is BLACK (the hole's void under the paint), the flap shows its cream paper back with a curl shade, an ink edge and a
//     soft shadow on the picture.
import * as THREE from "three";
import { HOLE_UV, HOLE_UVR, PATCH_UVH, SCREEN_W, SCREEN_H, BS_PAL, FPS, cinemaAt, strokeUV, HOLE_UVR_V, LIFE_SLAP } from "./story";
import { SW, SH, SLIDE_DRAW } from "./body_slides";
import { holeShape } from "./body_hole";
import { Dyn } from "./props_tex";

const INK = "#241726";
type G = CanvasRenderingContext2D;
const R = HOLE_UVR * SW;                                   // the hole's radius (px)
const HC: [number, number] = [HOLE_UV[0] * SW, HOLE_UV[1] * SH];
const PH = PATCH_UVH * SW;                                 // the patch's half-size (px)
const BAND = 0.41 * HOLE_UVR_V * SH;                       // a swath's half-height (px)

const cache: HTMLCanvasElement[] = [];
const slideCanvas = (i: number) => {
  if (!cache[i]) { const c = document.createElement("canvas"); c.width = SW; c.height = SH; SLIDE_DRAW[i](c.getContext("2d")!); cache[i] = c; }
  return cache[i];
};
const holePath = (g: G, k: number) => {
  g.beginPath();
  for (let i = 0; i <= 120; i++) { const th = (i / 120) * Math.PI * 2, r = holeShape(th, 0) * R * k; const x = HC[0] + Math.cos(th) * r, y = HC[1] - Math.sin(th) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.closePath();
};
const drawHole = (g: G, k: number) => {
  if (k <= 0.01) return;
  holePath(g, k); g.fillStyle = BS_PAL.hole; g.fill();
  g.save(); g.clip(); holePath(g, k * 0.96); g.lineWidth = 0.14 * R * k; g.strokeStyle = "rgba(58,52,80,0.55)"; g.stroke(); g.restore();
  holePath(g, k); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
};
/** the swaths' path (union of bands) up to brush progress s (0..4 strokes) */
const swathPath = (g: G, s: number) => {
  g.beginPath();
  for (let i = 0; i < 4 && i < s; i++) {
    const u = Math.min(1, s - i), sm = u * u * (3 - 2 * u);
    // (cam pass) odd swaths run right -> left (story strokeUV is boustrophedon). (QA-B fix A1) each swath is ANCHORED at the side its
    // brush STARTS from (xs) and its leading edge (xe) follows the tip: it only ever grows, so the coverage is cumulative
    const dir = i % 2 ? -1 : 1;
    const xs = HC[0] - dir * 1.42 * R, xe = HC[0] + dir * ((sm * 2 - 1) * 1.38 * R + 0.05 * R);
    const x0 = Math.min(xs, xe), x1 = Math.max(xs, xe);
    const yc = HC[1] + (-0.75 + 0.5 * i) * HOLE_UVR_V * SH, n = 18;
    if (x1 <= x0 + 2) continue;
    for (let k = 0; k <= n; k++) { const x = x0 + ((x1 - x0) * k) / n; g[k ? "lineTo" : "moveTo"](x, yc - BAND - 4 * Math.sin(k * 1.7 + i)); }
    g.quadraticCurveTo(x1 + 0.35 * BAND, yc, x1, yc + BAND);
    for (let k = n; k >= 0; k--) { const x = x0 + ((x1 - x0) * k) / n; g.lineTo(x, yc + BAND + 4 * Math.sin(k * 2.3 + i * 2)); }
    g.quadraticCurveTo(x0 - 0.3 * BAND, yc, x0, yc - BAND);
  }
};
const patchRect = (g: G, k = 1) => { g.beginPath(); g.rect(HC[0] - PH * k, HC[1] - PH * k, 2 * PH * k, 2 * PH * k); };
/** (QA-B fix 11) the life slides' hole + slapped patch are BIGGER (x LIFE_K: the blink reads at phone size); slide 4 keeps the contract size */
const LIFE_K = 1.7;
/** the picture's pixel colour at (x, y) of slide i (for the drips) */
const pix = (i: number, x: number, y: number) => { const d = slideCanvas(i).getContext("2d")!.getImageData(Math.round(x), Math.round(y), 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };

export class ScreenPicture {
  mesh: THREE.Mesh; private dyn = new Dyn(SW, SH); private mat: THREE.MeshBasicMaterial;
  constructor(center: [number, number, number]) {
    this.dyn.tex.generateMipmaps = true; this.dyn.tex.minFilter = THREE.LinearMipmapLinearFilter; this.dyn.tex.anisotropy = 16;
    this.mat = new THREE.MeshBasicMaterial({ map: this.dyn.tex, toneMapped: true });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN_W, SCREEN_H), this.mat);
    this.mesh.position.set(center[0], center[1], center[2] + 0.004); this.mesh.frustumCulled = false; this.mesh.receiveShadow = false; this.mesh.castShadow = false;
  }
  update(id: number, t: number) {
    const C = cinemaAt(id, t), f = Math.round(t * FPS);
    const slide = C.slide;
    // ---- the hole + the patch state ----
    let hole = 0, seam = 0, wet = 0, brush = -1, patch = false, sz = 1, squash = 0;
    if (slide === 2 || slide === 3) {
      const slap = LIFE_SLAP[slide - 2]; sz = LIFE_K;
      if (f < slap) hole = Math.min(1, C.holeK);
      // (QA-B fix 11) a SLAP squash on the patch (2 frames) + a faint seam that fades in 6 frames (no lingering box)
      else { patch = true; seam = Math.max(0, 1 - (f - slap) / 6) * 0.6; wet = Math.max(0, 1 - (f - slap) / 12); squash = f - slap < 2 ? 1 - (f - slap) / 2 : 0; }
    } else if (slide === 4) {
      const S = strokeUV(id, t);
      if (f < 734) hole = 1;
      else if (S) { hole = 1; brush = (f - 734) / 6.5; wet = 1; }
      // (QA-B fix C22) the seam fades out 766-772 (no 1 px box vanishing on the seamless change at 773)
      else { patch = true; seam = 0.55 * Math.max(0, Math.min(1, (772 - f) / 6)); wet = Math.max(0, 1 - (f - 760) / 10); }
    }
    const peel = Math.round(C.peel * 60) / 60, drip = Math.round(C.drip * 20) / 20;
    const key = `${slide}|${hole.toFixed(2)}|${brush.toFixed(3)}|${patch ? 1 : 0}|${seam.toFixed(2)}|${wet.toFixed(2)}|${drip}|${peel}|${sz}|${squash.toFixed(2)}`;
    this.dyn.set(key, (g) => {
      const base = slideCanvas(slide);
      g.drawImage(base, 0, 0);
      drawHole(g, hole * 0.85 * sz); // (x 0.85: its frayed points stay inside the swaths + the patch)
      if (brush >= 0) {
        // THE PAINT: the picture continued inside the swaths the brush has passed + wet bristle streaks
        g.save(); swathPath(g, brush); g.clip(); g.drawImage(base, 0, 0);
        // (QA-B fix C21) the wet streaks only where the paint lies over the hole (no pale bands over the street beside it)
        holePath(g, 1.05); g.clip();
        g.globalAlpha = 0.16; g.strokeStyle = "#ffffff"; g.lineWidth = 3;
        for (let i = 0; i < 24; i++) { const y = HC[1] - 1.1 * R + (i / 24) * 2.2 * R; g.beginPath(); g.moveTo(HC[0] - 1.5 * R, y); g.lineTo(HC[0] + 1.5 * R, y + 3 * Math.sin(i)); g.stroke(); }
        g.restore();
        g.save(); swathPath(g, brush); g.lineWidth = 2; g.strokeStyle = "rgba(36,23,38,0.14)"; g.stroke(); g.restore();
      }
      if (patch) {
        const pk = sz * (1 + 0.12 * squash), ph = PH * pk;
        g.save(); patchRect(g, pk); g.clip(); g.drawImage(base, 0, 0);
        if (wet > 0) { g.globalAlpha = 0.14 * wet; g.strokeStyle = "#ffffff"; g.lineWidth = 3; for (let i = 0; i < 20; i++) { const y = HC[1] - ph + (i / 20) * 2 * ph; g.beginPath(); g.moveTo(HC[0] - ph, y); g.lineTo(HC[0] + ph, y + 3 * Math.sin(i)); g.stroke(); } }
        g.restore();
        if (seam > 0) { g.save(); patchRect(g, pk); g.lineWidth = 2; g.strokeStyle = `rgba(36,23,38,${(0.4 * seam).toFixed(3)})`; g.stroke(); g.restore(); }
      }
      if (drip > 0 && slide === 4) {
        const yb = HC[1] + 0.75 * HOLE_UVR_V * SH + BAND, L = drip * (0.07 / SCREEN_H) * SH;
        for (const [dx, k] of [[-0.35, 1], [0.42, 0.65]] as [number, number][]) {
          const x = HC[0] + dx * R, col = pix(4, x, yb - 6), l = L * k;
          g.fillStyle = col; g.strokeStyle = "rgba(36,23,38,0.5)"; g.lineWidth = 2;
          g.beginPath(); g.moveTo(x - 7, yb - 4); g.lineTo(x - 5, yb + l); g.arc(x, yb + l, 6, Math.PI, 0, true); g.lineTo(x + 7, yb - 4); g.closePath(); g.fill(); g.stroke();
        }
      }
      if (peel > 0) {
        // THE PEEL: fold the top-right corner back along a line at distance d from the corner (along the diagonal)
        const cx = HC[0] + PH, cy = HC[1] - PH, d = peel * 1.05 * PH;
        const a: [number, number] = [cx - d, cy], b: [number, number] = [cx, cy + d];
        // the void under it
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.closePath(); g.fillStyle = BS_PAL.hole; g.fill();
        // the flap = the corner reflected over the fold line (a -> b): its tip lands at (cx - d, cy + d)
        const tip: [number, number] = [cx - d * 0.92, cy + d * 0.92];
        g.save(); g.shadowColor = "rgba(20,10,30,0.45)"; g.shadowBlur = 18; g.shadowOffsetX = -6; g.shadowOffsetY = 8;
        g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(tip[0] + d * 0.12, tip[1] - d * 0.3, tip[0], tip[1]); g.quadraticCurveTo(tip[0] + d * 0.3, tip[1] - d * 0.12, b[0], b[1]); g.closePath();
        const gr = g.createLinearGradient(cx - d / 2, cy + d / 2, tip[0], tip[1]); gr.addColorStop(0, "#c8b898"); gr.addColorStop(0.45, "#fff8ea"); gr.addColorStop(1, "#e8dcc4");
        g.fillStyle = gr; g.fill(); g.restore();
        g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(tip[0] + d * 0.12, tip[1] - d * 0.3, tip[0], tip[1]); g.quadraticCurveTo(tip[0] + d * 0.3, tip[1] - d * 0.12, b[0], b[1]); g.closePath();
        g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
        g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(cx, cy); g.lineTo(b[0], b[1]); g.lineWidth = 4; g.stroke();
      }
    });
    // brightness: the projector (blank + dim before it bangs on) + the shutter blink
    const k = slide === 0 ? 0.32 : (0.35 + 0.72 * C.proj) * (1 - 0.55 * C.slideK);
    this.mat.color.setRGB(k, k, k);
  }
}
