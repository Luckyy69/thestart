// OWNER: agent a (sets). The HALLWAY outside the bathroom (local to HALL, sets_layout HALLD; shot 5 "hall": "Bad singer?").
// THE JOKE: out here there is NO magic: flat, dry, a bit cold and drab. A plain corridor:
//   THE BACK WALL (z HALL_BACK): faded sage-and-cream striped wallpaper over a painted wood dado (a dado rail + a skirting), a
//     picture rail; two simple framed pictures (a hill landscape, a little sailboat: no people, no words) placed AWAY from
//     BEAN's head (screen-left high, and over the console); nothing readable anywhere.
//   THE CLOSED BATHROOM DOOR screen-left (HALLD.door): a white panelled door in an architrave, a chrome lever handle, a little
//     round door plaque with a rubber DUCK + a water DROP (no words), a thin WARM line of light under it + a steam wisp (lightfx).
//   FLOOR: honey boards + a muted striped runner rug down the hall. CEILING: flat, a plain flush light (on: flat light).
//   SIDE WALLS (x +-HALL_HW): the same paper; a radiator on the right, a coat hook rail (props own the coat) on the left.
// The console table + the cat are props' / cast's (story CONSOLE_L: its 0.5 m kept clear). Behind BEAN's head (HBHEAD_L):
// plain wallpaper only. Rig: hall (cool flat daylight from a window off screen-right, soft grey-blue shade, NO sunbeam).
import * as THREE from "three";
import { HALL, Look } from "./story";
import { ctex } from "../bridge/paint";
import { HALLD, rigAt } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, LDef, rrect } from "./sets_kit";
import { dzPal } from "./sets_dzkit";

const D = HALLD, BZ = D.back, X0 = -D.halfW, X1 = D.halfW, FZ = 3.6, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(HALL[0] + x, HALL[1] + y, HALL[2] + z);
const INK = "#1c1420", TAU = Math.PI * 2;
const DADO = 0.88, PRAIL = 2.2;
/** the bathroom door (local): centre x, width, height (the door leaf sits in the back wall at z BZ) */
export const HDOOR = { x: D.door[0], w: 0.82, h: 2.04 };

