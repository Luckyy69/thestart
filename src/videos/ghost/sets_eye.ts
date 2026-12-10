// OWNER: agent a (sets). THE SENSOR ROOM inside the eye (local to EYE; shots 3 "SENSORS" + 4 "THE TURN"; looks "eye" -> "flood" 860-878).
// A CLOSED, cosy cartoon CONTROL ROOM behind the eye (never anatomy), lit by its OWN rig (sets_kit imat): warm peach plaster walls over a
// deep-teal wainscot, honey wood boards, a big round rose RUG, a COVED ceiling (it curves down into every wall: no flat band) crossed by three
// wooden RIBS (the eyeball's "hull"), all closed by a front wall behind the cameras.
//   THE PUPIL WINDOW (WIN_L, WIN_R): a round hole in the back wall with a dark reveal, framed by a chunky IRIS RING (green-brown radial
//     stripes, gold flecks, a light inner rim + a dark limbal rim: cute, never anatomical). Body's view card sits in the hole (1 cm in front
//     of the wall plane); a painted gold-sky + sun backdrop behind the hole is the fallback if the card is ever smaller. A faint glass
//     streak. THE EYELID SHUTTER HOUSING: a plump rounded pink box across the window top (y 3.18-3.62, in front of body's blind) with a brass
//     trim + two roller end caps: the blind rolls UP INTO it on the turn.
//   THE LOW SUN (the visible source = the sun in body's view): the rig's sun shines IN through the round aperture (an analytic oval window
//     + the world shadow map for the crew + desks), CUT by the shutter (uBl = the blind fraction from the top): a round-topped pool of
//     gold slants across the rug + boards toward the camera, the crew's long shadows inside it; blue-violet shade + room AO elsewhere.
//     The window light turns BLUE with sensorAt.blueWin, WHITE with whiteWin; THE TURN: the shutter rolls up (turnAt.shutter) so the pool
//     grows to the full round window and the rig ramps "eye" -> "flood" (sun x1.7, ambient lifted gold) = cause + effect in one frame.
//   THE CREW DESKS (RED_L / GREEN_L / BLUE_L): chunky rounded wooden consoles, front face 2 cm behind body's dial plane (dialOf), top at
//     DESK_H, a red / green / blue stripe band, knobs + toggles + an indicator bulb that lights with the dial, cables to the back wall.
//     Nothing on the top's middle (the crank hands).
//   THE "YELLOW!" FRAME (YELLOW_L, W x H): a chunky light-box frame + a cream back panel (body's face sits 4 cm in front of the centre),
//     hung on TWO short brass rods at x +-0.22 (right of x 560 px in every first-pass camera: clear of the watermark) from ceiling mounts.
//   Dressing: two brass wall SCONCES with visible bulbs (x +-1.85), a CLOCK (no numbers; its hand ticks) right, brass PIPES on the right
//     wall into the housing's right end cap, potted plants in the back corners. Nothing busy on the left above y 2.6 (watermark side).
import * as THREE from "three";
import { EYE, sensorAt, turnAt, smooth, DESK_Z0, DESK_Z1, dialOf } from "./story";
import { EYED, rigAt, worldSun } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, setAperture, setLights, LDef, ellPts, funnel, clean } from "./sets_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { TAU, INK, plasterTex, boardsTex, wainTex, rugTex, roomShell, mats, wrap } from "./sets_ghkit";

