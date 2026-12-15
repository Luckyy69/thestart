// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Right Ear", pure functions of (id, t) keyed off story arrowAt / yesAt /
// neonAt. LEAD PLACEHOLDER (boxes + labels). The spec:
//   THE RIGHT ARROW SIGN (THE STREET, shots 1 + 4; ARROW_POLE / ARROW_POLE_H / ARROW_C / ARROW_W / ARROW_H / ARROW_TIP; arrowAt; arrowBodyAt):
//     a white round POLE standing on the pavement behind BEAN (screen-left of his head, never behind a face), a short arm at its top reaching
//     right to THE BOARD (glyph drawArrow: a fat sunny-yellow cartoon arrow pointing right whose HEAD BENDS DOWN, its tip at ARROW_TIP pointing
//     at the friend's RIGHT EAR; an ink rim; warm marquee BULBS along the body (arrowAt.chase, loop-safe); "RIGHT" in red capitals on the body,
//     >= 6 % of the frame height in C1pair, the whole board inside C1hook + C1pair + C4meme). arrowAt.lit: glowing at 0, dims to a low glow
//     6-14 ("favor?"), chases back on 54-62, SETTLED + full ON "right" 63 (no scaling: only the glow changes); 1 all shot 4 (THE LOOP).
//     arrowAt.tip: a tiny "boop" nudge of the arrowhead toward the ear ON 71 / 552 (the board does not move on 63). Emissive bulbs + letters
//     (the glow halo is lightfx's). Redraw the board canvas only when its quantised lit / chase state changes.
//   THE SCOREBOARD (THE CLUB, shot 2; BOARD_C / BOARD_W / BOARD_H; yesAt; boardBodyAt): a chunky arcade-style board on the back wall (navy
//     face, a cream rim with round bulbs), TWO COLUMNS: "LEFT|EAR" (screen-left, above STRANGER B) and "RIGHT|EAR" (screen-right, above
//     STRANGER A) as cream plates at the bottom of each column (glyph drawPlate, two lines, >= 6 % in C2board), above each a tall BAR SLOT;
//     the RIGHT EAR bar (mint) SHOOTS UP 284-292 (yesAt.right, overshoot -> SETTLED 0.9 ON 295), the LEFT EAR bar (coral) rises a little +
//     sags (yesAt.left, SETTLED 0.24 ON 333); each column's rim bulbs glow with yesAt.rHi / lHi; THE SAD TROMBONE FACE (glyph drawSadFace)
//     sits on top of the short left bar (yesAt.sad, settled ON 333; yesAt.sigh in THE PAUSE). Empty bars (0) before 284 (it is visible
//     from 108 in C2floor). The ding sparkle at the right bar top is fx's (boardBodyAt.rTop).
//   THE "YES" NEON (THE HEAD, shot 3; YES_NEON_C / YES_NEON_W / YES_NEON_H; neonAt; neonBodyAt): a hot-pink-gold neon sign "YES" (rounded
//     glowing tube letters on a dark backing plate with little brackets, mounted on the left room's back wall), OFF (dim pink glass) before
//     389, FLICKS ON 389-397 (neonAt.yes: one soft dip at 392-393), pulses on the stamp (neonAt.pulse); emissive (the bloom + the room flood
//     are lightfx's). THE TURN's visible cause: it must read in C3wide ON 389.
//   THE ROOM PLATES (THE HEAD; LEFT_SIGN_C / RIGHT_SIGN_C / ROOM_SIGN_W / ROOM_SIGN_H): "LEFT" (warm coral trim) + "RIGHT" (cool blue trim)
//     cream plates with navy capitals high on each room's back wall (glyph drawPlate, >= 6 % in C3wide), still.
//   THE DESKS (THE HEAD; LDESK_C / RDESK_C / DESK_W / DESK_D / LDESK_Y; deskTopAt): two tall wooden desks (the top at the workers' CHEST
//     height; solid front panels hide their hips), the left one with an ink pad + an in-tray, the right one with a neat stack of papers.
//   (The REQUEST CARD + the sparkle path + "YES!" are fx's; the workers + the stamp are cast's.)
// Rules: nothing pops (scale / ease in); text spelled exactly ("RIGHT", "LEFT|EAR", "RIGHT|EAR", "YES", "LEFT", "RIGHT" are the ONLY words
// you draw); nothing in the watermark corner; nothing over faces; nothing stick- or knob-shaped near anyone's belly / hips; no levers.
// BUILT (agent b). LABEL SIZES (>= 6 % needs these; every label drawn HORIZONTALLY CONDENSED so the capitals are tall while the board stays in
// frame): THE ARROW board ARW_W x ARW_H at z ARW_Z ("RIGHT" capitals ~0.19 m: >= 6 % when the board's depth sees <= 3.1 m of frame height,
// e.g. C1pair), its tip ARW_TIP over the friend's right ear (screen-left edge of his head), the pole ARW_POLE screen-left of BEAN's head.
// THE SCOREBOARD SB_W x SB_H centred SB_C (bottom 1.42 = just above the trio's heads in C2board), plates PL_W x PL_H ("RIGHT"/"LEFT" caps
// ~0.31 m: 6 % needs <= 5.2 m of frame height at the back wall; C2board first pass sees 5.7 m = 5.4 %), bars in slots SLOT_Y0..SLOT_Y1.
// THE ROOM PLATES hang from the ceiling forward over each room RP_* (caps ~0.27 m at z 0, tops just under the ceiling: C3wide sees ~4.4 m of
// frame height there = 6 %, below the watermark band; their bottoms 2.55 sit just above the C3left frame), THE "YES" NEON NEON_* (caps ~0.32 m on the back wall between the left eye window and the partition,
// above the YES worker + the card: ~5 % in C3wide, ~8 % in C3left).
import * as THREE from "three";
import {
  SHOTS, STREET, CLUB, HEAD, V3, Place, RE_PAL, FPS, CL_BACK_Z, HD_BACK_Z, HD_CEIL, LDESK_C, RDESK_C, DESK_W, DESK_D, LDESK_Y,
  arrowAt, yesAt, neonAt, clamp01,
} from "./story";
import { NOINK } from "../bridge/ink";
import { Batch, tmat, cylY, cylZ, sph, boxG, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { DynTex, ARW_PX, arrowBodyBox, drawArrowBoard, plateTex, slotTex, SAD_PX, drawSad, neonTex, neonBackTex, paperTex } from "./body_retex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- local layout (metres, local to the place; replaces the placeholder sizes: tell the lead) ----------------
/** THE RIGHT ARROW SIGN (STREET): the board (drawArrow box) W x H in the plane z = ARW_Z; its arrowhead tip (bottom-right of the box) */
export const ARW_W = 0.9, ARW_H = 0.48, ARW_Z = -0.3;
export const ARW_TIP: V3 = [0.16, 1.58, ARW_Z];
const ARW_X0 = ARW_TIP[0] - 0.86 * ARW_W, ARW_YT = ARW_TIP[1] + ARW_H;
export const ARW_C: V3 = [ARW_X0 + ARW_W / 2, ARW_YT - ARW_H / 2, ARW_Z];
/** its white pole (foot, height): screen-left of BEAN's head, behind him */
export const ARW_POLE: V3 = [-0.74, 0, -0.36], ARW_POLE_H = 2.0;
/** THE SCOREBOARD (CLUB): centre, size; the column plates; the bar slots (y range) */
export const SB_C: V3 = [0, 2.62, CL_BACK_Z + 0.1], SB_W = 2.9, SB_H = 2.4;
export const PL_W = 1.3, PL_H = 1.22, PL_Y = SB_C[1] - SB_H / 2 + 0.1 + PL_H / 2;
export const SLOT_Y0 = PL_Y + PL_H / 2 + 0.08, SLOT_Y1 = SB_C[1] + SB_H / 2 - 0.16, SLOT_W = 0.6, BAR_W = 0.46;
const COL_X = [-SB_W / 4, SB_W / 4];   // [LEFT EAR (screen-left), RIGHT EAR (screen-right)]
const SAD_R = 0.2;
/** THE ROOM PLATES (HEAD): HANGING from the ceiling on short brass rods, forward over each room at z RP_Z (nearer the C3wide lens: the
 *  capitals reach 6 % while both plates fit the frame; above the C3left frame, so no partial word / watermark clash there) */
export const RP_Z = 0.0, RP_Y = 2.85, RP_H = 0.55, RP_L: [number, number] = [-0.55, 0.86], RP_R: [number, number] = [0.56, 1.1];
/** THE "YES" NEON (HEAD): on the left room's back wall, between the left eye window and the partition */
export const NEON_C: V3 = [-0.45, 2.04, HD_BACK_Z + 0.07], NEON_W = 0.84, NEON_H = 0.64;

// ---------------- CONTRACTS (world metres) ----------------
/** THE RIGHT ARROW SIGN: C (world: the board centre), tip (world: the arrowhead's tip, over the friend's right ear), pole (world: the pole
 *  foot), w, h, + arrowAt */
export const arrowBodyAt = (id: number, t: number) => ({ ...arrowAt(id, t), C: at(STREET, ...ARW_C), tip: at(STREET, ...ARW_TIP), pole: at(STREET, ...ARW_POLE), w: ARW_W, h: ARW_H });
/** THE SCOREBOARD: C (world: the board centre), w, h, rTop / lTop (world: the top-centre of each bar NOW: the ding + the sad face sit here),
 *  + yesAt. Column centres at x = C.x -/+ w / 4 (LEFT EAR screen-left, RIGHT EAR screen-right); the bar slots span y SLOT_Y0 .. SLOT_Y1
 *  (bar fraction 0..1); the plates below them. */
export const boardBodyAt = (id: number, t: number) => {
  const Y = yesAt(id, t), C = at(CLUB, ...SB_C), span = SLOT_Y1 - SLOT_Y0, z = C[2] + 0.1;
  return { ...Y, C, w: SB_W, h: SB_H, rTop: [C[0] + COL_X[1], CLUB[1] + SLOT_Y0 + span * Y.right, z] as V3, lTop: [C[0] + COL_X[0], CLUB[1] + SLOT_Y0 + span * Y.left, z] as V3 };
};
/** THE "YES" NEON: C (world: the sign centre), w, h, + neonAt */
export const neonBodyAt = (id: number, t: number) => ({ ...neonAt(id, t), C: at(HEAD, ...NEON_C), w: NEON_W, h: NEON_H });
/** a desk top centre (world): "l" = THE YES WORKER's, "r" = THE RIGHT WORKER's */
export const deskTopAt = (who: "l" | "r"): V3 => { const D = who === "l" ? LDESK_C : RDESK_C; return at(HEAD, D[0], LDESK_Y, D[2]); };

const basic = (map: THREE.Texture | null, c: number, o: { transparent?: boolean; add?: boolean; alphaTest?: number } = {}) => new THREE.MeshBasicMaterial({
  map, color: new THREE.Color(c, c, c), fog: false, transparent: !!(o.transparent || o.add), depthWrite: !(o.transparent || o.add), alphaTest: o.alphaTest ?? 0,
  blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: true,
});

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), club: new THREE.Group(), head: new THREE.Group() };
  // the arrow
  private arrowTex: DynTex; private arrowMat!: THREE.MeshBasicMaterial; private arrowG = new THREE.Group();
  private bulbs: { m: THREE.MeshBasicMaterial; i: number }[] = [];
  // the scoreboard
  private bars: THREE.Mesh[] = []; private barMat: THREE.MeshBasicMaterial[] = []; private sad!: THREE.Mesh; private sadTex = new DynTex(SAD_PX, SAD_PX);
  private rimBulbs: { m: THREE.MeshBasicMaterial; side: number; i: number }[] = []; private plateMat: THREE.MeshPhongMaterial[] = [];
  // the neon
  private neonOn!: THREE.MeshBasicMaterial; private neonOff!: THREE.MeshBasicMaterial;
  constructor() {
    const s = this.groups.street, c = this.groups.club, h = this.groups.head;
    this.root.add(s, c, h); s.position.set(...STREET); c.position.set(...CLUB); h.position.set(...HEAD);
    const P = ARW_PX(ARW_W, ARW_H); this.arrowTex = new DynTex(P.w, P.h);
    this.buildArrow(s);
    this.buildBoard(c);
    this.buildHead(h);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE RIGHT ARROW SIGN =======================
  private buildArrow(s: THREE.Group) {
    const B = new Batch(0.22), [px, , pz] = ARW_POLE, top = ARW_POLE_H;
    B.add(cylY(0.032, top - 0.06, px, (top - 0.06) / 2 + 0.03, pz, 16), RE_PAL.pole, "gloss");                 // the white round pole
    B.add(cylY(0.13, 0.04, px, 0.02, pz, 24), RE_PAL.pole, "paint");                                             // its round foot plate
    B.add(cylY(0.055, 0.08, px, 0.07, pz, 16), RE_PAL.pole, "paint");
    B.add(sph(0.05, px, top, pz, 1, 1, 1, 14), RE_PAL.arrowDk, "gloss");                                          // the round finial
    // the short arm at the top reaching right to the board's back + a lower bracket
    const bx = ARW_X0 + 0.1, bz = ARW_Z - 0.03;
    for (const y of [ARW_YT - 0.1, ARW_YT - ARW_H * 0.55]) {
      B.add(rod3([px, y, pz], [bx, y, bz], 0.016, 8), RE_PAL.pole, "gloss");
      B.add(cylZ(0.03, 0.03, bx, y, bz + 0.005, 12), RE_PAL.pole, "paint");
    }
    B.build(s);
    // the board (a shaped card: drawArrow + the big "RIGHT"); unlit + a touch of glow so it reads warm at golden hour
    this.arrowMat = basic(this.arrowTex.tex, 0.92, { alphaTest: 0.5 });
    this.arrowMat.side = THREE.DoubleSide;
    const board = new THREE.Mesh(new THREE.PlaneGeometry(ARW_W, ARW_H), this.arrowMat); board.castShadow = true;
    this.arrowG.position.set(...ARW_C); this.arrowG.add(board); s.add(this.arrowG);
    // the marquee bulbs (emissive: they bloom), exactly over drawArrow's painted bulbs
    const { w: CW, h: CH } = ARW_PX(ARW_W, ARW_H), pad = 14, w = CW - 2 * pad, hh = CH - 2 * pad, Bx = arrowBodyBox(w, hh), n = 9;
    const geo = new THREE.SphereGeometry(0.014, 10, 6);
    for (let i = 0; i < n; i++) {
      const cx = pad + Bx.bh * 0.35 + (i / (n - 1)) * (w * 0.62 - Bx.bh * 0.35);
      for (const yy of [pad + Bx.by + Bx.bh * 0.13, pad + Bx.by + Bx.bh * 0.87]) {
        const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.3, 0.7), fog: false });
        const b = new THREE.Mesh(geo, m); b.position.set((cx / CW - 0.5) * ARW_W, (0.5 - yy / CH) * ARW_H, 0.008); b.layers.set(NOINK); this.arrowG.add(b);
        this.bulbs.push({ m, i });
      }
    }
  }

  // ======================= THE SCOREBOARD =======================
  private buildBoard(c: THREE.Group) {
    const B = new Batch(0.25), [cx, cy, cz] = SB_C;
    B.add(rbox(SB_W, SB_H, 0.12, 0.08).translate(cx, cy, cz), RE_PAL.scoreBoard, "gloss");                       // the navy face
    // the cream rim (four rounded bars) + the middle divider
    const rimT = 0.09;
    B.add(rbox(SB_W + 0.08, rimT, 0.16, 0.04).translate(cx, cy + SB_H / 2, cz + 0.02), RE_PAL.scoreRim, "gloss");
    B.add(rbox(SB_W + 0.08, rimT, 0.16, 0.04).translate(cx, cy - SB_H / 2, cz + 0.02), RE_PAL.scoreRim, "gloss");
    for (const sx of [-1, 1]) B.add(rbox(rimT, SB_H + 0.08, 0.16, 0.04).translate(cx + (sx * SB_W) / 2, cy, cz + 0.02), RE_PAL.scoreRim, "gloss");
    B.add(rbox(0.05, SB_H - 0.2, 0.06, 0.02).translate(cx, cy, cz + 0.07), RE_PAL.scoreRim, "paint");
    // the slot frames (cream lips round each bar slot) + the two wall brackets under the board
    for (const x of COL_X) {
      const sh = SLOT_Y1 - SLOT_Y0, sc = (SLOT_Y0 + SLOT_Y1) / 2;
      B.add(rbox(SLOT_W + 0.06, 0.035, 0.05, 0.015).translate(x, SLOT_Y1 + 0.02, cz + 0.07), RE_PAL.scoreRim, "paint");
      B.add(rbox(SLOT_W + 0.06, 0.035, 0.05, 0.015).translate(x, SLOT_Y0 - 0.02, cz + 0.07), RE_PAL.scoreRim, "paint");
      for (const sx of [-1, 1]) B.add(rbox(0.035, sh + 0.07, 0.05, 0.015).translate(x + (sx * (SLOT_W + 0.03)) / 2, sc, cz + 0.07), RE_PAL.scoreRim, "paint");
    }
    B.build(c);
    // the slots (recessed navy with ticks)
    for (const x of COL_X) {
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(SLOT_W, SLOT_Y1 - SLOT_Y0), basic(slotTex(), 1));
      sl.position.set(x, (SLOT_Y0 + SLOT_Y1) / 2, cz + 0.062); c.add(sl);
    }
    // the bars (a glowing rounded column, origin at its bottom; scaled in y with yesAt)
    [RE_PAL.barLeft, RE_PAL.barRight].forEach((hex, k) => {
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex), fog: false });
      const g = rbox(BAR_W, 1, 0.04, 0.012).translate(0, 0.5, 0);
      const bar = new THREE.Mesh(g, m); bar.position.set(COL_X[k], SLOT_Y0, cz + 0.08); bar.visible = false; c.add(bar);
      this.bars.push(bar); this.barMat.push(m);
    });
    // the plates "LEFT|EAR" / "RIGHT|EAR" (two lines, condensed)
    (["LEFT|EAR", "RIGHT|EAR"] as const).forEach((txt, k) => {
      const m = tmat(plateTex(k ? "rightear" : "leftear", txt, 1024, Math.round((1024 * PL_H) / PL_W), RE_PAL.scoreRim, RE_PAL.plateInk, 0.8), "paint", 0.55, { alphaTest: 0.5 });
      this.plateMat.push(m);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(PL_W, PL_H), m); pl.position.set(COL_X[k], PL_Y, cz + 0.075); c.add(pl);
    });
    // THE SAD FACE (camera-facing plane on the short left bar's top)
    this.sad = new THREE.Mesh(new THREE.PlaneGeometry(2 * SAD_R / 0.88, 2 * SAD_R / 0.88), new THREE.MeshBasicMaterial({ map: this.sadTex.tex, transparent: true, alphaTest: 0.3, fog: false, color: new THREE.Color(0.95, 0.95, 0.95) }));
    this.sad.visible = false; c.add(this.sad);
    // the rim bulbs (round, emissive: the column's side glows with rHi / lHi)
    const geo = new THREE.SphereGeometry(0.03, 12, 8), pts: [number, number][] = [], hw = SB_W / 2, hh = SB_H / 2, nx = 14, ny = 11;
    for (let i = 0; i <= nx; i++) { const x = -hw + (2 * hw * i) / nx; pts.push([x, hh], [x, -hh]); }
    for (let j = 1; j < ny; j++) { const y = -hh + (2 * hh * j) / ny; pts.push([-hw, y], [hw, y]); }
    pts.forEach(([x, y], i) => {
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.15, 0.7), fog: false });
      const b = new THREE.Mesh(geo, m); b.position.set(cx + x, cy + y, cz + 0.11); b.layers.set(NOINK); c.add(b);
      this.rimBulbs.push({ m, side: Math.abs(x) < 1e-3 ? 0 : Math.sign(x), i });
    });
  }

  // ======================= THE HEAD: plates, neon, desks =======================
  private buildHead(h: THREE.Group) {
    const z = HD_BACK_Z, B = new Batch(0.22);
    // THE ROOM PLATES (coral trim LEFT, blue trim RIGHT)
    ([["LEFT", RP_L, RE_PAL.leftAccent], ["RIGHT", RP_R, RE_PAL.rightAccent]] as [string, [number, number], string][]).forEach(([txt, [x, w], trim]) => {
      B.add(rbox(w + 0.1, RP_H + 0.1, 0.05, 0.04).translate(x, RP_Y, RP_Z - 0.03), trim, "gloss");
      // two short brass rods up into the ceiling (+ little round ceiling roses at HD_CEIL)
      for (const sx of [-1, 1]) {
        const rx = x + sx * (w / 2 - 0.12), y0 = RP_Y + RP_H / 2 + 0.04;
        B.add(cylY(0.012, HD_CEIL + 0.3 - y0, rx, (y0 + HD_CEIL + 0.3) / 2, RP_Z - 0.03, 8), "#c8a050", "brass");
        B.add(sph(0.028, rx, y0, RP_Z - 0.03, 1, 0.7, 1, 10), "#c8a050", "brass");
        B.add(cylY(0.05, 0.03, rx, HD_CEIL - 0.01, RP_Z - 0.03, 14), "#c8a050", "brass");
      }
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, RP_H), tmat(plateTex(`room_${txt}`, txt, 1024, Math.round((1024 * RP_H) / w), RE_PAL.plate, RE_PAL.plateInk, 0.72), "paint", 0.5, { alphaTest: 0.5 }));
      pl.position.set(x, RP_Y, RP_Z); h.add(pl);
    });
    // THE "YES" NEON: backing panel on two little stand-offs + the tube letters (off glass / on glow)
    const [nx, ny, nz] = NEON_C;
    for (const sx of [-1, 1]) B.add(cylZ(0.025, 0.06, nx + sx * NEON_W * 0.36, ny, z + 0.03, 10), "#c8a050", "brass");
    B.build(h);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(NEON_W, NEON_H), tmat(neonBackTex(), "paint", 0.3, { alphaTest: 0.5 }));
    back.position.set(nx, ny, nz); h.add(back);
    this.neonOff = basic(neonTex(false), 0.75, { transparent: true });
    const off = new THREE.Mesh(new THREE.PlaneGeometry(NEON_W * 0.96, NEON_H * 0.96), this.neonOff); off.position.set(nx, ny, nz + 0.012); off.layers.set(NOINK); off.renderOrder = 3; h.add(off);
    this.neonOn = basic(neonTex(true), 0, { add: true });
    const on = new THREE.Mesh(new THREE.PlaneGeometry(NEON_W * 0.96, NEON_H * 0.96), this.neonOn); on.position.set(nx, ny, nz + 0.02); on.layers.set(NOINK); on.renderOrder = 4; h.add(on);
    // THE DESKS (tall wooden desks, the top at the workers' chest, solid front panels)
    const D = new Batch(0.22), top = LDESK_Y;
    for (const [dx, , dz] of [LDESK_C, RDESK_C]) {
      D.add(rbox(DESK_W, top - 0.04, DESK_D, 0.03).translate(dx, (top - 0.04) / 2, dz), RE_PAL.desk, "paint");                  // the body
      D.add(rbox(DESK_W + 0.06, 0.05, DESK_D + 0.05, 0.02).translate(dx, top - 0.025, dz), RE_PAL.deskDk, "paint");              // the top
      for (const sx of [-1, 1]) D.add(rbox(DESK_W * 0.4, (top - 0.1) * 0.62, 0.02, 0.02).translate(dx + sx * DESK_W * 0.23, top * 0.47, dz + DESK_D / 2 + 0.006), RE_PAL.deskDk, "paint");
      for (const sx of [-1, 1]) D.add(sph(0.018, dx + sx * DESK_W * 0.1, top * 0.47, dz + DESK_D / 2 + 0.02, 1, 1, 0.6, 10), "#c8a050", "brass");   // flush round pulls (on the front, at knee height, nobody near)
      D.add(rbox(DESK_W + 0.04, 0.05, DESK_D + 0.04, 0.02).translate(dx, 0.025, dz), RE_PAL.deskDk, "paint");                    // the plinth
    }
    // the YES worker's ink pad (a red tin + a dark red pad) beside the card side + his in-tray; the right worker's neat paper stack + tray
    const [lx, , lz] = LDESK_C, [rx, , rz] = RDESK_C;
    D.add(rbox(0.17, 0.03, 0.12, 0.01).translate(lx + 0.2, top + 0.015, lz + 0.04), RE_PAL.stamp, "gloss");
    D.add(boxG(0.14, 0.008, 0.09, lx + 0.2, top + 0.031, lz + 0.04), "#7a1420", "matte");
    D.add(rbox(0.26, 0.05, 0.19, 0.01).translate(lx - 0.17, top + 0.025, lz - 0.02), RE_PAL.leftAccent, "gloss");
    D.add(rbox(0.26, 0.05, 0.19, 0.01).translate(rx + 0.16, top + 0.025, rz - 0.02), RE_PAL.rightAccent, "gloss");
    for (let i = 0; i < 6; i++) D.add(boxG(0.2, 0.008, 0.15, rx - 0.15 + (i % 2) * 0.006, top + 0.006 + i * 0.009, rz), "#fffdf6", "matte");
    D.build(h);
    for (const [x, zz] of [[lx - 0.17, lz - 0.02], [rx + 0.16, rz - 0.02], [rx - 0.15, rz]] as [number, number][]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.14), tmat(paperTex(), "paint", 0.3)); p.rotation.x = -Math.PI / 2;
      p.position.set(x, top + (x === rx - 0.15 ? 0.06 : 0.035), zz); h.add(p);
    }
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "street") {
      const A = arrowAt(id, t), lq = Math.round(A.lit * 16), cs = Math.floor(A.chase * 3) % 3;
      const { w: CW, h: CH } = ARW_PX(ARW_W, ARW_H);
      this.arrowTex.draw(`${lq}|${cs}`, (g) => drawArrowBoard(g, CW, CH, 14, lq / 16, cs / 3));
      this.arrowMat.color.setScalar(0.86 + 0.1 * A.lit);
      for (const b of this.bulbs) {
        const on = ((b.i + cs) % 3 === 0 ? 1 : 0.55) * (0.15 + 0.85 * A.lit);
        b.m.color.setRGB(0.55 + 1.3 * on, 0.45 + 1.0 * on, 0.3 + 0.45 * on);
      }
      // the "boop": the arrowhead nudges toward the ear (a tiny dip + tilt, decaying; the board does not move on 63)
      const k = A.tip * Math.sin(Math.min(1, A.tip) * Math.PI);
      this.arrowG.position.set(ARW_C[0] + 0.012 * k, ARW_C[1] - 0.025 * k, ARW_C[2]); this.arrowG.rotation.z = -0.05 * k;
    } else if (place === "club") {
      const Y = yesAt(id, t), span = SLOT_Y1 - SLOT_Y0;
      [Y.left, Y.right].forEach((v, k) => {
        const bar = this.bars[k], hi = k ? Y.rHi : Y.lHi;
        bar.visible = v > 0.004; bar.scale.y = Math.max(0.001, span * v);
        const base = new THREE.Color(k ? RE_PAL.barRight : RE_PAL.barLeft); this.barMat[k].color.copy(base).multiplyScalar(1 + 0.35 * hi + (k ? 0.5 * Y.ding : 0));
      });
      const sq = Math.round(Y.sigh * 12);
      this.sadTex.draw(`${sq}`, (g) => drawSad(g, sq / 12));
      const sk = Y.sad;
      this.sad.visible = sk > 0.01; this.sad.scale.setScalar(Math.max(0.01, sk));
      this.sad.position.set(COL_X[0], SLOT_Y0 + span * Y.left + SAD_R * Math.max(0.01, sk) * 0.92 - 0.012 * Y.sigh, SB_C[2] + 0.13);
      this.sad.rotation.z = 0.06 * Math.sin(f * 0.18) * Y.sigh;
      // the rim bulbs: a soft beat chase; each half brightens with its column's glow
      const ph = Math.floor(f / 6);
      for (const b of this.rimBulbs) {
        const hi = b.side < 0 ? Y.lHi : b.side > 0 ? Y.rHi : 0;
        const on = ((b.i + ph) % 3 === 0 ? 1 : 0.6) * (0.55 + 0.45 * hi);
        b.m.color.setRGB(0.6 + 1.0 * on, 0.5 + 0.8 * on, 0.35 + 0.45 * on);
      }
      for (let k = 0; k < 2; k++) { const hi = k ? Y.rHi : Y.lHi; this.plateMat[k].emissive.setScalar(0.55 + 0.25 * hi); }
    } else {
      const N = neonAt(id, t), on = clamp01(N.yes);
      this.neonOn.color.setScalar(on * (1.9 + 0.9 * N.pulse));
      this.neonOff.color.setScalar(0.75 * (1 - 0.6 * on));
    }
  }
}
