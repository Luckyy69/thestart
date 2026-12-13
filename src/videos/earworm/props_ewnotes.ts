// OWNER: agent b (interior / props). THE FLYING NOTES of the head + the mouth (the ring round BEAN's head in 1, 3, 5 is fx's: story noteAt).
// Sprites of the classic ♪ / ♫ glyphs (glyph.ts drawNote: thick ink edge + gloss; NEVER tadpoles / worms / tails / trails: CHANNEL SAFETY),
// textures cached per glyph + colour + grey step. Pure functions of (id, t).
//   THE HEAD (2): on every beat the SPEAKER puffs out 2 notes that swing OUT sideways (clear of the record window), rise along the jukebox's
//     sides, bob on the beat and fade below the dome (~12 alive); during "tiny piece" they turn the slice's yellow; from "loop" 266 the stream
//     dies and 4 notes fly a little CIRCLE out of the speaker and back INTO it (the visual loop), shrinking as they enter; "finish" 283+ they
//     STALL mid-air and shiver on the flash rhythm. Never near the WORKER's face (x <= 1.3 above his head), never in the watermark corner
//     (y <= 2.5), >= 4 % of the frame height in C2wide (0.2 m).
//   THE MOUTH (4): notes stream DOWN out of the IN horn to the singer (they shrink into him beside his head) and his sung notes float up out
//     of the mic, arc OVER his head and up INTO the OUT horn; with notesAt.muffle they grey out, shrink and droop; on the splat 490 his stream
//     STOPS dead: the last ones sag and puff into small grey round puffs (490-505); the horn stream fades by 505. The bubble POP 558 drops one
//     sad grey note that droops + fades (558-580).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { MOUTH, HEAD, V3, EW_PAL, BEAT_P, notesAt, jukeAt, clamp01, smooth, hash2, beatPh } from "./story";
import { drawNote, Glyph } from "./glyph";
import { hornAt, gumDrawAt } from "./body";
import { puffSprite } from "./body_ewkit";