// ---------------------------------------------------------------- textures (1 texture = 1 m)
const paperTex = () => ctex("shSHallPaper", 512, 512, (g, r) => {
  g.fillStyle = "#e4e2d2"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "#c8ccb4"; g.fillRect(x, 0, 26, 512); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x + 30, 0, 4, 512); }
  for (let x = 0; x < 512; x += 64) for (let y = 16; y < 512; y += 64) { g.fillStyle = "rgba(150,160,130,0.4)"; g.beginPath(); g.arc(x + 46, y + (x / 64) % 2 * 32, 4, 0, TAU); g.fill(); }
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,250" : "70,70,60"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
const dadoTex = () => ctex("shSHallDado", 512, 512, (g, r) => {
  g.fillStyle = "#d8d4c8"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 128) {
    g.strokeStyle = "rgba(90,90,80,0.35)"; g.lineWidth = 5; rrect(g, x + 16, 80, 96, 360, 6); g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 3; rrect(g, x + 22, 86, 84, 348, 4); g.stroke();
  }
  for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(80,80,70,${0.03 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
const boardsTex = () => ctex("shSHallFloor", 512, 512, (g, r) => {
  const n = 6, h = 512 / n;
  for (let j = 0; j < n; j++) {
    g.fillStyle = ["#a8845a", "#9c7a52", "#b08c62", "#a07e56", "#aa865c", "#9a7650"][j]; g.fillRect(0, j * h, 512, h);
    for (let k = 0; k < 6; k++) { g.strokeStyle = "rgba(70,45,20,0.15)"; g.lineWidth = 2; g.beginPath(); const y = j * h + 6 + r() * (h - 12); g.moveTo(0, y); g.bezierCurveTo(170, y + 4, 340, y - 4, 512, y + 2); g.stroke(); }
    g.fillStyle = "rgba(50,30,14,0.55)"; g.fillRect(0, j * h, 512, 3); g.fillRect(r() * 512, j * h, 3, h);
  }
});
const runnerTex = () => ctex("shSHallRunner", 256, 1024, (g, r) => {
  g.fillStyle = "#7a6a8a"; g.fillRect(0, 0, 256, 1024);
  g.fillStyle = "#c8b48a"; g.fillRect(0, 0, 22, 1024); g.fillRect(234, 0, 22, 1024);
  g.fillStyle = "#5a4a6a"; g.fillRect(34, 0, 10, 1024); g.fillRect(212, 0, 10, 1024);
  for (let y = 40; y < 1024; y += 120) { g.fillStyle = "#c8b48a"; g.beginPath(); g.moveTo(128, y); g.lineTo(168, y + 40); g.lineTo(128, y + 80); g.lineTo(88, y + 40); g.closePath(); g.fill(); g.fillStyle = "#8a7aa0"; g.beginPath(); g.arc(128, y + 40, 14, 0, TAU); g.fill(); }
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,240" : "30,20,40"},${0.07 * r()})`; g.fillRect(r() * 256, r() * 1024, 2, 2); }
});
/** a hill landscape (no people, no words) */
const hillsTex = () => ctex("shSHallHills", 480, 360, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 220); sky.addColorStop(0, "#a8c4dc"); sky.addColorStop(1, "#e8e4d0"); g.fillStyle = sky; g.fillRect(0, 0, 480, 360);
  g.fillStyle = "#f4e4b0"; g.beginPath(); g.arc(360, 90, 34, 0, TAU); g.fill();
  g.fillStyle = "#8aac7a"; g.beginPath(); g.moveTo(0, 230); g.bezierCurveTo(120, 160, 220, 200, 300, 210); g.bezierCurveTo(380, 220, 430, 180, 480, 190); g.lineTo(480, 360); g.lineTo(0, 360); g.fill();
  g.fillStyle = "#6a8a5e"; g.beginPath(); g.moveTo(0, 290); g.bezierCurveTo(150, 240, 300, 300, 480, 260); g.lineTo(480, 360); g.lineTo(0, 360); g.fill();
  g.fillStyle = "#4a6a46"; for (const [x, y] of [[90, 250], [110, 256], [380, 236]]) { g.beginPath(); g.ellipse(x, y - 18, 12, 22, 0, 0, TAU); g.fill(); }
});
/** a little sailboat on a calm sea (no words) */
const boatTex = () => ctex("shSHallBoat", 360, 360, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 220); sky.addColorStop(0, "#bcd0e0"); sky.addColorStop(1, "#eae6da"); g.fillStyle = sky; g.fillRect(0, 0, 360, 360);
  g.fillStyle = "#6a9ab8"; g.fillRect(0, 220, 360, 140);
  g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 3; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(30 + k * 60, 260 + (k % 2) * 30); g.lineTo(70 + k * 60, 260 + (k % 2) * 30); g.stroke(); }
  g.fillStyle = "#8a5a3a"; g.beginPath(); g.moveTo(120, 220); g.lineTo(250, 220); g.lineTo(230, 246); g.lineTo(140, 246); g.closePath(); g.fill();
  g.fillStyle = "#fbf6ea"; g.beginPath(); g.moveTo(186, 70); g.lineTo(186, 212); g.lineTo(118, 212); g.closePath(); g.fill();
  g.fillStyle = "#e88a6a"; g.beginPath(); g.moveTo(192, 96); g.lineTo(192, 212); g.lineTo(244, 212); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(189, 64); g.lineTo(189, 222); g.stroke();
});
/** the bathroom door plaque: a rubber duck + a water drop on a round blue disc (no words) */
const plaqueTex = () => ctex("shSHallPlaque", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#7ac8e8"; g.beginPath(); g.arc(128, 128, 120, 0, TAU); g.fill();
  g.strokeStyle = "#fbf6ea"; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 108, 0, TAU); g.stroke();
  g.fillStyle = "#ffd23a"; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.ellipse(120, 160, 58, 34, 0, 0, TAU); g.fill(); g.stroke();
  g.beginPath(); g.arc(88, 110, 30, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#ff8a2a"; g.beginPath(); g.moveTo(60, 106); g.lineTo(36, 116); g.lineTo(60, 124); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(84, 102, 5, 0, TAU); g.fill();
  g.fillStyle = "#3a8ad8"; g.strokeStyle = INK; g.beginPath(); g.moveTo(186, 62); g.bezierCurveTo(212, 100, 216, 116, 186, 126); g.bezierCurveTo(156, 116, 160, 100, 186, 62); g.fill(); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 122, 0, TAU); g.stroke();
});

// ---------------------------------------------------------------- the rig: flat, cool, a bit drab
type Rig = { au: C3; ad: C3; win: C3; ceil: C3; door: C3; fill: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  hall: { au: [0.5, 0.54, 0.62], ad: [0.26, 0.27, 0.3], win: [0.55, 0.6, 0.72], ceil: [0.42, 0.42, 0.4], door: [0.55, 0.36, 0.18], fill: [0.2, 0.22, 0.28] },
};

