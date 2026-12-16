// OWNER: agent b (interior / props + overlays). The FURNITURE of "Brainwash", pure functions of (id, t). The spec (lead):
//   THE BEDROOM (shots 1, 4, 5, local to BEDROOM; loop-safe: still):
//     THE BED (BED_X0 (the headboard end, screen-left) .. BED_X1 along x, BED_Z0..BED_Z1 in z; mattress top MATTRESS_Y, headboard top
//     HEADBOARD_Y): a cosy honey-wood bed (bedWood / bedWoodDk) with a rounded padded headboard, a plump mattress side (mattress), the QUILT's
//     overhang down the front + the foot (quilt / quiltB / quiltC patchwork, quiltEdge piping: it must MATCH the quilt drawn in BEAN's card
//     (agent c) where they meet: the card plane BEAN_CARD_Z), a short footboard (low: never hides the trash pile on the quilt at TRASH_C).
//     THE NIGHTSTAND (NIGHTSTAND_C, NIGHTSTAND_W, top NIGHTSTAND_TOP: a sage two-drawer stand with round knobs flush to its face: no
//     protruding handles); THE ALARM CLOCK on it is body's. A round rug (rugBd) in front of the bed. No brands, no text.
//     THE BED TABLE (shot 5 only: BEDTABLE_C its top centre, BEDTABLE_W x BEDTABLE_D): a little honey-wood breakfast table standing on the
//     quilt over BEAN's lap: a rounded top with a raised lip + a SOLID front APRON panel down to the quilt (a little box-table: NO legs,
//     nothing stick-shaped at his belly, seen from the front it reads as one solid block), a
//     small plate with a round pastry on it (the mug is cast's in his hands, then on the table at MUG_REST from followAt.mug 0). It POOFS
//     away 762-770 (followAt.table: scale 1 -> 0 about its centre under fx's poof cloud).
//   THE BATH (shot 2, local to BATH):
//     THE TUB (TUB_C, TUB_R, rim TUB_H): ROUND, WIDE, CLAWLESS (a solid round base, no feet), a fat rolled white rim (tub / tubDk / tubRim);
//     THE FOAM (FOAM_Y: Brainy's chest): a puffy cloud of round foam bubbles filling the tub to the brim + a few spilling over the rim; THE
//     FAUCET HEAD (FAUCET_C: a SHORT ROUND chrome head sitting ON the rim (a dome + a round nozzle), no spout pipe, no hose); THE DUCK toy on
//     the rim (DUCK_C: a generic yellow rubber duck, cute dot eyes, no text); a fluffy bath mat. Shot 2 has cuts both sides: t-based motion ok.
// Rules: nothing pops (but the bed table's poof); no words; nothing in the watermark corner; nothing tube-, hose- or pipe-shaped anywhere.
// BUILT (agent b): rounded extrusions / lathes / spheres merged per material (body_bw_kit Batch) + painted canvas maps (the quilt's stitched
//   honey patchwork, the rug). THE QUILT overhang = honey `quilt` with soft `quiltDk` diamond stitching, a `quiltB` pink piping band along the
//   hem and little `quiltC` / `quiltB` patches (cast: match these where his card's duvet meets it). Its top sits AT QUILT_Y (never above, so
//   his fists drawn on his card stay on top). THE FOAM = a collar of round puffs hugging Brainy's chest (tops ~FOAM_Y..+0.05, so the foam
//   hides everything below the chest from the story cameras) + puffs round the rim + a few spilling over; the open WATER between them is
//   body's (the junk bobs there). Foam breathes gently (t-based, shot 2 only).
import * as THREE from "three";
import {
  SHOTS, BEDROOM, BATH, CELLS, Place, BW_PAL, BED_X0, BED_X1, BED_Z0, BED_Z1, MATTRESS_Y, HEADBOARD_Y, NIGHTSTAND_C, NIGHTSTAND_W, NIGHTSTAND_TOP,
  BEDTABLE_C, BEDTABLE_W, BEDTABLE_D, TUB_C, TUB_R, TUB_H, FOAM_Y, FAUCET_C, DUCK_C, QUILT_EDGE_X, QUILT_Y, BRAINY_TUB, followAt,
} from "./story";
import { Batch, T, rbox, cylY, sph, ringY, lathe, extrude, mesh, tmat, canvasTex, hsh, TAU } from "./body_bw_kit";

