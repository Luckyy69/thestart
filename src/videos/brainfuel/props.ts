// OWNER: agent b (interior / props + overlays). The PROPS of "Brainfuel", pure functions of (id, t). The spec (lead):
//   THE LIVING ROOM (shots 1 + 3, local to LIVING; loop-safe: still):
//     THE SOFA (SOFA_X0..SOFA_X1 along x, SOFA_Z0..SOFA_Z1 in z; seat top SEAT_Y, back top SOFA_BACK_Y, arms SOFA_ARM_Y): a cosy chunky teal
//     3-seat sofa (sofa / sofaDk, plump seat + back cushions sofaCush, rounded arms, short hidden feet), a throw pillow at the far end
//     (screen-right, clear of the pie + Brainy's back perch BRAINY_BACK_PERCH). BEAN's card (agent c) sits on it at BEAN_SEAT_O with his own
//     lap cushion + blanket. THE SIDE TABLE (SIDE_C, SIDE_R, top SIDE_TOP: a round honey-wood table, ONE wide drum base: no thin legs) at the
//     sofa's left arm, carrying THE LAMP PUCK (body's), the PLATE (PLATE_C, PLATE_R: a white plate; the sandwich on it is cast's) and the
//     phone's rest spot PHONE_REST (the phone is cast's). THE FLOOR LAMP (LAMP_C, shade at LAMP_SHADE, LAMP_H: a big cream drum shade (lampShade)
//     on a slim dark stand HIDDEN behind the side table + the sofa arm (never a visible stick near BEAN's lap); its glow is a's). A round rug
//     (lvRug) under the sofa front, a small potted plant far screen-right (clear of the window + the calendar). No brands, no text.
//   THE CONTROL ROOM (shot 2, local to CTRL):
//     THE CONSOLE (CONSOLE_C, CONSOLE_W x CONSOLE_D, top CONSOLE_TOP = Brainy's chest: a chunky rounded retro-futuristic desk (console /
//     consoleDk, top consoleTop) with a curved front, a few FLAT round light dots + flat square buttons on the top (no levers, joysticks,
//     knobs, handles, cables), the THINK dial + the ENERGY meter + "THINK" plate are body's), BRAINY's CHAIR (BRAINY_SEAT: a round-backed
//     swivel chair, mostly hidden behind it). NO pipes, hoses, tubes or cables; nothing in front of the dial, the meter, the monitors, the ON
//     sign or Brainy's face in C2room / C2wide.
// Rules: nothing pops; no words (the labels are body's / the overlays'); nothing in the watermark corner.
// BUILD (agent b): soft rounded extrusions (body_en_kit rboxGeo) + lathes, painted canvas maps (rug rings, pillow stripes, wood grain).
//   THE FLOOR LAMP's stand: the bit of stand between the side-table top and the tall drum shade is hidden behind a round leafy PLANT on a
//   solid drum stand (screen-left of the side table, behind it: no stems, no sticks), so from the living-room cameras only the shade shows.
//   The shade's own warm self-glow follows lampAt.on (the room light is a's).
//   THE CONSOLE: a side profile (a flat front at CONSOLE_C z + CONSOLE_D / 2 for the THINK plate, a rounded bullnose, a recessed plinth)
//   extruded along x with rounded ends; a brass band; flat blinking light dots (hot, NOINK) + flat square buttons, clear of the dial + meter.
import * as THREE from "three";
import {
  SHOTS, LIVING, CTRL, Place, EN_PAL, SOFA_X0, SOFA_X1, SOFA_Z0, SOFA_Z1, SEAT_Y, SOFA_BACK_Y, SOFA_ARM_Y, SIDE_C, SIDE_R, SIDE_TOP, PLATE_C,
  PLATE_R, LAMP_C, LAMP_SHADE, CONSOLE_C, CONSOLE_W, CONSOLE_D, CONSOLE_H, BRAINY_SEAT, CHAIR_SEAT_Y, lampAt,
} from "./story";
import { mk, colMat, texMat, lathe, hotMat, TAU } from "./body_dm_kit";
import { rboxGeo } from "./body_en_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const P = EN_PAL;
const add = (g: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], x: number, y: number, z: number, shadow = true) => {
  const m = mk(geo, mat, shadow); m.position.set(x, y, z); g.add(m); return m;
};
/** a soft rounded box (w along x, h along y, d along z; corners rounded in XY) */
const rbox = (g: THREE.Group, w: number, h: number, d: number, r: number, x: number, y: number, z: number, mat: THREE.Material, b = 0.03) =>
  add(g, rboxGeo(w, h, d, r, b), mat, x, y, z);