const TEX = new Map<string, THREE.CanvasTexture>();
const noteTex = (kind: Glyph, col: string, grey: number) => {
  const gs = Math.round(clamp01(grey) * 4), k = kind + col + gs;
  let tx = TEX.get(k);
  if (!tx) {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    drawNote(c.getContext("2d")!, kind, 128, 128, 200, col, { grey: gs / 4 });
    tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; TEX.set(k, tx);
  }
  return tx;
};
const bez = (P: V3[], u: number): V3 => {
  const a = 1 - u, b0 = a * a * a, b1 = 3 * a * a * u, b2 = 3 * a * u * u, b3 = u * u * u;
  return [0, 1, 2].map((j) => b0 * P[0][j] + b1 * P[1][j] + b2 * P[2][j] + b3 * P[3][j]) as V3;
};
const eo = (u: number) => 1 - (1 - clamp01(u)) ** 1.6;
type Draw = { p: V3; size: number; a: number; glyph: Glyph; col: string; grey: number; rot: number };
const N = 28, NP = 8;
const SEG = 2 * BEAT_P;
export class FlyingNotes {
  root = new THREE.Group();
  private sp: THREE.Sprite[] = []; private puffs: THREE.Sprite[] = [];
  constructor() {
    for (let i = 0; i < N; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, fog: false })); s.visible = false; s.layers.set(NOINK); s.renderOrder = 8; s.frustumCulled = false;
      this.sp.push(s); this.root.add(s);
    }
    for (let i = 0; i < NP; i++) { const s = puffSprite("grey", "#c8c0d0"); s.visible = false; this.puffs.push(s); this.root.add(s); }
  }
  private draws(id: number, t: number, f: number): { notes: Draw[]; puffs: { p: V3; s: number; a: number }[] } {
    const notes: Draw[] = [], puffs: { p: V3; s: number; a: number }[] = [];
    const bob = Math.max(0, 1 - beatPh(f) * 2.5) ** 2;
    if (id === 2) {
      const J = jukeAt(id, t), O = HEAD, life = 5.5 * BEAT_P, b1 = Math.floor(f / BEAT_P), yellowK = J.slice * (1 - smooth((f - 150) / 16));
      const streamOut = 1 - smooth((f - 266) / 12);
      for (let b = Math.floor((f - life) / BEAT_P); b <= b1; b++) {
        const tb = b * BEAT_P; if (tb < 96 || tb >= 262) continue;
        for (const sx of [-1, 1]) {
          const age = f - tb; if (age < 0 || age > life) continue;
          const r = hash2(b, sx), u = eo(age / life);
          const P: V3[] = [[sx * 0.18, 0.52, -0.8], [sx * 0.95, 0.6, -0.66], [sx * (0.72 + 0.15 * r), 1.7, -0.55], [sx * (0.9 + 0.35 * r), 2.42, -0.45 + 0.2 * r]];
          const q = bez(P, u); q[1] += 0.035 * bob;
          const a = clamp01(age / 4) * clamp01((life - age) / 14) * streamOut;
          const ci = (b * 2 + (sx > 0 ? 1 : 0)) % 4, col = yellowK > 0.5 && (b + (sx > 0 ? 1 : 0)) % 2 === 0 ? EW_PAL.slice : EW_PAL.note[ci];
          notes.push({ p: [O[0] + q[0], q[1], O[2] + q[2]], size: 0.2 * (0.9 + 0.2 * r) * (0.35 + 0.65 * smooth(age / 7)) * (1 + 0.1 * bob), a, glyph: (b + (sx > 0 ? 1 : 0)) % 2 ? "♫" : "♪", col, grey: 0, rot: 0.15 * Math.sin(age * 0.12 + r * 6) });
        }
      }
      // THE LOOP: 4 notes circle out of the speaker and back in (one turn per 2 beats); stalled + shivering from "finish"
      if (f >= 262) {
        const th = (2 * Math.PI * (Math.min(f, 283) - 266)) / SEG, shiver = f >= 283 ? (J.flash ? 1 : -1) : 0, inK = smooth((f - 262) / 8);
        for (let i = 0; i < 4; i++) {
          const ph = (((th + (i * Math.PI) / 2) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), fromBottom = Math.min(ph, 2 * Math.PI - ph), sK = smooth(fromBottom / 1.0);
          const R = 0.3, x = R * Math.sin(ph) + 0.012 * shiver, y = 0.62 - R * Math.cos(ph) + 0.03 * bob * (f < 283 ? 1 : 0), z = -0.84 + 0.22 * sK;
          notes.push({ p: [O[0] + x, y, O[2] + z], size: 0.19 * (0.2 + 0.8 * sK) * inK, a: inK, glyph: i % 2 ? "♫" : "♪", col: EW_PAL.note[i], grey: 0, rot: 0.1 * shiver + (f >= 283 ? 0 : 0.12 * Math.sin(ph)) });
        }
      }
    }
    if (id === 4) {
      const Nt = notesAt(id, t), H = hornAt(id, t), O = MOUTH, life = 4 * BEAT_P, mu = Nt.muffle, droop = 0.08 * mu, b1 = Math.floor(f / BEAT_P);
      const inB: V3 = [H.inBell[0] - O[0], H.inBell[1], H.inBell[2]], outB: V3 = [H.outBell[0] - O[0], H.outBell[1], H.outBell[2]];
      const hornFade = 1 - smooth((f - 490) / 15);
      // the song arriving from the head (down out of the IN horn, shrinking into the singer beside his head)
      for (let b = Math.floor((f - life) / BEAT_P); b <= b1; b++) {
        const tb = b * BEAT_P, age = f - tb; if (tb < 420 || tb >= 490 || age < 0 || age > life) continue;
        const r = hash2(b, 7), u = eo(age / life);
        const q = bez([[inB[0] + 0.05 * (r - 0.5), inB[1] - 0.04, inB[2] + 0.05], [inB[0] + 0.05, inB[1] - 0.5, inB[2] + 0.15], [0.05, 1.05, -0.2], [0.34, 1.0, -0.28]], u);
        q[1] += 0.025 * bob - droop * u; q[0] += 0.03 * Math.sin(age * 0.25 + r * 5);
        const a = clamp01(age / 4) * clamp01((life - age) / 10) * hornFade;
        notes.push({ p: [O[0] + q[0], q[1], O[2] + q[2]], size: 0.13 * (1 - 0.3 * mu) * (1 - 0.45 * smooth((u - 0.7) / 0.3)), a, glyph: b % 2 ? "♫" : "♪", col: EW_PAL.note[(b + 1) % 4], grey: mu, rot: -0.35 * mu * Math.sin(age * 0.2) });
      }
      // his sung notes: up out of the mic, over his head, INTO the OUT horn; they stop dead on the splat 490 (sag + puff by 505)
      const outLive: { q: V3; size: number; b: number; age: number }[] = [];
      for (let b = Math.floor((Math.min(f, 490) - life - BEAT_P / 2) / BEAT_P); b <= b1; b++) {
        const tb = b * BEAT_P + BEAT_P / 2; if (tb < 420 || tb >= 488) continue;
        const ageNow = f - tb, ageStop = Math.min(ageNow, 490 - tb); if (ageNow < 0 || ageStop > life) continue;
        const r = hash2(b, 3), u = eo(ageStop / life);
        const q = bez([[0.36, 0.86, -0.06], [0.24, 1.32, -0.14], [0.86, 1.32, -0.48], [outB[0], outB[1] - 0.04, outB[2] + 0.04]], u);
        q[1] += 0.025 * bob * (f < 490 ? 1 : 0) - droop * u; q[0] += 0.025 * Math.sin(ageStop * 0.3 + r * 4);
        outLive.push({ q, size: 0.13 * (1 - 0.3 * mu) * (1 - 0.5 * smooth((u - 0.75) / 0.25)), b, age: ageStop });
      }
      outLive.sort((A, B) => B.age - A.age);
      outLive.forEach((o, j) => {
        const fade = clamp01(o.age / 4) * clamp01((life - o.age) / 8);
        if (f < 490) { notes.push({ p: [O[0] + o.q[0], o.q[1], O[2] + o.q[2]], size: o.size, a: fade, glyph: o.b % 2 ? "♪" : "♫", col: EW_PAL.note[o.b % 4], grey: mu, rot: -0.3 * mu }); return; }
        const tp = 493 + 4 * j, s = f - 490, sag = 0.35 * (s / 15) ** 2;
        if (f < tp) notes.push({ p: [O[0] + o.q[0], o.q[1] - sag, O[2] + o.q[2]], size: o.size * (1 - 0.15 * s / 15), a: fade, glyph: o.b % 2 ? "♪" : "♫", col: EW_PAL.note[o.b % 4], grey: 1, rot: -0.5 - 0.04 * s });
        else if (f < tp + 7) { const k = (f - tp) / 7; puffs.push({ p: [O[0] + o.q[0], o.q[1] - 0.35 * ((tp - 490) / 15) ** 2, O[2] + o.q[2]], s: 0.05 + 0.08 * k, a: 1 - k }); }
      });
      // the bubble POP: one sad grey note drops out and droops
      if (f >= 558 && f < 582) {
        const G = gumDrawAt(id, t), k = (f - 558) / 24, C = G.pop.C;
        notes.push({ p: [C[0], C[1] - 0.35 * k * k + 0.05 * Math.sin(k * 3), C[2] + 0.05], size: 0.12 * smooth((f - 558) / 3), a: 1 - smooth((k - 0.6) / 0.4), glyph: "♪", col: EW_PAL.note[1], grey: 1, rot: -0.3 - 0.6 * k });
      }
    }
    return { notes, puffs };
  }
  update(id: number, t: number, f: number) {
    for (const s of this.sp) s.visible = false;
    for (const s of this.puffs) s.visible = false;
    if (id !== 2 && id !== 4) return;
    const D = this.draws(id, t, f);
    D.notes.slice(0, N).forEach((d, i) => {
      if (d.a < 0.02 || d.size < 0.004) return;
      const s = this.sp[i], m = s.material as THREE.SpriteMaterial;
      const tx = noteTex(d.glyph, d.col, d.grey); if (m.map !== tx) { const had = !!m.map; m.map = tx; if (!had) m.needsUpdate = true; }
      m.opacity = d.a; m.rotation = d.rot;
      s.visible = true; s.position.set(...d.p); s.scale.setScalar(d.size);
    });
    D.puffs.slice(0, NP).forEach((d, i) => { const s = this.puffs[i]; s.visible = true; s.position.set(...d.p); s.scale.setScalar(d.s); (s.material as THREE.SpriteMaterial).opacity = d.a; });
  }
}
