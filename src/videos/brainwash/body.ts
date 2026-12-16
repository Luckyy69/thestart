// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Brainwash", pure functions of (id, t) keyed off story awakeAt /
// lampAt / washAt / junkAt / gapAt / throughAt. The spec (lead):
//   THE BEDROOM (shots 1, 4, 5, local to BEDROOM):
//   THE ALARM CLOCK (CLOCK_C its base on the nightstand, face radius CLOCK_R; awakeAt): a cute round red twin-bell analogue clock (alarm /
//     alarmDk, a cream face alarmFace, ink hands alarmHand, brass bells bell / bellDk, two round feet): NO digits, NO text, 12 dot marks. Its
//     hands rest at a calm late-evening time; shot 4 the minute hand WHIZZES round (awakeAt.clock whole turns 520-544, the hour hand at 1/12
//     of it) and on every tick (awakeAt.tick) the clock gives a tiny hop + its bells jiggle. A soft warm face glow at night (a's light).
//   THE BATH (shot 2, local to BATH):
//   THE LAMP BUTTON (LAMP_BTN_C its top centre at Brainy's chest height, LAMP_BTN_R; lampAt): a BIG round glossy blue push button (button /
//     buttonDk) on a short WIDE cream drum (buttonBase) at the tub's screen-right rim: never a stick; it dips under Brainy's open mitten
//     (lampAt.press: export buttonTopAt for cast) and LIGHTS (buttonLit, hot) ON 244 (lampAt.on).
//   THE WASH (washAt): a gentle BUBBLY BLUE water sheet (water / waterDk / waterHi, glowing waterGlow with washAt.glow): the tub water's
//     surface ripples, and from 134 a soft rolling WAVE flows in from the faucet side, over the tub's far rim and across the tiled floor to
//     THE OUTFLOW ARCH (OUTFLOW_C), full of round bubbles + little foam caps (ripple phase washAt.ph). Flat wavy sheets + ribbons: NEVER a
//     tube, hose, pipe or cable shape, no plumbing.
//   THE JUNK (junkAt): 6-8 ROUND cartoon junk bits bobbing in the tub water round Brainy (crumpled paper balls junkPaper, grey DUST BUNNIES
//     with grumpy dot eyes junkDust, a lost sock junkSock (a soft round lump, never tube-like), a crumb cloud junkCrumb): from 148 they ride
//     the wave out over the rim + across the floor into the arch (junkAt.out: item i leaves at out * 1.25 - i * 0.05), gone by 190. THE DAY
//     REEL (junkAt.day 174-198): 4 round day-icon discs (daySun / dayClock / dayPlate / dayMoon: simple pictograms, no text) drift after them
//     in a row and out through the arch.
//   THE CELLS (shot 3, local to CELLS):
//   THE CELL WALL (cellC(i, j) centres, cellR(gapAt.gap) radii; gapAt): CELL_COLS x CELL_ROWS round PASTEL BUBBLE-BLOBS (cellA..cellE, a soft
//     inner glow + a shine, an ink rim; NO tentacles, NO branches, NO strings), each with a cute sleepy face (dot eyes -> closed U-lids with
//     gapAt.sleepy, a tiny smile, snoozing breath gapAt.snooze) on the cells facing the lens; each bobs on gapAt.boop; they SHRINK to open
//     the gaps (cellR) as gapAt.gap grows (+60 %); the gaps show a soft dark-navy between them.
//   THE STREAM (throughAt): the bubbly blue wash pouring along the channel at STREAM_Y (in front of the cells' plane by STREAM_DZ): a flat
//     wavy ribbon of water full of round bubbles + foam caps, filling in from screen-left 450-468 (throughAt.flow), rippling (ph), a splash
//     crown ON 484 (throughAt.splash) where Brainy's duck float passes (the float + Brainy are cast's). NEVER a tube.
// Rules: labels are the overlays' (no words here); nothing pops; nothing in the watermark corner.
// BUILT (agent b):
//   - THE CLOCK: a red round body (cylinder + a fat front bezel ring), a painted cream face (12 dots, no digits), two ink hands on a red hub,
//     two brass bell domes (tilted outward) + two round brass feet; calm time 9:50; hop + bell jiggle on awakeAt.tick. Faces the bed a little.
//   - THE BUTTON: a lathe drum (wide flared foot, cream with two blue bands), a chrome-free cream bezel ring and a BIG glossy blue dome that
//     dips with lampAt.press and swaps to a hot buttonLit dome ON 244 (its glow halo is a's lightfx).
//   - THE WASH: an unlit NOINK water shader (body_bw_kit waterMat: flowing ripples, round bubble rings + shines, foam caps, the night-wash
//     glow): the tub's water disc (a bright crest ring rolls out from the faucet side 134-148) + ONE wide flat ribbon that pours from the
//     tub's back-right water over the far rim, down, and across the floor into the arch (reveals 138-152, widening 0.5 -> 0.95 m).
//   - THE JUNK: 7 round bits (3 faceted crumpled paper balls, 2 fuzzy dust bunnies with grumpy dot eyes + brows facing the lens, a round
//     sock lump with a cuff band, a crumb cluster) bobbing in the open water; each rides a smooth arc over the far rim and into the arch,
//     tumbling, shrinking into the arch mouth. THE DAY REEL: 4 lens-facing discs (sun / clock / lunch plate / moon pictograms) follow.
//   - THE CELLS: lit pastel spheres (self-glow) with a soft shine decal and a painted FACE decal that sits on the sphere toward the LIVE
//     camera (always facing the lens); eyes open -> blink (blobBlinkAt; odd cells 5 frames later) -> closed U-lids (sleepy); breathing
//     (snooze), a bob on each boop (alternating up / down), shrinking with cellR.
//   - THE STREAM: a flat ribbon tilted back toward the lens (0.32 m), filling from screen-left (throughAt.flow) with a foamy front; a soft
//     bright ripple bump at the float on 484 (the crown itself is fx's).
import * as THREE from "three";
import {
  SHOTS, BEDROOM, BATH, CELLS, Place, V3, BW_PAL, CLOCK_C, CLOCK_R, LAMP_BTN_C, LAMP_BTN_R, TUB_C, TUB_R, TUB_H, OUTFLOW_C, CELL_COLS, CELL_ROWS,
  STREAM_Y, STREAM_DZ, STREAM_X, CELL_Z, FAUCET_C, cellC, cellR, awakeAt, lampAt, washAt, junkAt, gapAt, throughAt, blobBlinkAt, FPS,
} from "./story";
import { colMat } from "./body_dm_kit";
import {
  Batch, T, rbox, cylY, cylZ, sph, ringY, ringZ, lathe, mesh, hotMat, tmat, canvasTex, Dyn, decal, waterMat, waterMesh, ribbon, hsh, cl01, sm, lerp, TAU, WaterU,
} from "./body_bw_kit";