/** a rounded box whose rounded corners are in the YZ plane (an arm / back roll seen from the side), length w along x */
const rboxX = (g: THREE.Group, w: number, h: number, d: number, r: number, x: number, y: number, z: number, mat: THREE.Material, b = 0.03) => {
  const geo = rboxGeo(d, h, w, r, b); geo.rotateY(Math.PI / 2); return add(g, geo, mat, x, y, z);
};

// ---------------- painted maps ----------------
const rugTex = () => ctex("en_rug2", 1024, 1024, (g, r) => {
  const c = 512;
  // a calm cream rug: a coral border, a soft peach band, little cream dots (no bullseye)
  g.fillStyle = P.lvRug; g.beginPath(); g.arc(c, c, 506, 0, TAU); g.fill();
  g.fillStyle = P.lvRugB; g.beginPath(); g.arc(c, c, 440, 0, TAU); g.fill();
  g.strokeStyle = "#f4b48a"; g.lineWidth = 26; g.beginPath(); g.arc(c, c, 330, 0, TAU); g.stroke();
  g.fillStyle = "#f4b48a";
  for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; g.beginPath(); g.arc(c + Math.cos(a) * 474, c + Math.sin(a) * 474, 10, 0, TAU); g.fill(); }
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; g.beginPath(); g.arc(c + Math.cos(a) * 200, c + Math.sin(a) * 200, 14, 0, TAU); g.fill(); }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,60,40" : "255,250,235"},${0.04 + r() * 0.05})`; g.fillRect(r() * 1024, r() * 1024, 3, 3); }
});
const pillowTex = () => ctex("en_pillow", 256, 256, (g) => {
  g.fillStyle = "#ffc24a"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#fff0d0"; for (let i = 0; i < 4; i++) g.fillRect(0, 26 + i * 64, 256, 18);
  g.fillStyle = "#e8903a"; for (let i = 0; i < 4; i++) g.fillRect(0, 52 + i * 64, 256, 6);
});
const fabricTex = (key: string, base: string, dot: string) => ctex(`en_fab_${key}`, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = dot; g.globalAlpha = 0.05 + r() * 0.07; g.fillRect(r() * 256, r() * 256, 2, 2); }
  g.globalAlpha = 1;
});
const shadeTex = () => ctex("en_lampshade", 256, 256, (g) => {
  g.fillStyle = P.lampShade; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(200,150,90,0.18)"; for (let x = 0; x < 256; x += 16) g.fillRect(x, 0, 5, 256);
  g.fillStyle = "#d8a83a"; g.fillRect(0, 0, 256, 12); g.fillRect(0, 244, 256, 12);
});

