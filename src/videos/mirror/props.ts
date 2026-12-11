// OWNER: agent b (interior / props). The small PROPS of "Mirror Eyes", pure functions of (id, t). The spec:
//   BATHROOM SMALL PROPS (1, 2, 4, 5, 6): on the TUB's back rim (seen behind BEAN in every mirror-cam): two chunky pump bottles (teal +
//     violet, plain label bands, NO words), a lime sponge, and a yellow RUBBER DUCK (THE BACKGROUND GAG: it is on the rim until the jump-cut
//     902, when it is suddenly in BEAN's hand (cast) and GONE from the rim (shot 4 from 902 + shot 5); back on the rim in shot 6 = frame 0's
//     state: his life was edited and nobody noticed). On the SINK rims (SINK_L, sets' pedestal sink): a blue cup, a soap bar on a little dish,
//     a SHORT flat vivid-blue toothpaste tube squeezed thin in the middle (plain, NO words). Never in the mirror opening, never near BEAN's spots, nothing long
//     near his hips, never in the watermark corner; still (loop-safe).
//   BOOTH SMALL PROPS (3): THE OPERATOR'S COFFEE MUG on the vision-switch console (it rattles + CREEPS toward the edge with every throw: it
//     only ever moves one way and ends teetering, handle over the edge, by the pause), a wooden stool, a stack of film cans + a spare reel
//     leaning on it (by the lightbox), a brass coat hook on the back wall with a spare headset (NO words). Off the editor's walk line, clear
//     of the switch plate, the eye-window and the clock.
// Rules: nothing pops (except at the hard cuts / the 902 snap); no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, BATH, BOOTH, Place, MI_PAL, SINK_L, SWITCH_L, VISION_OFF, TUB_L, TUB_W, TUB_D, TUB_H, BOOTH_BACK_Z, smooth, FPS } from "./story";
import { Batch, cylY, cylZ, sph, torusZ, boxG, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { PED_X, PED_W } from "./body_mibooth";

const TAU = Math.PI * 2;
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.translate(x, y, z); return g; };
const rotY = (g: THREE.BufferGeometry, a: number) => { g.rotateY(a); return g; };

/** the rubber duck on the tub rim is there (shots 1, 2, 4 before the 902 jump-cut, 6) */
export const rimDuckAt = (id: number, t: number) => !(id === 5 || (id === 4 && t * FPS >= 902));
/** the switch landings (every lever throw lands: OFF at a, ON at b) */
const LANDS = VISION_OFF.flatMap(([a, b]) => [a, b]).filter((x) => x < 1e8).sort((a, b) => a - b);
/** THE MUG (3): x (local to the console, along its top), rattle (rad), hop (m) */
export const mugAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { x: 0.36, rattle: 0, hop: 0 };
  let x = 0.36, rattle = 0, hop = 0;
  for (const l of LANDS) {
    if (f < l) break;
    const d = f - l; x += 0.019 * smooth(d / 3);
    rattle += 0.16 * Math.sin(d * 2.6) * Math.exp(-d / 3); hop += 0.012 * Math.abs(Math.sin(d * 2.6)) * Math.exp(-d / 2.5);
  }
  // the projector CLACK (644) makes it teeter once more
  if (f >= 644) { const d = f - 644; rattle += 0.12 * Math.sin(d * 2.2) * Math.exp(-d / 4); }
  return { x, rattle, hop };
};

