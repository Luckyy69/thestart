// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Mosquito", pure functions of (id, t). The spec (lead):
//   THE TALLY BOARD (THE LAB, shot 2; local to LAB; BOARD_C its centre on the back wall above THE CHOICE BOX, BOARD_W x BOARD_H): a chunky
//   friendly navy board with a cream rim; two columns (LEFT / RIGHT, matching the two windows below) of 10 ROUND HEART-LAMPS each (lampOff ->
//   lampOn); scoreboardAt: show (the lamps wake 262-268), left (the LEFT column lights up one by one 268-296 = all 10), right (ONE lamp at
//   280: 0.1). No text, no numbers (the "x100" stamp is the overlay's).
//   THE FLIP CALENDAR (THE YARD, shot 3; local to YARD; CAL_C its base on THE DRUM TABLE, CAL_W x CAL_H): a chunky cute desk flip calendar
//   (a cream block with a red top band + two round rings), calendarAt: on (pops onto the table 584-588, poof-out 616-622), flip (0..12 pages
//   flip + FLY OFF 590-614: each page a SEASON ICON card (sun / leaf / snowflake / flower: no text, no numbers) fluttering away screen-RIGHT
//   + up, never toward a face, fading as it goes).
// Rules: nothing pops on one frame; no words; nothing tube-, stick- or pipe-shaped.
// BUILT (agent b): the board = a navy slab in a rounded cream frame, two inset group panels rimmed in the sleeves' pink / blue (left / right
// = the windows below), 2 x 5 extruded HEART lamps each, every lamp blooming + bumping as it lights (a soft glow sprite); the calendar = a
// cream block on a solid wedge easel, a red band + two brass rings, 12 season pages (3 years: flower / sun / leaf / snow) that flip up over
// the rings and flutter away up + screen-right, the last page underneath = summer again (nothing changed).
import * as THREE from "three";
import { SHOTS, YARD, LAB, MQ_PAL, BOARD_C, BOARD_W, BOARD_H, CAL_C, CAL_W, CAL_H, scoreboardAt, calendarAt } from "./story";
import { Batch, T, rbox, sph, canvasTex, decal, mesh, extrude, glowSprite, cl01, sm, TAU } from "./body_mq_kit";

const P = MQ_PAL;
const INK = "#241726";

// ================= THE TALLY BOARD =================
/** a heart outline (width ~1, centred, point down) */
const heartShape = (s: number) => {
  const h = new THREE.Shape();
  h.moveTo(0, -0.42 * s);
  h.bezierCurveTo(-0.12 * s, -0.3 * s, -0.5 * s, -0.08 * s, -0.5 * s, 0.14 * s);
  h.bezierCurveTo(-0.5 * s, 0.36 * s, -0.3 * s, 0.46 * s, -0.17 * s, 0.46 * s);
  h.bezierCurveTo(-0.07 * s, 0.46 * s, 0, 0.38 * s, 0, 0.3 * s);
  h.bezierCurveTo(0, 0.38 * s, 0.07 * s, 0.46 * s, 0.17 * s, 0.46 * s);
  h.bezierCurveTo(0.3 * s, 0.46 * s, 0.5 * s, 0.36 * s, 0.5 * s, 0.14 * s);
  h.bezierCurveTo(0.5 * s, -0.08 * s, 0.12 * s, -0.3 * s, 0, -0.42 * s);
  return h;
};
const LAMP_S = 0.1, LAMP_DX = 0.135, LAMP_DY = 0.17;