const FRONT = 5.2, COVE = 0.42, WAIN = 1.0;
// the IRIS ring skin: u = round the ring, v = along the lathe profile (9 points: inner lip v 0-0.25, the flat face v 0.25-0.75, outer v
// 0.75-1; canvas y is flipped: y 0 = outer). Clean RADIAL streaks (hazel-green into a gold collarette round the window), no blobs.
const irisTex = () => ctex("ghIris2", 2048, 128, (g, r) => {
  const gr = g.createLinearGradient(0, 32, 0, 96); gr.addColorStop(0, "#58803e"); gr.addColorStop(0.55, "#7aa04c"); gr.addColorStop(1, "#c8a03a");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 128);
  for (let i = 0; i < 420; i++) { const x = r() * 2048, w = 2 + 5 * r(), y0 = 34 + 22 * r(); g.fillStyle = r() < 0.55 ? `rgba(190,220,120,${0.25 + 0.3 * r()})` : `rgba(40,66,28,${0.25 + 0.3 * r()})`; g.fillRect(x, y0, w, 94 - y0); }
  g.fillStyle = "#24361a"; g.fillRect(0, 0, 2048, 34);                       // the dark limbal rim (outer)
  g.fillStyle = "#f2cc6a"; g.fillRect(0, 94, 2048, 34);                      // the light gold inner lip
  g.fillStyle = "rgba(255,244,200,0.7)"; g.fillRect(0, 92, 2048, 4);
});
const outsideTex = () => ctex("ghEyeOut", 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#ffb07a"); gr.addColorStop(0.55, "#ffd890"); gr.addColorStop(1, "#ffe6a8");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const sg = g.createRadialGradient(256, 330, 0, 256, 330, 150); sg.addColorStop(0, "rgba(255,255,235,1)"); sg.addColorStop(0.3, "rgba(255,248,210,1)"); sg.addColorStop(0.36, "rgba(255,230,160,0.7)"); sg.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = sg; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#c88a7a"; g.beginPath(); g.moveTo(0, 400); for (let x = 0; x <= 512; x += 16) g.lineTo(x, 392 - 26 * Math.sin(x / 70) - 12 * Math.sin(x / 23)); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();
});
const clockTex = () => ctex("ghEyeClock", 256, 256, (g) => {
  g.fillStyle = "#fff4e0"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; g.lineWidth = k % 3 ? 4 : 9; g.beginPath(); g.moveTo(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90); g.lineTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110); g.stroke(); }
  for (const [c, a] of [["#e8303a", -2.2], ["#2ab84a", -1.57], ["#2a6ae8", -0.94]] as [string, number][]) { g.fillStyle = c; g.beginPath(); g.arc(128 + Math.cos(a) * 62, 128 + Math.sin(a) * 62, 11, 0, TAU); g.fill(); }
});

type Rig = { au: C3; ad: C3; sun: C3; lamp: C3; em: number };
const RIGS: Record<string, Rig> = {
  // the low warm sun slanting in under the half shutter; blue-violet shade; warm sconces
  eye: { au: [0.6, 0.56, 0.8], ad: [0.48, 0.36, 0.32], sun: [3.0, 2.2, 1.2], lamp: [0.75, 0.52, 0.26], em: 1 },
  // THE FLOOD: the shutter up: the whole room lit gold, the shade lifted
  // (QA-B 7) a BIG light change (gold, way up): the turn must read at phone size
  flood: { au: [1.75, 1.36, 0.8], ad: [1.75, 1.25, 0.62], sun: [12.5, 9.2, 4.2], lamp: [0.5, 0.4, 0.22], em: 0.7 },
};
const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
const mix3 = (a: C3, b: C3, k: number): C3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

