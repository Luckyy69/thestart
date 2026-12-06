// OWNER: agent b (interior). THE PROJECTOR + THE BIG SWITCH (cinema booth; shots 6-9).
//   THE PROJECTOR: a chunky retro teal + brass cinema projector on a cast-iron stand in the booth port: a rounded body, a brass lens
//   barrel ending EXACTLY at PROJ_AT (aimed at the screen, -z), two big film REELS (front + back, "Mickey ears") that turn while the
//   projector runs (cinemaAt.proj > 0.5: a pure function of t), a film loop between them, a lamp-house chimney with cooling fins; the
//   LENS glows cool blue-white on cinemaAt.proj (emissive disc + a soft additive glow sprite, NOINK); THE EYE CABLE (the same braided
//   pink-cream cable as the plug's) arrives through the booth floor into its back = continuity with the eye.
//   THE BIG SWITCH: a brass plate on the booth front (facing the hall) with a drawn MOON (off, top) + SUN (on, bottom) icon (no words), a
//   chunky knife switch: two copper blades hinged at SWITCH_AT, a red insulated handle bar whose grip centre is EXACTLY switchGrip(id, t),
//   a copper jaw clip at the ON end. The blades swing in the plate's plane (switchGrip's formula).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { CINEMA, BOOTH_Y, BS_PAL, cinemaAt } from "./story";
import { Batch, cylZ, cylX, cylY, torusZ, boxG, sph, tmat, glowSprite } from "./body_mat";
import { rbox } from "./body_kit";
import { braidTex } from "./body_plug";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const TEAL = "#2a8a8a", TEAL_DK = "#1a5a60", IRON = "#3a3440", COPPER = "#d8844a";