// ================= THE FLIP CALENDAR =================
type Season = "flower" | "sun" | "leaf" | "snow";
const SEASONS: Season[] = ["flower", "sun", "leaf", "snow"];
/** a season page: cream card, a red binding strip, ONE big round friendly icon (no text, no numbers) */
const pageTex = (k: Season) => canvasTex("mqb_calPage_" + k, 256, 288, (g) => {
  g.fillStyle = P.calendar; g.beginPath(); g.roundRect(6, 6, 244, 276, 22); g.fill();
  g.fillStyle = "#f4e4cc"; g.beginPath(); g.roundRect(18, 52, 220, 218, 16); g.fill();
  g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 9;
  const cx = 128, cy = 162;
  if (k === "sun") {
    g.fillStyle = "#ffb830"; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; g.beginPath(); g.arc(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76, 15, 0, TAU); g.fill(); g.stroke(); }
    g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(cx, cy, 52, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(cx - 17, cy - 6, 6, 0, TAU); g.arc(cx + 17, cy - 6, 6, 0, TAU); g.fill();
    g.lineWidth = 6; g.beginPath(); g.arc(cx, cy + 6, 16, 0.3, Math.PI - 0.3); g.stroke();
  } else if (k === "leaf") {
    g.fillStyle = "#f08a3a"; g.beginPath(); g.moveTo(cx, cy - 78); g.quadraticCurveTo(cx + 80, cy - 20, cx, cy + 74); g.quadraticCurveTo(cx - 80, cy - 20, cx, cy - 78); g.fill(); g.stroke();
    g.strokeStyle = "#b8501a"; g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy - 56); g.lineTo(cx, cy + 58); g.stroke();
    for (const d of [-1, 1]) for (const y of [-20, 12]) { g.beginPath(); g.moveTo(cx, cy + y + 12); g.lineTo(cx + d * 28, cy + y - 6); g.stroke(); }
  } else if (k === "snow") {
    g.fillStyle = "#cfeeff"; g.beginPath(); g.arc(cx, cy, 70, 0, TAU); g.fill();
    g.strokeStyle = "#4a90d0"; g.lineWidth = 13;
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI + Math.PI / 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * 50, cy + Math.sin(a) * 50); g.lineTo(cx - Math.cos(a) * 50, cy - Math.sin(a) * 50); g.stroke(); }
    g.fillStyle = "#4a90d0"; for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + Math.PI / 2; g.beginPath(); g.arc(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52, 11, 0, TAU); g.fill(); }
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx, cy, 15, 0, TAU); g.fill();
  } else {
    g.fillStyle = "#ff8ab4"; for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU - Math.PI / 2; g.beginPath(); g.arc(cx + Math.cos(a) * 38, cy + Math.sin(a) * 38, 30, 0, TAU); g.fill(); g.stroke(); }
    g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(cx, cy, 26, 0, TAU); g.fill(); g.stroke();
  }
  // the red binding strip + the ink rim
  g.fillStyle = P.calRed; g.beginPath(); g.roundRect(6, 6, 244, 40, [22, 22, 0, 0]); g.fill();
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(6, 6, 244, 276, 22); g.stroke();
});
/** 12 pages = 3 years of seasons (spring first); the page left on the block = summer again */
const PAGE_ORDER: Season[] = Array.from({ length: 12 }, (_, j) => SEASONS[j % 4]);
const PG_W = CAL_W * 0.86, PG_H = CAL_H * 0.78;
/** the calendar block sits a touch back + right on the drum top (BEAN's melon lies front-left of it; the cups behind) */
const CAL_OFF: [number, number, number] = [0.02, 0, -0.02];

