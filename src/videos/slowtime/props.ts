// OWNER: agent b (interior / props + overlays). The THINGS in "Slowtime"'s park, pure functions of (id, t):
//   THE PICNIC BLANKET (PICNIC_C, PICNIC_R): a ROUND gingham QUILT (red + white checks on a canvas map, a soft padded top a few cm thick, a
//     fat round red hem roll + round scallop puffs round the edge) so at the low cameras it reads as a soft round cushion-y disc, never a
//     thin streak.
//   THE BASKET (BASKET_C): a squat round wicker drum (a woven canvas map), fat round rim rolls, a round domed lid (woven), NO handle, no
//     drinks, no bottles, no text.
//   On the blanket: two round apples (a round leaf blob, no stems) + a round plate with three round cookies (round shapes only, no text).
// Rules: nothing pops on one frame; NO words anywhere; nothing tube-, hose-, stick-, straw- or pipe-shaped; nothing on BEAN's spot, PAL's
// spots or the ball's lane (the blanket sits at PICNIC_C, well screen-left / behind); nothing in anyone's hands. Static (loop-safe).
import * as THREE from "three";
import { PARK, SL_PAL, PICNIC_C, PICNIC_R, BASKET_C, LAWN_Y } from "./story";
import { Batch, sph, cylY, ringY, canvasTex, tmat, mesh, lathe } from "./props_kit";

const P = SL_PAL;
const rnd = (k: number) => { const s = Math.sin(k * 12.9898) * 43758.5453; return s - Math.floor(s); };
/** the gingham map: red + white checks with the darker crossings (the classic picnic weave), a soft cloth noise */
const gingham = () => canvasTex("slPropGingham", 512, 512, (g) => {
  const N = 12, s = 512 / N;
  g.fillStyle = "#fff8f0"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < N; i += 2) { g.fillStyle = "rgba(255,90,106,0.55)"; g.fillRect(i * s, 0, s, 512); g.fillRect(0, i * s, 512, s); }
  for (let i = 0; i < N; i += 2) for (let j = 0; j < N; j += 2) { g.fillStyle = "#e8404f"; g.fillRect(i * s, j * s, s, s); }
  for (let k = 0; k < 2600; k++) { g.fillStyle = k % 2 ? "rgba(255,255,255,0.07)" : "rgba(80,20,30,0.05)"; g.fillRect(rnd(k) * 512, rnd(k + 7777) * 512, 2, 2); }
}, true);
/** the wicker map: a basket weave of warm tan rounded strips with soft dark gaps */
const wickerDraw = (g: CanvasRenderingContext2D) => {
  g.fillStyle = "#8a5a30"; g.fillRect(0, 0, 256, 256);
  const n = 8, s = 256 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const horiz = (i + j) % 2 === 0;
    const gr = horiz ? g.createLinearGradient(0, j * s, 0, j * s + s) : g.createLinearGradient(i * s, 0, i * s + s, 0);
    gr.addColorStop(0, "#c88a50"); gr.addColorStop(0.5, "#f0c088"); gr.addColorStop(1, "#b07840");
    g.fillStyle = gr;
    const x = i * s + 2, y = j * s + 2, w = s - 4, r = s * 0.16;
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + w, r); g.arcTo(x + w, y + w, x, y + w, r); g.arcTo(x, y + w, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill();
  }
};

export class Props {
  root = new THREE.Group();
  private park = new THREE.Group();
  constructor() {
    this.root.add(this.park); this.park.position.set(PARK[0], PARK[1], PARK[2]);
    const [bx, , bz] = PICNIC_C, R = PICNIC_R, H = 0.045, Y = LAWN_Y;
    // THE BLANKET: a padded round top (gingham, a gentle dome) + the side + a fat round hem roll + round scallop puffs
    const gm = gingham();
    const topG = lathe([[0, Y + H + 0.012], [R * 0.5, Y + H + 0.009], [R * 0.85, Y + H], [R * 0.97, Y + H - 0.012], [R, Y + H - 0.025]], 64);
    // planar UVs from x / z (the checks run straight across the round quilt; ~5 checks per metre)
    const pos = topG.getAttribute("position"), uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) { uv[i * 2] = (pos.getX(i) / (2 * R) + 0.5) * 1.5; uv[i * 2 + 1] = (pos.getZ(i) / (2 * R) + 0.5) * 1.5; }
    topG.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    const top = mesh(topG, tmat(gm, 0.28, { side: THREE.DoubleSide }));
    top.position.set(bx, 0, bz); top.rotation.y = 0.35; this.park.add(top);
    const B = new Batch(0.28);
    B.add(cylY(R, H - 0.02, bx, Y + (H - 0.02) / 2 + 0.002, bz, 64), P.blanketB, "soft");
    B.add(ringY(R, 0.028, bx, Y + 0.026, bz, 72, 12), P.blanketA, "soft");
    for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; B.add(sph(0.045, bx + Math.cos(a) * (R + 0.03), Y + 0.022, bz + Math.sin(a) * (R + 0.03), 1, 0.55, 1, 12), i % 2 ? P.blanketB : P.blanketA, "soft"); }
    // THE BASKET: a squat woven drum + fat rim rolls + a woven dome lid (NO handle)
    const [kx, , kz] = BASKET_C;
    const wm = canvasTex("slPropWicker", 256, 256, wickerDraw, true); wm.repeat.set(5, 1.4);
    const drum = mesh(cylY(0.2, 0.26, 0, 0, 0, 40, 0.215), tmat(wm, 0.3)); drum.position.set(kx, Y + H + 0.13, kz); this.park.add(drum);
    // a gingham napkin roll peeking out under the smooth round lid (reads as a picnic basket, never a pie)
    B.add(ringY(0.21, 0.03, kx, Y + H + 0.27, kz, 48, 12), P.blanketA, "soft");
    B.add(sph(0.222, kx, Y + H + 0.285, kz, 1, 0.36, 1, 40), "#d89a5e", "paint");
    B.add(ringY(0.222, 0.022, kx, Y + H + 0.285, kz, 48, 12), P.basketDk, "matte");
    B.add(ringY(0.215, 0.026, kx, Y + H + 0.255, kz, 48, 12), P.basketDk, "matte");
    B.add(ringY(0.2, 0.022, kx, Y + H + 0.015, kz, 48, 10), P.basketDk, "matte");
    // two round apples (a round leaf blob each, no stems)
    const ap: [number, number, string][] = [[-0.36, 0.22, P.ballRed], [-0.2, 0.36, "#9ad84a"]];
    for (const [dx, dz, c] of ap) {
      B.add(sph(0.055, bx + dx, Y + H + 0.05, bz + dz, 1, 0.92, 1, 18), c, "gloss");
      B.add(sph(0.02, bx + dx + 0.015, Y + H + 0.105, bz + dz, 1.4, 0.5, 0.8, 10), P.leaf, "paint");
    }
    // a round plate with three round cookies
    const px = bx + 0.02, pz = bz + 0.52;
    B.add(cylY(0.13, 0.016, px, Y + H + 0.01, pz, 36, 0.15), "#ffffff", "gloss");
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.4; B.add(cylY(0.045, 0.02, px + Math.cos(a) * 0.055, Y + H + 0.03 + i * 0.004, pz + Math.sin(a) * 0.055, 20), "#d89a5a", "matte"); }
    B.build(this.park);
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) {
    this.park.visible = true;
  }
}