export class EyeShell {
  root = new THREE.Group();
  private S = lset();
  private bulbs: THREE.ShaderMaterial; private ind: THREE.ShaderMaterial[] = []; private hand = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...EYE); this.root.add(g);
    const { backZ: BZ, hw, ceil, win, winR, red, green, blue, deskH, yellow, yellowW, yellowH } = EYED;
    const S = this.S, M = mats(S), b = new Bat(), c = new Bat();
    const wall = M.map("eyeWall", wrap(plasterTex("eyeWall", "#fad0c0", "#eaa898", "#fff0e4")), [1 / 1.6, 1 / 1.6]);
    const ceilM = M.map("eyeCeil", wrap(plasterTex("eyeCeil", "#fcdccc", "#eeb0a0", "#fff4ea")), [1 / 1.6, 1 / 1.6], 0, 0, 0.02);
    const wain = M.map("eyeWain", wrap(wainTex("eyeWain", "#2e6470", "#123a44", "#7ab8b8")), [1 / 0.8, 1 / WAIN]);
    const floor = M.map("eyeFloor", wrap(boardsTex("eyeFloor", "#c8864e", "#7a4424", "#f0b878")), [1, 1], 40, 0.18);
    const wood = M.plain(30, 0.18), brass = M.plain(26, 0.55, 0.12), ink = M.plain();
    // ================================================== THE SHELL (a round window hole in the back wall)
    const hole = ellPts(win[0], win[1], winR, winR, 64);
    roomShell(b, { floor, wall, wain, ceil: ceilM, trim: wood, skirt: wood }, { x0: -hw, x1: hw, back: BZ, front: FRONT, ceil, cove: COVE, wainH: WAIN, backHoles: [hole] });
    // the window reveal (a short dark tunnel) + the painted outside behind it (fallback behind body's view card)
    b.add(funnel(hole, hole, 0, -0.22, (u, v, d) => V3(u, v, BZ + d)), M.plain(), undefined, "#5a3a3a");
    const out = new THREE.Mesh(new THREE.CircleGeometry(winR + 0.05, 64), new THREE.MeshBasicMaterial({ map: outsideTex(), fog: false }));
    out.position.set(win[0], win[1], BZ - 0.22); out.layers.set(NOINK); g.add(out);
    // ================================================== THE IRIS RING (the window frame: a flat bevelled ring, 5.5 cm relief: body's blind at
    // z BZ + 0.065 slides in front of it)
    {
      const prof: [number, number][] = [[winR - 0.03, 0], [winR - 0.03, 0.03], [winR, 0.05], [winR + 0.06, 0.053], [winR + 0.12, 0.054], [winR + 0.18, 0.054], [winR + 0.24, 0.053], [winR + 0.28, 0.035], [winR + 0.3, 0]];
      const lg = new THREE.LatheGeometry(prof.map(([r, h]) => new THREE.Vector2(r, h)), 128).rotateX(Math.PI / 2);
      b.add(lg, M.map("eyeIris", irisTex(), [1, 1], 20, 0.25, 0.06), TRS(win[0], win[1], BZ));
    }
    // a faint glass streak (between body's card and the blind): additive, feathered
    {
      const st = ctex("ghGlass", 256, 256, (q) => {
        q.clearRect(0, 0, 256, 256);
        for (const [x, w, a] of [[92, 34, 0.55], [150, 12, 0.4]] as [number, number, number][]) { const gr = q.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, "rgba(255,255,255,0)"); q.fillStyle = gr; q.fillRect(0, 0, 256, 256); }
        q.globalCompositeOperation = "destination-in"; const rg = q.createRadialGradient(128, 128, 60, 128, 128, 128); rg.addColorStop(0, "rgba(0,0,0,1)"); rg.addColorStop(1, "rgba(0,0,0,0)"); q.fillStyle = rg; q.fillRect(0, 0, 256, 256);
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * winR, 2 * winR), new THREE.MeshBasicMaterial({ map: st, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      m.position.set(win[0], win[1], BZ + 0.018); m.rotation.z = -0.5; m.layers.set(NOINK); m.renderOrder = 3; g.add(m);
    }
    // ================================================== THE EYELID SHUTTER HOUSING (the blind rolls up into it)
    {
      const y0 = 3.18, y1 = ceil + 0.02, d = 0.32;
      c.rbox(M.plain(16, 0.25, 0.1), 3.12, y1 - y0, d, 0.155, TRS(0, (y0 + y1) / 2, BZ + d / 2), "#f0a090", 5);
      c.rod(M.plain(), V3(-1.48, (y0 + y1) / 2 + 0.02, BZ + d + 0.002), V3(1.48, (y0 + y1) / 2 + 0.02, BZ + d + 0.002), 0.006, 6, "#b85a5a");
      c.rod(brass, V3(-1.5, y0 + 0.025, BZ + d + 0.005), V3(1.5, y0 + 0.025, BZ + d + 0.005), 0.018, 10, "#e8b45a");
      for (const sx of [-1, 1]) {
        c.cyl(brass, 0.22, 0.22, 0.07, 32, TRS(sx * 1.6, (y0 + y1) / 2 - 0.02, BZ + 0.17, 0, 0, Math.PI / 2), "#d8a04a");
        c.cyl(M.plain(), 0.09, 0.09, 0.09, 20, TRS(sx * 1.6, (y0 + y1) / 2 - 0.02, BZ + 0.17, 0, 0, Math.PI / 2), "#c86a6a");
      }
    }
    // ================================================== THE CREW DESKS
    {
      const DK: [number[], string][] = [[red, "#e8303a"], [green, "#2ab84a"], [blue, "#2a6ae8"]];
      DK.forEach(([P, col], i) => {
        // the console: its back face just in front of the crew's body card (CREW_DZ), its front face behind the dial's housing drum
        const [px, , pz] = P, z0 = pz + DESK_Z0, z1 = pz + DESK_Z1, D = dialOf(P as unknown as [number, number, number]);
        c.rbox(wood, 0.64, deskH - 0.08, z1 - z0, 0.035, TRS(px, 0.02 + (deskH - 0.08) / 2, (z0 + z1) / 2), "#c07a46", 3);
        c.rbox(wood, 0.7, 0.045, z1 - z0 + 0.04, 0.015, TRS(px, deskH - 0.0225, (z0 + z1) / 2), "#8a5030", 2);
        // the dial's mount: a short plum bracket from the desk front to the back of the housing drum
        c.rbox(M.plain(16, 0.2), 0.12, 0.2, D[2] - 0.1 - z1 + 0.02, 0.02, TRS(px, D[1] - 0.06, (z1 + D[2] - 0.1) / 2), "#4a2e52", 2);
        c.box(M.plain(), px - 0.3, 0, z0 + 0.03, px + 0.3, 0.05, z1 - 0.02, "#4a2a1c");
        c.box(M.plain(20, 0.2), px - 0.3, 0.09, z1, px + 0.3, 0.16, z1 + 0.008, col);
        c.box(M.plain(20, 0.2), px - 0.31, deskH - 0.1, z1 - 0.004, px + 0.31, deskH - 0.075, z1 + 0.006, col);
        for (const sx of [-1, 1]) {
          c.cyl(M.plain(), 0.024, 0.026, 0.03, 16, TRS(px + sx * 0.24, deskH + 0.015, z1 - 0.04), "#2a2028");
          c.cyl(brass, 0.006, 0.006, 0.05, 8, TRS(px + sx * 0.17, deskH + 0.02, z1 - 0.03, 0, 0.35 * sx), "#e0b050");
        }
        const im = M.glow("eyeInd" + i, [0, 0, 0]); this.ind.push(im);
        c.sph(im, TRS(px + 0.27, deskH + 0.03, z0 + 0.04, 0, 0, 0, 0.028), 12, col);
        c.cyl(brass, 0.032, 0.036, 0.012, 16, TRS(px + 0.27, deskH + 0.006, z0 + 0.04), "#e0b050");
        // the cable from the desk back to the wall (a soft droop on the boards)
        b.tube(ink, [V3(px + 0.18, 0.25, z0 + 0.01), V3(px + 0.2, 0.02, z0 - 0.15), V3(px * 0.85 + 0.25, 0.016, (z0 + BZ) / 2), V3(px * 0.7 + 0.3, 0.016, BZ + 0.3), V3(px * 0.7 + 0.3, 0.12, BZ + 0.012)], 0.014, 40, "#2a2430", 6);
      });
    }
    // ================================================== THE "YELLOW!" FRAME (body's face 4 cm in front of the centre) + two short rods
    {
      const [yx, yy, yz] = yellow, W = yellowW / 2, H = yellowH / 2, T = 0.085, z0 = yz - 0.07, z1 = yz + 0.075;
      c.box(M.plain(), yx - W - 0.02, yy - H - 0.02, z0, yx + W + 0.02, yy + H + 0.02, z0 + 0.03, "#e8dcc4");
      const fr = M.plain(30, 0.3, 0.08);
      for (const [x0, y0, x1, y1] of [[-W - T, H, W + T, H + T], [-W - T, -H - T, W + T, -H], [-W - T, -H, -W, H], [W, -H, W + T, H]])
        c.rbox(fr, x1 - x0, y1 - y0, z1 - z0, 0.025, TRS(yx + (x0 + x1) / 2, yy + (y0 + y1) / 2, (z0 + z1) / 2), "#3a2a3a", 2);
      for (const sx of [-1, 1]) {
        c.rod(brass, V3(yx + sx * 0.22, yy + H + T - 0.01, yz), V3(yx + sx * 0.22, ceil - 0.02, yz), 0.014, 10, "#e0b050");
        c.cyl(brass, 0.05, 0.06, 0.03, 16, TRS(yx + sx * 0.22, ceil - 0.01, yz), "#c8923a");
        c.sph(brass, TRS(yx + sx * 0.22, yy + H + T + 0.005, yz, 0, 0, 0, 0.024), 10, "#f0c860");
      }
    }
    // ================================================== THE CEILING RIBS (three wooden arches following the cove, kept off the back third)
    for (const z of [-0.35, 1.55, 3.45]) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI, x = -Math.cos(a) * (hw - 0.04);
        const d = hw - Math.abs(x), q = Math.max(0, COVE - d), y = d < COVE ? ceil - COVE + Math.sqrt(Math.max(0, COVE * COVE - q * q)) : ceil;
        pts.push(V3(x, y - 0.045, z));
      }
      pts.unshift(V3(-hw + 0.045, 2.3, z)); pts.push(V3(hw - 0.045, 2.3, z));
      c.tube(wood, pts, 0.05, 80, "#a8683c", 8);
    }
    // ================================================== SCONCES (visible bulbs) + THE CLOCK + PIPES + PLANTS
    this.bulbs = M.glow("eyeBulb", [2.2, 1.7, 1.0]);
    for (const sx of [-1, 1]) {
      const x = sx * 1.85, y = 2.3;
      c.cyl(brass, 0.07, 0.07, 0.02, 20, TRS(x, y, BZ + 0.01, 0, Math.PI / 2), "#d8a04a");
      c.tube(brass, [V3(x, y, BZ + 0.02), V3(x, y + 0.02, BZ + 0.1), V3(x, y + 0.1, BZ + 0.16)], 0.012, 12, "#e0b050", 6);
      c.lathe(M.plain(20, 0.3, 0.15), [[0.02, 0], [0.05, 0.02], [0.085, 0.09], [0.1, 0.15], [0.096, 0.155]], TRS(x, y + 0.08, BZ + 0.16), 24, "#fff0d8");
      c.sph(this.bulbs, TRS(x, y + 0.1, BZ + 0.16, 0, 0, 0, 0.04), 12, "#ffffff");
    }
    {
      const x = 1.95, y = 2.95, z = BZ + 0.035;
      c.cyl(wood, 0.2, 0.2, 0.05, 40, TRS(x, y, BZ + 0.025, 0, Math.PI / 2), "#7a4428");
      c.add(new THREE.CircleGeometry(0.17, 40), M.map("eyeClock", clockTex(), [1, 1]), TRS(x, y, z + 0.022), "#ffffff");
      this.hand.position.set(x, y, z + 0.03); g.add(this.hand);
      this.hand.add(new THREE.Mesh(clean(new THREE.BoxGeometry(0.012, 0.14, 0.006).translate(0, 0.06, 0), new THREE.Color(INK)), M.plain()));
      c.sph(brass, TRS(x, y, z + 0.034, 0, 0, 0, 0.014), 8, "#e0b050");
    }
    for (const dy of [0, 0.11]) {
      const y = 2.2 + dy, r = dy ? 0.03 : 0.045;
      c.tube(brass, [V3(hw - 0.07, y, 1.6), V3(hw - 0.07, y, BZ + 0.3), V3(hw - 0.3, y, BZ + 0.07 + dy * 0.4), V3(2.25 - dy, y, BZ + 0.07 + dy * 0.4), V3(2.25 - dy, 3.0 + dy * 0.3, BZ + 0.1 + dy * 0.4), V3(1.68, 3.38, BZ + 0.17)], r, 90, "#d8a04a", 10);
    }
    for (const z of [1.2, 0.2, -1.0]) c.rbox(brass, 0.09, 0.05, 0.14, 0.01, TRS(hw - 0.05, 2.25, z), "#c08a3a", 1);
    for (const sx of [-1, 1]) {
      const x = sx * 2.35, z = BZ + 0.42;
      c.lathe(M.plain(), [[0.001, 0], [0.16, 0], [0.2, 0.32], [0.22, 0.34], [0.001, 0.34]], TRS(x, 0, z), 22, "#d0703a");
      const leaf = M.plain(20, 0.15);
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * TAU + sx, h = 0.6 + (0.25 * ((k * 7) % 3)) / 2;
        c.sph(leaf, TRS(x + Math.cos(a) * 0.2, 0.34 + h, z + Math.sin(a) * 0.2, -a, 0, 0.55, [0.26, 0.03, 0.13]), 12, k % 2 ? "#4aa05a" : "#2f8048");
        c.rod(leaf, V3(x, 0.34, z), V3(x + Math.cos(a) * 0.12, 0.34 + h, z + Math.sin(a) * 0.12), 0.008, 5, "#3a7a3a");
      }
    }
    // ================================================== THE RUG (a big round rose rug under the desks)
    {
      const rt = rugTex("eye", [[508, "#6a2c3a"], [478, "#e0b060"], [458, "#b8485a"], [330, "#f0c890"], [312, "#2e6470"], [180, "#e0b060"], [160, "#b8485a"]], [394, "#ffe0a0", 30]);
      const m = new THREE.Mesh(clean(new THREE.CircleGeometry(1, 72).rotateX(-Math.PI / 2)), M.map("eyeRug", rt, [1, 1], 0, 0, 0, true));
      // (QA-B 1) lifted 2 cm off the boards + a polygon offset: the near plane (0.03) leaves too little depth precision at ~5 m for a 6 mm
      // gap, so the boards won the depth test on some frames (886-889) and the whole rug flickered out
      const rm = m.material as THREE.ShaderMaterial; rm.polygonOffset = true; rm.polygonOffsetFactor = -4; rm.polygonOffsetUnits = -8;
      m.position.set(0, 0.02, -0.55); m.scale.set(2.25, 1, 1.45); m.receiveShadow = true; m.renderOrder = 1; g.add(m);
    }
    b.build(g, false); c.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as never, id, f) ?? RIGS.eye) as Rig, st = sensorAt(id, t), tn = turnAt(id, t);
    const { backZ: BZ, win, winR, hw, ceil, red, green, blue, yellow } = EYED;
    const W = (x: number, y: number, z: number) => V3(EYE[0] + x, EYE[1] + y, EYE[2] + z);
    S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uSpSh.value = 0; S.u.uDK.value = 0; S.u.uMapK.value = 0.85;
    (S.u.uO.value as THREE.Vector3).set(...EYE);
    (S.u.uBA0.value as THREE.Vector3).set(-hw, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(hw, ceil, FRONT);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.75; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    // THE SUN through the round pupil window, cut from the top by the eyelid shutter (body: bottom edge LID_Y0 -> LID_Y1 on turnAt.shutter)
    (S.u.uSD.value as THREE.Vector3).copy(worldSun(id));
    setAperture(S, 0, { c: W(win[0], win[1], BZ), n: V3(0, 0, 1), u: V3(1, 0, 0), v: V3(0, 1, 0), hw: winR, hh: winR, bays: 1, pier: 0, arch: "oval", cols: 0, rows: 0, bar: 0 });
    setAperture(S, 1, null);
    const lidY = EYED.lid0 + (EYED.lid1 - EYED.lid0) * tn.shutter, bl = Math.max(0, Math.min(1, (win[1] + winR - lidY) / (2 * winR)));
    const BL = S.u.uBl.value as number[]; for (let i = 0; i < 8; i++) BL[i] = 0; BL[0] = bl;
    // the window light's colour: gold -> BLUE (the stared-at blue) -> WHITE ("look at the white"); the flood is the rig ramp
    let sun = rg.sun;
    sun = mix3(sun, [0.9, 1.5, 4.2], st.blueWin * 0.92);
    sun = mix3(sun, [3.1, 3.0, 2.8], st.whiteWin * (1 - tn.flood));
    // (QA-B 7) THE TURN starts DIM (the half-down blind holds the light back) so the flood is a clear before / after
    if (id === 4) sun = k3(sun, 0.55 + 0.45 * tn.flood);
    (S.u.uSC.value as THREE.Vector3).set(...sun);
    const D = (P: number[], k: number, col: C3): LDef => ({ p: W(P[0], 0.75, P[2] + 0.62), c: k3(col, k), r: 0.55 });
    const litB = st.litB * (1 - st.dim) + st.blast * 0.8;
    const L: LDef[] = [
      { p: W(-1.85, 2.42, BZ + 0.3), c: rg.lamp, r: 1.5 }, { p: W(1.85, 2.42, BZ + 0.3), c: rg.lamp, r: 1.5 },          // the sconces
      D(red, st.litR * (0.6 + 0.6 * st.crank), [1.2, 0.25, 0.2]), D(green, st.litG * (0.6 + 0.6 * st.crank), [0.25, 1.1, 0.35]), D(blue, litB, [0.25, 0.45, 1.4]),
      { p: W(yellow[0], yellow[1] - 0.45, yellow[2] + 0.4), c: k3([1.6, 1.3, 0.3], Math.min(1, st.yellow)), r: 1.6 },     // the YELLOW! glow
      { p: W(0, 1.4, BZ + 1.2), c: k3(sun, 0.06 * (1 - bl * 0.6)), r: 3.0 },                                                 // the window's soft bounce
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.bulbs.uniforms.uEm.value as THREE.Vector3).set(2.2 * rg.em, 1.7 * rg.em, 1.0 * rg.em);
    const ik = [st.litR, st.litG, st.litB * (1 - st.dim)], ic: C3[] = [[2.2, 0.4, 0.35], [0.45, 2.0, 0.6], [0.45, 0.8, 2.4]];
    this.ind.forEach((m, i) => (m.uniforms.uEm.value as THREE.Vector3).set(...k3(ic[i], 0.15 + 0.85 * smooth(ik[i]))));
    // the clock's hand ticks once a second (a hold + a tiny overshoot)
    const sec = Math.floor(t), u = t - sec, tick = sec + Math.min(1, u * 8) + 0.06 * Math.sin(Math.min(1, u * 6) * Math.PI) * (u < 0.2 ? 1 : 0);
    this.hand.rotation.z = -(tick / 60) * TAU;
  }
}
