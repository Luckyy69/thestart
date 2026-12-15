// OWNER: agent b (interior / props + overlays). The PROPS of "Right Ear", pure functions of (id, t). LEAD PLACEHOLDER. The spec:
//   THE STREET (1, 4; all loop-safe: still, or cyc()-phased): dressing that sells "a cheerful club street at golden hour": round planters with
//     little trees, a wooden bench against the facade (screen-right, never behind a head), a round café table + two chairs far down the side
//     avenue, a cat on a windowsill, string lights between the buildings (round bulbs, a loop-safe twinkle), a scooter parked far off. NEVER
//     between the front cameras and a face, nothing in the watermark corner (top-left), nothing long + rounded near anyone (no bike pumps,
//     umbrellas, bottles, baguettes, bananas, no rope barriers), clear of BEAN + the friend (incl. the cupped hand + the heads' gap + the
//     FOLLOW board screen-left of BEAN's head) and THE ARROW SIGN (body's).
//   THE CLUB (2): cheerful all-ages party dressing: speaker stacks (rounded boxes), a SNACK + SODA counter far screen-right (paper cups with
//     lids + straws, a popcorn tub; NO bottles, NO glasses, NO bar, nothing that reads as alcohol), balloons, a coat-hook row, bunting. Nothing
//     between the lens and the scoreboard, the trio's faces, the tags; nothing in the watermark corner.
//   THE HEAD (3): cosy office-room dressing: an in / out tray, a filing cabinet with round knobs (at the wall, nobody near it), a potted plant
//     each, a little rug each, a pinboard of wordless doodles. Nothing on THE PATH (story PATH_PTS + 0.25 m), between the lens and the workers'
//     faces, the plates, the neon or the card's end spot (REQ_END).
//   OVERLAYS (yours, ov_*.tsx): none planned. If one is ever needed it draws UNDER the hook text, the captions and the watermark (RightEar.tsx
//     order; tell the lead to wire it).
// Rules: nothing pops; no words; nothing in the watermark corner.
// BUILT (agent b). THE STREET: two round planters with little round trees flanking the club door + a wooden bench against the facade
// (screen-right, far from the pair + the arrow sign, below the C1hook hook band). THE CLUB: THE DJ BOOTH (empty) under the neon note
// (back-left: a rounded booth with a softly glowing wordless wave panel, two flat platters + a flat pad mixer: no knobs, no sticks) with a
// speaker each side; THE SNACK + SODA COUNTER under the neon star (back-right: candy stripes, soda cups with lids + straws, a popcorn tub);
// balloon clusters (no strings) in the back corners. THE HEAD: a filing cabinet in each room's back corner (flush round pulls), a pinboard
// of wordless doodles on the right room's back wall. No words anywhere; nothing in the watermark corner, on THE PATH or before a face.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { SHOTS, STREET, CLUB, HEAD, Place, RE_PAL, FPS, CL_BACK_Z, HD_BACK_Z, CLUB_DOOR, FACADE_Z, beatPh } from "./story";
import { Batch, tmat, cylY, cylZ, sph, boxG, rod3 } from "./body_mat";
import { rbox } from "./body_kit";

