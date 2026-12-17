// OWNER: agent b (interior / props + overlays). The FURNITURE + GAG PROPS of "Mosquito", pure functions of (id, t). The spec (lead):
//   THE YARD (shots 1, 3, 4, local to YARD; loop-safe):
//     THE PICNIC BLANKET (BLANKET_C, BLANKET_W x BLANKET_D): a soft red-and-cream GINGHAM blanket lying flat on the lawn (a few soft folds at
//     its edges, never a hard plane edge).
//     TWO LOW LAWN CHAIRS on it facing the lens (CHAIR_W wide; seat top SEAT_Y; back top CHAIRBACK_Y; FLAT WIDE armrests at ARMREST_Y on SOLID
//     side panels down to the blanket: never sticks, knobs or tubes at hip height): BEAN's (centre CHAIR_B_X, just behind his card plane
//     BEAN_CARD_Z) + PAL's (CHAIR_P_X, behind PAL_CARD_Z): soft striped fabric (chairA / chairB) on a chunky rounded wooden frame (chairFrame).
//     THE TRAY TABLE (DRUM_C, radius DRUM_R, top DRUM_Y): a LOW WIDE FLAT round tray resting across the inner armrests; two lemonade
//     cups on it (plain cups, NO straws, no logos); the melon slices set down on it are cast's.
//     THE PICNIC BASKET: a round wicker basket with a lid on the blanket's front-right corner (clear of every face + label).
//   THE LAB (shot 2, local to LAB):
//     THE CHOICE BOX (BOX_C base centre, BOX_W x BOX_H x BOX_D, front face BOX_FRONT_Z): a friendly ROUNDED mint-and-cream cartoon cabinet with
//     TWO ROUND WINDOWS at head height (PORT_L / PORT_R, radius PORT_RAD: open round portholes with thick cream rims), a soft-lit cream
//     inside; the "CHOICE BOX" lettering on its top band (BOXSIGN_Y: the only text in the lab: big, plain, boxText); inside each window a
//     little flat LAUNDRY LINE high up at LINE_Y with two round pegs.
//     THE SOCKS (socksAt): a pair of FLAT cartoon socks (sockA / sockB, a stripe) on each line: POP on 172-178 (settled before "worn" 178), a
//     little jiggle ON "socks" 187, gone under the poof 219-223.
//     THE SLEEVES (sleevesAt): two FLAT fabric sleeve shapes (sleeveL pink / sleeveR blue, a cuff band; never tube-shaped) SLIDE in along the
//     lines 219-228 (settled before "sleeves" 229), a soft sway; the right one droops a little 290-330 (droopR), the left one squished under
//     the pile (hugL).
//     THE START JAR (POD_C, POD_R): a round glass jar on a SOLID pedestal block (chest height) with a round lid that POPS open (choiceAt.pod
//     147-152) and stays open.
//     THE BIG ROUND BUTTON (BUTTON_C, on the cabinet's left side plate, chest height): a big round red button on a cream plate; it presses in
//     with labAt.press / labAt.swap.
// Rules: nothing pops on one frame; no words but "CHOICE BOX"; nothing in the watermark corner; nothing tube-, hose-, stick-, straw- or pipe-
// shaped anywhere; nothing at belly height that reads as a stick or knob.
// BUILT (agent b): chairs = a SOLID U-shaped wooden base (two wide side boards + a front skirt) under flat slab armrests, a solid backboard
// with a striped fabric panel; the cabinet = an extruded rounded front with two real round holes, a deep cream tub behind each (inside-out
// cylinders), rivet-dotted rims, a raised lettering plaque; the jar = a lathed glass jar with a sprung lid; the button lights on its boop.
import * as THREE from "three";
import {
  SHOTS, YARD, LAB, Place, MQ_PAL, FPS, BLANKET_C, BLANKET_W, BLANKET_D, CHAIR_W, SEAT_Y, CHAIRBACK_Y, ARMREST_Y, CHAIR_B_X, CHAIR_P_X, BEAN_CARD_Z,
  PAL_CARD_Z, DRUM_C, DRUM_R, DRUM_Y, BOX_C, BOX_W, BOX_H, BOX_D, BOX_FRONT_Z, PORT_L, PORT_R, PORT_RAD, LINE_Y, SLEEVE_L, SLEEVE_R, SLEEVE_W,
  SLEEVE_H, BOXSIGN_Y, POD_C, POD_R, BUTTON_C, socksAt, sleevesAt, choiceAt, labAt, spring,
} from "./story";
import { Batch, T, rbox, sph, cylY, lathe, extrude, canvasTex, decal, mesh, pmat, tmat, tint, sm, cl01, TAU } from "./body_mq_kit";