const duck = (B: Batch) => {
  B.add(sph(0.05, 0, 0.04, 0, 1.15, 0.8, 0.95, 18), MI_PAL.duck, "gloss");
  B.add(sph(0.032, 0.0, 0.095, 0.025, 1, 1, 1, 16), MI_PAL.duck, "gloss");
  B.add(sph(0.016, 0, 0.088, 0.056, 1.3, 0.55, 1.2, 12), MI_PAL.duckBeak, "gloss");
  B.add(sph(0.018, 0, 0.06, -0.055, 1, 0.8, 1, 10), MI_PAL.duck, "gloss");
  for (const sd of [-1, 1]) B.add(sph(0.006, sd * 0.016, 0.104, 0.05, 1, 1, 0.6, 8), MI_PAL.ink, "gloss");
  B.add(sph(0.026, 0.035, 0.045, -0.005, 1.3, 0.55, 0.9, 12), "#ffc81e", "gloss");
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { bath: new THREE.Group(), booth: new THREE.Group() };
  private duck = new THREE.Group(); private mug = new THREE.Group();
  constructor() {
    const b = this.groups.bath, o = this.groups.booth;
    this.root.add(b, o); b.position.set(...BATH); o.position.set(...BOOTH);
    // ---------------- THE TUB's back rim (top y TUB_H, z ~ back + 0.04) ----------------
    const zr = TUB_L[2] - TUB_D / 2 + 0.04, yr = TUB_H, xl = TUB_L[0] - TUB_W / 2;
    const T = new Batch(0.26);
    const bottle = (x: number, h: number, col: string, band: string, a: number) => {
      T.add(rotY(at(rbox(0.07, h, 0.05, 0.02), 0, h / 2, 0), a).translate(x, yr, zr), col, "gloss");
      T.add(rotY(at(boxG(0.072, h * 0.32, 0.052), 0, h * 0.45, 0), a).translate(x, yr, zr), band, "paint");
      T.add(cylY(0.016, 0.03, x, yr + h + 0.015, zr, 12), "#f4f4f8", "gloss");
      T.add(rotY(at(boxG(0.05, 0.012, 0.014), 0.018, h + 0.034, 0), a).translate(x, yr, zr), "#f4f4f8", "gloss");
    };
    bottle(xl + 0.22, 0.16, "#2ab0a0", "#e8fff8", 0.2);
    bottle(xl + 0.32, 0.12, "#8a5ad8", "#f4ecff", -0.25);
    T.add(at(rbox(0.11, 0.045, 0.065, 0.015), xl + 0.46, yr + 0.023, zr), "#a8d83a", "matte");
    for (let k = 0; k < 5; k++) T.add(sph(0.006, xl + 0.43 + 0.013 * k, yr + 0.03 + 0.008 * (k % 2), zr + 0.033, 1, 1, 0.4, 6), "#6a9a1a", "matte");
    T.build(b);
    const Dk = new Batch(0.28); duck(Dk); Dk.build(this.duck);
    this.duck.position.set(xl + 0.66, yr, zr); this.duck.rotation.y = -0.35; b.add(this.duck);
    // ---------------- THE SINK rims (basin top ~0.86) ----------------
    const S = new Batch(0.26), sx = SINK_L[0], ys = 0.86;
    S.add(cylY(0.028, 0.09, sx - 0.215, ys + 0.045, 0.12, 18, 0.033), MI_PAL.cup, "gloss");
    S.add(torusZ(0.031, 0.004, 0, 0, 0, 20, 6).rotateX(Math.PI / 2).translate(sx - 0.215, ys + 0.09, 0.12), "#5a98d8", "gloss");
    S.add(cylY(0.034, 0.008, sx + 0.215, ys + 0.004, 0.1, 16), "#f4f0e8", "gloss");
    S.add(at(rbox(0.05, 0.022, 0.035, 0.01), sx + 0.215, ys + 0.019, 0.1), "#ffb8d0", "gloss");
    // the toothpaste tube: SHORT, FLAT (squeezed thin in the middle), vivid blue with a white band, a flat crimped end + a teal cap
    const prof: THREE.Vector2[] = [];
    for (let i = 0; i <= 12; i++) { const u = i / 12, r = 0.018 * (1 - 0.6 * Math.exp(-((u - 0.5) ** 2) / 0.02)); prof.push(new THREE.Vector2(Math.max(0.005, r), u * 0.1)); }
    const tube = new THREE.LatheGeometry(prof, 14); tube.scale(1, 1, 0.3); tube.rotateX(Math.PI / 2); tube.translate(sx + 0.215, ys + 0.007, 0.16);
    S.add(tube, "#2a7ae0", "gloss");
    S.add(boxG(0.04, 0.004, 0.012, sx + 0.215, ys + 0.007, 0.265), "#f4f4f8", "paint");
    S.add(boxG(0.038, 0.0115, 0.02, sx + 0.215, ys + 0.007, 0.215), "#ffffff", "paint");
    S.add(cylZ(0.011, 0.016, sx + 0.215, ys + 0.008, 0.152, 12), "#2ab0a0", "gloss");
    S.build(b);
    // ---------------- BOOTH: THE MUG on the switch console ----------------
    const M = new Batch(0.25);
    M.add(cylY(0.042, 0.095, 0, 0.0475, 0, 22, 0.04), "#f4ead8", "gloss");
    M.add(cylY(0.036, 0.004, 0, 0.083, 0, 20), "#5a3418", "gloss");
    M.add(torusZ(0.026, 0.008, 0.045, 0.05, 0, 18, 8), "#f4ead8", "gloss");
    M.add(cylY(0.0425, 0.018, 0, 0.06, 0, 22), "#e0303a", "paint");
    M.build(this.mug);
    o.add(this.mug);
    // ---------------- BOOTH: stool, film cans + a spare reel, the coat hook + spare headset ----------------
    const P = new Batch(0.24), wood = MI_PAL.door, woodDk = MI_PAL.doorDk;
    const st = [-1.4, -1.3];   // (QA2) clear of the editor's head in C3turn
    P.add(cylY(0.17, 0.045, st[0], 0.46, st[1], 24), wood);
    for (let k = 0; k < 3; k++) { const a = 0.4 + (k / 3) * TAU; P.add(rod3([st[0] + Math.cos(a) * 0.1, 0.44, st[1] + Math.sin(a) * 0.1], [st[0] + Math.cos(a) * 0.17, 0.0, st[1] + Math.sin(a) * 0.17], 0.018, 8), woodDk); }
    P.add(torusZ(0.13, 0.01, 0, 0, 0, 24, 6).rotateX(Math.PI / 2).translate(st[0], 0.2, st[1]), woodDk);
    const fc = [1.84, -0.24], lids = ["#7a8a9a", "#2ab0a0", "#e0403a", "#7a8a9a"];
    for (let k = 0; k < 4; k++) {
      const x = fc[0] + 0.015 * Math.sin(k * 2.1), z = fc[1] + 0.015 * Math.cos(k * 1.7), y = 0.02 + k * 0.042;
      P.add(cylY(0.16, 0.036, x, y, z, 32), lids[k], "gloss"); P.add(torusZ(0.15, 0.006, 0, 0, 0, 32, 6).rotateX(Math.PI / 2).translate(x, y + 0.019, z), "#4a5460", "chrome");
    }
    // the spare reel on edge, leaning on the stack (screen-left of it)
    const rl = new THREE.Group(); rl.position.set(fc[0] - 0.24, 0.15, fc[1] + 0.06); rl.rotation.set(0, 0.35, 0.22);
    const Rb = new Batch(0.24);
    Rb.add(torusZ(0.15, 0.01, 0, 0, 0.018, 40, 6), "#9aa4b8", "chrome"); Rb.add(torusZ(0.15, 0.01, 0, 0, -0.018, 40, 6), "#9aa4b8", "chrome");
    for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; for (const z of [0.018, -0.018]) Rb.add(rod3([0, 0, z], [Math.cos(a) * 0.15, Math.sin(a) * 0.15, z], 0.007, 5), "#9aa4b8", "chrome"); }
    Rb.add(cylZ(0.1, 0.03, 0, 0, 0, 32), "#3a2414", "matte"); Rb.add(cylZ(0.025, 0.05, 0, 0, 0, 14), MI_PAL.brass, "brass");
    Rb.build(rl); o.add(rl);
    // the coat hook (back wall, right of the eye-window) + a spare headset hanging on it
    const hx = 1.86, hy = 1.74, hz = BOOTH_BACK_Z;
    P.add(at(rbox(0.12, 0.2, 0.025, 0.01), hx, hy, hz + 0.0125), woodDk);
    P.add(rod3([hx, hy - 0.04, hz + 0.025], [hx, hy - 0.04, hz + 0.1], 0.011, 8), MI_PAL.brass, "brass");
    P.add(rod3([hx, hy - 0.04, hz + 0.1], [hx, hy + 0.01, hz + 0.12], 0.011, 8), MI_PAL.brass, "brass");
    P.add(sph(0.016, hx, hy + 0.015, hz + 0.12, 1, 1, 1, 10), MI_PAL.brass, "brass");
    const band = new THREE.TorusGeometry(0.1, 0.011, 8, 28, Math.PI); band.translate(hx, hy - 0.14, hz + 0.1);
    P.add(band, MI_PAL.headset, "gloss");
    for (const sd of [-1, 1]) { P.add(cylZ(0.04, 0.03, hx + sd * 0.1, hy - 0.15, hz + 0.1, 18), MI_PAL.headset, "gloss"); P.add(cylZ(0.032, 0.012, hx + sd * 0.1, hy - 0.15, hz + 0.122, 16), "#e0303a", "rubber"); }
    P.add(rod3([hx + 0.1, hy - 0.16, hz + 0.12], [hx + 0.02, hy - 0.26, hz + 0.14], 0.006, 6), MI_PAL.headset, "gloss");
    P.add(sph(0.016, hx + 0.02, hy - 0.265, hz + 0.14, 1, 1, 1, 10), MI_PAL.headset, "gloss");
    P.build(o);
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "bath") this.duck.visible = rimDuckAt(id, t);
    if (place === "booth") {
      const M = mugAt(id, t), xm = Math.min(M.x, PED_X + PED_W / 2 - 0.03);
      this.mug.position.set(SWITCH_L[0] + xm, 0.571 + M.hop, SWITCH_L[2] - 0.03);
      this.mug.rotation.set(0, -0.5, M.rattle);
    }
  }
}
