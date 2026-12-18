// OWNER: agent a (sets). THE LAB (local to LAB; every shot): a cosy CLOSED cartoon lab lit by the world rig + lightfx (see sets_layout LABD):
//   SHELL        a soft cream / pale-blue checker floor, pale blue-grey striped wallpaper over a darker beadboard DADO (a cream chair rail, a
//                baseboard, a crown moulding), side walls, a front wall behind every camera, a ceiling: never a floating box set. The shell's
//                walls cast NO sun shadow (the warm window light reaches the floor: long soft shadows toward the lens).
//   THE WINDOWS  TWO BIG ROUND WINDOWS in the back wall (WIN_A left: THE SUN DISC low in its painted golden view at LAB_SUN_UV = the visible
//                light source; WIN_B right: the same hills, no disc): thick cream round frames + an inner ring + a soft cross of muntins + a
//                sill, the PAINTED view behind (NOINK, unlit).
//   THE BLINDS   (blindsAt) a soft warm fabric blind in each window: rolled up = a neat fabric roll above the frame; down = the fabric covers
//                the window's UPPER part to HALFWAY at most (a round wooden hem bar): the disc + the hills stay visible. Soft edges only.
//   THE LAMP     THE SPOOKY MODE LAMP (LAMP_C, LAMP_R): a big round dome FLUSH on the ceiling (a brass rim, no cord): warm cream off ->
//                a glowing PURPLE dome on (spookyAt.lamp). Its glow is lightfx's.
//   DRESSING     two wall shelves of round-bellied flasks + squat jars (no labels, no text, nothing tube-shaped), a potted plant, a round
//                clock (dots, no numbers) only where it clears the watermark corner.
// THE STOOLS, THE STANDS, THE JARS, THE SIDE TABLE, THE SCREEN + THE BUTTON CONSOLE are props'; the characters cast's. The watermark corner
// (inWatermark) = plain wall / ceiling.
// LEAD PLACEHOLDER (the mosquito lab shell re-pointed: two windows, the blinds, the lamp). agent a BUILDS + tunes: the room's paint + its
// dressing, the windows' views (the sun disc readable in C1hook / C2calm / THE LOOP), the blinds' roll + fabric, THE LAMP's dome + rim.
import * as THREE from "three";
import { LAB, FS_PAL, blindsAt, spookyAt, FPS } from "./story";
import { LABD, inWatermark } from "./sets_layout";
import { shapeWall, rectPts, ellPts, lump } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

const H = LABD, P = FS_PAL;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** the dado (beadboard) top */
const DADO_Y = 0.92;