const P = BW_PAL;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** THE LAMP BUTTON's top centre (world; it dips under Brainy's mitten): cast puts the pressing mitten here */
export const buttonTopAt = (t: number): V3 => at(BATH, LAMP_BTN_C[0], LAMP_BTN_C[1] + 0.03 - 0.02 * lampAt(t).press, LAMP_BTN_C[2]);
/** THE ALARM CLOCK's face centre (world): fx's tick marks sit round it */
export const clockFaceAt = (): V3 => at(BEDROOM, CLOCK_C[0], CLOCK_C[1] + CLOCK_R + 0.03, CLOCK_C[2] + 0.06);

// ---------------- painted maps ----------------
const clockFaceTex = () => canvasTex("bw_clockface", 256, 256, (g) => {
  const c = 128;
  g.fillStyle = P.alarmFace; g.beginPath(); g.arc(c, c, 126, 0, TAU); g.fill();
  const gr = g.createRadialGradient(c - 30, c - 40, 10, c, c, 128); gr.addColorStop(0, "rgba(255,255,255,0.5)"); gr.addColorStop(1, "rgba(200,170,150,0.25)");
  g.fillStyle = gr; g.beginPath(); g.arc(c, c, 126, 0, TAU); g.fill();
  g.fillStyle = P.alarmHand;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, big = i % 3 === 0; g.beginPath(); g.arc(c + Math.sin(a) * 100, c - Math.cos(a) * 100, big ? 10 : 6, 0, TAU); g.fill(); }
});
const dayTex = (k: number) => canvasTex("bw_day" + k, 256, 256, (g) => {
  const c = 128, R = 120;
  const bg = ["#bfe6ff", P.dayClock, "#ffe0c8", P.nightSky][k];
  g.fillStyle = bg; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  g.lineJoin = "round"; g.lineCap = "round";
  if (k === 0) { // the sun
    g.fillStyle = P.daySun;
    for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; g.beginPath(); g.arc(c + Math.cos(a) * 78, c + Math.sin(a) * 78, 13, 0, TAU); g.fill(); }
    g.beginPath(); g.arc(c, c, 52, 0, TAU); g.fill(); g.strokeStyle = "#e0a81a"; g.lineWidth = 6; g.stroke();
    g.fillStyle = P.ink; g.beginPath(); g.arc(c - 18, c - 6, 6, 0, TAU); g.arc(c + 18, c - 6, 6, 0, TAU); g.fill();
    g.strokeStyle = P.ink; g.lineWidth = 6; g.beginPath(); g.arc(c, c + 6, 16, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  } else if (k === 1) { // a clock face (no digits)
    g.strokeStyle = P.alarm; g.lineWidth = 14; g.beginPath(); g.arc(c, c, 84, 0, TAU); g.stroke();
    g.fillStyle = P.ink;
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.beginPath(); g.arc(c + Math.sin(a) * 62, c - Math.cos(a) * 62, i % 3 ? 4 : 7, 0, TAU); g.fill(); }
    g.strokeStyle = P.ink; g.lineWidth = 10; g.beginPath(); g.moveTo(c, c); g.lineTo(c, c - 50); g.moveTo(c, c); g.lineTo(c + 34, c + 10); g.stroke();
    g.fillStyle = P.alarm; g.beginPath(); g.arc(c, c, 9, 0, TAU); g.fill();
  } else if (k === 2) { // a lunch plate: an orange + a round bun + a leaf
    g.fillStyle = P.dayPlate; g.beginPath(); g.arc(c, c, 86, 0, TAU); g.fill(); g.strokeStyle = "#d8d0e4"; g.lineWidth = 6; g.beginPath(); g.arc(c, c, 64, 0, TAU); g.stroke();
    g.fillStyle = "#7cc04a"; g.beginPath(); g.ellipse(c - 6, c - 30, 34, 16, -0.4, 0, TAU); g.fill();
    g.fillStyle = "#ff9a2a"; g.beginPath(); g.arc(c - 26, c + 12, 30, 0, TAU); g.fill(); g.fillStyle = "#ffc06a"; g.beginPath(); g.arc(c - 34, c + 4, 9, 0, TAU); g.fill();
    g.fillStyle = "#e8a850"; g.beginPath(); g.arc(c + 30, c + 14, 30, 0, TAU); g.fill(); g.fillStyle = "#fff4ec"; g.beginPath(); g.ellipse(c + 30, c + 6, 20, 12, 0, 0, TAU); g.fill();
  } else { // the moon + two stars
    g.fillStyle = P.dayMoon; g.beginPath(); g.arc(c - 6, c, 60, 0, TAU); g.fill();
    g.fillStyle = bg; g.beginPath(); g.arc(c + 24, c - 18, 52, 0, TAU); g.fill();
    g.fillStyle = P.wallStar; for (const [x, y, r] of [[c + 54, c + 42, 12], [c + 30, c - 70, 9]]) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); }
  }
  g.strokeStyle = P.ink; g.lineWidth = 9; g.beginPath(); g.arc(c, c, R - 4, 0, TAU); g.stroke();
});
const shineTex = () => canvasTex("bw_shine", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(0.45, "rgba(255,255,255,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.beginPath(); g.ellipse(64, 64, 64, 40, -0.6, 0, TAU); g.fill();
});
/** a cell's face (256 x 256): open (1 dot eyes .. 0 shut U-lids), variant */
const drawFace = (g: CanvasRenderingContext2D, open: number, v: number, sleepy: number) => {
  const c = 128, ex = [34, 40, 30][v], ey = 112, INK = "#2a1c3a";
  g.fillStyle = "rgba(255,120,140,0.42)";
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(c + s * (ex + 30), ey + 34, 20, 12, 0, 0, TAU); g.fill(); }
  g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = INK; g.fillStyle = INK;
  for (const s of [-1, 1]) {
    const x = c + s * ex;
    if (open < 0.12) { // closed U-lids (a sleepy smile-curve)
      g.lineWidth = 8; g.beginPath(); g.arc(x, ey - 6, 15, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    } else {
      const ry = 17 * (0.25 + 0.75 * open);
      g.beginPath(); g.ellipse(x, ey, 14, ry, 0, 0, TAU); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x - 4, ey - ry * 0.45, 4.5 * Math.min(1, open + 0.3), 0, TAU); g.fill(); g.fillStyle = INK;
      if (open < 0.95) { g.lineWidth = 6; g.beginPath(); g.moveTo(x - 17, ey - ry + 1); g.lineTo(x + 17, ey - ry + 1); g.stroke(); }
    }
  }
  // mouth: a tiny smile; asleep: a little round snooze "o"
  g.lineWidth = 7;
  if (sleepy > 0.6) { g.beginPath(); g.ellipse(c, ey + 44, 7, 9, 0, 0, TAU); g.fill(); }
  else { g.beginPath(); g.arc(c, ey + 30, [13, 16, 11][v], 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); }
};