const P = MQ_PAL;
const INK = "#241726";

/** turn a closed surface inside out (flip the winding + the normals): a tub seen from inside */
const insideOut = <G extends THREE.BufferGeometry>(g: G) => {
  const ix = g.index!;
  for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i + 1); ix.setX(i + 1, ix.getX(i + 2)); ix.setX(i + 2, a); }
  const n = g.getAttribute("normal");
  for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
  return g;
};
/** a rounded-rectangle THREE.Shape (x0..x1, y0..y1, corner r) */
const rrShape = (x0: number, y0: number, x1: number, y1: number, r: number) => {
  const s = new THREE.Shape();
  s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  return s;
};

// ================= THE YARD =================
/** red-and-cream gingham: cream base, translucent red bands both ways (darker where they cross), a soft weave */
const ginghamTex = () => {
  const t = canvasTex("mqb_gingham", 512, 512, (g) => {
    g.fillStyle = P.blanketB; g.fillRect(0, 0, 512, 512);
    g.fillStyle = "rgba(232,60,76,0.5)";
    for (let i = 0; i < 8; i += 2) { g.fillRect(i * 64, 0, 64, 512); g.fillRect(0, i * 64, 512, 64); }
    g.globalAlpha = 0.08; g.fillStyle = "#7a2030";
    for (let y = 0; y < 512; y += 4) g.fillRect(0, y, 512, 1);
    for (let x = 0; x < 512; x += 4) g.fillRect(x, 0, 1, 512);
  }, true);
  t.repeat.set(2.1, 1.45);
  return t;
};
/** the blanket: a dense plane with rounded corners, a soft wavy lifted hem and two gentle folds (never a hard box edge) */
const blanketGeo = () => {
  const W = BLANKET_W, D = BLANKET_D, g = new THREE.PlaneGeometry(W, D, 72, 50);
  g.rotateX(-Math.PI / 2);
  const p = g.getAttribute("position"), R = 0.16;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), z = p.getZ(i);
    // round the corners: pull a corner vertex onto the corner arc
    const cx = W / 2 - R, cz = D / 2 - R;
    if (Math.abs(x) > cx && Math.abs(z) > cz) {
      const dx = Math.abs(x) - cx, dz = Math.abs(z) - cz, d = Math.hypot(dx, dz);
      if (d > R) { x = Math.sign(x) * (cx + (dx / d) * R); z = Math.sign(z) * (cz + (dz / d) * R); }
    }
    const e = Math.min(W / 2 - Math.abs(x), D / 2 - Math.abs(z));
    const hem = 0.014 * sm(1 - e / 0.12) * (0.55 + 0.45 * Math.sin(x * 11 + z * 7));
    const fold = 0.01 * Math.exp(-((x - 0.95) ** 2) / 0.004) * sm((z + 0.3) / 0.5) + 0.008 * Math.exp(-((z - 0.62) ** 2) / 0.003) * sm((x + 1.1) / 0.4);
    p.setXYZ(i, x, 0.004 + hem + fold, z);
  }
  g.computeVertexNormals();
  return g;
};
/** soft chair-fabric stripes (vertical) */
const stripeTex = () => canvasTex("mqb_chairStripe", 256, 256, (g) => {
  g.fillStyle = P.chairA; g.fillRect(0, 0, 256, 256);
  g.fillStyle = P.chairB; for (let i = 0; i < 4; i++) g.fillRect(i * 64 + 22, 0, 22, 256);
  g.globalAlpha = 0.12; g.fillStyle = "#103050"; for (let y = 0; y < 256; y += 6) g.fillRect(0, y, 256, 2);
});
/** a low lawn chair: centre x, the card plane z (the back sits just behind it) */
const chair = (B: Batch, F: THREE.Group, cx: number, cz: number) => {
  const w = CHAIR_W, z0 = cz - 0.12, fab = tmat(stripeTex(), 0.22);
  // the backboard: one SOLID rounded wooden board (no uprights), the striped fabric panel on its front
  const bh = CHAIRBACK_Y - SEAT_Y + 0.12;
  B.add(T(rbox(w + 0.1, bh, 0.07, 0.05), cx, SEAT_Y - 0.06 + bh / 2, z0 - 0.07), P.chairFrame, "paint");
  const back = mesh(rbox(w - 0.02, bh - 0.14, 0.03, 0.012), fab); back.position.set(cx, SEAT_Y - 0.02 + (bh - 0.14) / 2, z0 - 0.02); F.add(back);
  // the seat cushion (striped) on a wooden seat board
  B.add(T(rbox(w + 0.02, 0.06, 0.5, 0.025), cx, SEAT_Y - 0.1, z0 + 0.2), P.chairFrame, "paint");
  const seat = mesh(rbox(w - 0.02, 0.07, 0.46, 0.03), fab); seat.position.set(cx, SEAT_Y - 0.035, z0 + 0.2); F.add(seat);
  // the SOLID U-base: a skirt board between the two side boards (down to the blanket), just BEHIND the card plane (the legs stay in front)
  B.add(T(rbox(w + 0.04, SEAT_Y - 0.13, 0.05, 0.02), cx, (SEAT_Y - 0.13) / 2 + 0.005, cz - 0.05), P.chairFrame, "paint");
  for (const s of [-1, 1]) {
    const ax = cx + s * (w / 2 + 0.04);
    // a WIDE solid side board (never a post) with a darker inset on its outer face, a FLAT slab armrest on top
    B.add(T(rbox(0.12, ARMREST_Y - 0.03, 0.5, 0.03), ax, (ARMREST_Y - 0.03) / 2, z0 + 0.19), P.chairFrame, "paint");
    B.add(T(rbox(0.02, ARMREST_Y - 0.2, 0.36, 0.01), ax + s * 0.058, (ARMREST_Y - 0.03) / 2, z0 + 0.19), P.drumDk, "paint");
    B.add(T(rbox(0.135, 0.05, 0.56, 0.022), ax, ARMREST_Y, z0 + 0.2), P.chairFrame, "paint");
  }
};
/** the drum's painted band: two rim stripes + a row of round dots */
const drumTex = () => canvasTex("mqb_drum", 512, 256, (g) => {
  g.fillStyle = P.drum; g.fillRect(0, 0, 512, 256);
  g.fillStyle = P.drumDk; g.fillRect(0, 14, 512, 14); g.fillRect(0, 228, 512, 14);
  g.fillStyle = "#ff8a6a"; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(32 + i * 64, 128, 17, 0, TAU); g.fill(); }
  g.fillStyle = "#fff4ec"; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(64 + i * 64, 128, 7, 0, TAU); g.fill(); }
});
const wickerTex = () => canvasTex("mqb_wicker", 256, 128, (g) => {
  g.fillStyle = P.basket; g.fillRect(0, 0, 256, 128);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) {
    g.fillStyle = (r + c) % 2 ? P.basketDk : "#e8b878";
    g.beginPath(); g.ellipse(c * 16 + 8 + (r % 2) * 8, r * 16 + 8, 7, 5, 0, 0, TAU); g.fill();
  }
});
const yard = (g: THREE.Group) => {
  const B = new Batch(0.24), F = new THREE.Group(); g.add(F);
  const bl = mesh(blanketGeo(), tmat(ginghamTex(), 0.2), false);
  bl.position.set(BLANKET_C[0], 0, BLANKET_C[2]); g.add(bl);
  chair(B, F, CHAIR_B_X, BEAN_CARD_Z); chair(B, F, CHAIR_P_X, PAL_CARD_Z);
  // THE TRAY TABLE: a LOW, WIDE, FLAT round wooden tray (DRUM_R) resting across the two inner armrests (its underside just on the armrest
  // slabs): wider than tall, nothing under it (no drum, no post, no tube at hip height); a cream painted top with a ring of coral dots
  const [dx, , dz] = DRUM_C, R = DRUM_R;
  B.add(lathe([[0, -0.05], [R - 0.03, -0.05], [R - 0.004, -0.04], [R + 0.012, -0.012], [R + 0.014, 0.014], [R - 0.004, 0.018], [R - 0.016, 0.004], [0, 0.0]], 56).translate(dx, DRUM_Y, dz), P.drumDk, "paint");
  B.add(cylY(R - 0.014, 0.004, dx, DRUM_Y + 0.001, dz, 56), P.drum, "matte");
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; B.add(cylY(0.022, 0.003, dx + Math.cos(a) * (R - 0.06), DRUM_Y + 0.004, dz + Math.sin(a) * (R - 0.06), 18), "#ff8a6a", "matte"); }
  // two lemonade cups at the BACK of the top (no straws, no logos), a lemonade disc inside each
  for (const ox of [-0.1, 0.1]) {
    const cx = dx + ox, cz = dz - 0.1;
    B.add(lathe([[0, 0], [0.026, 0], [0.028, 0.004], [0.034, 0.085], [0.031, 0.086], [0.026, 0.01], [0, 0.01]], 28).translate(cx, DRUM_Y, cz), P.cup, "gloss");
    B.add(cylY(0.03, 0.004, cx, DRUM_Y + 0.07, cz, 24), P.lemonade, "soft");
  }
  // THE PICNIC BASKET (front-right corner of the blanket): a wicker tub, a domed lid, a gingham napkin corner
  const bx = BLANKET_C[0] + 1.0, bz = BLANKET_C[2] + 0.55;
  const tub = mesh(lathe([[0, 0], [0.15, 0], [0.18, 0.04], [0.19, 0.17], [0.195, 0.18], [0, 0.18]], 36), tmat(wickerTex(), 0.2)); tub.position.set(bx, 0, bz); F.add(tub);
  B.add(T(sph(0.2, 0, 0, 0, 1, 0.38, 1, 28), bx, 0.18, bz), P.basketDk, "paint");
  B.add(T(rbox(0.16, 0.012, 0.16, 0.005), bx + 0.1, 0.165, bz + 0.12, 0, 0.6, 0.15), P.blanket, "soft");
  B.build(g);
};