const floorTex = () => ctex("fsLabFloor", 512, 512, (g, r) => {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? P.tileA : P.tileB; g.fillRect(x * 64, y * 64, 64, 64); }
  for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(90,100,120,0.05)"; g.fillRect(r() * 512, r() * 512, 3, 3); }
  g.strokeStyle = "rgba(120,130,150,0.25)"; g.lineWidth = 1.5;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
});
/** the wallpaper: pale blue-grey with soft wide stripes + tiny cream dots (1 tile = 1.2 m) */
const paperTex = () => ctex("fsLabPaper", 256, 256, (g) => {
  g.fillStyle = P.wall; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) { g.fillStyle = P.wallStripe; g.fillRect(i * 64 + 8, 0, 26, 256); }
  g.fillStyle = "rgba(255,250,235,0.55)";
  for (let y = 0; y < 8; y++) for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(i * 64 + 50, y * 32 + (i % 2) * 16 + 8, 2.4, 0, 7); g.fill(); }
});
/** the dado: darker blue beadboard (vertical boards) */
const beadTex = () => ctex("fsLabBead", 256, 128, (g) => {
  g.fillStyle = P.dado; g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 8; i++) { const x = i * 32; g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(x + 2, 0, 6, 128); g.fillStyle = "rgba(40,60,90,0.28)"; g.fillRect(x + 29, 0, 3, 128); }
});
/** the painted view out of a round window: warm sky, soft clouds, lilac + green hills; THE SUN DISC at sun (u, v) when given */
const viewTex = (key: string, sun: [number, number] | null, shift: number) => ctex(key, 512, 512, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#7e9ce6"); sky.addColorStop(0.36, "#e8b8c4"); sky.addColorStop(0.58, "#ffc888"); sky.addColorStop(0.75, "#ffb45a"); sky.addColorStop(1, "#ffa850");
  g.fillStyle = sky; g.fillRect(0, 0, 512, 512);
  if (sun) {
    const sx = sun[0] * 512, sy = (1 - sun[1]) * 512;
    const halo = g.createRadialGradient(sx, sy, 20, sx, sy, 190); halo.addColorStop(0, "rgba(255,240,190,0.95)"); halo.addColorStop(1, "rgba(255,200,120,0)");
    g.fillStyle = halo; g.fillRect(0, 0, 512, 512);
    g.fillStyle = "#fff8dc"; g.beginPath(); g.arc(sx, sy, 40, 0, 7); g.fill();
    g.strokeStyle = "rgba(255,170,70,0.9)"; g.lineWidth = 5; g.beginPath(); g.arc(sx, sy, 40, 0, 7); g.stroke();
  }
  const cloud = (x: number, y: number, s: number) => {
    g.fillStyle = "rgba(255,214,190,0.9)";
    for (const [dx, dy, r] of [[-1, 0, 0.55], [-0.35, -0.35, 0.7], [0.4, -0.2, 0.6], [1, 0.05, 0.45]] as number[][]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); }
    g.fillStyle = "rgba(255,240,225,0.9)"; g.beginPath(); g.arc(x - 0.4 * s, y - 0.5 * s, 0.45 * s, 0, 7); g.fill();
  };
  cloud(120 + shift, 120, 46); cloud(390 - shift, 175, 34);
  g.fillStyle = P.hillFar; g.beginPath(); g.ellipse(80 + shift, 470, 250, 115, 0, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(470 - shift, 480, 200, 105, 0, Math.PI, 0); g.fill();
  g.fillStyle = P.hillNear; g.beginPath(); g.ellipse(360 - shift, 520, 300, 120, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#86bc62"; g.beginPath(); g.ellipse(40 + shift, 540, 230, 110, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#4e8e46"; for (const [x, y, r] of [[300, 412, 16], [322, 418, 12], [120, 440, 14]] as number[][]) { g.beginPath(); g.arc(x - shift * 0.5, y, r, 0, 7); g.fill(); }
});
/** the blind's fabric: warm cream-apricot with a soft woven stripe */
const blindTex = () => ctex("fsLabBlind", 128, 256, (g) => {
  g.fillStyle = P.blind; g.fillRect(0, 0, 128, 256);
  for (let y = 0; y < 256; y += 16) { g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(0, y, 128, 5); g.fillStyle = "rgba(160,110,60,0.1)"; g.fillRect(0, y + 12, 128, 2); }
});
/** the clock face: cream, 12 dots, no numbers */
const clockTex = () => ctex("fsLabClock", 256, 256, (g) => {
  g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
  g.fillStyle = "#2a1c3a";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.arc(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100, i % 3 ? 5 : 9, 0, 7); g.fill(); }
  g.lineCap = "round"; g.lineWidth = 14; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 48, 128 - 26); g.stroke();
  g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 18, 128 - 76); g.stroke();
  g.fillStyle = "#ff5a5a"; g.beginPath(); g.arc(128, 128, 12, 0, 7); g.fill();
});

/** THE LAMP's dome shading (sphere uv: v 0 = the bottom pole = the dome's centre seen from below, v .5 = the rim): a bright core -> a softer rim */
const domeTex = () => ctex("fsLabDome", 16, 256, (g) => {
  const gr = g.createLinearGradient(0, 256, 0, 128);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.55, "#f4f0ff"); gr.addColorStop(1, "#b8b0c8");
  g.fillStyle = gr; g.fillRect(0, 0, 16, 256);
});
const SPOOKY_VIEW = new THREE.Color("#e2d4ff");

