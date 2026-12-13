// OWNER: agent b (interior / props + overlays). THE PHOTONS of "Face Glow" (the KEY VISUAL of shot 2: "real LIGHT" reads INSTANTLY at
// phone size). BUILT:
//   THE CHIMNEY PUFFS (shot 2, story cellAt.puff + body furnaceAt.chimney): a puff every 9 frames (from 88) of tiny ROUND glowing PHOTONS
//     (a white-hot core + a gold glow) + little 4-point STARS, out from under the chimney's hat cowl, drifting UP + outward on soft seeded
//     wobbles (~0.4 m/s), twinkling + fading out over ~1.5 s. The number per puff follows cellAt.puff at its birth frame.
//   THE BURST on "light" 119 (cellAt.roar): ~44 at once in an expanding sparkle ring.
//   THE MOUTH SPARKS on the roar (inside the room: it reads even where the dome hides the chimney top): ~22 dots + stars puff out of the
//     furnace mouth and float up, fading.
//   THE GLOW STREAM: sparkles drifting up from the mouth, in front of the chimney, to the dome all shot long (thicker after 119).
//   THE NEIGHBOURS (cellAt.neighbours 150+): the same puffs, smaller + dimmer, above each neighbouring cell's chimney (sets_cell
//     neighbourChimney: (n.x + 0.35, 3.0, n.z) local), seen through the portholes in C2wide ("cells" 165).
// Every particle is a pure function of (id, f) (birth frame + seeded hashes). ROUND DOTS + STARS ONLY: never streaks, comets, tails or
// tubes. NOINK, additive, depthTest on (the dome hides what is above it except through the roof hatch), toneMapped off (they bloom).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SHOTS, FPS, V3, CELL, NEIGHBOURS, CL_CEIL, cellAt, hash2, smooth } from "./story";
import { furnaceAt } from "./body";

