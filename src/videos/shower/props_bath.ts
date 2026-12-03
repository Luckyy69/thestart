// OWNER: agent b (interior). THE BATHROOM props (local to BATH; shots 1-4 + 6; pure functions of (id, t)):
//   THE RUBBER DUCK on the tub rim (DUCK_L): a jumbo 3D toy (~0.23 m tall: >= 5 % of the frame in C4room), big eyes, facing
//     screen-left / the room in 3/4; it HOPS on every boom (story bathAt.duck), stretches on the way up, tilts back, SQUASHES on
//     landing (a 4-frame squash), never a pop.
//   THE SHAMPOO NICHE (NICHE_L, a surface-mounted tiled niche in the back wall: a white bullnose frame + a darker tiled back
//     3 mm off the wall): 3 generic squeeze bottles (fx_port drawShampoo colours, a bubble-icon label, NO words) + a soap bar;
//     each bottle wobbles on its base on the booms.
//   THE SINK (SINK_L: a pedestal basin, chrome tap, a toothbrush cup) + THE STEAMY MIRROR (MIRROR_L, facing -x: a smiley drawn
//     in the steam + drips) on the screen-right room wall; a fluffy BATH MAT on the floor in front of the tub; a LOOFAH hanging
//     on a hook on the back wall (screen-right of the showerhead, clear of BEAN's head + the hit points).
import * as THREE from "three";
import { BATH, V3, FPS, DUCK_L, NICHE_L, SINK_L, MIRROR_L, BATH_BACK, BOOMS, bathAt } from "./story";
import { Batch, tmat, glassMat, cylY, cylX, sph, rod3 } from "./body_mat";
import { rbox, wig } from "./body_kit";
import { NOINK } from "../bridge/ink";
import { labelTex, mirrorTex, matTex } from "./props_art";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
export const BOTTLE_COLS = ["#ff7ab0", "#6ac8ff", "#9ae06a"];
/** the duck's facing (rad about y; local +x = the beak): 3/4 toward the room, beak screen-left */
const DUCK_RY = -2.61;