type Blind = { cloth: THREE.Mesh; roll: THREE.Mesh; hem: THREE.Mesh; cx: number; top: number };
export class LabShell {
  root = new THREE.Group();
  private blinds: Blind[] = [];
  private lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.lampOff), map: domeTex() });
  private viewMats: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...LAB);
    const add = <T extends THREE.Object3D>(o: T, cast = true): T => { o.castShadow = cast; o.receiveShadow = true; R.add(o); return o; };
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => add(new THREE.Mesh(g, m), cast);
    const D = H.frontZ - H.backZ, cz = (H.frontZ + H.backZ) / 2, Wd = H.x1 - H.x0;
    // ---- floor (checker) + ceiling ----
    const ft = floorTex().clone(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(Wd / 2.4, D / 2.4); ft.needsUpdate = true;
    const floor = mesh(new THREE.PlaneGeometry(Wd, D), hm("fsLabFloor", { color: "#ffffff", map: ft }), false);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, cz);
    const ceil = mesh(new THREE.PlaneGeometry(Wd, D), hm("fsLabCeil", { color: "#fff2e0", side: THREE.DoubleSide }), false);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H.ceil, cz);
    // ---- the walls: wallpaper above the dado, beadboard below; the back wall has the two round window holes ----
    const pt = paperTex().clone(); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.needsUpdate = true;
    const paper = hm("fsLabPaperM", { color: "#ffffff", map: pt, side: THREE.DoubleSide });
    const uvScale = (g: THREE.BufferGeometry, w: number, h: number) => { const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / 1.2, (uv.getY(i) * h) / 1.2); return g; };
    const wins = [H.winA, H.winB];
    // (cam pass) THE BACK WALL is built as two halves (split between the windows, ONE hole each) + a twin 4 mm behind with a different
    // triangulation: one wall with both holes was bridged hole-to-hole by the triangulator and rasterised with pinholes along that bridge
    // (the void behind showed through and the ink pass drew a row of dark asterisks on the wall, e.g. frame 56)
    const dense = (pts: THREE.Vector2[], step = 0.2) => pts.flatMap((a, i) => { const b = pts[(i + 1) % pts.length], n = Math.max(1, Math.ceil(a.distanceTo(b) / step)); return Array.from({ length: n }, (_, k) => a.clone().lerp(b, k / n)); });
    const xm = (H.winA[0] + H.winB[0]) / 2;
    for (const [z, dn] of [[H.backZ, true], [H.backZ - 0.004, false]] as [number, boolean][]) {
      for (const [u0, u1, w] of [[H.x0, xm, H.winA], [xm, H.x1, H.winB]] as [number, number, typeof H.winA][]) {
        const o = rectPts(u0, u1, DADO_Y, H.ceil), g = shapeWall(dn ? dense(o) : o, [ellPts(w[0], w[1], H.winR, H.winR, 64)], (u, v) => V(u, v, z));
        const guv = g.getAttribute("uv") as THREE.BufferAttribute, gp = g.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < guv.count; i++) guv.setXY(i, gp.getX(i) / 1.2, gp.getY(i) / 1.2);
        mesh(g, paper, false);
      }
    }
    const bt = beadTex().clone(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.needsUpdate = true;
    const bead = hm("fsLabBeadM", { color: "#ffffff", map: bt, side: THREE.DoubleSide });
    mesh(uvScale(new THREE.PlaneGeometry(Wd, DADO_Y), Wd, 1.2), bead, false).position.set(0, DADO_Y / 2, H.backZ);
    for (const [x, ry] of [[H.x0, Math.PI / 2], [H.x1, -Math.PI / 2]] as [number, number][]) {
      const up = mesh(uvScale(new THREE.PlaneGeometry(D, H.ceil - DADO_Y), D, H.ceil - DADO_Y), paper, false); up.position.set(x, (H.ceil + DADO_Y) / 2, cz); up.rotation.y = ry;
      const lo = mesh(uvScale(new THREE.PlaneGeometry(D, DADO_Y), D, 1.2), bead, false); lo.position.set(x, DADO_Y / 2, cz); lo.rotation.y = ry;
    }
    const front = mesh(new THREE.PlaneGeometry(Wd, H.ceil), hm("fsLabWallF", { color: P.wall, side: THREE.DoubleSide }), false); front.position.set(0, H.ceil / 2, H.frontZ); front.rotation.y = Math.PI;
    const trim = hm("fsLabTrim", { color: P.trim });
    const trims = (y: number, h: number, d: number) => {
      mesh(new THREE.BoxGeometry(Wd, h, d), trim, false).position.set(0, y, H.backZ + d / 2);
      for (const x of [H.x0 + d / 2, H.x1 - d / 2]) mesh(new THREE.BoxGeometry(d, h, D), trim, false).position.set(x, y, cz);
    };
    trims(DADO_Y, 0.06, 0.05); trims(0.07, 0.14, 0.04); trims(H.ceil - 0.06, 0.12, 0.08);
    // ---- THE ROUND WINDOWS: thick cream frames + inner rings + muntins + sills + the painted views + THE BLINDS ----
    const frameM = hm("fsLabFrame", { color: P.winFrame });
    const blindM = hm("fsLabBlindM", { color: "#ffffff", map: blindTex(), side: THREE.DoubleSide }), hemM = hm("fsLabHem", { color: P.blindHem });
    wins.forEach(([WX, WY], i) => {
      mesh(new THREE.TorusGeometry(H.winR + 0.04, 0.075, 16, 72), frameM).position.set(WX, WY, H.backZ + 0.03);
      mesh(new THREE.TorusGeometry(H.winR - 0.03, 0.025, 10, 72), frameM).position.set(WX, WY, H.backZ - 0.01);
      for (const rz of [0, Math.PI / 2]) { const m = mesh(new THREE.BoxGeometry(H.winR * 2 - 0.04, 0.035, 0.035), frameM); m.position.set(WX, WY, H.backZ - 0.03); m.rotation.z = rz; }
      mesh(new THREE.BoxGeometry(0.7, 0.07, 0.16), frameM).position.set(WX, WY - H.winR - 0.1, H.backZ + 0.08);
      const rev = new THREE.Mesh(new THREE.CylinderGeometry(H.winR, H.winR, 0.12, 64, 1, true), hm("fsLabReveal", { color: "#f4e8d4", side: THREE.DoubleSide }));
      rev.rotation.x = Math.PI / 2; rev.position.set(WX, WY, H.backZ - 0.05); add(rev, false);
      const vm = um(i === 0 ? "fsLabViewA" : "fsLabViewB", { map: viewTex(i === 0 ? "fsLabViewA" : "fsLabViewB", i === 0 ? H.sunUV : null, i * 40), fog: false });
      this.viewMats.push(vm);
      const view = new THREE.Mesh(new THREE.CircleGeometry(H.winR + 0.02, 64), vm);
      view.position.set(WX, WY, H.backZ - 0.1); view.layers.set(NOINK); R.add(view);
      // the blind: a cloth plane behind the frame (the wall hides its corners), a fabric roll above the window, a round wooden hem bar
      const top = WY + H.winR;
      const cloth = new THREE.Mesh(new THREE.PlaneGeometry(H.winR * 2, 1), blindM); cloth.position.set(WX, top, H.backZ - 0.07); add(cloth, false);
      // the fabric roll: a fat soft apricot roll on the wall above the frame, round brass end caps (reads as a rolled blind, not a plank)
      const roll = mesh(new THREE.CylinderGeometry(0.075, 0.075, H.winR * 1.7, 24), hm("fsLabRoll", { color: P.blind }), true);
      roll.rotation.z = Math.PI / 2; roll.position.set(WX, top + 0.16, H.backZ + 0.09);
      for (const sx of [-1, 1]) mesh(new THREE.SphereGeometry(0.06, 16, 10), hm("fsLabRollCap", { color: P.blindHem }), false).position.set(WX + sx * (H.winR * 0.85 + 0.03), top + 0.16, H.backZ + 0.09);
      const hem = mesh(new THREE.CylinderGeometry(0.022, 0.022, H.winR * 2, 12), hemM, false); hem.rotation.z = Math.PI / 2; hem.position.set(WX, top, H.backZ - 0.06);
      this.blinds.push({ cloth, roll, hem, cx: WX, top });
    });
    // ---- the shelves (little brackets) + round-bellied flasks (round corks), squat jars, a potted plant (screen-left wall section) ----
    const shelfM = hm("fsLabShelf", { color: P.shelf }), corkM = hm("fsLabCork", { color: P.cork }), glassM = (c: string) => hm("fsFlask" + c, { color: c });
    [1.45, 2.05].forEach((y, row) => {
      mesh(new THREE.BoxGeometry(1.2, 0.05, 0.3), shelfM).position.set(-3.0, y, H.backZ + 0.16);
      for (const bx of [-3.5, -2.5]) mesh(new THREE.BoxGeometry(0.05, 0.16, 0.22), shelfM).position.set(bx, y - 0.1, H.backZ + 0.12);
      const items = row === 0 ? ["f", "j", "f"] : ["f", "p", "j"];
      items.forEach((it, i) => {
        const x = -3.4 + i * 0.38, c = [P.flaskA, P.flaskB, P.flaskC][(i + row) % 3], zz = H.backZ + 0.16;
        if (it === "f") {
          const r = 0.085 + 0.02 * ((i + row) % 2);
          mesh(new THREE.SphereGeometry(r, 20, 14), glassM(c)).position.set(x, y + 0.025 + r * 0.95, zz);
          mesh(new THREE.SphereGeometry(0.045, 12, 8), corkM).position.set(x, y + 0.025 + r * 1.9 + 0.02, zz);
        } else if (it === "j") {
          mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 18), glassM(c)).position.set(x, y + 0.095, zz);
          mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.035, 18), hm("fsShelfJarLid", { color: P.jarLid })).position.set(x, y + 0.18, zz);
        } else {
          mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.12, 16), hm("fsPot", { color: "#e8906a" })).position.set(x, y + 0.085, zz);
          mesh(lump(0.13, 0.12, 0.12, 9, 0.12, 14, false), hm("fsPlant", { color: "#5aa84a" })).position.set(x, y + 0.24, zz);
        }
      });
    });
    // ---- THE SPOOKY MODE LAMP: a big round dome FLUSH on the ceiling (a brass rim, no cord) ----
    const [LX, , LZ] = H.lamp;
    mesh(new THREE.CylinderGeometry(H.lampR + 0.05, H.lampR + 0.05, 0.05, 40), hm("fsLampRim", { color: P.lampRim }), false).position.set(LX, H.ceil - 0.025, LZ);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(H.lampR, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), this.lampMat);
    dome.scale.set(1, 0.55, 1); dome.position.set(LX, H.ceil - 0.05, LZ); dome.layers.set(NOINK); R.add(dome);
    // ---- a round clock (no numbers), high on the right wall section (dropped if it would show in the watermark corner) ----
    const ck = V(LAB[0] + 2.6, LAB[1] + 2.55, LAB[2] + H.backZ + 0.03);
    if (!inWatermark(ck, 0.26)) {
      mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 40), hm("fsLabClockRim", { color: "#ff8a6a" })).rotateX(Math.PI / 2).position.set(2.6, 2.55, H.backZ + 0.03);
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.2, 40), hm("fsLabClockFace", { color: "#ffffff", map: clockTex() })); face.position.set(2.6, 2.55, H.backZ + 0.058); add(face, false);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number) {
    // THE BLINDS: the cloth hangs from the window top down to b x WIN_R (b <= 1 = halfway); the hem bar rides its lower edge
    const b = blindsAt(t), drop = Math.max(0.001, b * H.winR);
    for (const B of this.blinds) {
      B.cloth.scale.set(1, drop, 1); B.cloth.position.y = B.top - drop / 2;
      B.hem.position.y = B.top - drop; B.hem.visible = b > 0.01; B.cloth.visible = b > 0.01;
    }
    // THE LAMP: warm cream off -> a glowing purple dome on
    const L = spookyAt(t).lamp;
    this.lampMat.color.set(P.lampOff).lerp(new THREE.Color(P.lampOn).lerp(new THREE.Color("#f2e4ff"), 0.45).multiplyScalar(1.25), L);
    // the painted views take a soft lilac dusk tint in SPOOKY MODE (the disc + the hills stay readable; back to gold on the loop)
    const k = spookyAt(t).k;
    for (const m of this.viewMats) m.color.setRGB(1, 1, 1).lerp(SPOOKY_VIEW, 0.7 * k);
    void FPS;
  }
}
/** (lightfx) THE SUN DISC in the left round window (LOCAL to LAB) */
export const labSunLocal = (): THREE.Vector3 => V(H.winA[0] + (H.sunUV[0] - 0.5) * 2 * H.winR, H.winA[1] + (H.sunUV[1] - 0.5) * 2 * H.winR, H.backZ - 0.09);
/** (lightfx) THE LAMP's dome centre (LOCAL to LAB) */
export const labLampLocal = (): THREE.Vector3 => V(H.lamp[0], H.ceil - 0.12, H.lamp[2]);