export class Body {
  root = new THREE.Group();
  private lab = new THREE.Group();
  private yard = new THREE.Group();
  private lamps: { o: THREE.Mesh; m: THREE.MeshBasicMaterial; glow: THREE.Sprite; side: number; i: number }[] = [];
  private cal = new THREE.Group();
  private pages: { o: THREE.Group; m: THREE.MeshBasicMaterial; j: number }[] = [];
  constructor() {
    this.root.add(this.lab, this.yard); this.lab.position.set(...LAB); this.yard.position.set(...YARD);
    // ---- THE TALLY BOARD ----
    const B = new Batch(0.24), [bx, by, bz] = BOARD_C, z0 = bz + 0.02;
    B.add(T(rbox(BOARD_W + 0.1, BOARD_H + 0.1, 0.06, 0.05), bx, by, z0), P.boxTrim, "paint");
    B.add(T(rbox(BOARD_W, BOARD_H, 0.06, 0.04), bx, by, z0 + 0.012), P.board, "paint");
    // two inset group panels rimmed pink (LEFT window) / blue (RIGHT window)
    const gw = BOARD_W / 2 - 0.1, gh = BOARD_H - 0.08;
    for (const s of [-1, 1]) {
      const gx = bx + s * (BOARD_W / 4 + 0.005);
      B.add(T(rbox(gw + 0.04, gh + 0.04, 0.02, 0.03), gx, by, z0 + 0.04), s < 0 ? P.sleeveL : P.sleeveR, "paint");
      B.add(T(rbox(gw, gh, 0.02, 0.025), gx, by, z0 + 0.048), P.boardDk, "paint");
      // a little sleeve chip (the window's colour) at the group's outer end: no text
      B.add(T(rbox(0.05, 0.2, 0.02, 0.02), gx + s * (gw / 2 - 0.045), by, z0 + 0.06), s < 0 ? P.sleeveL : P.sleeveR, "gloss");
    }
    // a cream centre stud between the groups
    B.add(sph(0.03, bx, by, z0 + 0.05, 1, 1, 0.5, 16), P.boxTrim, "gloss");
    B.build(this.lab);
    const hg = extrude(heartShape(LAMP_S), 0.022, 0.006);
    for (const s of [-1, 1]) for (let i = 0; i < 10; i++) {
      const gx = bx + s * (BOARD_W / 4 + 0.005) - s * 0.025, col = i % 5, row = i < 5 ? 1 : 0; // bottom row first
      const x = gx + (col - 2) * LAMP_DX, y = by + (row ? -1 : 1) * LAMP_DY / 2;
      const m = new THREE.MeshBasicMaterial({ color: P.lampOff, toneMapped: false }), o = mesh(hg, m, false);
      o.position.set(x, y, z0 + 0.065); this.lab.add(o);
      const glow = glowSprite("mqbLamp", "rgba(255,190,210,0.9)", "rgba(255,90,140,0.35)");
      glow.position.set(x, y, z0 + 0.09); glow.scale.setScalar(0.001); this.lab.add(glow);
      this.lamps.push({ o, m, glow, side: s, i });
    }
    // ---- THE FLIP CALENDAR (a cream block on a solid wedge easel; origin = its base on the drum top) ----
    this.cal.position.set(CAL_C[0] + CAL_OFF[0], CAL_C[1] + CAL_OFF[1], CAL_C[2] + CAL_OFF[2]); this.yard.add(this.cal);
    const C = new Batch(0.26), lean = -0.12;
    const blk = new THREE.Group(); blk.rotation.x = lean; this.cal.add(blk);
    C.add(T(rbox(CAL_W, CAL_H, 0.05, 0.02), 0, CAL_H / 2 + 0.005, 0), P.calendar, "paint");
    C.add(T(rbox(CAL_W + 0.008, 0.055, 0.058, 0.02), 0, CAL_H - 0.02, 0), P.calRed, "paint");
    for (const dx of [-0.07, 0.07]) C.add(T(new THREE.TorusGeometry(0.022, 0.008, 10, 24), dx, CAL_H + 0.006, 0.006, 0, Math.PI / 2), P.brass, "gloss");
    C.build(blk);
    const E = new Batch(0.24);
    // the wedge easel behind (a solid triangular block) + a base plate
    const wedge = new THREE.Shape(); wedge.moveTo(0, 0); wedge.lineTo(-0.11, 0); wedge.lineTo(0, CAL_H * 0.85); wedge.lineTo(0, 0);
    E.add(T(extrude(wedge, CAL_W * 0.7, 0.008), 0, 0.005, -0.03, 0, -Math.PI / 2), P.calRed, "paint");
    E.add(T(rbox(CAL_W + 0.03, 0.014, 0.16, 0.006), 0, 0.007, -0.04), P.drumDk, "paint");
    E.build(this.cal);
    // the page left underneath (summer again) + the 12 flying pages (the top one = j 0, flies first)
    const base = decal(PG_W, PG_H, pageTex("sun"), 4); base.position.set(0, CAL_H * 0.47, 0.027); blk.add(base);
    for (let j = 11; j >= 0; j--) {
      const o = new THREE.Group(); o.position.set(0, CAL_H - 0.012, 0.028 + (12 - j) * 0.0012); blk.add(o);
      const d = decal(PG_W, PG_H, pageTex(PAGE_ORDER[j]), 5 + (12 - j) / 100); d.position.set(0, CAL_H * 0.47 - (CAL_H - 0.012), 0);
      (d.material as THREE.MeshBasicMaterial).side = THREE.DoubleSide; o.add(d);
      this.pages.push({ o, m: d.material as THREE.MeshBasicMaterial, j });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    this.lab.visible = place === "lab"; this.yard.visible = place === "yard";
    if (place === "lab") {
      const S = scoreboardAt(t), off = new THREE.Color(P.lampOff).multiplyScalar(0.75 + 0.35 * S.show), on = new THREE.Color(P.lampOn).multiplyScalar(1.6);
      for (const L of this.lamps) {
        const v = L.side < 0 ? S.left : S.right, u = cl01(v * 10 - L.i), bump = Math.sin(Math.PI * cl01(v * 10 - L.i) ** 0.7) * (u < 1 ? 1 : 0);
        L.m.color.copy(off).lerp(on, sm(u));
        L.o.scale.setScalar(1 + 0.35 * bump);
        L.glow.scale.setScalar(Math.max(0.001, 0.2 * sm(u) * (1 + 0.4 * bump)));
        (L.glow.material as THREE.SpriteMaterial).opacity = 0.75 * sm(u);
      }
    } else {
      const Cl = calendarAt(t);
      this.cal.visible = Cl.on > 0.01; this.cal.scale.setScalar(Math.max(0.001, Cl.on));
      const D = 0.3, g = Cl.flip / 12;
      for (const p of this.pages) {
        const s0 = (p.j / 11) * (1 - D), u = cl01((g - s0) / D);
        // flip up over the rings (u 0..0.35), then flutter off up + screen-RIGHT, spinning a little, fading out
        const fl = sm(u / 0.35), fly = sm((u - 0.3) / 0.7), sw = Math.sin(u * 9 + p.j) * fly;
        p.o.visible = u < 0.995;
        p.o.rotation.set(2.3 * fl - 0.5 * fly, 0.4 * sw, -0.5 * fly + 0.25 * sw);
        p.o.position.set(0.24 * fly + 0.03 * sw, CAL_H - 0.012 + 0.62 * fly, 0.028 + (12 - p.j) * 0.0012 + 0.1 * fly);
        p.m.opacity = 1 - sm((u - 0.6) / 0.4);
      }
    }
  }
}