const P = BW_PAL;

// ---------------- painted maps ----------------
/** the honey patchwork quilt: stitched diamonds, a few patches (repeat tile 0.5 m) */
const quiltTex = () => canvasTex("bw_quilt", 512, 512, (g) => {
  g.fillStyle = P.quilt; g.fillRect(0, 0, 512, 512);
  const pc = [[0, 0, P.quiltB], [2, 1, P.quiltC], [1, 3, P.quiltC], [3, 2, P.quiltB]] as const;
  for (const [i, j, c] of pc) {
    g.fillStyle = c; g.globalAlpha = 0.55; g.beginPath(); g.roundRect(i * 128 + 18, j * 128 + 18, 92, 92, 18); g.fill(); g.globalAlpha = 1;
    g.setLineDash([10, 8]); g.strokeStyle = P.quiltEdge; g.lineWidth = 4; g.beginPath(); g.roundRect(i * 128 + 26, j * 128 + 26, 76, 76, 12); g.stroke(); g.setLineDash([]);
  }
  g.strokeStyle = P.quiltDk; g.globalAlpha = 0.55; g.lineWidth = 4; g.setLineDash([14, 10]);
  for (let k = -4; k <= 4; k++) {
    g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128 + 512, 512); g.stroke();
    g.beginPath(); g.moveTo(k * 128 + 512, 0); g.lineTo(k * 128, 512); g.stroke();
  }
  g.setLineDash([]); g.globalAlpha = 1;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = i * 128 + 64, y = j * 128, gr = g.createRadialGradient(x, y, 0, x, y, 60); gr.addColorStop(0, "rgba(255,255,240,0.28)"); gr.addColorStop(1, "rgba(255,255,240,0)");
    g.fillStyle = gr; g.fillRect(x - 64, y - 64, 128, 128);
  }
}, true);
/** the drape: the patchwork with a pink piping hem band along the BOTTOM */
const drapeTex = () => canvasTex("bw_drape", 1024, 256, (g) => {
  const q = quiltTex().image as HTMLCanvasElement;
  for (let x = 0; x < 1024; x += 256) { g.drawImage(q, 0, 0, 512, 256, x, 0, 256, 128); g.drawImage(q, 0, 256, 512, 256, x, 128, 256, 128); }
  g.fillStyle = P.quiltB; g.fillRect(0, 206, 1024, 34);
  g.fillStyle = P.quiltEdge; g.fillRect(0, 200, 1024, 8); g.fillRect(0, 240, 1024, 16);
  g.strokeStyle = P.quiltEdge; g.lineWidth = 3; g.setLineDash([12, 9]); g.beginPath(); g.moveTo(0, 223); g.lineTo(1024, 223); g.stroke();
}, true);
const rugTex = () => canvasTex("bw_rug", 512, 512, (g) => {
  g.fillStyle = P.rugBd; g.beginPath(); g.arc(256, 256, 254, 0, TAU); g.fill();
  const rings = ["#fff4e4", P.rugBd, "#a8dcea", P.rugBd, "#fff4e4"];
  rings.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 12; g.beginPath(); g.arc(256, 256, 236 - i * 44, 0, TAU); g.stroke(); });
  g.fillStyle = "#fff4c8";
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; g.beginPath(); g.arc(256 + Math.cos(a) * 214, 256 + Math.sin(a) * 214, 7, 0, TAU); g.fill(); }
  g.beginPath(); g.arc(256, 256, 40, 0, TAU); g.fill();
});
const tiledTex = (t: THREE.Texture, rx: number, ry: number) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); return c; };

/** a round-topped board standing in the zy plane: width w along z, height h, thickness d along x (base at y 0) */
const roundBoard = (w: number, h: number, d: number, b = 0.015) => {
  const s = new THREE.Shape(), k = Math.min(w / 2, h * 0.45);
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - k); s.quadraticCurveTo(w / 2, h, 0, h); s.quadraticCurveTo(-w / 2, h, -w / 2, h - k); s.closePath();
  const g = extrude(s, d, b); g.rotateY(Math.PI / 2); return g;
};