// ---------------- THE LIVING ROOM ----------------
/** a cartoon bush: a cluster of round leaf balls (no stems) */
const bush = (g: THREE.Group, x: number, y: number, z: number, R: number, seed: number) => {
  const cols = ["#4a9a5a", "#5ab06a", "#3a8a4e", "#6cc07a"];
  const balls: [number, number, number, number][] = [[0, 0, 0, 1], [-0.62, -0.25, 0.1, 0.72], [0.6, -0.22, 0.05, 0.75], [-0.3, 0.5, -0.05, 0.7], [0.35, 0.45, 0.1, 0.68], [0.05, -0.45, 0.35, 0.62], [0, 0.15, 0.45, 0.6]];
  balls.forEach(([bx, by, bz, br], i) => add(g, new THREE.IcosahedronGeometry(R * br, 3), colMat(cols[(i + seed) % cols.length], {}, 0.18), x + bx * R, y + by * R, z + bz * R));
};
const pot = (g: THREE.Group, x: number, y: number, z: number, r: number, h: number) => {
  add(g, lathe([[r * 0.72, 0], [r * 0.8, h * 0.1], [r, h * 0.82], [r * 1.1, h * 0.84], [r * 1.12, h], [r * 0.9, h], [r * 0.88, h * 0.92]], 28), colMat("#d8743a", { side: THREE.DoubleSide }), x, y, z);
  add(g, new THREE.CircleGeometry(r * 0.9, 24).rotateX(-Math.PI / 2), colMat("#5a3a22"), x, y + h * 0.9, z, false);
};
const living = (g: THREE.Group) => {
  const W = SOFA_X1 - SOFA_X0, cx = (SOFA_X0 + SOFA_X1) / 2;
  const sofa = texMat(fabricTex("sofa", P.sofa, "#0a2a30"), 0.08), sofaDk = texMat(fabricTex("sofadk", P.sofaDk, "#04161a"), 0.06), cush = texMat(fabricTex("cush", P.sofaCush, "#0a3a40"), 0.1);
  const ARM = 0.2, x0 = SOFA_X0, x1 = SOFA_X1, z0 = SOFA_Z0, z1 = SOFA_Z1, D = z1 - z0;
  // the base (a deep rounded plinth) + tiny round feet
  rbox(g, W - 0.04, 0.3, D - 0.04, 0.06, cx, 0.2, (z0 + z1) / 2, sofaDk, 0.04);
  for (const fx of [x0 + 0.14, x1 - 0.14]) for (const fz of [z0 + 0.12, z1 - 0.1]) add(g, new THREE.CylinderGeometry(0.035, 0.03, 0.06, 12), colMat(P.walnutDk), fx, 0.03, fz);
  // the back frame (against the wall, its top at SOFA_BACK_Y) + its soft rolled top
  rbox(g, W, SOFA_BACK_Y - 0.3, 0.26, 0.08, cx, (SOFA_BACK_Y + 0.3) / 2 - 0.02, z0 + 0.13, sofa, 0.05);
  rboxX(g, W - 0.02, 0.12, 0.28, 0.06, cx, SOFA_BACK_Y - 0.06, z0 + 0.14, sofa, 0.05);
  // the arms (rounded tops, flush with the seat front)
  for (const ax of [x0 + ARM / 2, x1 - ARM / 2]) {
    rbox(g, ARM, SOFA_ARM_Y - 0.06, D, 0.1, ax, (SOFA_ARM_Y - 0.06) / 2 + 0.06, (z0 + z1) / 2, sofa, 0.05);
    rboxX(g, ARM + 0.04, 0.1, D + 0.02, 0.05, ax, SOFA_ARM_Y - 0.03, (z0 + z1) / 2, sofa, 0.045);
  }
  // two plump SEAT cushions (tops at SEAT_Y) + two plump BACK cushions leaning on the frame (tops ~ SOFA_BACK_Y - 0.03, by Brainy's perch)
  const iw = W - 2 * ARM, cw = iw / 2 - 0.01;
  for (let i = 0; i < 2; i++) {
    const sx = x0 + ARM + cw / 2 + 0.005 + i * (cw + 0.02);
    rbox(g, cw, 0.17, D - 0.3, 0.07, sx, SEAT_Y - 0.085, z1 - (D - 0.3) / 2, cush, 0.05);
    const b = rbox(g, cw, SOFA_BACK_Y - SEAT_Y - 0.02, 0.24, 0.09, sx, (SOFA_BACK_Y + SEAT_Y) / 2 - 0.02, z0 + 0.39, cush, 0.06);
    b.rotation.x = -0.12;
  }
  // a striped throw pillow at the far (screen-right) end, leaning on the arm + back: clear of the pie (x ~0) and Brainy's back perch
  const pil = rbox(g, 0.36, 0.34, 0.13, 0.12, x1 - ARM - 0.2, SEAT_Y + 0.17, z0 + 0.62, texMat(pillowTex(), 0.1), 0.05);
  pil.rotation.set(-0.25, -0.35, -0.18);
  // THE RUG (round, flat, under the sofa front)
  add(g, new THREE.CircleGeometry(1.3, 64).rotateX(-Math.PI / 2), texMat(rugTex(), 0.06), -0.1, 0.006, 0.4, false);
  // THE SIDE TABLE: a round honey-wood top on ONE wide drum base
  // (plain paint: a lathe's UVs would turn wood grain into spokes)
  const wood = colMat(P.side, {}, 0.14), woodDk = colMat(P.sideDk, {}, 0.1);
  add(g, lathe([[0.001, SIDE_TOP], [SIDE_R - 0.02, SIDE_TOP], [SIDE_R, SIDE_TOP - 0.015], [SIDE_R, SIDE_TOP - 0.04], [SIDE_R - 0.02, SIDE_TOP - 0.055], [0.001, SIDE_TOP - 0.055]], 40), wood, SIDE_C[0], 0, SIDE_C[2]);
  add(g, lathe([[SIDE_R * 0.82, 0], [SIDE_R * 0.84, 0.03], [SIDE_R * 0.74, 0.08], [SIDE_R * 0.7, SIDE_TOP - 0.1], [SIDE_R * 0.78, SIDE_TOP - 0.055], [0.001, SIDE_TOP - 0.055]], 36), woodDk, SIDE_C[0], 0, SIDE_C[2]);
  // THE PLATE (a white dish with a soft rim)
  add(g, lathe([[0.001, 0.004], [PLATE_R * 0.62, 0.004], [PLATE_R * 0.7, 0.008], [PLATE_R * 0.95, 0.022], [PLATE_R, 0.026], [PLATE_R * 0.96, 0.028], [PLATE_R * 0.66, 0.014], [0.001, 0.014]], 40), colMat(P.plate, {}, 0.2), PLATE_C[0], PLATE_C[1], PLATE_C[2]);
  // a leafy PLANT on a solid drum stand behind the side table, screen-left: it hides the floor lamp's stand (only the shade shows)
  add(g, lathe([[0.17, 0], [0.17, 0.5], [0.19, 0.52], [0.19, 0.56], [0.001, 0.56]], 28), woodDk, -1.82, 0, -0.98);
  pot(g, -1.82, 0.56, -0.98, 0.15, 0.24);
  bush(g, -1.8, 1.0, -0.96, 0.21, 1);
  // a small potted plant far screen-right (clear of the window + the calendar)
  pot(g, 2.15, 0, -1.15, 0.17, 0.3);
  bush(g, 2.15, 0.52, -1.13, 0.2, 2);
};
/** THE FLOOR LAMP (object only): a weighted round foot, a slim stand (hidden behind the side table + the plant), a tall cream drum shade */
class FloorLamp {
  shade: THREE.Mesh; inner: THREE.Mesh; rim: THREE.Mesh; cap: THREE.Mesh;
  constructor(g: THREE.Group) {
    const x = LAMP_C[0], z = LAMP_C[2], sy = LAMP_SHADE[1], sh = 0.34, sb = sy - sh / 2;
    add(g, lathe([[0.15, 0], [0.15, 0.02], [0.1, 0.045], [0.001, 0.05]], 24), colMat(P.lampBase), x, 0, z);
    add(g, new THREE.CylinderGeometry(0.014, 0.016, sb + 0.04, 10), colMat(P.lampBase), x, (sb + 0.04) / 2, z);
    this.shade = add(g, new THREE.CylinderGeometry(0.2, 0.25, sh, 40, 1, true), texMat(shadeTex(), 0.25, { side: THREE.DoubleSide }), x, sy, z);
    // the shade's warm inner glow (lit when the lamp is ON)
    this.inner = add(g, new THREE.CylinderGeometry(0.19, 0.24, sh - 0.02, 32, 1, true), hotMat(P.lampGlow, 0, { side: THREE.BackSide }), x, sy, z, false);
    this.inner.layers.set(NOINK);
    // ON: a hot warm rim at the shade's open bottom + a glowing disc in its mouth (a soft glow, never a shaft)
    this.rim = add(g, new THREE.TorusGeometry(0.245, 0.014, 8, 48).rotateX(Math.PI / 2), hotMat(P.lampGlow, 0), x, sb + 0.005, z, false);
    this.rim.layers.set(NOINK);
    this.cap = add(g, new THREE.CircleGeometry(0.235, 40).rotateX(Math.PI / 2), hotMat(P.lampGlow, 0, { side: THREE.DoubleSide, transparent: true, opacity: 0.9 }), x, sb + 0.01, z, false);
    this.cap.layers.set(NOINK);
  }
  update(t: number) {
    const on = Math.max(0, lampAt(t).on);
    (this.inner.material as THREE.MeshBasicMaterial).color.set(P.lampGlow).multiplyScalar(1.6 * on);
    this.inner.visible = on > 0.01;
    // OFF: a dull dusk shade; ON: it GLOWS warm (clearly lit at phone size)
    const k = Math.min(1.2, on);
    (this.shade.material as THREE.MeshPhongMaterial).emissive.setRGB(0.12 + 0.95 * k, 0.1 + 0.72 * k, 0.08 + 0.36 * k);
    for (const m of [this.rim, this.cap]) { (m.material as THREE.MeshBasicMaterial).color.set(P.lampGlow).multiplyScalar(1.8 * k); m.visible = on > 0.01; }
  }
}