const clampT = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
/** the DJ booth's front: a navy panel with soft rounded wave bars (wordless), glowing */
const boothTex = () => clampT(ctex("re_booth", 512, 384, (g) => {
  g.fillStyle = "#1c1440"; g.fillRect(0, 0, 512, 384);
  const cols = [RE_PAL.neonPink, RE_PAL.neonCyan, RE_PAL.neonLime, RE_PAL.tileD];
  for (let i = 0; i < 9; i++) {
    const hgt = 60 + 200 * Math.abs(Math.sin(i * 1.3 + 0.4)), x = 40 + i * 50;
    g.fillStyle = cols[i % 4]; g.beginPath(); g.arc(x, 192, 17, 0, Math.PI * 2); g.fill();
    g.fillRect(x - 17, 192 - hgt / 2, 34, hgt); g.beginPath(); g.arc(x, 192 - hgt / 2, 17, 0, Math.PI * 2); g.arc(x, 192 + hgt / 2, 17, 0, Math.PI * 2); g.fill();
  }
}));
/** the snack counter's candy-stripe front (pink + cream) */
const stripeTex = () => clampT(ctex("re_stripes", 512, 256, (g) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff4dc" : RE_PAL.neonPink; g.fillRect(i * 64, 0, 64, 256); }
  g.fillStyle = "rgba(36,23,38,0.25)"; g.fillRect(0, 0, 512, 14); g.fillRect(0, 242, 512, 14);
}));
/** the popcorn tub (red + cream stripes, wrapped round) */
const tubTex = () => ctex("re_tub", 256, 128, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff4dc" : RE_PAL.stampRed; g.fillRect(i * 32, 0, 32, 128); } });
/** the pinboard: cork + a few wordless doodles (a heart, a star, a smiley, a sun) on little cards with pins */
const pinTex = () => clampT(ctex("re_pinboard", 512, 384, (g) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 512, 384); g.lineWidth = 16; g.strokeStyle = RE_PAL.deskDk; g.strokeRect(8, 8, 496, 368);
  const cards: [number, number, string, number][] = [[70, 70, "#fff4dc", -0.08], [250, 60, "#bfe8ff", 0.06], [400, 90, "#ffe8f0", -0.05], [120, 230, "#fff9c8", 0.07], [320, 240, "#fff4dc", -0.04]];
  cards.forEach(([x, y, c, r], i) => {
    g.save(); g.translate(x + 50, y + 50); g.rotate(r); g.fillStyle = c; g.fillRect(-55, -45, 110, 90); g.lineWidth = 4; g.strokeStyle = RE_PAL.ink; g.strokeRect(-55, -45, 110, 90);
    g.lineWidth = 6; g.lineCap = "round";
    if (i === 0) { g.fillStyle = RE_PAL.cheek; g.beginPath(); g.moveTo(0, 22); g.bezierCurveTo(-40, -5, -18, -35, 0, -14); g.bezierCurveTo(18, -35, 40, -5, 0, 22); g.fill(); g.stroke(); }
    else if (i === 1) { g.fillStyle = RE_PAL.sparkGold; g.beginPath(); for (let j = 0; j < 10; j++) { const a = (j / 10) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? 12 : 28; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); g.stroke(); }
    else if (i === 2) { g.beginPath(); g.arc(0, 0, 26, 0, Math.PI * 2); g.fillStyle = "#ffe23a"; g.fill(); g.stroke(); g.beginPath(); g.arc(0, 4, 13, 0.2, Math.PI - 0.2); g.stroke(); g.fillStyle = RE_PAL.ink; g.beginPath(); g.arc(-9, -7, 4, 0, 7); g.arc(9, -7, 4, 0, 7); g.fill(); }
    else if (i === 3) { g.beginPath(); g.arc(0, 0, 16, 0, Math.PI * 2); g.fillStyle = "#ffb03a"; g.fill(); g.stroke(); for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 22, Math.sin(a) * 22); g.lineTo(Math.cos(a) * 32, Math.sin(a) * 32); g.stroke(); } }
    else { g.strokeStyle = RE_PAL.rightAccent; g.beginPath(); g.moveTo(-35, 15); g.quadraticCurveTo(-15, -25, 0, 5); g.quadraticCurveTo(15, 30, 35, -15); g.stroke(); }
    g.fillStyle = RE_PAL.stampRed; g.beginPath(); g.arc(0, -38, 7, 0, 7); g.fill();
    g.restore();
  });
}));

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), club: new THREE.Group(), head: new THREE.Group() };
  private boothMat!: THREE.MeshBasicMaterial; private platters: THREE.Mesh[] = []; private cones: THREE.Mesh[] = [];
  constructor() {
    const s = this.groups.street, c = this.groups.club, h = this.groups.head;
    this.root.add(s, c, h); s.position.set(...STREET); c.position.set(...CLUB); h.position.set(...HEAD);
    this.buildStreet(s); this.buildClub(c); this.buildHead(h);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE STREET =======================
  private buildStreet(s: THREE.Group) {
    const B = new Batch(0.2), fz = FACADE_Z;
    // two round planters with little round trees, flanking the club door (clear of the door's opening)
    for (const x of [CLUB_DOOR[0] - 0.95, CLUB_DOOR[0] + 0.95]) {
      const z = fz + 0.42;
      B.add(cylY(0.26, 0.5, x, 0.25, z, 28, 0.3), "#d8784a", "paint");                       // the pot (wider at the top)
      B.add(cylY(0.31, 0.06, x, 0.5, z, 28), "#b85a34", "paint");                             // its rim
      B.add(cylY(0.27, 0.02, x, 0.52, z, 24), "#5a3a2a", "matte");                            // the soil
      B.add(cylY(0.035, 0.5, x, 0.77, z, 10), "#7a4a2a", "paint");                            // the little trunk (in the pot, well above the pavement)
      B.add(sph(0.34, x, 1.18, z, 1, 0.95, 1, 18), "#4aa85a", "paint");                       // the round crown
      B.add(sph(0.22, x - 0.2, 1.06, z + 0.08, 1, 1, 1, 14), "#5ac06a", "paint");
      B.add(sph(0.2, x + 0.18, 1.3, z + 0.06, 1, 1, 1, 14), "#5ac06a", "paint");
    }
    // a wooden bench against the facade, screen-right of the door
    const bx = CLUB_DOOR[0] + 2.0, bz = fz + 0.38;
    for (let i = 0; i < 3; i++) B.add(rbox(1.3, 0.04, 0.1, 0.015).translate(bx, 0.45, bz - 0.12 + i * 0.12), RE_PAL.desk, "paint");   // the seat slats
    for (let i = 0; i < 2; i++) B.add(rbox(1.3, 0.09, 0.03, 0.012).translate(bx, 0.62 + i * 0.13, bz - 0.2), RE_PAL.desk, "paint");     // the back slats
    for (const sx of [-1, 1]) {
      B.add(rbox(0.06, 0.45, 0.32, 0.02).translate(bx + sx * 0.58, 0.225, bz), "#3a3050", "paint");                                   // the solid side frames
      B.add(rbox(0.06, 0.35, 0.05, 0.02).translate(bx + sx * 0.58, 0.64, bz - 0.2), "#3a3050", "paint");
    }
    B.build(s);
  }

  // ======================= THE CLUB =======================
  private buildClub(c: THREE.Group) {
    const B = new Batch(0.3), bz = CL_BACK_Z + 0.48;
    // THE DJ BOOTH (empty), back-left under the neon note
    const dx = -2.75;
    B.add(rbox(1.25, 1.02, 0.56, 0.08).translate(dx, 0.51, bz), "#2a1e5a", "gloss");
    B.add(rbox(1.33, 0.06, 0.62, 0.03).translate(dx, 1.04, bz), "#fff4dc", "gloss");                          // the cream top lip
    B.add(rbox(1.1, 0.04, 0.4, 0.02).translate(dx, 1.09, bz - 0.04), "#1c1440", "matte");                      // the deck plate
    B.add(rbox(0.24, 0.03, 0.26, 0.02).translate(dx, 1.12, bz - 0.04), "#3a2e6a", "gloss");                     // the flat pad mixer
    for (let i = 0; i < 6; i++) B.add(cylY(0.022, 0.012, dx - 0.07 + (i % 3) * 0.07, 1.14, bz - 0.1 + Math.floor(i / 3) * 0.1, 12), [RE_PAL.neonPink, RE_PAL.neonCyan, RE_PAL.neonLime][i % 3], "gloss");   // flush round pads
    // speakers either side of the booth (rounded cabinets, round cones)
    for (const sx of [-1, 1]) {
      const x = dx + sx * 0.98;
      B.add(rbox(0.62, 1.34, 0.5, 0.07).translate(x, 0.67, bz - 0.02), "#241a40", "paint");
    }
    // THE SNACK + SODA COUNTER, back-right under the neon star
    const sx0 = 2.75;
    B.add(rbox(1.3, 0.06, 0.6, 0.03).translate(sx0, 1.0, bz), "#fff4dc", "gloss");                             // the counter top
    B.add(rbox(1.22, 0.06, 0.52, 0.02).translate(sx0, 0.03, bz), "#3a2266", "paint");                           // the plinth
    // soda cups with lids + straws (paper cups, tapered), a row on the counter
    const cupCols = [RE_PAL.cup, RE_PAL.cupB, RE_PAL.cup, RE_PAL.cupB, RE_PAL.neonLime];
    cupCols.forEach((col, i) => {
      const x = sx0 - 0.48 + i * 0.16, z = bz + (i % 2 ? 0.05 : -0.08), y = 1.03;
      B.add(cylY(0.04, 0.15, x, y + 0.075, z, 18, 0.052), col, "gloss");
      B.add(cylY(0.056, 0.018, x, y + 0.158, z, 18), RE_PAL.cupLid, "gloss");
      B.add(rod3([x, y + 0.16, z], [x + 0.03, y + 0.27, z - 0.01], 0.008, 8), RE_PAL.straw, "gloss");
    });
    B.build(c);
    // the booth's glowing wordless wave panel + the counter's stripes + the popcorn tub
    this.boothMat = new THREE.MeshBasicMaterial({ map: boothTex(), fog: false, color: new THREE.Color(1, 1, 1) });
    const bp = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.72), this.boothMat); bp.position.set(dx, 0.55, bz + 0.282); c.add(bp);
    const cf = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.94, 0.5), [tmat(stripeTex(), "paint", 0.35), tmat(stripeTex(), "paint", 0.35), tmat(stripeTex(), "paint", 0.35), tmat(stripeTex(), "paint", 0.35), tmat(stripeTex(), "paint", 0.35), tmat(stripeTex(), "paint", 0.35)]);
    cf.position.set(sx0, 0.5, bz); cf.castShadow = cf.receiveShadow = true; c.add(cf);
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.085, 0.22, 24, 1, true), tmat(tubTex(), "paint", 0.35, { side: THREE.DoubleSide })); tub.position.set(sx0 + 0.42, 1.14, bz - 0.02); c.add(tub);
    const P = new Batch(0.35);
    for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.075 * Math.sqrt((i + 0.5) / 16); P.add(sph(0.03, sx0 + 0.42 + Math.cos(a) * r, 1.255 + 0.025 * Math.sin(i * 1.7), bz - 0.02 + Math.sin(a) * r, 1, 0.85, 1, 8), "#fff2b0", "paint"); }
    // balloon clusters (no strings) in the back corners, high on the wall
    const bal = [RE_PAL.neonPink, RE_PAL.neonCyan, RE_PAL.tileC, RE_PAL.tileD];
    for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) P.add(sph(0.2, sx * (3.85 - (i % 2) * 0.28), 3.05 + Math.floor(i / 2) * 0.32 - (i % 2) * 0.1, CL_BACK_Z + 0.32 + (i % 2) * 0.06, 0.9, 1.1, 0.9, 16), bal[(i + (sx > 0 ? 1 : 0)) % 4], "gloss");
    P.build(c);
    // the platters (flat discs that turn) + the speaker cones (pulse on the beat)
    for (const sx of [-1, 1]) {
      const m = new THREE.Mesh(cylY(0.15, 0.02, 0, 0, 0, 32), tmat(boothTex(), "gloss", 0.2)); m.position.set(dx + sx * 0.34, 1.12, bz - 0.04); c.add(m); this.platters.push(m);
      const lab = new THREE.Mesh(cylY(0.05, 0.022, 0, 0, 0, 20), new THREE.MeshBasicMaterial({ color: sx < 0 ? RE_PAL.neonPink : RE_PAL.neonCyan, fog: false })); m.add(lab);
      for (const [y, r] of [[1.0, 0.2], [0.42, 0.14]] as [number, number][]) {
        const cone = new THREE.Mesh(cylZ(r, 0.04, 0, 0, 0, 28, r * 0.75), new THREE.MeshLambertMaterial({ color: "#3a2e6a", emissive: new THREE.Color("#2a1e5a") }));
        cone.position.set(dx + sx * 0.98, y, bz + 0.25); cone.castShadow = true; c.add(cone); this.cones.push(cone);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.018, 8, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(RE_PAL.neonCyan).multiplyScalar(0.9), fog: false }));
        ring.position.set(dx + sx * 0.98, y, bz + 0.25); ring.layers.set(NOINK); c.add(ring);
      }
    }
  }

  // ======================= THE HEAD =======================
  private buildHead(h: THREE.Group) {
    const B = new Batch(0.22), z = HD_BACK_Z + 0.24;
    for (const sx of [-1, 1]) {
      const x = sx * 1.25, col = sx < 0 ? RE_PAL.leftAccent : RE_PAL.rightAccent;
      B.add(rbox(0.4, 0.84, 0.42, 0.04).translate(x, 0.42, z), "#e8dcc8", "gloss");                          // a filing cabinet
      for (let i = 0; i < 3; i++) {
        B.add(rbox(0.34, 0.22, 0.02, 0.02).translate(x, 0.15 + i * 0.26, z + 0.215), col, "gloss");          // drawer fronts
        B.add(sph(0.022, x, 0.2 + i * 0.26, z + 0.23, 1, 1, 0.6, 10), "#c8a050", "brass");                  // flush round pulls
      }
    }
    B.build(h);
    const pb = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.39), tmat(pinTex(), "paint", 0.35)); pb.position.set(0.47, 1.5, HD_BACK_Z + 0.03); h.add(pb);
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "club") {
      this.platters.forEach((m, i) => { m.rotation.y = f * 0.09 * (i ? 1 : -1); });
      const b = Math.sin(beatPh(f) * Math.PI) ** 4;
      this.cones.forEach((m) => { m.scale.set(1, 1, 1 + 0.6 * b); });
      this.boothMat.color.setScalar(0.85 + 0.25 * b);
    }
  }
}