// ---------------- THE BEDROOM ----------------
const bedroom = (r: THREE.Group) => {
  const B = new Batch(0.24);
  const bx = (BED_X0 + BED_X1) / 2, bl = BED_X1 - BED_X0, bz = (BED_Z0 + BED_Z1) / 2, bd = BED_Z1 - BED_Z0;
  // the base: a dark plinth (solid, no feet) + the honey frame + the mattress side
  B.add(T(rbox(bl - 0.04, 0.08, bd - 0.06, 0.02), bx, 0.04, bz), P.bedWoodDk);
  B.add(T(rbox(bl + 0.04, 0.27, bd + 0.03, 0.05), bx, 0.08 + 0.135, bz), P.bedWood);
  B.add(T(rbox(bl + 0.06, 0.035, bd + 0.05, 0.015), bx, 0.35, bz), P.bedWoodDk);
  B.add(T(rbox(bl - 0.02, 0.16, bd - 0.02, 0.06, 4), bx, MATTRESS_Y - 0.08, bz), P.mattress, "soft");
  // THE HEADBOARD: a rounded honey frame + a padded pink cushion with round buttons
  const hbx = BED_X0 - 0.05, hw = bd + 0.12;
  B.add(T(roundBoard(hw, HEADBOARD_Y, 0.08, 0.02), hbx, 0, bz), P.bedWood);
  B.add(T(roundBoard(hw - 0.14, HEADBOARD_Y - 0.5, 0.06, 0.03), hbx + 0.05, 0.42, bz), P.curtain, "soft");
  for (const dz of [-0.3, 0, 0.3]) B.add(sph(0.022, hbx + 0.085, 0.42 + (HEADBOARD_Y - 0.5) * 0.5, bz + dz, 0.5, 1, 1, 12), P.curtainDk, "soft");
  // the low FOOTBOARD (top below the quilt top: never hides the trash pile)
  B.add(T(roundBoard(bd + 0.08, 0.6, 0.07, 0.02), BED_X1 + 0.075, 0, bz), P.bedWood);
  B.add(T(roundBoard(bd - 0.12, 0.3, 0.02, 0.008), BED_X1 + 0.115, 0.16, bz), P.bedWoodDk);
  // THE NIGHTSTAND: sage, two drawers with FLUSH round knobs, a top slab, a solid plinth
  const [nx, , nz] = NIGHTSTAND_C, nw = NIGHTSTAND_W, nd = nw * 0.8, nt = NIGHTSTAND_TOP;
  B.add(T(rbox(nw - 0.04, 0.05, nd - 0.06, 0.015), nx, 0.025, nz), P.standDk);
  B.add(T(rbox(nw - 0.02, nt - 0.09, nd - 0.02, 0.03), nx, 0.04 + (nt - 0.09) / 2, nz), P.stand);
  B.add(T(rbox(nw + 0.03, 0.05, nd + 0.03, 0.02), nx, nt - 0.025, nz), P.standDk);
  for (const yy of [0.17, 0.36]) {
    B.add(T(rbox(nw - 0.1, 0.15, 0.02, 0.012), nx, yy, nz + nd / 2), P.stand, "soft");
    B.add(sph(0.025, nx, yy, nz + nd / 2 + 0.008, 1, 1, 0.35, 14), P.bell, "gloss");
  }
  B.build(r);
  // THE QUILT overhang (far part, from his card's duvet edge to the foot): a puffy honey patchwork slab + the front + foot drapes
  const qx0 = QUILT_EDGE_X - 0.02, qx1 = BED_X1 + 0.03, qw = qx1 - qx0, qz0 = BED_Z0 + 0.02, qz1 = BED_Z1 + 0.06, qd = qz1 - qz0;
  const qt = tiledTex(quiltTex(), qw / 0.5, qd / 0.5);
  const slab = mesh(rbox(qw, 0.16, qd, 0.07, 4), tmat(qt, 0.26)); slab.position.set((qx0 + qx1) / 2, QUILT_Y - 0.08, (qz0 + qz1) / 2); r.add(slab);
  const drF = tiledTex(drapeTex(), qw / 1.6, 1);
  const front = mesh(rbox(qw - 0.02, 0.3, 0.07, 0.03, 3), tmat(drF, 0.26));
  front.position.set((qx0 + qx1) / 2, QUILT_Y - 0.2, qz1 - 0.01); front.rotation.x = 0.06; r.add(front);
  const drS = tiledTex(drapeTex(), qd / 1.6, 1);
  const foot = mesh(rbox(qd - 0.03, 0.3, 0.06, 0.03, 3), tmat(drS, 0.26));
  foot.rotation.y = Math.PI / 2; foot.position.set(qx1 - 0.005, QUILT_Y - 0.2, (qz0 + qz1) / 2); r.add(foot);
  // the round rug
  const rug = mesh(new THREE.CircleGeometry(0.85, 64), tmat(rugTex(), 0.22), false);
  rug.rotation.x = -Math.PI / 2; rug.position.set(-0.2, 0.004, 0.75); rug.scale.set(1.25, 0.9, 1); r.add(rug);
};