// ---------------- THE CONTROL ROOM ----------------
const CB = 0.03;
/** the console's side profile (shape x = -z local, y up): a flat front at +D/2, a rounded bullnose, a recessed plinth, a flat top */
const consoleProfile = () => {
  // the extrude bevel grows the profile by CB on every side: the profile is inset by CB so the finished front sits exactly at +D/2, the top at H
  const d = CONSOLE_D / 2 - CB, H = CONSOLE_H - CB, s = new THREE.Shape();
  const pt = (z: number, y: number) => [-z, y] as const;
  s.moveTo(...pt(-d, CB)); s.lineTo(...pt(d - 0.06, CB)); s.lineTo(...pt(d - 0.06, 0.06)); s.lineTo(...pt(d, 0.08)); s.lineTo(...pt(d, H - 0.09));
  s.quadraticCurveTo(...pt(d, H), ...pt(d - 0.09, H)); s.lineTo(...pt(-d + 0.04, H)); s.quadraticCurveTo(...pt(-d, H), ...pt(-d, H - 0.04)); s.lineTo(...pt(-d, CB));
  return s;
};
class Console {
  dots: { m: THREE.Mesh; c: string; ph: number }[] = [];
  constructor(g: THREE.Group) {
    const [x, , z] = CONSOLE_C;
    const geo = new THREE.ExtrudeGeometry(consoleProfile(), { depth: CONSOLE_W - 0.08, bevelEnabled: true, bevelThickness: 0.04, bevelSize: CB, bevelSegments: 4, curveSegments: 12 });
    geo.translate(0, 0, -(CONSOLE_W - 0.08) / 2); geo.rotateY(Math.PI / 2);
    add(g, geo, colMat(P.console, {}, 0.14), x, 0, z);
    // the top panel (a lighter inset) + a brass band along the front + a dark kick strip
    rbox(g, CONSOLE_W - 0.1, 0.025, CONSOLE_D - 0.16, 0.05, x, CONSOLE_H + 0.012, z - 0.03, colMat(P.consoleTop, {}, 0.16), 0.008);
    rboxX(g, CONSOLE_W - 0.02, 0.035, 0.02, 0.012, x, 0.19, z + CONSOLE_D / 2 + 0.012, colMat("#d8a83a", {}, 0.2), 0.008);
    rboxX(g, CONSOLE_W - 0.06, 0.07, 0.03, 0.01, x, 0.035, z + CONSOLE_D / 2 - 0.065, colMat(P.consoleDk), 0.005);
    // FLAT light dots (hot, blinking) + flat square buttons on the top: clear of the dial (x -0.55) and the meter base (x 0.55)
    const top = CONSOLE_H + 0.026;
    const dotSpots: [number, number, string][] = [[-0.9, -0.3, "#ff5a6a"], [-0.9, -0.52, "#7aff9a"], [-0.24, -0.3, "#ffd23a"], [-0.12, -0.3, "#5ad8ff"], [0.0, -0.3, "#ff5a6a"], [0.12, -0.3, "#7aff9a"], [0.24, -0.3, "#ffd23a"], [0.9, -0.3, "#5ad8ff"], [0.9, -0.52, "#ffd23a"]];
    dotSpots.forEach(([dx, dz, c], i) => {
      add(g, new THREE.CylinderGeometry(0.03, 0.032, 0.008, 20), colMat("#2a2a4a"), x + dx, top, dz, false);
      const m = add(g, new THREE.CircleGeometry(0.022, 20).rotateX(-Math.PI / 2), hotMat(c, 1.2), x + dx, top + 0.0045, dz, false);
      m.layers.set(NOINK); this.dots.push({ m, c, ph: i * 1.37 });
    });
    const btnSpots: [number, number, string][] = [[-0.3, -0.52, "#ff8a5a"], [-0.12, -0.52, "#7ac0ff"], [0.06, -0.52, "#ffd23a"], [0.24, -0.52, "#b8a0ff"]];
    for (const [bx, bz, c] of btnSpots) rbox(g, 0.1, 0.016, 0.08, 0.02, x + bx, top + 0.006, bz, colMat(c, {}, 0.25), 0.006);
  }
  update(t: number) {
    this.dots.forEach(({ m, c, ph }) => (m.material as THREE.MeshBasicMaterial).color.set(c).multiplyScalar(0.7 + 0.55 * (0.5 + 0.5 * Math.sin(t * 5.3 + ph * 2.1))));
  }
}
/** BRAINY's round-backed chair (mostly hidden behind Brainy + the console): a round padded back + a wide round seat puck, no stem */
const chair = (g: THREE.Group) => {
  const [x, , z] = BRAINY_SEAT;
  // the seat puck's top at CHAIR_SEAT_Y (Brainy's soles), on a wide solid drum base (no stem)
  const sy = CHAIR_SEAT_Y, by = sy + 0.5;
  const back = add(g, new THREE.CylinderGeometry(0.58, 0.58, 0.14, 48), colMat("#e8904a", {}, 0.12), x, by, z - 0.38);
  back.rotation.x = Math.PI / 2 - 0.12;
  const rim = add(g, new THREE.TorusGeometry(0.58, 0.05, 12, 48), colMat("#b8602a"), x, by, z - 0.38);
  rim.rotation.x = -0.12;
  add(g, new THREE.CylinderGeometry(0.5, 0.46, 0.14, 40), colMat("#e8904a", {}, 0.12), x, sy - 0.07, z - 0.05);
  add(g, new THREE.CylinderGeometry(0.4, 0.44, sy - 0.14, 32), colMat(P.consoleDk), x, (sy - 0.14) / 2, z - 0.05);
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { living: new THREE.Group(), ctrl: new THREE.Group() };
  private lamp: FloorLamp; private console: Console;
  constructor() {
    const l = this.groups.living, c = this.groups.ctrl;
    this.root.add(l, c); l.position.set(...LIVING); c.position.set(...CTRL);
    living(l); this.lamp = new FloorLamp(l);
    this.console = new Console(c); chair(c);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "living") this.lamp.update(t);
    else this.console.update(t);
  }
}
