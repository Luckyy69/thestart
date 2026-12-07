// OWNER: agent a (sets). THE BABY THROAT (local to BABY, sets_layout BABYD; shot 5 "baby"). The same cut-away language as the grown-up
// throat (sets_throat via sets_cut), re-proportioned CHUBBY + ROUND, in a milkier palette:
//   baby BEAN's big round head in PROFILE facing +x (one curly hair TUFT, a small round red NOSE, chubby chin), on a pastel-blue striped
//   ONESIE collar plinth, in a soft warm cloud sky. Inside: THE NOSE TUNNEL (a pink corridor from NOSE_IN_B back to x 0.3, where the
//   air drops into the rock's chimney), the ATTIC (cream + stars, a small round EAR WINDOW, a sleepy DREAM-CLOUD: a bottle + a duck,
//   bobbing), the MOUTH (gummy ridges, no teeth; the tongue slope runs down from the lips into the valley), and THE THROAT AS A LITTLE
//   RIVER VALLEY: a painted hills-and-sky backdrop, the BED at RIVER_Y with two shallow CHANNELS carved along MILK_PATH_F / _B (front
//   + back of the rock), pebbles, soft papillae tufts, REEDS swaying at the banks (pure functions of f), the ROCK PIT (a hole + a back
//   half-pit the voice-box rock rises out of; NO bridge), the FOOD DRAIN (back, BFOOD_L) + its orange half-pipe, THE WINDPIPE (blue,
//   ribbed) from the pit's bottom down past BWIND_L. Camera space z > 0.4 empty; y > 3.6 above the cut face clear; the watermark corner
//   of C5wide (x < 0, y ~ 4) is the calm attic wall.
import * as THREE from "three";
import { BABY, SW_PAL, MILK_PATH_F, MILK_PATH_B } from "./story";
import { BABYD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { P2, TAU, INK, buildShell, circle, slab, halfPipe, pipeRibs, stripeTex, cloudSky, offset, strip, band, spanAt } from "./sets_cut";

const ZB = 1.4, ZO = 1.52, BANDW = 0.1, D = BABYD, RY = D.riverY;
/** baby BEAN's profile (local xy, facing +x). CU = the nose underside's front corner, round the little nose, the big round forehead + crown,
 *  down the back of the head + neck to the collar; CL = the nostril's back edge, the upper lip, the mouth (round the teat), the chubby chin,
 *  under the jaw, down the throat front */
const CU: P2[] = [[1.86, 2.98], [2.0, 3.02], [2.08, 3.17], [2.03, 3.33], [1.88, 3.41], [1.76, 3.5], [1.7, 3.8], [1.6, 4.05], [1.38, 4.3], [1.0, 4.5], [0.45, 4.6], [-0.15, 4.56], [-0.65, 4.38], [-1.02, 4.05], [-1.24, 3.55], [-1.3, 2.95], [-1.27, 2.35], [-1.24, 1.8], [-1.22, 1.2], [-1.22, 0.6], [-1.24, 0.2]];
const CL: P2[] = [[1.66, 2.98], [1.72, 2.86], [1.8, 2.72], [1.84, 2.56], [1.85, 2.44], [1.86, 2.2], [1.85, 1.98], [1.82, 1.84], [1.72, 1.66], [1.52, 1.5], [1.22, 1.4], [0.9, 1.34], [0.66, 1.22], [0.58, 0.95], [0.57, 0.6], [0.58, 0.2]];
const MOUTH = { y0: 2.0, y1: 2.42 };
const isNose = (p: P2) => p[0] > 1.68 && p[1] > 2.95 && p[1] < 3.45;
const TUN_Y = 2.96, CEIL_Y = 3.5, BED_BOT = 1.42;
const EAR = { x: 1.28, y: 3.72, r: 0.13 };
const PIT = { x: D.rockLow[0], z: D.rockLow[2], r: 0.47 }, DRAIN = { x: D.food[0], z: -0.6, r: 0.24 };
const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- painted back wall
const BW = { x0: -1.4, x1: 2.2, y0: -0.2, y1: 4.8 }, PX = 300;
const backTex = () => ctex("swBabBack", Math.round((BW.x1 - BW.x0) * PX), Math.round((BW.y1 - BW.y0) * PX), (g, r) => {
  const W = (BW.x1 - BW.x0) * PX, H = (BW.y1 - BW.y0) * PX, X = (x: number) => (x - BW.x0) * PX, Y = (y: number) => H - (y - BW.y0) * PX, M = (m: number) => m * PX;
  const rect = (x0: number, y0: number, x1: number, y1: number, c: string | CanvasGradient) => { g.fillStyle = c; g.fillRect(X(x0), Y(y1), M(x1 - x0), M(y1 - y0)); };
  const clip = (x0: number, y0: number, x1: number, y1: number, fn: () => void) => { g.save(); g.beginPath(); g.rect(X(x0), Y(y1), M(x1 - x0), M(y1 - y0)); g.clip(); fn(); g.restore(); };
  rect(BW.x0, BW.y0, BW.x1, BW.y1, "#fff0dc");
  // the neck: soft peach stripes
  clip(BW.x0, BW.y0, BW.x1, BED_BOT, () => { rect(BW.x0, BW.y0, BW.x1, BED_BOT, "#ffd6c4"); for (let x = BW.x0; x < BW.x1; x += 0.14) rect(x, BW.y0, x + 0.06, BED_BOT, "#ffc8b4"); });
  // THE VALLEY: a pale sky, soft clouds, two rows of rolling green hills + little round trees (the throat reads as a river valley)
  clip(BW.x0, BED_BOT, 0.75, TUN_Y, () => {
    const sk = g.createLinearGradient(0, Y(TUN_Y), 0, Y(RY)); sk.addColorStop(0, "#bfe2f4"); sk.addColorStop(1, "#fff0d8"); rect(BW.x0, BED_BOT, 0.75, TUN_Y, sk);
    g.fillStyle = "rgba(255,255,255,0.9)"; for (const [cx, cy, s] of [[-0.85, 2.62, 1], [-0.15, 2.78, 0.8], [0.45, 2.55, 0.7]]) for (const [dx, dy, rr] of [[-0.09, 0, 0.07], [0, 0.03, 0.09], [0.1, 0, 0.065]]) { g.beginPath(); g.arc(X(cx + dx * s), Y(cy + dy * s), M(rr * s), 0, TAU); g.fill(); }
    const hills = (y0: number, amp: number, k: number, ph: number, c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(X(BW.x0), Y(BED_BOT)); for (let x = BW.x0; x <= 0.76; x += 0.02) g.lineTo(X(x), Y(y0 + amp * Math.sin(x * k + ph) + amp * 0.5 * Math.sin(x * k * 2.3 + ph * 2))); g.lineTo(X(0.76), Y(BED_BOT)); g.fill(); };
    hills(2.0, 0.1, 3.1, 0.4, "#bde3b0"); hills(1.8, 0.09, 4.3, 1.9, "#97d38e");
    for (let i = 0; i < 9; i++) { const x = -1.15 + i * 0.22 + 0.05 * r(), y = 1.86 + 0.08 * Math.sin(x * 4.3 + 1.9) + 0.04; g.fillStyle = "#7a5034"; g.fillRect(X(x) - 3, Y(y + 0.02), 6, M(0.05)); g.fillStyle = r() < 0.5 ? "#6cc070" : "#5ab062"; g.beginPath(); g.arc(X(x), Y(y + 0.09), M(0.055), 0, TAU); g.fill(); }
  });
  // the mouth: warm rose with cream dots (the white milk + the teat read against it)
  clip(0.75, BED_BOT, BW.x1, TUN_Y, () => { rect(0.75, BED_BOT, BW.x1, TUN_Y, "#f08a98"); g.fillStyle = "#ffe0e0"; for (let y = BED_BOT + 0.05; y < TUN_Y; y += 0.11) for (let x = 0.75 + (Math.round(y * 9) % 2) * 0.055; x < BW.x1; x += 0.11) { g.beginPath(); g.arc(X(x), Y(y), M(0.013), 0, TAU); g.fill(); } });
  // the nose tunnel: soft pink + little white arrows pointing back
  clip(-0.3, TUN_Y, BW.x1, CEIL_Y, () => {
    rect(-0.3, TUN_Y, BW.x1, CEIL_Y, "#ffc4cc"); rect(-0.3, TUN_Y, BW.x1, TUN_Y + 0.05, "#f2a0ac");
    g.fillStyle = "rgba(255,255,255,0.6)"; for (let x = 0.45; x < 1.7; x += 0.32) { g.beginPath(); g.moveTo(X(x), Y(3.25)); g.lineTo(X(x + 0.1), Y(3.31)); g.lineTo(X(x + 0.1), Y(3.19)); g.fill(); }
  });
  // the attic: calm cream + tiny gold stars + a sleepy moon (away from the top-left)
  clip(BW.x0, CEIL_Y, BW.x1, BW.y1, () => {
    rect(BW.x0, CEIL_Y, BW.x1, BW.y1, "#fff2dc");
    for (let i = 0; i < 26; i++) { const x = -1.1 + 2.6 * r(), y = 3.62 + 0.8 * r(); if (x < 0.1 && y > 3.9) continue; g.fillStyle = "rgba(240,190,80,0.7)"; g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * TAU) / 10 - Math.PI / 2, rr = M(k % 2 ? 0.012 : 0.028); g.lineTo(X(x) + rr * Math.cos(a), Y(y) + rr * Math.sin(a)); } g.fill(); }
  });
  for (let i = 0; i < 7000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,240" : "90,60,60"},${0.035 * r()})`; g.fillRect(r() * W, r() * H, 3, 3); }
});
/** the dream-cloud: a soft white thought with a DRAWN bottle + a little duck in it (no words) */
const dreamTex = () => ctex("swBabDream", 512, 360, (g) => {
  g.clearRect(0, 0, 512, 360);
  const puffs: [number, number, number][] = [[150, 170, 82], [240, 130, 96], [340, 150, 88], [400, 210, 66], [110, 230, 60], [250, 230, 90], [350, 240, 70]];
  g.fillStyle = INK; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + 9, 0, TAU); g.fill(); }
  g.fillStyle = "#ffffff"; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  // the bottle (tilted)
  g.save(); g.translate(200, 190); g.rotate(-0.35); g.lineWidth = 7; g.strokeStyle = INK;
  g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(-34, -40, 68, 120, 16); g.fill(); g.stroke();
  g.fillStyle = "#fff8e8"; g.beginPath(); g.roundRect(-30, 10, 60, 66, 12); g.fill();
  g.fillStyle = "#8ec8f0"; g.fillRect(-38, -58, 76, 24); g.strokeRect(-38, -58, 76, 24);
  g.fillStyle = "#ffb070"; g.beginPath(); g.moveTo(-18, -58); g.quadraticCurveTo(-16, -100, 0, -102); g.quadraticCurveTo(16, -100, 18, -58); g.fill(); g.stroke();
  g.restore();
  // the duck
  g.save(); g.translate(330, 205); g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = "#ffd23a";
  g.beginPath(); g.ellipse(0, 20, 52, 32, 0, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.arc(24, -22, 28, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#ff8a2a"; g.beginPath(); g.moveTo(48, -26); g.lineTo(74, -18); g.lineTo(48, -10); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(32, -28, 5, 0, TAU); g.fill();
  g.restore();
  // two little thought bubbles trailing down-right
  g.fillStyle = INK; for (const [x, y, r] of [[440, 300, 22], [478, 340, 14]]) { g.beginPath(); g.arc(x, y, r + 7, 0, TAU); g.fill(); }
  g.fillStyle = "#ffffff"; for (const [x, y, r] of [[440, 300, 22], [478, 340, 14]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
});

export class BabyShell {
  root = new THREE.Group();
  private reeds: { g: THREE.Group; ph: number; a: number }[] = [];
  private dream!: THREE.Mesh; private tuft = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...BABY);
    const near = new Bat(), nc = new Bat();
    const plain = hm("swbPlainV", { vertexColors: true }), gloss = hp("swbGlossV", { vertexColors: true, shininess: 50, specular: "#fff0e0" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE SHELL (baby BEAN's profile) + the back wall (an ear-window hole)
    const mouthSkip = (p: P2) => p[0] > 1.7 && p[1] > MOUTH.y0 && p[1] < MOUTH.y1;
    const S = buildShell(R, {
      key: "swb", CU, CL, nU: 150, nL: 80, band: BANDW, zb: ZB, zo: ZO, isNose, skip: (p) => mouthSkip(p), skipB: mouthSkip,
      skin: SW_PAL.head, noseCol: "#ff4a4a", plaster: "#fff2e0", noseCut: "#f8a6ac", backTex: backTex(), bw: BW, holes: [circle(EAR.x, EAR.y, EAR.r)],
    });
    nc.torus(gloss, EAR.r + 0.02, 0.03, TRS(EAR.x, EAR.y, -ZB + 0.01), "#fff6e8", TAU, 10);
    nc.add(new THREE.CylinderGeometry(EAR.r, EAR.r, ZO - ZB, 32, 1, true).rotateX(Math.PI / 2), S.plaster, TRS(EAR.x, EAR.y, -(ZB + ZO) / 2), "#fff2e0");
    { const sky = new THREE.Mesh(new THREE.CircleGeometry(EAR.r * 1.6, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, 0.95, 0.75), fog: false })); sky.position.set(EAR.x, EAR.y, -ZO - 0.15); sky.layers.set(NOINK); R.add(sky); }
    // the lips round the teat (soft rose rods along the depth)
    for (const y of [MOUTH.y1 + 0.035, MOUTH.y0 - 0.035]) nc.add(new THREE.CapsuleGeometry(0.06, ZO - 0.1, 6, 12).rotateX(Math.PI / 2), gloss, TRS(1.88, y, -ZO / 2), "#ff8a96");
    // ================================================== THE ONESIE (pastel-blue stripes: shoulders + collar = the plinth)
    {
      const st = hm("swbOnesie", { map: rep2(stripeTex("swbStripe", "#8ec8f0", "#fff8ec"), 1, 1 / 0.3) });
      const SL: P2[] = [[-2.4, -0.6], [-2.3, -0.15], [-1.95, 0.1], [-1.5, 0.2], [-1.2, 0.22]], SR: P2[] = [[0.56, 0.22], [0.95, 0.18], [1.45, 0.04], [1.75, -0.2], [1.85, -0.6]];
      for (const Sh of [SL, SR]) {
        const I = offset(Sh, BANDW, -1), g = strip(Sh, 0, -ZO, true, undefined, 2), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i), p.getY(i));
        addM(g, st); addM(strip(I, 0, -ZB, false, undefined, 2), S.plaster); addM(band(Sh, I, 0, true), st);
      }
      const tee = new THREE.BoxGeometry(4.4, 5.0, 1.92).translate(-0.28, -3.1, -0.76);
      const tp = tee.getAttribute("position") as THREE.BufferAttribute, tuv = tee.getAttribute("uv") as THREE.BufferAttribute, tn = tee.getAttribute("normal") as THREE.BufferAttribute;
      for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i), z = tp.getZ(i); tuv.setXY(i, Math.abs(tn.getX(i)) > 0.5 ? z : x, tn.getY(i) > 0.5 ? 0.22 : y); }
      addM(tee, st);
      near.box(plain, -1.28, 0.1, -ZO - 0.02, 0.62, 0.22, 0.03, "#fff8ec");                                      // the collar
      for (const x of [-0.55, -0.1]) nc.add(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 16).rotateX(Math.PI / 2), gloss, TRS(x, 0.16, 0.045), "#ffd23a"); // two snap buttons
    }
    // ================================================== THE NOSE TUNNEL (floor at the air path - 0.14; ends at x 0.3: the air drops into the chimney)
    {
      const pink = hm("swbTunnel", { color: "#ffbcc6", emissive: "#d86272", emissiveIntensity: 0.42 }), [, tx1] = spanAt(S.INNER, TUN_Y - 0.02);
      near.box(pink, 0.3, TUN_Y - 0.08, -ZB, tx1 + 0.02, TUN_Y, 0.0);                                             // the tunnel floor (= the palate)
      nc.add(new THREE.CylinderGeometry(0.04, 0.04, ZB, 12).rotateX(Math.PI / 2), pink, TRS(0.3, TUN_Y - 0.04, -ZB / 2));   // its rounded back lip
      const [cx0, cx1] = spanAt(S.INNER, CEIL_Y + 0.02);
      near.box(hm("swbAtticFloor", { color: "#fbe0b4" }), cx0 - 0.02, CEIL_Y, -ZB, cx1 + 0.02, CEIL_Y + 0.05, 0.0);   // the attic floor (tunnel ceiling)
      near.box(pink, cx0 - 0.02, CEIL_Y - 0.025, -ZB, cx1 + 0.02, CEIL_Y, 0.0);
      nc.torus(plain, 0.1, 0.022, TRS(1.76, TUN_Y + 0.0, -0.6, 0, Math.PI / 2), "#d83a44", TAU, 8);                    // the nostril rim
    }
    // ================================================== THE MOUTH: gummy ridges (no teeth), soft pink
    {
      const gum = hp("swbGum", { color: "#ff9aa8", shininess: 40, emissive: "#c85060", emissiveIntensity: 0.25 });
      for (const y of [MOUTH.y1 + 0.02, MOUTH.y0 - 0.02]) addM(new THREE.CapsuleGeometry(0.045, 0.9, 6, 12).rotateX(Math.PI / 2).translate(1.72, y, -0.62), gum);
    }
    // ================================================== THE RIVER BED: a heightfield with two channels carved along the milk paths
    const loc = (P: typeof MILK_PATH_F) => P.slice(1, 6).map((p) => [p[0] - BABY[0], p[2] - BABY[2]] as P2);
    const chans = [loc(MILK_PATH_F), loc(MILK_PATH_B)];
    const segD = (x: number, z: number, a: P2, b: P2) => { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz, u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l2)); return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz); };
    const chanK = (x: number, z: number) => { let d = 9; for (const C of chans) for (let i = 0; i < C.length - 1; i++) d = Math.min(d, segD(x, z, C[i], C[i + 1])); return Math.exp(-((d / 0.095) ** 2)); };
    const bedY = (x: number, z: number) => RY + 0.05 + (0.38 * sm(0.45, 1.62, x)) - 0.075 * chanK(x, z) + 0.006 * (1 - sm(0.4, 0.8, x)) * Math.sin(x * 17 + z * 11) * Math.sin(z * 13 - x * 5);
    const inPit = (x: number, z: number) => Math.hypot(x - PIT.x, z - PIT.z) < PIT.r, inDrain = (x: number, z: number) => Math.hypot(x - DRAIN.x, z - DRAIN.z) < DRAIN.r;
    const BX0 = spanAt(S.INNER, RY)[0] - 0.02, BX1 = 1.72;
    {
      const NX = Math.round((BX1 - BX0) / 0.025), NZ = Math.round(ZB / 0.025);
      const pos: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color();
      const bank = new THREE.Color("#b9dc8c"), chan = new THREE.Color("#4f8a4a") /* (QA-B fix 3) darker mossy channel beds: the white milk river pops */, tongue = new THREE.Color("#ff8696");
      for (let i = 0; i <= NX; i++) for (let j = 0; j <= NZ; j++) {
        const x = BX0 + ((BX1 - BX0) * i) / NX, z = -(ZB * j) / NZ, y = bedY(x, z);
        pos.push(x, y, z); c.copy(bank).lerp(chan, chanK(x, z) * 0.9).lerp(tongue, sm(0.55, 1.0, x)); col.push(c.r, c.g, c.b);
      }
      for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
        const x = BX0 + ((BX1 - BX0) * (i + 0.5)) / NX, z = -(ZB * (j + 0.5)) / NZ;
        if (inPit(x, z) || inDrain(x, z)) continue;
        const a = i * (NZ + 1) + j, b = a + NZ + 1; idx.push(a, b, a + 1, a + 1, b, b + 1);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
      addM(g, hp("swbBed", { vertexColors: true, shininess: 18, specular: "#40302a", side: THREE.DoubleSide }));
      // the bed's cut face (z = 0): its top follows the heightfield, down to BED_BOT
      const fp: number[] = [], fi: number[] = [], fc: number[] = [], cut = new THREE.Color("#f4b8a4");
      for (let i = 0; i <= NX; i++) { const x = BX0 + ((BX1 - BX0) * i) / NX; fp.push(x, bedY(x, 0), 0.0, x, BED_BOT, 0.0); for (let k = 0; k < 2; k++) fc.push(cut.r, cut.g, cut.b); }
      for (let i = 0; i < NX; i++) { const a = i * 2; fi.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
      const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3)); fg.setAttribute("color", new THREE.Float32BufferAttribute(fc, 3)); fg.setIndex(fi); fg.computeVertexNormals();
      addM(fg, hm("swbBedCut", { vertexColors: true, side: THREE.DoubleSide }));
      // the bed's underside (a thin slab with the pit + drain holes) so nothing reads hollow from below
      addM(slab(BX0, BX1, BED_BOT, 0.02, 0, -ZB, [circle(PIT.x, PIT.z, PIT.r, 40), circle(DRAIN.x, DRAIN.z, DRAIN.r, 32)]), hm("swbBedUnder", { color: "#f0b4a4" }));
    }
    // ================================================== THE ROCK PIT (a back half-pit: the rock rises out of it) + THE WINDPIPE + THE FOOD PIPE
    {
      const pitM = hm("swbPit", { color: "#a8d4f4", side: THREE.DoubleSide });
      const pit = new THREE.LatheGeometry([[0.27, 0.66], [0.29, 0.74], [0.4, 0.86], [PIT.r, 0.98], [PIT.r, bedY(PIT.x, PIT.z - PIT.r) + 0.01]].map(([r, y]) => new THREE.Vector2(r, y)), 40, Math.PI / 2, Math.PI);
      addM(pit.translate(PIT.x, 0, PIT.z), pitM);
      pipeRibs(nc, plain, new THREE.LineCurve3(V3(PIT.x, 0.98, PIT.z), V3(PIT.x, RY, PIT.z)), PIT.r, 0.18, SW_PAL.airPipeDk, 0.1, 0.9);
      // (QA-B fix 15) a clean inked RIM round the pit hole in the bed: it covers the stair-stepped cell edges of the cut-out
      nc.torus(plain, PIT.r + 0.005, 0.038, TRS(PIT.x, RY + 0.045, PIT.z, 0, Math.PI / 2), "#6e5a58", TAU, 10);
      // (QA-B fix 15) the windpipe leaves the pit going DOWN (a smooth bend, no kink: its half-ring never twists) + inked lips on both
      // open edges and on the pit's (a clean cut, never a saw-tooth)
      const air = halfPipe([V3(PIT.x, 0.72, PIT.z), V3(0.0, 0.42, PIT.z), V3(0.1, 0.1, PIT.z), V3(0.18, -0.25, PIT.z), V3(0.22, -0.6, PIT.z)], 0.27, 50, 16);
      addM(air.g, hm("swbAirPipe", { color: SW_PAL.airPipe, side: THREE.DoubleSide }));
      pipeRibs(nc, plain, air.curve, 0.27, 0.16, SW_PAL.airPipeDk, 0.1, 0.95);
      const lipM = hm("swbLip", { color: "#2a3a6a" }), Zv = new THREE.Vector3(0, 0, 1);
      for (const sd of [-1, 1]) {
        const L: THREE.Vector3[] = [];
        for (let i = 0; i <= 40; i++) { const u = i / 40, P = air.curve.getPointAt(u), T = air.curve.getTangentAt(u), n = new THREE.Vector3().crossVectors(T, Zv).normalize(); L.push(P.addScaledVector(n, sd * 0.27)); }
        addM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L), 60, 0.02, 8, false), lipM);
        const PL = [[0.27, 0.66], [0.29, 0.74], [0.4, 0.86], [PIT.r, 0.98], [PIT.r, RY + 0.04]].map(([r, y]) => V3(PIT.x + sd * r, y, PIT.z));
        addM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(PL), 30, 0.02, 8, false), lipM);
      }
      const food = halfPipe([V3(DRAIN.x, RY + 0.06, DRAIN.z), V3(-0.86, 1.0, DRAIN.z), V3(-0.9, 0.3, DRAIN.z), V3(-0.92, -0.6, DRAIN.z)], DRAIN.r, 50, 16);
      addM(food.g, hm("swbFoodPipe", { color: SW_PAL.foodPipe, side: THREE.DoubleSide }));
      pipeRibs(nc, plain, food.curve, DRAIN.r, 0.22, SW_PAL.foodPipeDk, 0.1, 0.95);
      nc.torus(plain, DRAIN.r + 0.01, 0.028, TRS(DRAIN.x, bedY(DRAIN.x, DRAIN.z - DRAIN.r) - 0.01, DRAIN.z, 0, Math.PI / 2), SW_PAL.foodPipeDk, TAU, 8);
    }
    // ================================================== PEBBLES (a ring round the pit + scattered on the banks) + PAPILLAE TUFTS
    {
      const peb = hp("swbPebV", { vertexColors: true, shininess: 30, specular: "#605050" }), cols = ["#e8e0f0", "#f4e4d0", "#d8e8f0", "#f0d0d8", "#e0ecd8"];
      let s = 17; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      for (let k = 0; k < 30; k++) {
        const a = (k / 30) * TAU, x = PIT.x + (PIT.r + 0.03) * Math.cos(a), z = PIT.z + (PIT.r + 0.03) * Math.sin(a);
        if (z > -0.22) continue;
        const sz = 0.03 + 0.012 * r(); nc.sph(peb, TRS(x, bedY(x, z) + sz * 0.3, z, r() * TAU, 0, 0, [sz * 1.3, sz * 0.6, sz]), 10, cols[k % cols.length]);
      }
      let placed = 0;
      for (let k = 0; k < 900 && placed < 150; k++) {
        const x = BX0 + 0.08 + (0.62 - BX0) * r(), z = -0.05 - (ZB - 0.12) * r();
        if (inPit(x, z) || Math.hypot(x - PIT.x, z - PIT.z) < PIT.r + 0.08 || Math.hypot(x - DRAIN.x, z - DRAIN.z) < DRAIN.r + 0.08 || chanK(x, z) > 0.25) continue;
        const y = bedY(x, z); placed++;
        if (placed % 3 === 0) { const sz = 0.022 + 0.02 * r(); nc.sph(peb, TRS(x, y + sz * 0.25, z, r() * TAU, 0, 0, [sz * 1.3, sz * 0.55, sz]), 8, cols[placed % cols.length]); }
        else for (let q = 0; q < 3; q++) nc.cyl(plain, 0.0, 0.012, 0.05 + 0.03 * r(), 5, TRS(x + 0.02 * (r() - 0.5), y + 0.03, z + 0.02 * (r() - 0.5), 0, 0.3 * (r() - 0.5), 0.3 * (r() - 0.5)), r() < 0.5 ? "#a8dc9a" : "#bfe6a8");
      }
    }
    // ================================================== THE REEDS (swaying at the banks: pure functions of f)
    {
      const stemM = hm("swbReed", { color: "#7cc06a" }), tailM = hm("swbCattail", { color: "#8a5a34" }), leafM = hm("swbReedLeaf", { color: "#92cc78", side: THREE.DoubleSide });
      const spots: [number, number][] = [[-0.92, -1.28], [-0.82, -1.36], [-0.7, -1.37], [-0.35, -1.36], [0.22, -1.36], [0.36, -1.37], [0.74, -1.36], [-1.0, -0.95], [-1.02, -0.3], [0.95, -1.22]]; // (QA-B fix 3) clear of the wider back channel
      spots.forEach(([x, z], i) => {
        const g = new THREE.Group(), h = 0.32 + 0.14 * ((i * 37) % 7) / 7;
        g.position.set(x, bedY(x, z) - 0.01, z); R.add(g);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.011, h, 6).translate(0, h / 2, 0), stemM);
        const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.07, 4, 8).translate(0, h - 0.02, 0), tailM);
        const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.03, h * 0.75).translate(0, h * 0.37, 0), leafM); leaf.rotation.set(0, i, 0.25 * (i % 2 ? 1 : -1));
        for (const o of [stem, tail, leaf]) { o.castShadow = true; o.receiveShadow = true; g.add(o); }
        this.reeds.push({ g, ph: i * 1.7, a: 0.06 + 0.02 * (i % 3) });
      });
    }
    // ================================================== THE HAIR TUFT (one fat curl on the crown) + THE DREAM-CLOUD (attic)
    {
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 40; k++) { const u = k / 40; if (u < 0.35) { const v = u / 0.35; pts.push(V3(0.3 + 0.12 * v, 4.5 + 0.38 * v, 0)); } else { const v = (u - 0.35) / 0.65, a = Math.PI + 0.3 - v * 1.75 * Math.PI, rr = 0.18 * (1 - 0.6 * v); pts.push(V3(0.6 + rr * Math.cos(a), 4.92 + rr * Math.sin(a), 0)); } }
      const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.065, 10, false).scale(1, 1, 6);
      const tm = new THREE.Mesh(tg, hm("swbTuft", { color: "#6a3a22" })); tm.castShadow = true; tm.receiveShadow = true;
      this.tuft.position.set(0, 0, -ZO / 2); this.tuft.add(tm); R.add(this.tuft);
      const dm = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.6), hm("swbDream", { map: dreamTex(), transparent: true, alphaTest: 0.5 }));
      dm.position.set(0.55, 3.95, -ZB + 0.06); dm.receiveShadow = true; R.add(dm); this.dream = dm;
    }
    near.build(R, true); nc.build(R, false);
    cloudSky(R, 911, CLOUD_GOLD, { lit: "#fff0dc", mid: "#f8d4c4", shade: "#d4c4e4" });
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, f: number) {
    // reeds sway (periods 52 / 104), the dream-cloud bobs (130), the tuft bounces a hair (104): all periodic over 1040
    for (const r of this.reeds) { r.g.rotation.z = r.a * Math.sin((TAU * f) / 104 + r.ph) + 0.02 * Math.sin((TAU * f) / 52 + r.ph * 2); r.g.rotation.x = 0.03 * Math.sin((TAU * f) / 104 + r.ph + 1.3); }
    this.dream.position.y = 3.95 + 0.025 * Math.sin((TAU * f) / 130); this.dream.rotation.z = 0.03 * Math.sin((TAU * f) / 260);
    this.tuft.rotation.z = 0.0; this.tuft.position.y = 0.006 * Math.sin((TAU * f) / 104);
  }
}