/** THE BED TABLE (a box-table: top + lip, a SOLID front apron + solid side panels down to the quilt; NO legs) + a plate with a round bun */
const bedTable = (r: THREE.Group) => {
  const outer = new THREE.Group(), inner = new THREE.Group();
  const yC = -0.09; // the table's volumetric centre below its top (the poof scales about it)
  outer.position.set(BEDTABLE_C[0], BEDTABLE_C[1] + yC, BEDTABLE_C[2]); inner.position.set(0, -yC, 0); outer.add(inner); r.add(outer);
  const B = new Batch(0.36), W = BEDTABLE_W, D = BEDTABLE_D, drop = BEDTABLE_C[1] - QUILT_Y + 0.03;
  B.add(T(rbox(W, 0.045, D, 0.018), 0, -0.0225, 0), P.table);
  // the raised lip round the top
  B.add(T(rbox(W, 0.03, 0.025, 0.01), 0, 0.012, D / 2 - 0.0125), P.tableDk);
  B.add(T(rbox(W, 0.03, 0.025, 0.01), 0, 0.012, -D / 2 + 0.0125), P.tableDk);
  B.add(T(rbox(0.025, 0.03, D, 0.01), W / 2 - 0.0125, 0.012, 0), P.tableDk);
  B.add(T(rbox(0.025, 0.03, D, 0.01), -W / 2 + 0.0125, 0.012, 0), P.tableDk);
  // the solid front apron + side panels (to the quilt), a soft inset panel on the apron
  B.add(T(rbox(W - 0.03, drop, 0.035, 0.014), 0, -drop / 2, D / 2 - 0.03), P.table);
  B.add(T(rbox(0.035, drop, D - 0.05, 0.014), W / 2 - 0.03, -drop / 2, 0), P.table);
  B.add(T(rbox(0.035, drop, D - 0.05, 0.014), -W / 2 + 0.03, -drop / 2, 0), P.table);
  B.add(T(rbox(W - 0.14, drop - 0.08, 0.012, 0.02), 0, -drop / 2 - 0.005, D / 2 - 0.008), P.tableDk, "soft");
  // the plate + a round iced bun (screen-right of the mug rest)
  const px = 0.16, pz = 0.01;
  B.add(cylY(0.085, 0.014, px, 0.008, pz, 36, 0.095), P.dayPlate, "gloss");
  B.add(ringY(0.082, 0.008, px, 0.016, pz, 40, 8), P.capDot, "gloss");
  B.add(sph(0.055, px, 0.05, pz, 1, 0.62, 1, 24), "#e8a850", "soft");
  B.add(sph(0.04, px, 0.072, pz, 1, 0.36, 1, 20), "#fff4ec", "soft");
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; B.add(sph(0.006, px + Math.cos(a) * 0.024, 0.083, pz + Math.sin(a) * 0.024, 1, 0.6, 1, 8), [P.quiltB, P.quiltC, P.quilt][i % 3], "gloss"); }
  B.build(inner);
  return outer;
};