const tex = (star: boolean) => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,250,225,1)"); gr.addColorStop(0.16, "rgba(255,244,190,1)"); gr.addColorStop(0.3, "rgba(255,214,110,0.55)"); gr.addColorStop(1, "rgba(255,190,80,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  if (star) {   // a fat little 4-point sparkle (short rays: never a streak)
    g.fillStyle = "rgba(255,255,240,1)"; g.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 - Math.PI / 2, q = i % 2 ? 9 : 46; g.lineTo(64 + q * Math.cos(a), 64 + q * Math.sin(a)); }
    g.closePath(); g.fill();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
/** QA fix A4: the NEIGHBOURS' puff dot: an opaque cartoon photon (a hot cream core, a saturated gold body, an orange rim) that reads against
 *  the pale sunlit sky in the portholes (additive white vanished there) */
const nbTex = () => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d")!;
  g.fillStyle = "rgba(255,150,40,0.35)"; g.beginPath(); g.arc(64, 64, 62, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#e8781e"; g.beginPath(); g.arc(64, 64, 50, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffc23a"; g.beginPath(); g.arc(64, 64, 42, 0, Math.PI * 2); g.fill();
  const gr = g.createRadialGradient(56, 54, 0, 60, 58, 30); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.6, "#fff4b0"); gr.addColorStop(1, "rgba(255,240,160,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(60, 58, 30, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const LIFE = 46, PUFF = 9;
const NB_TOP = NEIGHBOURS.map((n): V3 => [CELL[0] + n[0] + 0.35, 3.0, CELL[2] + n[2]]);
class Pool {
  items: { m: THREE.Sprite; mat: THREE.SpriteMaterial }[] = []; n = 0;
  constructor(root: THREE.Group, map: THREE.Texture, N: number, solid = false) {
    for (let i = 0; i < N; i++) {
      const mat = solid ? new THREE.SpriteMaterial({ map, color: new THREE.Color(1.15, 1.1, 1.05), transparent: true, depthWrite: false, toneMapped: false, fog: false })
        : new THREE.SpriteMaterial({ map, color: new THREE.Color(1.6, 1.45, 1.1), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
      const m = new THREE.Sprite(mat); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 7; m.visible = false; root.add(m); this.items.push({ m, mat });
    }
  }
  put(p: V3, size: number, a: number, rot: number) {
    if (this.n >= this.items.length || a < 0.02) return;
    const P = this.items[this.n++]; P.m.visible = true; P.m.position.set(...p); P.m.scale.setScalar(size); P.mat.opacity = Math.min(1, a); P.mat.rotation = rot;
  }
  finish() { for (let i = this.n; i < this.items.length; i++) this.items[i].m.visible = false; this.n = 0; }
}

export class Photons {
  root = new THREE.Group();
  private dots: Pool; private stars: Pool; private nbDots: Pool;
  constructor() { this.dots = new Pool(this.root, tex(false), 220); this.stars = new Pool(this.root, tex(true), 90); this.nbDots = new Pool(this.root, nbTex(), 160, true); }
  update(id: number, t: number, f: number) {
    const on = SHOTS[id - 1].place === "cell";
    this.root.visible = on;
    if (!on) return;
    let nbMode = false;
    const put = (p: V3, size: number, a: number, star: boolean, tw: number) => nbMode ? this.nbDots.put(p, size * (0.9 + 0.1 * tw), a, 0)
      : star ? this.stars.put(p, size * 1.3 * (0.85 + 0.15 * tw), a, 0.25 * tw) : this.dots.put(p, size * (0.85 + 0.15 * tw), a, 0);
    if (id === 2) {
      const Fu = furnaceAt(id, t), top = Fu.chimney, cx = top[0], cy = top[1] + 0.12, cz = top[2];
      const emit = (src: V3, b0: number, every: number, seed: number, scale: number, gain: number, count: (b: number) => number, spread: number) => {
        for (let b = Math.floor((f - LIFE - 4) / every) * every; b <= f; b += every) {
          if (b < b0) continue;
          const k = count(b);
          for (let j = 0; j < k; j++) {
            const h = (q: number) => hash2(b * 0.37 + j * 13.1 + seed, q), age = f - b - h(1) * 3;
            if (age < 0 || age > LIFE) continue;
            const u = age / LIFE, ang = h(2) * Math.PI * 2, out = spread * (0.35 + 0.65 * h(3)) * Math.sqrt(u);
            const w = 0.04 * Math.sin(age * 0.21 + h(4) * 6), rise = (0.010 + 0.006 * h(5)) * age;
            const p: V3 = [src[0] + Math.cos(ang) * out + w, src[1] + rise, src[2] + Math.sin(ang) * out * 0.7];
            const a = gain * smooth(age / 4) * (1 - smooth((u - 0.55) / 0.45)), tw = Math.sin(age * 0.5 + h(6) * 6);
            put(p, scale * (0.05 + 0.04 * h(7)), a * (0.8 + 0.2 * tw), j % 4 === 3, tw);
          }
        }
      };
      // the steady chimney puffs (count from cellAt.puff at the birth frame)
      emit([cx, cy, cz], 88, PUFF, 1, 1, 1, (b) => Math.round(1 + 6 * cellAt(id, b / FPS).puff), 0.32);
      // THE BURST on 119: an expanding sparkle ring
      // QA fix B5: the burst blooms round the pipe just BELOW the roof hatch (C2furnace looks up at the hatch's underside: the real top is hidden)
      // (solid gold dots: additive white vanished on the bright pink walls)
      const bt = f - 119, by = CELL[1] + CL_CEIL - 0.75;
      nbMode = true;
      if (bt >= 0 && bt < LIFE + 10) for (let j = 0; j < 44; j++) {
        const h = (q: number) => hash2(j * 7.3 + 101, q), age = bt - h(1) * 2;
        if (age < 0) continue;
        const u = age / (LIFE + 10), ang = (j / 44) * Math.PI * 2 + h(2) * 0.3, R = (0.15 + 0.75 * h(3)) * (1 - Math.exp(-age / 9));
        const p: V3 = [cx + Math.cos(ang) * R * 1.3, by + 0.25 * h(4) + 0.008 * age + Math.sin(ang) * R * 0.45, cz + 0.35 + Math.sin(ang) * R * 0.3];
        put(p, 0.1 + 0.08 * h(5), (1 - smooth((u - 0.4) / 0.6)) * smooth((age + 1) / 2), j % 3 === 2, Math.sin(age * 0.6 + j));
      }
      nbMode = false;
      // THE MOUTH SPARKS on the roar (dots + stars out of the furnace mouth, floating up)
      const mo = Fu.mouth, mt = f - 119;
      if (mt >= 0 && mt < 50) for (let j = 0; j < 22; j++) {
        const h = (q: number) => hash2(j * 5.1 + 33, q), age = mt - h(1) * 2;
        if (age < 0) continue;
        const u = age / 50, side = h(3) - 0.5;
        const p: V3 = [mo[0] + side * 0.9 * Math.min(1, age / 14), mo[1] + 0.026 * age * (0.6 + 0.6 * h(4)) - 0.0003 * age * age, mo[2] + 0.22 + 0.3 * h(5) * Math.min(1, age / 10)];
        put(p, 0.065 + 0.035 * h(6), (1 - smooth((u - 0.45) / 0.55)) * smooth((age + 1) / 2), j % 3 === 0, Math.sin(age * 0.7 + j));
      }
      // THE GLOW STREAM: sparkles drifting up from the mouth past the chimney to the dome all shot long (thicker after the roar): the
      // light reads inside the room too
      const L2 = 70;
      for (let b = Math.floor((f - L2) / 6) * 6; b <= f; b += 6) {
        if (b < 80) continue;
        const k = b >= 119 ? 3 : 1;
        for (let j = 0; j < k; j++) {
          const h = (q: number) => hash2(b * 0.53 + j * 9.7 + 77, q), age = f - b - h(1) * 5;
          if (age < 0 || age > L2) continue;
          const u = age / L2, y = mo[1] + 0.22 + 0.04 * age, sw = 0.12 * Math.sin(age * 0.12 + h(2) * 6);
          const p: V3 = [mo[0] + (h(3) - 0.5) * 0.5 + sw, y, mo[2] + 0.12 + 0.2 * h(4)];
          const a = 0.85 * smooth(age / 5) * (1 - smooth((u - 0.6) / 0.4)) * (1 - smooth((y - 3.0) / 0.4));
          put(p, 0.06 + 0.035 * h(5), a, (b / 6 + j) % 3 === 1, Math.sin(age * 0.45 + h(6) * 6));
        }
      }
      // THE NEIGHBOURS (150+): smaller, dimmer puffs over every neighbour's chimney
      const nb = cellAt(id, t).neighbours;
      // QA fix A4: FAT round puffs (dots >= 1.2 % of the frame width from C2wide), a thicker burst peaking on "cells" 165
      nbMode = true;
      if (nb > 0.01) NB_TOP.forEach((src, i) => emit([src[0], src[1] + 0.2, src[2]], 138 + i * 2, 7, 50 + i * 17, 4.6, Math.min(1, 1.25 * nb), (b) => (b >= 152 && b <= 166 ? 6 : 3), 0.7));
      nbMode = false;
    }
    this.dots.finish(); this.stars.finish(); this.nbDots.finish();
  }
}