// ================= THE LAB =================
const boxTextTex = () => canvasTex("mqb_boxText", 1024, 192, (g) => {
  g.fillStyle = P.boxTrim; g.beginPath(); g.roundRect(6, 6, 1012, 180, 70); g.fill();
  g.lineWidth = 10; g.strokeStyle = P.boxDk; g.beginPath(); g.roundRect(18, 18, 988, 156, 60); g.stroke();
  g.font = "900 118px 'Inter Display', 'Inter', 'DejaVu Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = P.boxText;
  g.fillText("CHOICE BOX", 512, 102, 900);
});
/** a flat cartoon sock hanging toe-out from its top (origin = the top centre; w x h card) */
const sockTex = (k: "A" | "B") => canvasTex("mqb_sock" + k, 256, 320, (g) => {
  const base = k === "A" ? "#d9d2ee" : P.sockB;
  g.lineJoin = "round"; g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = base;
  g.beginPath(); g.moveTo(70, 16); g.lineTo(178, 16); g.lineTo(178, 196); g.quadraticCurveTo(182, 300, 96, 300); g.lineTo(52, 300);
  g.quadraticCurveTo(14, 298, 16, 262); g.quadraticCurveTo(20, 226, 62, 214); g.lineTo(70, 200); g.closePath(); g.fill(); g.stroke();
  g.save(); g.clip();
  g.fillStyle = P.sockStripe2; g.fillRect(60, 40, 130, 20); g.fillRect(60, 76, 130, 20);
  g.fillStyle = k === "A" ? "#b8aed8" : "#f0a060"; g.beginPath(); g.ellipse(40, 268, 34, 30, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(170, 260, 30, 46, 0, 0, TAU); g.fill();
  g.restore();
  g.lineWidth = 12; g.beginPath(); g.moveTo(70, 16); g.lineTo(178, 16); g.lineTo(178, 196); g.quadraticCurveTo(182, 300, 96, 300); g.lineTo(52, 300);
  g.quadraticCurveTo(14, 298, 16, 262); g.quadraticCurveTo(20, 226, 62, 214); g.lineTo(70, 200); g.closePath(); g.stroke();
});
/** a FLAT worn SLEEVE hung by its wide SHOULDER end: a long tapered fabric silhouette hanging diagonally down to a narrow end with a cream
 *  CUFF band (no waistband, no legs: never pants, never a tube) */
const sleeveTex = (key: string, col: string, dk: string) => canvasTex("mqb_sleeve" + key, 320, 300, (g) => {
  g.lineJoin = "round"; g.lineCap = "round";
  const path = () => { g.beginPath(); g.moveTo(22, 30); g.quadraticCurveTo(110, -2, 200, 20); g.quadraticCurveTo(262, 110, 294, 214); g.lineTo(236, 252); g.quadraticCurveTo(118, 170, 22, 30); g.closePath(); };
  path(); g.fillStyle = col; g.fill();
  g.save(); path(); g.clip();
  g.fillStyle = dk; g.globalAlpha = 0.3;
  g.beginPath(); g.moveTo(22, 30); g.quadraticCurveTo(118, 170, 236, 252); g.lineTo(256, 238); g.quadraticCurveTo(140, 150, 60, 30); g.closePath(); g.fill();
  g.globalAlpha = 0.5; g.strokeStyle = dk; g.lineWidth = 6;
  g.beginPath(); g.moveTo(120, 60); g.quadraticCurveTo(170, 110, 200, 150); g.stroke();
  g.beginPath(); g.moveTo(170, 50); g.quadraticCurveTo(215, 100, 238, 140); g.stroke();
  g.globalAlpha = 1;
  // the cream CUFF band across the narrow end
  g.fillStyle = "#fff4ec"; g.beginPath(); g.moveTo(272, 168); g.lineTo(294, 214); g.lineTo(236, 252); g.lineTo(198, 214); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(272, 168); g.quadraticCurveTo(232, 188, 198, 214); g.stroke();
  g.restore();
  path(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
});
/** the sleeve card size (a little larger than the contract's fabric box, its TOP pegged on the line) */
const SLW = SLEEVE_W * 1.32, SLH = Math.max(SLEEVE_H * 1.35, LINE_Y - 0.005 - (SLEEVE_L[1] - SLEEVE_H * 0.55));
const SOCK_W = 0.22, SOCK_H = 0.29, PEG_DX = 0.13;

class Lab {
  root = new THREE.Group();
  private socks: { o: THREE.Group; m: THREE.MeshBasicMaterial; side: number; i: number }[] = [];
  private sleeves: { o: THREE.Group; m: THREE.MeshBasicMaterial }[] = [];
  private lid = new THREE.Group();
  private button = new THREE.Group();
  private btnMat = new THREE.MeshPhongMaterial({ color: P.button, emissive: new THREE.Color(P.button), emissiveIntensity: 0.25, shininess: 90, specular: new THREE.Color(0.6, 0.6, 0.6) });
  constructor() {
    const g = this.root, B = new Batch(0.24), [bx, , bz] = BOX_C, W = BOX_W, H = BOX_H, D = BOX_D;
    const zBack = bz - D / 2, PT = 0.1; // the front panel thickness
    // ---- the cabinet shell: plinth, sides, back, a lipped top (the front is the holed panel below) ----
    B.add(T(rbox(W + 0.12, 0.13, D + 0.12, 0.05), bx, 0.065, bz), P.boxDk, "paint");
    for (const s of [-1, 1]) B.add(T(rbox(0.12, H - 0.1, D - 0.02, 0.05), bx + s * (W / 2 - 0.06), 0.1 + (H - 0.1) / 2, bz - 0.01), P.box, "paint");
    B.add(T(rbox(W - 0.04, H - 0.1, 0.08, 0.03), bx, 0.1 + (H - 0.1) / 2, zBack + 0.04), P.box, "paint");
    B.add(T(rbox(W + 0.1, 0.12, D + 0.1, 0.05), bx, H, bz), P.boxDk, "paint");
    B.add(T(rbox(W + 0.02, 0.035, 0.03, 0.012), bx, H - 0.075, BOX_FRONT_Z + 0.04), P.boxTrim, "paint");
    // round feet pads (flat discs) under the plinth corners
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(cylY(0.07, 0.02, bx + sx * (W / 2 - 0.08), 0.01, bz + sz * (D / 2 - 0.08), 20), P.boxDk, "paint");
    // ---- THE FRONT: one rounded panel with two REAL round holes ----
    const sh = rrShape(-W / 2, 0.13, W / 2, H - 0.06, 0.12);
    for (const p of [PORT_L, PORT_R]) { const h = new THREE.Path(); h.absarc(p[0] - bx, p[1], PORT_RAD, 0, TAU, true); sh.holes.push(h); }
    B.add(extrude(sh, PT, 0.025).translate(bx, 0, BOX_FRONT_Z - PT / 2), P.box, "paint");
    // a cream belt + a row of round dots on the lower front (decor, no text)
    B.add(T(rbox(W - 0.1, 0.06, 0.02, 0.02), bx, 0.78, BOX_FRONT_Z + 0.005), P.boxTrim, "paint");
    for (let i = 0; i < 7; i++) B.add(sph(0.032, bx + (i - 3) * 0.28, 0.45, BOX_FRONT_Z + 0.004, 1, 1, 0.4, 16), i % 2 ? P.boxTrim : P.boxDk, "gloss");
    // ---- the two deep cream tubs behind the holes (seen from inside) + their lit backs ----
    const tubZ0 = BOX_FRONT_Z - PT + 0.005, tubZ1 = zBack + 0.1, tubD = tubZ0 - tubZ1;
    for (const p of [PORT_L, PORT_R]) {
      const tg = insideOut(new THREE.CylinderGeometry(PORT_RAD + 0.004, PORT_RAD + 0.004, tubD, 56, 4, true));
      tg.rotateX(Math.PI / 2); tg.translate(p[0], p[1], tubZ1 + tubD / 2);
      // a soft depth gradient: lighter at the back, a touch warmer/darker at the mouth
      tint(tg, P.boxInside);
      const c = tg.getAttribute("color"), q = tg.getAttribute("position"), a = new THREE.Color("#f2dcb8"), b = new THREE.Color(P.boxInside), tmp = new THREE.Color();
      for (let i = 0; i < q.count; i++) { const u = cl01((q.getZ(i) - tubZ1) / tubD); tmp.copy(b).lerp(a, u * 0.8); c.setXYZ(i, tmp.r, tmp.g, tmp.b); }
      const tm = new THREE.Mesh(tg, pmat("matte", 0.42)); tm.receiveShadow = true; tm.frustumCulled = false; g.add(tm);
      B.add(T(new THREE.CircleGeometry(PORT_RAD + 0.01, 56), p[0], p[1], tubZ1), "#fffbf0", "matte");
    }
    // the thick cream rims + little round rivets
    for (const p of [PORT_L, PORT_R]) {
      B.add(T(new THREE.TorusGeometry(PORT_RAD + 0.01, 0.055, 14, 72), p[0], p[1], BOX_FRONT_Z + 0.012), P.boxTrim, "gloss");
      for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.31; B.add(sph(0.018, p[0] + Math.cos(a) * (PORT_RAD + 0.1), p[1] + Math.sin(a) * (PORT_RAD + 0.1), BOX_FRONT_Z + 0.008, 1, 1, 0.6, 12), P.boxDk, "gloss"); }
    }
    // ---- the laundry lines (flat strips high up inside each tub) + two yellow pegs each ----
    const lineZ = SLEEVE_L[2] + 0.012;
    for (const p of [PORT_L, PORT_R]) {
      const hw = Math.sqrt(Math.max(0, PORT_RAD * PORT_RAD - (LINE_Y - p[1]) ** 2));
      B.add(T(rbox(hw * 2 + 0.02, 0.012, 0.012, 0.005), p[0], LINE_Y, lineZ), P.line, "paint");
      for (const dx of [-PEG_DX, PEG_DX]) B.add(T(rbox(0.028, 0.06, 0.022, 0.01), p[0] + dx, LINE_Y - 0.012, lineZ + 0.01), P.peg, "gloss");
    }
    // ---- the lettering plaque on the top band ----
    B.add(T(rbox(1.46, 0.3, 0.04, 0.04), bx, BOXSIGN_Y, BOX_FRONT_Z + 0.045), P.boxDk, "paint");
    // ---- THE START JAR's SOLID pedestal block (cream top + base plates) ----
    const pedH = POD_C[1] - POD_R - 0.02;
    B.add(T(rbox(0.36, 0.06, 0.36, 0.025), POD_C[0], 0.03, POD_C[2]), P.boxTrim, "paint");
    B.add(T(rbox(0.3, pedH - 0.1, 0.3, 0.04), POD_C[0], 0.06 + (pedH - 0.1) / 2, POD_C[2]), P.boxDk, "paint");
    B.add(T(rbox(0.38, 0.06, 0.38, 0.025), POD_C[0], pedH - 0.03, POD_C[2]), P.boxTrim, "paint");
    // ---- THE BIG ROUND BUTTON's cream plate (on the cabinet's left side) ----
    B.add(T(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 40), BUTTON_C[0], BUTTON_C[1], BUTTON_C[2] - 0.005, Math.PI / 2), P.boxTrim, "paint");
    B.add(T(new THREE.TorusGeometry(0.1, 0.016, 10, 40), BUTTON_C[0], BUTTON_C[1], BUTTON_C[2] + 0.012), P.buttonDk, "gloss");
    B.build(g);
    const sign = decal(1.36, 0.255, boxTextTex()); sign.position.set(bx, BOXSIGN_Y, BOX_FRONT_Z + 0.067); g.add(sign);
    // ---- THE SOCKS (a pair per line: each hangs from its peg, origin = its top) ----
    [PORT_L, PORT_R].forEach((p, side) => [-1, 1].forEach((s, i) => {
      const o = new THREE.Group(); o.position.set(p[0] + s * PEG_DX, LINE_Y - 0.01, lineZ + 0.004); g.add(o);
      const d = decal(SOCK_W, SOCK_H, sockTex(i === side ? "A" : "B"), 4); d.position.set(0, -SOCK_H / 2, 0); d.scale.x = -s; (d.material as THREE.MeshBasicMaterial).side = THREE.DoubleSide; o.add(d);
      this.socks.push({ o, m: d.material as THREE.MeshBasicMaterial, side, i });
    }));
    // ---- THE SLEEVES (one per line, pegged at its top; origin = its top centre) ----
    ([[SLEEVE_L, P.sleeveL, "L", "#e88aa0"], [SLEEVE_R, P.sleeveR, "R", "#7aa0d8"]] as [number[], string, string, string][]).forEach(([v, c, k, dk]) => {
      const o = new THREE.Group(); o.position.set(v[0], LINE_Y - 0.008, lineZ + 0.002); g.add(o);
      const d = decal(SLW, SLH, sleeveTex(k, c, dk), 4); d.position.set(0, -SLH / 2, 0); o.add(d);
      this.sleeves.push({ o, m: d.material as THREE.MeshBasicMaterial });
    });
    // ---- THE START JAR: a lathed glass jar, a cream neck band, a coral lid hinged at the back ----
    const jarG = lathe([[0, -POD_R], [POD_R * 0.78, -POD_R], [POD_R * 0.98, -POD_R * 0.55], [POD_R, -POD_R * 0.05], [POD_R * 0.92, POD_R * 0.5], [POD_R * 0.7, POD_R * 0.8], [POD_R * 0.66, POD_R * 0.95], [POD_R * 0.7, POD_R]], 40);
    const jar = mesh(jarG, new THREE.MeshPhongMaterial({ color: P.jar, transparent: true, opacity: 0.28, shininess: 110, specular: new THREE.Color(0.9, 0.9, 0.9), depthWrite: false, side: THREE.DoubleSide }), false);
    jar.position.set(...POD_C); jar.renderOrder = 6; g.add(jar);
    const hl = decal(0.05, 0.13, canvasTex("mqb_jarHi", 64, 160, (c) => { c.fillStyle = "rgba(255,255,255,0.85)"; c.beginPath(); c.ellipse(32, 80, 14, 64, 0, 0, TAU); c.fill(); }), 7);
    hl.position.set(POD_C[0] - POD_R * 0.55, POD_C[1] + 0.01, POD_C[2] + POD_R * 0.82); hl.rotation.z = 0.25; g.add(hl);
    const band = mesh(tint(new THREE.TorusGeometry(POD_R * 0.69, 0.014, 10, 36).rotateX(Math.PI / 2), P.boxTrim), pmat("gloss", 0.3));
    band.position.set(POD_C[0], POD_C[1] + POD_R * 0.9, POD_C[2]); g.add(band);
    this.lid.position.set(POD_C[0], POD_C[1] + POD_R + 0.004, POD_C[2] - POD_R * 0.72); g.add(this.lid);
    const lidG = lathe([[0, 0], [POD_R * 0.78, 0], [POD_R * 0.8, 0.02], [POD_R * 0.7, 0.04], [POD_R * 0.35, 0.055], [0, 0.058]], 36).translate(0, 0, POD_R * 0.72);
    this.lid.add(mesh(tint(lidG, P.jarLid), pmat("gloss", 0.3)));
    this.lid.add(mesh(tint(new THREE.CylinderGeometry(POD_R * 0.62, POD_R * 0.62, 0.006, 32).translate(0, -0.002, POD_R * 0.72), P.buttonDk), pmat("paint", 0.3)));
    // ---- THE BIG ROUND BUTTON (a red dome; presses +x into the side, lights on its boop) ----
    this.button.position.set(BUTTON_C[0], BUTTON_C[1], BUTTON_C[2] + 0.012); g.add(this.button);
    const dome = mesh(new THREE.SphereGeometry(0.09, 32, 16, 0, TAU, 0, Math.PI / 2), this.btnMat); dome.rotation.x = Math.PI / 2; dome.scale.set(1, 0.55, 1); this.button.add(dome);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(t: number) {
    const f = t * FPS, S = socksAt(t), L = sleevesAt(t), Ch = choiceAt(t), Lb = labAt(t);
    // the socks: pop about the peg (S.on overshoots 1.08), a jiggle ON "socks" 187, a soft sway; gone under the poof (on -> 0 by 223)
    this.socks.forEach(({ o, side, i }) => {
      const k = S.on;
      o.visible = k > 0.01; o.scale.setScalar(Math.max(0.001, k));
      o.rotation.z = (i ? -1 : 1) * (0.05 * Math.sin(t * 2.4 + side * 1.3 + i) + 0.22 * S.wiggle * Math.sin((f - 187) * 1.4 + i * 1.9));
    });
    // the sleeves: SLIDE in along the line from the window's outer edge 219-228 (settled 228), a soft sway; droop / squish
    this.sleeves.forEach(({ o, m }, i) => {
      const home = i ? SLEEVE_R : SLEEVE_L, k = L.on, kin = Math.min(1, k);
      o.visible = k > 0.01;
      o.position.x = home[0] + (i ? 1 : -1) * (0.42 * (1 - kin) - 0.6 * Math.max(0, k - 1));
      m.opacity = cl01(kin * 2.5);
      o.rotation.z = 0.035 * Math.sin(L.sway * 2.2 + i * 1.7) * (1 - 0.6 * (i ? L.droopR : L.hugL)) - (i ? 0.12 * L.droopR : 0);
      o.scale.set(i ? 1 - 0.05 * L.droopR : 1 + 0.06 * L.hugL, i ? 1 + 0.06 * L.droopR : 1 - 0.14 * L.hugL, 1);
    });
    // the jar lid: a sprung pop open 147+ (stays open)
    const lp = f < 147 ? 0 : Math.min(1.15, spring(f, 147, 0.5, 3.2));
    this.lid.rotation.x = -1.05 * lp * (Ch.pod > 0 || f >= 147 ? 1 : 0);
    // the button: presses in + lights up on its boop
    const pr = Math.max(Lb.press, Lb.swap);
    this.button.position.z = BUTTON_C[2] + 0.012 - 0.03 * pr;
    this.btnMat.emissiveIntensity = 0.25 + 0.9 * Lb.boop + 0.25 * pr;
  }
}

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { yard: new THREE.Group(), lab: new THREE.Group() };
  private lab = new Lab();
  constructor() {
    const y = this.groups.yard, l = this.groups.lab;
    this.root.add(y, l); y.position.set(...YARD); l.position.set(...LAB);
    yard(y); l.add(this.lab.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "lab") this.lab.update(t);
  }
}