// ---------------- THE BATH ----------------
const bath = (r: THREE.Group, foam: THREE.Group) => {
  const B = new Batch(0.26);
  const [tx, , tz] = TUB_C, R = TUB_R, H = TUB_H;
  // THE TUB: a solid round body (lathe, no feet), a tubDk plinth band, an aqua belly stripe, the fat rolled rim, the inside wall
  B.add(T(lathe([[0, 0.0], [R * 0.86, 0.0], [R * 0.9, 0.03], [R * 0.95, 0.12], [R * 0.99, 0.28], [R, 0.42], [R * 0.995, H - 0.04], [R * 0.97, H - 0.01]], 64), tx, 0, tz), P.tub, "gloss");
  B.add(T(lathe([[R * 0.885, 0.0], [R * 0.905, 0.02], [R * 0.925, 0.08], [R * 0.86, 0.085]], 64), tx, 0, tz), P.tubDk, "gloss");
  B.add(T(lathe([[R * 0.993, 0.29], [R * 1.012, 0.3], [R * 1.016, 0.36], [R * 1.0, 0.37]], 64), tx, 0, tz), P.capDot, "gloss");
  B.add(ringY(R - 0.01, 0.075, tx, H, tz, 72, 18), P.tubRim, "gloss");
  B.add(T(lathe([[R * 0.9, H - 0.005], [R * 0.9, 0.3], [0, 0.29]], 64), tx, 0, tz), P.tubDk, "soft");
  // THE FAUCET HEAD: a SHORT round chrome dome on a round base ON the rim + a round nozzle bulb facing the tub's centre (no spout, no pipe)
  const [fx, fy, fz] = FAUCET_C, dx = tx - fx, dz = tz - fz, dl = Math.hypot(dx, dz), ux = dx / dl, uz = dz / dl;
  B.add(cylY(0.075, 0.04, fx, fy + 0.07, fz, 32, 0.068), P.chromeDk, "chrome");
  B.add(sph(0.08, fx, fy + 0.1, fz, 1, 0.82, 1, 28), P.chrome, "chrome");
  B.add(sph(0.034, fx, fy + 0.175, fz, 1, 0.45, 1, 16), P.chromeDk, "chrome");
  B.add(sph(0.042, fx + ux * 0.075, fy + 0.085, fz + uz * 0.075, 1, 0.9, 1, 18), P.chrome, "chrome");
  B.add(sph(0.022, fx + ux * 0.105, fy + 0.078, fz + uz * 0.105, 1, 0.9, 1, 14), P.chromeDk, "chrome");
  // THE DUCK toy on the rim (generic, dot eyes; facing Brainy, turned to the lens)
  const duck = new THREE.Group();
  const D = new Batch(0.3);
  D.add(sph(0.085, 0, 0.06, 0, 1.3, 0.85, 1, 28), P.duck, "gloss");
  D.add(sph(0.04, 0.1, 0.085, 0, 1, 0.9, 1, 16), P.duck, "gloss");
  D.add(sph(0.06, -0.06, 0.15, 0, 1, 1, 1, 24), P.duck, "gloss");
  D.add(sph(0.032, -0.118, 0.14, 0, 1.25, 0.5, 1.05, 16), P.duckBeak, "gloss");
  D.add(sph(0.045, 0.03, 0.09, 0.055, 1.25, 0.55, 0.5, 16), P.duckDk, "gloss");
  for (const s of [-1, 1]) {
    D.add(sph(0.012, -0.09, 0.168, s * 0.036, 1, 1.2, 1, 10), P.ink, "gloss");
    D.add(sph(0.0045, -0.097, 0.174, s * 0.036 + 0.004, 1, 1, 1, 6), "#ffffff", "gloss");
  }
  D.build(duck);
  duck.position.set(DUCK_C[0], DUCK_C[1] + 0.045, DUCK_C[2]); duck.rotation.y = -0.85; r.add(duck);
  // a fluffy bath mat with bobbles
  B.add(T(rbox(1.1, 0.03, 0.46, 0.015), tx, 0.015, 0.5), "#ffc8dc", "matte");
  for (let i = 0; i < 14; i++) for (const s of [-1, 1]) B.add(sph(0.028, tx - 0.52 + (i * 1.04) / 13, 0.02, 0.5 + s * 0.245, 1, 0.7, 1, 10), "#fff4ec", "matte");
  B.build(r);
  // THE FOAM: round puffs. A collar hugging Brainy's chest (in front of its card) + puffs round the rim + a few spilling over the rim
  const F = new Batch(0.36), [bxx, , bzz] = BRAINY_TUB;
  const puff = (x: number, y: number, z: number, s: number, dk = false) => F.add(sph(s, x, y, z, 1, 0.82, 1, 20), dk ? P.foamDk : P.foam, "soft");
  // the chest collar: loose rows of round puffs of mixed sizes in front of Brainy's card. Its visible top is FOAM_Y (Brainy's chest,
  // below its mouth), never higher.
  const FOAM_TOP = FOAM_Y;
  for (let i = 0; i < 8; i++) {
    const u = i / 7, a = Math.PI * (0.08 + 0.84 * u), s = 0.07 + 0.05 * hsh(i, 2);
    const x = bxx - Math.cos(a) * 0.54 + 0.04 * (hsh(i, 4) - 0.5), z = bzz + Math.sin(a) * 0.16 + 0.08;
    puff(x, FOAM_TOP - s * 0.82 + 0.01, z, s, i % 3 === 1);
  }
  for (let i = 0; i < 6; i++) {
    const u = i / 5, a = Math.PI * (0.14 + 0.72 * u), s = 0.1 + 0.04 * hsh(i, 12);
    const x = bxx - Math.cos(a) * 0.46 + 0.06 * (hsh(i, 14) - 0.5), z = bzz + Math.sin(a) * 0.26 + 0.18;
    puff(x, FOAM_TOP - s * 0.82 - 0.05 - 0.02 * hsh(i, 13), z, s, i % 2 === 0);
  }
  for (let i = 0; i < 10; i++) F.add(sph(0.022 + 0.018 * hsh(i, 21), bxx + (hsh(i, 22) - 0.5) * 1.0, FOAM_TOP - 0.02 + 0.03 * hsh(i, 23), bzz + 0.12 + 0.25 * hsh(i, 24), 1, 1, 1, 12), P.foam, "soft");
  // round the rim (leaving open water front-left + front-right where the junk bobs)
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TAU, front = Math.sin(a) > 0.2, side = Math.abs(Math.cos(a));
    if (front && side > 0.25 && side < 0.97) continue;
    const s = 0.07 + 0.04 * hsh(i, 5), rr = R - 0.1 - 0.04 * hsh(i, 6);
    puff(tx + Math.cos(a) * rr, H + 0.02 + 0.04 * hsh(i, 7), tz + Math.sin(a) * rr, s, Math.sin(a) < -0.5);
  }
  // a back heap behind Brainy (peeks out at its sides)
  for (let i = 0; i < 7; i++) { const a = Math.PI * (1.15 + 0.7 * (i / 6)); puff(tx + Math.cos(a) * 0.5, FOAM_TOP - 0.04, tz + Math.sin(a) * 0.35, 0.11 + 0.03 * hsh(i, 9)); }
  // a few spilling over the rim + on the floor
  puff(tx - R * 0.72, H - 0.02, tz + R * 0.7, 0.06); puff(tx - R * 0.76, H - 0.12, tz + R * 0.72, 0.045);
  puff(tx + R * 0.95, H - 0.08, tz + R * 0.3, 0.05); puff(tx - 0.62, 0.03, 0.22, 0.06); puff(tx - 0.52, 0.025, 0.28, 0.04);
  F.build(foam);
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { bedroom: new THREE.Group(), bath: new THREE.Group(), cells: new THREE.Group() };
  private table: THREE.Group; private foam = new THREE.Group();
  constructor() {
    const b = this.groups.bedroom, h = this.groups.bath, c = this.groups.cells;
    this.root.add(b, h, c); b.position.set(...BEDROOM); h.position.set(...BATH); c.position.set(...CELLS);
    bedroom(b); this.table = bedTable(b);
    h.add(this.foam); bath(h, this.foam);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    const tb = followAt(t).table;
    this.table.visible = id === 5 && tb > 0.001; this.table.scale.setScalar(Math.max(0.001, tb));
    if (place === "bath") {
      // the foam breathes (about the tub's centre at the rim height)
      const k = 1 + 0.012 * Math.sin(t * 2.1), ky = 1 + 0.02 * Math.sin(t * 2.1 + 0.6);
      this.foam.scale.set(k, ky, k);
      this.foam.position.set(TUB_C[0] * (1 - k), TUB_H * (1 - ky), TUB_C[2] * (1 - k));
    }
  }
}