export class HallShell {
  root = new THREE.Group();
  private S = lset();
  private lampEm: THREE.ShaderMaterial; private gapEm: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...HALL);
    const paperM = imat(S, { map: paperTex(), rep: [1 / 0.9, 1 / 0.9], rim: 0.02 }), dadoM = imat(S, { map: dadoTex(), rep: [1, 1 / DADO], spec: 20, specK: 0.1 });
    const floorM = imat(S, { map: boardsTex(), rep: [1 / 1.6, 1 / 1.6], spec: 40, specK: 0.25 }), ceilM = imat(S, { col: "#ecebe4", rim: 0.02 });
    const trim = "#e8e4d8", { x: dx, w: dw, h: dh } = HDOOR;
    // ---- shell: floor, back wall (the door opening), side walls, the front wall behind the camera, the ceiling ----
    b.add(flat(X0, BZ, X1, FZ, 0), floorM);
    const hole = [[dx - dw / 2, dx + dw / 2, 0, dh]];
    b.add(wallZ(X0, X1, 0, DADO, BZ, hole), dadoM); b.add(wallZ(X0, X1, DADO, CEIL, BZ, hole), paperM);
    for (const x of [X0, X1]) { b.add(wallX(x, BZ, FZ, 0, DADO), dadoM); b.add(wallX(x, BZ, FZ, DADO, CEIL), paperM); }
    b.add(wallZ(X0, X1, 0, CEIL, FZ), paperM);
    b.add(flat(X0, BZ, X1, FZ, CEIL), ceilM);
    // dado rail, skirting, picture rail, coving (back + sides), broken at the door
    for (const [xa, xb] of [[X0, dx - dw / 2 - 0.08], [dx + dw / 2 + 0.08, X1]]) {
      c.box(P.paint, xa, DADO - 0.02, BZ, xb, DADO + 0.03, BZ + 0.035, trim);
      c.box(P.paint, xa, 0, BZ, xb, 0.13, BZ + 0.025, trim);
    }
    c.box(P.paint, X0, PRAIL - 0.015, BZ, X1, PRAIL + 0.015, BZ + 0.02, trim);
    c.box(P.paint, X0, CEIL - 0.07, BZ, X1, CEIL, BZ + 0.05, "#f2f0ea");
    for (const x of [X0, X1]) {
      const s = x < 0 ? 1 : -1;
      c.box(P.paint, x, DADO - 0.02, BZ, x + s * 0.035, DADO + 0.03, FZ, trim); c.box(P.paint, x, 0, BZ, x + s * 0.025, 0.13, FZ, trim);
      c.box(P.paint, x, PRAIL - 0.015, BZ, x + s * 0.02, PRAIL + 0.015, FZ, trim); c.box(P.paint, x, CEIL - 0.07, BZ, x + s * 0.05, CEIL, FZ, "#f2f0ea");
    }
    // ---- THE CLOSED BATHROOM DOOR: leaf (2 raised panels), architrave, a chrome lever, the duck + drop plaque, a warm gap ----
    {
      const z = BZ, a = 0.07;
      c.box(P.paint, dx - dw / 2 - a, 0, z, dx - dw / 2, dh + a, z + 0.03, "#f6f4ee"); c.box(P.paint, dx + dw / 2, 0, z, dx + dw / 2 + a, dh + a, z + 0.03, "#f6f4ee");
      c.box(P.paint, dx - dw / 2 - a, dh, z, dx + dw / 2 + a, dh + a, z + 0.03, "#f6f4ee");
      c.box(P.paint, dx - dw / 2, 0.012, z - 0.06, dx + dw / 2, dh, z - 0.02, "#f4f2ec");                       // the leaf (set back)
      for (const [y0, y1] of [[0.18, 0.92], [1.1, 1.86]]) {
        c.box(P.paint, dx - dw / 2 + 0.1, y0, z - 0.02, dx + dw / 2 - 0.1, y1, z - 0.005, "#ebe8e0");
        c.box(P.paint, dx - dw / 2 + 0.14, y0 + 0.04, z - 0.005, dx + dw / 2 - 0.14, y1 - 0.04, z + 0.002, "#f4f2ec");
      }
      // the lever handle (screen-right side of the leaf, the hinge on the left)
      const hx = dx + dw / 2 - 0.09;
      const chrome = imat(S, { col: "#dfe6ee", spec: 120, specK: 1.2, rim: 0.5 });
      c.rbox(chrome, 0.05, 0.16, 0.012, 0.006, TRS(hx, 1.0, z + 0.008), "#ffffff");
      c.rod(chrome, v3(hx, 1.03, z + 0.01), v3(hx, 1.03, z + 0.06), 0.011, 10, "#ffffff");
      c.rod(chrome, v3(hx, 1.03, z + 0.06), v3(hx - 0.12, 1.03, z + 0.06), 0.011, 10, "#ffffff");
      // the plaque: a duck + a water drop (eye height, centred on the upper panel)
      c.add(new THREE.CircleGeometry(0.09, 32), imat(S, { map: plaqueTex(), self: [0.12, 0.12, 0.12], rim: 0.02, cut: true }), TRS(dx + 0.17, 1.5, z + 0.004));   // (QA-B C#22) off the frame's left edge (it was cut), still on the upper panel
      // the warm LIGHT under the door: a thin glowing strip on the threshold (the steamy bathroom beyond)
      this.gapEm = imat(S, { em: [1.6, 1.05, 0.5] });
      c.box(this.gapEm, dx - dw / 2 + 0.02, 0.0, z - 0.03, dx + dw / 2 - 0.02, 0.012, z + 0.002, "#ffffff");
      c.box(P.wood, dx - dw / 2 - a, 0, z, dx + dw / 2 + a, 0.01, z + 0.07, "#8a6a4a");
    }
    // ---- two framed pictures: hills (screen-left, high, clear of BEAN's head) + a boat (over the console) ----
    {
      const frame = (cx: number, cy: number, w: number, h: number, tex: THREE.Texture) => {
        const z = BZ;
        c.box(P.wood, cx - w / 2 - 0.035, cy - h / 2 - 0.035, z, cx + w / 2 + 0.035, cy + h / 2 + 0.035, z + 0.03, "#6a4a30");
        c.box(P.paint, cx - w / 2 - 0.004, cy - h / 2 - 0.004, z + 0.03, cx + w / 2 + 0.004, cy + h / 2 + 0.004, z + 0.032, "#f4efe2");
        c.add(new THREE.PlaneGeometry(w - 0.05, h - 0.05), imat(S, { map: tex, self: [0.06, 0.06, 0.06], rim: 0.02 }), TRS(cx, cy, z + 0.0335));
        c.rod(P.metal, v3(cx - w * 0.3, cy + h / 2 + 0.035, z + 0.012), v3(cx, PRAIL - 0.01, z + 0.012), 0.003, 4, "#9a9a9a");
        c.rod(P.metal, v3(cx + w * 0.3, cy + h / 2 + 0.035, z + 0.012), v3(cx, PRAIL - 0.01, z + 0.012), 0.003, 4, "#9a9a9a");
      };
      frame(-0.42, 1.96, 0.42, 0.32, hillsTex());
      frame(0.86, 1.72, 0.34, 0.34, boatTex());
    }
    // ---- the runner rug, a radiator (right wall), a coat-hook rail (left wall), the ceiling light (flush, on) ----
    c.add(new THREE.PlaneGeometry(0.85, 4.2), imat(S, { map: runnerTex(), rep: [1, 1], rim: 0.04 }), TRS(0.05, 0.006, 1.2, 0, -Math.PI / 2));
    {
      const x = X1 - 0.07, z0 = 0.5, z1 = 1.5;
      for (let k = 0; k <= 10; k++) c.rbox(P.paint, 0.06, 0.6, 0.06, 0.02, TRS(x, 0.45, z0 + ((z1 - z0) * k) / 10), "#eeeae2");
      c.rod(P.paint, v3(x, 0.17, z0), v3(x, 0.17, z1), 0.018, 8, "#e2ded4"); c.rod(P.paint, v3(x, 0.73, z0), v3(x, 0.73, z1), 0.018, 8, "#e2ded4");
    }
    c.box(P.wood, X0, 1.62, 0.3, X0 + 0.03, 1.72, 1.3, "#8a6a4a");
    for (let k = 0; k < 4; k++) c.rod(P.metal, v3(X0 + 0.03, 1.66, 0.42 + k * 0.25), v3(X0 + 0.1, 1.7, 0.42 + k * 0.25), 0.008, 6, "#c8c0b0");
    this.lampEm = imat(S, { em: [1.2, 1.18, 1.1] });
    c.cyl(P.pearl, 0.2, 0.2, 0.05, 28, TRS(0.15, CEIL - 0.025, 0.9), "#f2f2ee");
    c.cyl(this.lampEm, 0.17, 0.17, 0.012, 28, TRS(0.15, CEIL - 0.052, 0.9), "#ffffff");
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.hall) as Rig;
    S.u.uMapK.value = 0; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.1; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...HALL);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, FZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.5; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const L: LDef[] = [
      { p: W(X1 + 0.4, 1.6, 1.0), c: rg.win, r: 3.2 },                                    // the flat cool daylight from an unseen window, screen-right
      { p: W(0.15, CEIL - 0.3, 0.9), c: rg.ceil, r: 2.2 },                                 // the flush ceiling light (flat)
      { p: W(0.2, 1.5, 3.0), c: rg.fill, r: 3.0 },                                         // a soft fill from the camera side
      { p: W(HDOOR.x, 0.05, BZ + 0.15), c: rg.door, r: 0.35 },                              // the warm glow under the bathroom door
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.lampEm.uniforms.uEm.value as THREE.Vector3).set(1.2, 1.18, 1.1);
    (this.gapEm.uniforms.uEm.value as THREE.Vector3).set(1.6, 1.05, 0.5);
  }
}