const plateTex = () => {
  const t = ctex("bs_switchplate", 512, 896, (g) => {
    const gr = g.createLinearGradient(0, 0, 512, 896); gr.addColorStop(0, "#f2c860"); gr.addColorStop(1, "#c8963a");
    g.fillStyle = gr; g.fillRect(0, 0, 512, 896);
    g.strokeStyle = "#241726"; g.lineWidth = 18; g.strokeRect(9, 9, 494, 878);
    g.strokeStyle = "rgba(255,240,200,0.6)"; g.lineWidth = 6; g.strokeRect(34, 34, 444, 828);
    for (const [x, y] of [[60, 60], [452, 60], [60, 836], [452, 836]]) { g.fillStyle = "#8a6a2a"; g.beginPath(); g.arc(x, y, 16, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#241726"; g.lineWidth = 5; g.stroke(); }
    // the MOON (off) top-right, the SUN (on) bottom-left: where the handle rests
    // (seen from the hall: the OFF rest is top-LEFT, the ON landing bottom-RIGHT)
    g.fillStyle = "#3a4a8a"; g.beginPath(); g.arc(150, 170, 62, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#f2d898"; g.beginPath(); g.arc(178, 150, 56, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 8; g.beginPath(); g.arc(150, 170, 62, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#fff8d0"; g.beginPath(); g.arc(362, 720, 50, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#241726"; g.lineWidth = 8; g.stroke();
    g.fillStyle = "#ffcc2a"; g.beginPath(); g.arc(362, 720, 40, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#ff9a2a"; g.lineWidth = 12; g.lineCap = "round";
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.beginPath(); g.moveTo(362 + Math.cos(a) * 64, 720 + Math.sin(a) * 64); g.lineTo(362 + Math.cos(a) * 92, 720 + Math.sin(a) * 92); g.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
};
const reelTex = () => {
  const t = ctex("bs_reel", 512, 512, (g) => {
    g.fillStyle = "#c8ccd8"; g.beginPath(); g.arc(256, 256, 250, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#3a2a30"; g.beginPath(); g.arc(256, 256, 200, 0, Math.PI * 2); g.fill();   // the film wound on
    g.fillStyle = "#c8ccd8"; g.beginPath(); g.arc(256, 256, 70, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#241726";
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; g.beginPath(); g.ellipse(256 + Math.cos(a) * 132, 256 + Math.sin(a) * 132, 52, 40, a, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = "#241726"; g.lineWidth = 12; g.beginPath(); g.arc(256, 256, 244, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(256, 256, 22, 0, Math.PI * 2); g.fillStyle = "#241726"; g.fill();
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
};

export class Projector {
  root = new THREE.Group();
  private reels: THREE.Mesh[] = []; private lens: THREE.MeshBasicMaterial; private glow: THREE.Sprite;
  private blades = new THREE.Group();
  constructor(projAt: [number, number, number], switchAt: [number, number, number], private switchLen: number) {
    const L = V(...projAt), B = new Batch(0.25);
    // ---- the projector (the lens at L, the body behind it toward +z) ----
    const bx = L.x, by = L.y, bz = L.z + 0.34; // compact: the whole machine fits the booth between the lens (PROJ_L z) + the back wall
    B.add(cylZ(0.11, 0.22, bx, by, L.z + 0.11, 28), BS_PAL.gold, "brass");                 // the lens barrel
    B.add(torusZ(0.112, 0.02, bx, by, L.z + 0.01, 28, 8), "#8a6a2a", "brass");
    B.add(torusZ(0.112, 0.016, bx, by, L.z + 0.12, 28, 8), "#8a6a2a", "brass");
    B.add(rbox(0.62, 0.46, 0.3, 0.07).translate(bx, by, bz), TEAL, "gloss");                // the body
    B.add(rbox(0.64, 0.06, 0.32, 0.02).translate(bx, by - 0.2, bz), TEAL_DK, "paint");
    B.add(cylY(0.08, 0.26, bx, by + 0.34, bz + 0.02, 20), TEAL_DK, "paint");                  // the lamp-house chimney
    for (let i = 0; i < 3; i++) B.add(cylY(0.12, 0.025, bx, by + 0.27 + i * 0.07, bz + 0.02, 20), "#4aa8a8", "paint");
    B.add(cylX(0.05, 0.7, bx, by + 0.02, bz - 0.05, 14), BS_PAL.gold, "brass");                // a side knob axle
    B.add(sph(0.06, bx - 0.36, by + 0.02, bz - 0.05, 1, 1, 1, 12), "#e0242a", "gloss");
    // the reel arms + the stand
    for (const dx of [-0.3, 0.3]) B.add(boxG(0.05, 0.36, 0.05, bx + dx, by + 0.42, bz - 0.0).rotateZ(0), IRON, "paint");
    B.add(cylY(0.06, by - 0.23 - BOOTH_Y, bx, (by - 0.23 + BOOTH_Y) / 2, bz, 14), IRON, "paint");
    B.add(cylY(0.26, 0.05, bx, BOOTH_Y + 0.025, bz, 28), IRON, "paint");
    B.build(this.root);
    // the reels ("Mickey ears") side by side above the body, FACING THE HALL (discs in the xy plane: the hall camera reads them round)
    const rf = tmat(reelTex(), "paint", 0.2), rs = tmat(ctex("bs_reelrim", 64, 64, (g) => { g.fillStyle = "#9a9ca8"; g.fillRect(0, 0, 64, 64); }), "paint", 0.2);
    for (const [dx, r] of [[-0.32, 0.3], [0.32, 0.3]] as [number, number][]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.07, 40), [rs, rf, rf]);
      m.geometry.rotateX(Math.PI / 2);
      m.position.set(bx + dx, by + 0.6, bz - 0.06); m.castShadow = true; this.root.add(m); this.reels.push(m);
    }
    // the film loop between the reels + down into the body (a thin dark band)
    const film = new Batch(0.1);
    film.add(boxG(0.64, 0.012, 0.035, bx, by + 0.9, bz - 0.11), "#2a1a20", "matte");
    film.build(this.root, false);
    // the lens glass (glows on proj) + the glow sprite
    this.lens = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.3, 0.38), toneMapped: true });
    const lg = new THREE.Mesh(new THREE.CircleGeometry(0.095, 28), this.lens); lg.position.set(L.x, L.y, L.z - 0.002); lg.rotation.y = Math.PI; this.root.add(lg);
    this.glow = glowSprite("bs_lensglow", "rgba(230,244,255,1)", "rgba(150,200,255,0.35)"); this.glow.position.set(L.x, L.y, L.z - 0.05); this.glow.scale.setScalar(0.01); this.root.add(this.glow);
    // THE EYE CABLE into the projector's back (up through the booth floor)
    const cab = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(bx + 0.46, BOOTH_Y - 0.2, bz + 0.06), V(bx + 0.48, BOOTH_Y + 0.15, bz + 0.06), V(bx + 0.4, by - 0.08, bz + 0.03), V(bx + 0.28, by - 0.02, bz)]), 40, 0.085, 14), tmat(braidTex(), "paint", 0.22));
    cab.castShadow = true; this.root.add(cab);
    // ---- THE BIG SWITCH (on the booth front, facing the hall: -z) ----
    const S = V(...switchAt), P = new Batch(0.28), len = this.switchLen;
    // (QA-B fix 7) everything scaled with the lever length (SWITCH_LEN 0.6, was 0.42)
    const k = len / 0.42;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.56 * k, 0.98 * k), tmat(plateTex(), "brass", 0.22));
    plate.position.set(S.x, S.y, S.z + 0.002); plate.rotation.y = Math.PI; plate.receiveShadow = true; this.root.add(plate);
    P.add(boxG(0.6 * k, 1.02 * k, 0.03, S.x, S.y, S.z + 0.02), IRON, "paint");
    P.add(cylZ(0.05 * k, 0.08, S.x, S.y, S.z - 0.03, 18), COPPER, "brass");                       // the hinge block
    // the ON jaw clip where the blades land (angle 2.6 rad from up)
    const aOn = -0.35 + 2.95, jx = S.x - len * 0.62 * Math.sin(aOn), jy = S.y + len * 0.62 * Math.cos(aOn);
    for (const d of [-0.035 * k, 0.035 * k]) P.add(boxG(0.03 * k, 0.1 * k, 0.07, jx + d, jy, S.z - 0.03).rotateZ(0), COPPER, "brass");
    P.build(this.root);
    // the blades + the handle (local: +y = along the blade; rotated about z at the pivot)
    const Bl = new Batch(0.3);
    for (const d of [-0.035 * k, 0.035 * k]) Bl.add(boxG(0.018 * k, len * 0.98, 0.05, d, len * 0.49, 0), COPPER, "brass");
    Bl.add(boxG(0.1 * k, 0.03 * k, 0.03, 0, len * 0.55, 0), COPPER, "brass");
    Bl.add(cylX(0.034 * k, 0.2 * k, 0, len, 0, 18), "#e0242a", "gloss");                                // the red handle bar (the GRIP centre = len)
    Bl.add(sph(0.036 * k, -0.1 * k, len, 0, 1, 1, 1, 12), "#a8181e", "gloss"); Bl.add(sph(0.036 * k, 0.1 * k, len, 0, 1, 1, 1, 12), "#a8181e", "gloss");
    Bl.build(this.blades);
    this.blades.position.set(S.x, S.y, S.z - 0.06); this.root.add(this.blades);
    this.root.traverse((o) => { o.frustumCulled = false; });
    this.glow.layers.set(NOINK);
    void CINEMA;
  }
  update(id: number, t: number, grip: [number, number, number]) {
    const C = cinemaAt(id, t);
    // the blades point from the pivot to the grip
    const d = V(grip[0] - this.blades.position.x, grip[1] - this.blades.position.y, 0);
    this.blades.rotation.set(0, 0, Math.atan2(-d.x, d.y));
    // the reels run while the projector is on (pure function of t)
    const run = C.proj > 0.5 ? 1 : 0;
    this.reels.forEach((r, i) => { r.rotation.z = -run * (t - 18) * (i ? 3.1 : 2.4); });
    const k = C.proj;
    this.lens.color.setRGB(0.25 + 2.6 * k, 0.3 + 2.8 * k, 0.38 + 3.0 * k);
    this.glow.scale.setScalar(0.01 + 0.75 * k); (this.glow.material as THREE.SpriteMaterial).opacity = Math.min(1, k);
  }
}