export class BathProps {
  root = new THREE.Group();
  private duck = new THREE.Group(); private duckBody = new THREE.Group();
  private bottles: THREE.Group[] = [];
  /** (QA-B B#11) the loofah sat cut at THE PEAK's right edge: hidden in shot 6 only (hard cut in, curtain wipe out: never seen popping) */
  private loofah = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...BATH);
    // ================= THE RUBBER DUCK (local: base centre at the origin, beak +x) =================
    {
      const B = new Batch(0.34), Y = "#ffd23a", Yd = "#f2b628", O = "#ff7a1a";
      B.add(sph(0.1, 0, 0.074, 0, 1.18, 0.74, 0.86, 28), Y, "gloss");                                  // the body
      B.add(sph(0.045, -0.105, 0.115, 0, 1, 1.1, 0.8, 16).rotateZ(0.5), Y, "gloss");                   // the tail tuft
      for (const sz of [-1, 1]) B.add(sph(0.052, -0.012, 0.088, sz * 0.068, 1.25, 0.62, 0.42, 16), Yd, "gloss");   // wings
      B.add(sph(0.064, 0.052, 0.172, 0, 1, 1, 1, 24), Y, "gloss");                                     // the head
      B.add(sph(0.034, 0.114, 0.16, 0, 1.45, 0.55, 1.15, 16), O, "gloss");                               // the beak
      B.add(sph(0.026, 0.104, 0.143, 0, 1.3, 0.35, 0.95, 12), "#e85a10", "gloss");
      for (const sz of [-1, 1]) {
        B.add(sph(0.019, 0.088, 0.194, sz * 0.033, 1, 1.1, 0.8, 14), "#ffffff", "gloss");
        B.add(sph(0.0105, 0.102, 0.196, sz * 0.038, 1, 1, 0.8, 10), "#1a1014", "gloss");
        B.add(sph(0.0035, 0.108, 0.2, sz * 0.04, 1, 1, 1, 6), "#ffffff", "gloss");
      }
      B.build(this.duckBody);
      this.duck.add(this.duckBody); this.duck.position.set(...DUCK_L); this.duck.rotation.y = DUCK_RY; R.add(this.duck);
    }
    // ================= THE SHAMPOO NICHE =================
    {
      const N = NICHE_L, w = 0.4, h = 0.32, d = 0.09, th = 0.026, z0 = BATH_BACK, B = new Batch(0.3);
      B.add(rbox(w - 2 * th, h - 2 * th, 0.006, 0.002).translate(N[0], N[1], z0 + 0.003 + 0.003), "#5aa8a8", "gloss");   // the tiled back
      for (const sy of [-1, 1]) B.add(rbox(w, th, d, 0.011).translate(N[0], N[1] + sy * (h / 2 - th / 2), z0 + d / 2), "#fbfaf6", "gloss");
      for (const sx of [-1, 1]) B.add(rbox(th, h, d, 0.011).translate(N[0] + sx * (w / 2 - th / 2), N[1], z0 + d / 2), "#fbfaf6", "gloss");
      // grout lines on the back (thin raised strips: 2 x 2 tiles)
      B.add(rbox(0.006, h - 2 * th, 0.004, 0.001).translate(N[0], N[1], z0 + 0.008), "#3a6a70", "paint");
      B.add(rbox(w - 2 * th, 0.006, 0.004, 0.001).translate(N[0], N[1], z0 + 0.008), "#3a6a70", "paint");
      // the soap bar (+ a tiny lather blob) at the right end of the sill
      const sill = N[1] - h / 2 + th;
      B.add(rbox(0.08, 0.032, 0.05, 0.014).translate(N[0] + 0.125, sill + 0.016, z0 + 0.045), "#fff0a0", "gloss");
      B.add(sph(0.012, N[0] + 0.11, sill + 0.036, z0 + 0.05, 1.4, 0.7, 1, 10), "#ffffff", "gloss");
      B.build(R);
      // the bottles (each its own pivot at its base: they wobble on the booms)
      const specs: [number, number, number][] = [[-0.13, 0.2, 0], [-0.045, 0.17, 1], [0.04, 0.15, 2]];
      for (const [dx, bh, ci] of specs) {
        const p = new THREE.Group(); p.position.set(N[0] + dx, sill, z0 + 0.045); R.add(p); this.bottles.push(p);
        const col = BOTTLE_COLS[ci], Bb = new Batch(0.32), bw = 0.074, bd = 0.048;
        Bb.add(rbox(bw, bh * 0.82, bd, 0.022).translate(0, bh * 0.41, 0), col, "gloss");
        Bb.add(rbox(bw * 0.62, bh * 0.08, bd * 0.7, 0.01).translate(0, bh * 0.84, 0), col, "gloss");             // the shoulder
        Bb.add(cylY(bw * 0.24, bh * 0.12, 0, bh * 0.93, 0, 16), "#f4f0ea", "gloss");                             // the flip cap
        Bb.add(rbox(bw * 0.3, 0.012, bd * 0.4, 0.005).translate(0, bh * 0.995, 0.004), "#e8e2d6", "gloss");
        Bb.build(p);
        const lb = new THREE.Mesh(new THREE.PlaneGeometry(bw * 0.84, bh * 0.52), tmat(labelTex(col), "gloss", 0.25)); lb.position.set(0, bh * 0.4, bd / 2 + 0.0015); lb.castShadow = false; p.add(lb);
      }
    }
    // ================= THE SINK + THE STEAMY MIRROR (screen-right room wall, x 1.5) =================
    {
      const S = SINK_L, M = MIRROR_L, B = new Batch(0.3), top = 0.84, wx = 1.5;
      B.add(cylY(0.085, top - 0.12, S[0] + 0.02, (top - 0.12) / 2, S[2], 32, 0.11), "#fbfaf6", "gloss");          // the pedestal
      B.add(rbox(0.44, 0.13, 0.54, 0.06, 4).translate(S[0], top - 0.065, S[2]), "#fbfaf6", "gloss");               // the basin
      B.add(sph(0.2, S[0] - 0.01, top - 0.005, S[2], 0.85, 0.22, 1.08, 32), "#dfe8ee", "gloss");                    // the bowl (sunk)
      B.add(cylY(0.016, 0.004, S[0] - 0.02, top - 0.04, S[2], 16), "#9aa4b4", "chrome");
      // the tap (on the wall side) + two cross handles
      B.add(cylY(0.022, 0.1, wx - 0.15, top + 0.05, S[2], 16), "#e6eaf0", "chrome");
      B.add(rod3([wx - 0.15, top + 0.1, S[2]], [wx - 0.27, top + 0.08, S[2]], 0.013, 10), "#e6eaf0", "chrome");
      for (const sz of [-1, 1]) { B.add(cylY(0.016, 0.04, wx - 0.15, top + 0.02, S[2] + sz * 0.13, 12), "#e6eaf0", "chrome"); B.add(sph(0.016, wx - 0.15, top + 0.05, S[2] + sz * 0.13, 1, 1, 1, 10), sz < 0 ? "#e8453c" : "#3a8ae8", "gloss"); }
      // the toothbrush cup (glass) + two brushes, back-left corner of the basin
      const cx = wx - 0.13, cz = S[2] - 0.2;
      B.add(rod3([cx, top + 0.01, cz], [cx - 0.04, top + 0.2, cz - 0.03], 0.007, 8), "#58c27a", "gloss");
      B.add(rod3([cx, top + 0.01, cz], [cx - 0.02, top + 0.2, cz + 0.04], 0.007, 8), "#ff7ab0", "gloss");
      B.add(rbox(0.014, 0.03, 0.02, 0.004).translate(cx - 0.04, top + 0.205, cz - 0.03), "#ffffff", "paint");
      B.add(rbox(0.014, 0.03, 0.02, 0.004).translate(cx - 0.02, top + 0.205, cz + 0.04), "#ffffff", "paint");
      // the mirror frame (a rounded white frame, 2.5 cm off the wall)
      const mw = 0.56, mh = 0.7, fx = wx - 0.012;
      for (const sy of [-1, 1]) B.add(rbox(0.024, 0.05, mw + 0.05, 0.01).translate(fx, M[1] + sy * (mh / 2), M[2]), "#ffffff", "gloss");
      for (const sz of [-1, 1]) B.add(rbox(0.024, mh + 0.05, 0.05, 0.01).translate(fx, M[1], M[2] + sz * (mw / 2)), "#ffffff", "gloss");
      B.add(rbox(0.05, 0.02, mw * 0.8, 0.008).translate(wx - 0.03, M[1] - mh / 2 - 0.04, M[2]), "#ffffff", "gloss");   // a little shelf
      B.build(R);
      const cup = new THREE.Mesh(cylY(0.038, 0.1, cx, top + 0.05, cz, 20, 0.032), glassMat("#d8f4ff", 0.3, 0.6, "shcup")); cup.layers.set(NOINK); cup.renderOrder = 4; R.add(cup);
      const mir = new THREE.Mesh(new THREE.PlaneGeometry(mw, mh), tmat(mirrorTex(), "gloss", 0.4)); mir.position.set(wx - 0.014, M[1], M[2]); mir.rotation.y = -Math.PI / 2; mir.castShadow = false; R.add(mir);
    }
    // ================= THE BATH MAT + THE LOOFAH =================
    {
      const mat = new THREE.Mesh(rbox(0.72, 0.022, 0.46, 0.01, 2), tmat(matTex(), "matte", 0.22)); mat.position.set(0.02, 0.011, -0.2); mat.receiveShadow = true; R.add(mat);
      const B = new Batch(0.3), hx = 0.58, hy = 1.76, z0 = BATH_BACK;
      B.add(cylX(0.012, 0.03, hx, hy, z0 + 0.01, 12).rotateY(Math.PI / 2).translate(0, 0, 0), "#e6eaf0", "chrome");
      B.add(sph(0.018, hx, hy, z0 + 0.012, 1, 1, 0.5, 12), "#e6eaf0", "chrome");
      B.add(rod3([hx, hy, z0 + 0.03], [hx + 0.01, hy - 0.14, z0 + 0.07], 0.004, 6), "#ff9ec4", "paint");
      const r = (k: number) => { const x = Math.sin(k * 45.1 + 7.7) * 4375.85; return x - Math.floor(x); };
      for (let k = 0; k < 11; k++) {
        const a = r(k) * Math.PI * 2, e = (r(k + 20) - 0.5) * 2, rr = 0.032 + 0.016 * r(k + 40);
        B.add(sph(rr, hx + 0.01 + Math.cos(a) * 0.04 * Math.sqrt(1 - e * e), hy - 0.21 + e * 0.045, z0 + 0.08 + Math.sin(a) * 0.035, 1.2, 0.8, 1, 12), k % 3 ? "#ffb0cc" : "#ff8ab4", "matte");
      }
      R.add(this.loofah); B.build(this.loofah);
    }
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    this.loofah.visible = id !== 6;
    // THE DUCK: hop height from the story + a squash on each landing (d 9..13) + a stretch in the air + a tilt
    const hop = bathAt(id, t).duck;
    let sq = 0, st = 0, tilt = 0;
    for (const b of BOOMS) {
      const d = f - b;
      if (d >= 0 && d < 9) { const u = Math.sin((Math.PI * d) / 9); st = Math.max(st, u); tilt = Math.max(tilt, 0.28 * Math.sin((Math.PI * d) / 9) * (d < 5 ? 1 : 1 - (d - 5) / 4)); }
      if (d >= 9 && d < 14) sq = Math.max(sq, Math.sin((Math.PI * (d - 9)) / 5));
    }
    this.duck.position.y = DUCK_L[1] + hop;
    this.duckBody.scale.set(1 + 0.16 * sq - 0.05 * st, 1 - 0.2 * sq + 0.1 * st, 1 + 0.16 * sq - 0.05 * st);
    this.duckBody.rotation.z = tilt;
    // the bottles wobble on their bases (each a little out of step)
    this.bottles.forEach((p, i) => {
      let w = 0;
      for (const b of BOOMS) { const d = (f - b - i * 1.2) / FPS; if (d > 0 && d < 0.7) w += wig(d, 20, 0.2); }
      p.rotation.z = 0.1 * w * (i % 2 ? -1 : 1);
    });
  }
}
void at;