// ---------------- builders ----------------
const crumple = (r: number, seed: number) => {
  const g = new THREE.IcosahedronGeometry(r, 2), p = g.getAttribute("position"), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.16 * (hsh(Math.round(v.x * 997 + seed), Math.round(v.y * 991 + v.z * 983)) - 0.5);
    p.setXYZ(i, v.x * k, v.y * k, v.z * k);
  }
  g.computeVertexNormals(); return g;
};
const fuzz = (r: number, seed: number) => {
  const g = new THREE.SphereGeometry(r, 28, 18), p = g.getAttribute("position"), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = v.clone().normalize(), k = 1 + 0.09 * Math.sin(n.x * 23 + seed) * Math.sin(n.y * 19 + seed * 1.7) * Math.sin(n.z * 21);
    p.setXYZ(i, v.x * k, v.y * k * 0.88, v.z * k);
  }
  g.computeVertexNormals(); return g;
};
/** (QA B2) the junk's size factor */
const JUNK_K = 2;
type Junk = { g: THREE.Group; kind: number; home: V3; spin: V3 };
/** junk kinds: 0 paper, 1 dust bunny, 2 sock, 3 crumbs */
const junkItem = (kind: number, i: number) => {
  const g = new THREE.Group(), B = new Batch(0.3);
  if (kind === 0) B.add(crumple(0.07 + 0.01 * (i % 2), i * 13), P.junkPaper, "matte");
  else if (kind === 1) {
    B.add(fuzz(0.075, i), P.junkDust, "matte");
    for (const s of [-1, 1]) {
      B.add(sph(0.012, s * 0.024, 0.01, 0.066, 1, 1.2, 0.6, 10), P.ink, "gloss");
      B.add(T(rbox(0.028, 0.008, 0.008, 0.003), s * 0.025, 0.034, 0.064, 0, 0, s * 0.45), P.junkDustDk);
    }
    B.add(T(rbox(0.024, 0.006, 0.006, 0.0025), 0, -0.02, 0.068, 0, 0, 0), P.junkDustDk);
  } else if (kind === 2) {
    B.add(sph(0.07, 0, 0, 0, 1.3, 0.78, 1, 24), P.junkSock, "matte");
    B.add(sph(0.035, 0.05, -0.02, 0.0, 1.2, 0.9, 1.25, 14), "#e86a3a", "matte");
    B.add(T(cylY(0.045, 0.04, 0, 0, 0, 22, 0.05), -0.085, 0.01, 0, 0, 0, Math.PI / 2 - 0.2), "#fff4e4", "matte");
    B.add(T(cylY(0.0505, 0.012, 0, 0, 0, 22), -0.03, 0.0, 0, 0, 0, Math.PI / 2), "#fff4e4", "matte");
  } else {
    for (let k = 0; k < 8; k++) B.add(crumple(0.018 + 0.012 * hsh(k, i), k), k % 3 ? P.junkCrumb : "#a8703a", "matte").translate((hsh(k, 1) - 0.5) * 0.11, (hsh(k, 2) - 0.5) * 0.05, (hsh(k, 3) - 0.5) * 0.09);
  }
  B.build(g);
  return g;
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { bedroom: new THREE.Group(), bath: new THREE.Group(), cells: new THREE.Group() };
  // clock
  private clock = new THREE.Group(); private minute: THREE.Mesh; private hour: THREE.Mesh; private bells: THREE.Group[] = [];
  // bath
  private btn = new THREE.Group(); private btnOff: THREE.Mesh; private btnOn: THREE.Mesh;
  private pool: { m: THREE.Mesh; u: WaterU }; private flow: { m: THREE.Mesh; u: WaterU };
  private junk: Junk[] = []; private days: THREE.Mesh[] = []; private path: (home: V3) => THREE.CatmullRomCurve3;
  // cells
  private cells: { m: THREE.Mesh; face: THREE.Mesh; shine: THREE.Mesh; dyn: Dyn; i: number; j: number }[] = [];
  private stream: { m: THREE.Mesh; u: WaterU };
  constructor() {
    const b = this.groups.bedroom, h = this.groups.bath, c = this.groups.cells;
    this.root.add(b, h, c); b.position.set(...BEDROOM); h.position.set(...BATH); c.position.set(...CELLS);

    // ---- THE ALARM CLOCK ----
    {
      const R = CLOCK_R, cy = 0.035 + R, C = new Batch(0.3);
      C.add(cylZ(R, 0.075, 0, cy, 0, 40), P.alarm, "gloss");
      C.add(ringZ(R - 0.004, 0.016, 0, cy, 0.04, 48, 12), P.alarmDk, "gloss");
      C.add(ringZ(R - 0.004, 0.012, 0, cy, -0.036, 48, 10), P.alarmDk, "gloss");
      for (const s of [-1, 1]) C.add(sph(0.026, s * 0.065, 0.022, 0, 1, 0.8, 1, 14), P.bellDk, "gloss");
      C.add(sph(0.016, 0, cy + R + 0.008, 0, 1.4, 0.7, 1, 12), P.bellDk, "gloss");
      C.build(this.clock);
      const face = mesh(new THREE.CircleGeometry(R - 0.012, 48), tmat(clockFaceTex(), 0.3), false);
      face.position.set(0, cy, 0.0385); this.clock.add(face);
      const hand = (L: number, w: number) => { const g = rbox(w, L, 0.008, w * 0.45, 2); g.translate(0, L / 2 - 0.008, 0); const m = mesh(g, colMat(P.alarmHand), false); m.position.set(0, cy, 0.046); this.clock.add(m); return m; };
      this.hour = hand(0.052, 0.016); this.minute = hand(0.078, 0.011);
      const hub = mesh(sph(0.012, 0, 0, 0, 1, 1, 0.5, 12), colMat(P.alarm), false); hub.position.set(0, cy, 0.052); this.clock.add(hub);
      for (const s of [-1, 1]) {
        const bg = new THREE.Group(), BB = new Batch(0.3);
        BB.add(sph(0.052, 0, 0, 0, 1, 1, 1, 24).applyMatrix4(new THREE.Matrix4().makeScale(1, 0.8, 1)), P.bell, "gloss");
        BB.add(ringY(0.05, 0.008, 0, -0.004, 0, 32, 8), P.bellDk, "gloss");
        BB.build(bg);
        const a = s * 0.72; bg.position.set(Math.sin(a) * (R + 0.012), cy + Math.cos(a) * (R + 0.012), -0.005); bg.rotation.z = -a;
        this.clock.add(bg); this.bells.push(bg);
      }
      this.clock.position.set(...CLOCK_C); this.clock.rotation.y = 0.35;
      b.add(this.clock);
    }

    // ---- THE LAMP BUTTON ----
    {
      const [bx, by, bz] = LAMP_BTN_C, top = by - 0.035, D = new Batch(0.28), r0 = LAMP_BTN_R;
      D.add(lathe([[0, 0], [r0 * 1.95, 0], [r0 * 2.0, 0.03], [r0 * 1.7, 0.1], [r0 * 1.5, 0.22], [r0 * 1.45, top - 0.1], [r0 * 1.55, top - 0.04], [r0 * 1.6, top - 0.01], [r0 * 1.5, top], [0, top]], 56), P.buttonBase, "gloss");
      D.add(T(lathe([[r0 * 1.71, 0.085], [r0 * 1.76, 0.1], [r0 * 1.62, 0.15], [r0 * 1.57, 0.14]], 56), 0, 0, 0), P.button, "gloss");
      D.add(T(lathe([[r0 * 1.46, top - 0.16], [r0 * 1.51, top - 0.15], [r0 * 1.51, top - 0.12], [r0 * 1.46, top - 0.11]], 56), 0, 0, 0), P.button, "gloss");
      D.add(ringY(r0 * 1.12, 0.026, 0, top + 0.008, 0, 48, 12), P.buttonDk, "gloss");
      D.build(this.btn);
      const dome = sph(r0, 0, 0, 0, 1, 0.42, 1, 40);
      this.btnOff = mesh(dome, colMat(P.button, { shininess: 110, specular: new THREE.Color(0.9, 0.9, 0.9) }, 0.18));
      this.btnOn = mesh(dome, hotMat(P.buttonLit, 1.35), false);
      for (const m of [this.btnOff, this.btnOn]) { m.position.set(0, top + 0.012, 0); this.btn.add(m); }
      this.btn.position.set(bx, 0, bz); h.add(this.btn);
    }

    // ---- THE WASH: the tub's water disc + the pour over the far rim and across the floor into the arch ----
    {
      const pw = waterMat(P, "pool", { scale: [5, 5], opacity: 0.96 });
      const disc = new THREE.CircleGeometry(TUB_R * 0.93, 64); disc.rotateX(-Math.PI / 2);
      this.pool = { m: waterMesh(disc, pw.mat, 3), u: pw.u };
      this.pool.m.position.set(TUB_C[0], TUB_H - 0.035, TUB_C[2]); h.add(this.pool.m);
      const [fx, , fz] = FAUCET_C;
      pw.u.uSrc.value.set(0.5 + (fx - TUB_C[0]) / (2 * TUB_R * 0.93), 0.5 + (TUB_C[2] - fz) / (2 * TUB_R * 0.93));
      const ox = OUTFLOW_C[0], oz = OUTFLOW_C[2];
      // the pour: from the open water at the tub's back-right, over the rim (screen-right of Brainy), down and across the floor to the arch
      const pts = [[0.4, TUB_H - 0.03, -0.92], [0.52, TUB_H + 0.08, -1.2], [0.6, 0.34, -1.42], [0.62, 0.03, -1.6], [ox + 0.04, 0.014, -2.05], [ox, 0.014, oz - 0.02]].map(([x, y, z]) => new THREE.Vector3(x, y, z));
      const fwg = ribbon(pts, (u) => lerp(0.42, 0.95, sm(u * 1.3)), () => new THREE.Vector3(1, 0, 0.25), 90);
      const fw = waterMat(P, "sheet", { scale: [9, 1.3], speed: 0.45, edge: 0.16 });
      this.flow = { m: waterMesh(fwg, fw.mat, 4), u: fw.u }; h.add(this.flow.m);
      // the junk's route: up past Brainy's screen-right shoulder, a high arc over the back-right rim, down into the arch mouth
      // (the screen-left items go round the left and BEHIND Brainy's card: nothing crosses its face)
      // (QA B2: bigger junk; the high visible arc is kept: the arch sits behind Brainy from C2tub, a floor route would hide)
      const ap = (home: V3) => new THREE.CatmullRomCurve3((home[0] > TUB_C[0]
        ? [[home[0], home[1], home[2]], [0.62, 0.8, -0.6], [0.72, 1.05, -1.08], [0.66, 0.82, -1.7], [ox, 0.4, -2.25], [ox, 0.3, oz - 0.12]]
        : [[home[0], home[1], home[2]], [-0.74, 0.8, -1.0], [-0.1, 0.9, -1.42], [0.58, 1.05, -1.5], [0.62, 0.74, -1.85], [ox, 0.4, -2.25], [ox, 0.3, oz - 0.12]]).map(([x, y, z]) => new THREE.Vector3(x, y, z)));
      this.path = ap;
    }
    // ---- THE JUNK ----
    {
      // (QA B2) FOUR bold junk bits at 2x (JUNK_K): two grumpy dust bunnies, a paper ball, the sock
      const kinds = [1, 0, 1, 2];
      const homes: [number, number][] = [[0.5, 0.22], [-0.7, 0.05], [0.26, 0.5], [-0.12, 0.56]];
      kinds.forEach((k, i) => {
        const g = junkItem(k, i), home: V3 = [TUB_C[0] + homes[i][0], TUB_H + 0.08, TUB_C[2] + homes[i][1]];
        h.add(g); this.junk.push({ g, kind: k, home, spin: [hsh(i, 1) * 2 - 1, hsh(i, 2) * 2 - 1, hsh(i, 3) * 2 - 1] });
      });
      for (let k = 0; k < 4; k++) {
        const d = mesh(new THREE.CircleGeometry(0.22, 48), tmat(dayTex(k), 0.35, { transparent: true }), false);
        h.add(d); this.days.push(d);
      }
    }

    // ---- THE CELL WALL ----
    {
      const cols = [P.cellA, P.cellB, P.cellC, P.cellD, P.cellE], sg = new THREE.SphereGeometry(1, 40, 28), sh = shineTex();
      for (let j = 0; j < CELL_ROWS; j++) for (let i = 0; i < CELL_COLS; i++) {
        const m = mesh(sg, colMat(cols[(i + 2 * j) % cols.length], { shininess: 60 }, 0.38));
        const dyn = new Dyn(256, 256), face = decal(1, 1, dyn.tex, 3), shine = decal(1, 1, sh, 3);
        c.add(m, face, shine); this.cells.push({ m, face, shine, dyn, i, j });
      }
    }
    // ---- THE STREAM ----
    {
      const pts = Array.from({ length: 25 }, (_, i) => -STREAM_X - 0.3 + ((2 * STREAM_X + 0.6) * i) / 24).map((x) => new THREE.Vector3(x, STREAM_Y + 0.018 * Math.sin(x * 2.9 + 0.7), CELL_Z + STREAM_DZ));
      const g = ribbon(pts, (u) => 0.33 + 0.055 * Math.sin(u * 17) + 0.02 * Math.sin(u * 41), () => new THREE.Vector3(0, 0.8, -0.6), 120);
      const w = waterMat(P, "sheet", { scale: [26, 1.4], speed: 0.16, edge: 0.3, opacity: 0.95 });
      this.stream = { m: waterMesh(g, w.mat, 4), u: w.u }; c.add(this.stream.m);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "bedroom") {
      const A = awakeAt(t), H0 = 9 + 50 / 60;
      this.minute.rotation.z = -TAU * (50 / 60 + A.clock);
      this.hour.rotation.z = -TAU * ((H0 + A.clock) / 12);
      this.clock.position.y = CLOCK_C[1] + 0.05 * A.tick * (1 - A.tick);
      this.bells.forEach((bg, k) => { bg.rotation.x = 0.22 * A.tick * Math.sin(f * 2.6 + k * 2); });
    } else if (place === "bath") {
      const L = lampAt(t), Wa = washAt(t), J = junkAt(t);
      // the button
      const dy = -0.02 * L.press;
      for (const m of [this.btnOff, this.btnOn]) m.position.y = LAMP_BTN_C[1] - 0.035 + 0.012 + dy;
      this.btnOn.visible = L.on > 0.01; this.btnOff.visible = !this.btnOn.visible;
      (this.btnOn.material as THREE.MeshBasicMaterial).color.set(P.buttonLit).multiplyScalar(0.8 + 0.5 * Math.min(1.15, L.on));
      // the water
      const fr = t * FPS;
      this.pool.u.uT.value = Wa.ph; this.pool.u.uGlow.value = Wa.glow;
      this.pool.u.uWave.value = fr >= 134 && fr < 150 ? (fr - 134) / 16 : -1;
      this.flow.u.uT.value = Wa.ph; this.flow.u.uGlow.value = Wa.glow;
      const fl = cl01((fr - 138) / 14); this.flow.u.uFlow.value = sm(fl);
      this.flow.m.visible = fl > 0.001;
      // the junk
      this.junk.forEach((J0, i) => {
        const u = cl01(J.out * 1.3 - i * 0.1), g = J0.g;
        g.visible = J.on > 0 && u < 0.995;
        if (!g.visible) return;
        const bob = 0.014 * Math.sin(t * 3.1 + i * 1.7), sp = J0.spin;
        if (u <= 0) {
          g.position.set(J0.home[0] + 0.01 * Math.sin(t * 1.3 + i), J0.home[1] + bob, J0.home[2] + 0.01 * Math.cos(t * 1.1 + i));
          g.rotation.set(J0.kind === 1 ? 0.15 : sp[0] * 0.4 + 0.2 * Math.sin(t + i), J0.kind === 1 ? 0.3 * Math.sin(t * 0.8 + i) : t * 0.4 * sp[1], J0.kind === 1 ? 0.1 * Math.sin(t * 1.7) : sp[2] * 0.3);
          g.scale.setScalar(JUNK_K);
        } else {
          const p = this.path(J0.home).getPointAt(sm(u) * 0.6 + u * 0.4);
          g.position.copy(p);
          const tum = u * 9;
          if (J0.kind === 1) g.rotation.set(0.15 + 0.25 * Math.sin(tum), 0.4 * Math.sin(tum * 0.7), 0.3 * Math.sin(tum * 1.3));
          else g.rotation.set(sp[0] * tum, sp[1] * tum, sp[2] * tum);
          g.scale.setScalar(JUNK_K * (1 - 0.75 * sm((u - 0.82) / 0.18)));
        }
      });
      // the day reel (lens-facing discs following the junk's route)
            this.days.forEach((d, k) => {
        const u = cl01(J.day * 1.45 - k * 0.15);
        d.visible = u > 0.001 && u < 0.995;
        if (!d.visible) return;
        const home: V3 = [TUB_C[0] + 0.62, TUB_H + 0.02, TUB_C[2] + 0.12];
        const p = this.path(home).getPointAt(u);
        d.position.set(p.x, p.y + 0.06 * Math.sin(u * 7 + k), p.z);
        d.lookAt(cam.position); d.rotateZ(0.25 * Math.sin(u * 6 + k * 2));
        d.scale.setScalar(sm(u / 0.12) * (1 - 0.7 * sm((u - 0.84) / 0.16)));
      });
    } else {
      const G = gapAt(t), r = cellR(G.gap), Th = throughAt(t), camL = new THREE.Vector3().copy(cam.position).sub(new THREE.Vector3(...CELLS));
      const b0 = blobBlinkAt(t), b1 = blobBlinkAt(t - 5 / FPS);
      const dir = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), sd = new THREE.Vector3(), q = new THREE.Vector3();
      for (const C of this.cells) {
        const { i, j } = C, k = i + j * CELL_COLS, cc = cellC(i, j, G.gap);
        const br = 1 + 0.03 * G.snooze * Math.sin(t * 2.3 + k * 1.3), sq = 1 + 0.02 * Math.sin(t * 1.7 + k);
        const bob = 0.07 * G.boop * ((i + j) % 2 ? 1 : -1);
        const rr = r * br;
        C.m.position.set(cc[0], cc[1] + bob, cc[2]); C.m.scale.set(rr * sq, rr / sq, rr);
        const ctr = C.m.position;
        dir.copy(camL).sub(ctr).normalize();
        // the face: on the sphere toward the lens
        C.face.position.copy(ctr).addScaledVector(dir, rr * 1.005); C.face.lookAt(cam.position);
        C.face.scale.setScalar(rr * 1.45);
        // the shine: upper-left of the face
        sd.crossVectors(up, dir).normalize(); // screen-right-ish
        q.copy(dir).addScaledVector(sd, -0.42).addScaledVector(up, 0.48).normalize();
        C.shine.position.copy(ctr).addScaledVector(q, rr * 1.006); C.shine.lookAt(cam.position); C.shine.scale.setScalar(rr * 0.55);
        const blink = (i + j) % 2 ? b1 : b0, open = (1 - G.sleepy) * (1 - blink);
        const oq = Math.round(open * 8) / 8, v = k % 3, sl = G.sleepy > 0.6 ? 1 : 0;
        C.dyn.set(`${oq}|${v}|${sl}`, (g) => drawFace(g, oq, v, sl));
      }
      this.stream.u.uT.value = Th.ph; this.stream.u.uGlow.value = 1; this.stream.u.uFlow.value = Th.flow;
      this.stream.m.visible = Th.flow > 0.001;
    }
  }
}
