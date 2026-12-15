// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Past", pure functions of (id, t) keyed off story liveAt / butterflyAt /
// pieceAt / puzzleAt / picGlowAt / wallMonAt / onAirAt / delayCoverAt / cansAt / playAt. BUILT (agent b; painted faces: body_pstex.ts). The spec:
//   THE PARK (shots 1 + 4, local to PARK):
//   THE "LIVE" BOARD (LIVE_POST_C, screen LIVE_C, LIVE_W x LIVE_H; liveAt): a little cartoon outdoor screen in a chunky rounded charcoal frame
//     on ONE chunky post with a foot block (board + post are ONE fixed piece, planted in the lawn screen-left of BEAN, facing the lens): the
//     dark screen shows a red dot (liveAt.dot: a slow loop-safe pulse) + bold red "LIVE" under a fat red X (glyph drawCross) and a tilted
//     "REPLAY" STAMP (glyph drawStamp) across the lower half. The SAME in every frame of shots 1 + 4 (THE LOOP). The whole board scales with
//     LIVE_W / LIVE_H (the cam pass / lead can enlarge it: the words scale with it).
//   THE FLOWER (FLOWER_C, FLOWER_R): a big round pink cartoon bloom (8 round petals, a sunny centre, tilted to the lens) on a SHORT thick stem
//     with two round leaves; it dips softly when the butterfly lands (104 + 122; flowerTopAt follows the dip).
//   THE BRAIN STUDIO (shots 2 + 3, local to STUDIO):
//   THE WALL MONITOR (WALL_MON_C; wallMonAt): a big rounded bezel on a chunky wall mount (no cables): soft cartoon STATIC (the pattern changes
//     every 4 frames: never a strobe) until 244, then THE FINISHED PICTURE fades up 244-250 (the same art as THE PICTURE); self-lit.
//   THE PICTURE (PIC_C, PIC_W x PIC_H, tilted PIC_TILT; pieceAt / picGlowAt): a glowing light-table glass with 9 dashed jigsaw slot outlines
//     (props' drafting table carries it); the 9 JIGSAW PIECES (ink-rimmed, round knobs) together show THE PARK PICTURE; each is drawn from
//     its FLIGHT start (pieceAt.fly > 0: it leaves the mittens at tossPt(k)) along pieceFlyPt to its slot piecePt(k), turning flat as it
//     flies, snapping with a tiny squash (pieceAt.snap); COMPLETE + SETTLED from 244; the glass glows up (picGlowAt).
//   THE "ON AIR" LAMP (ONAIR_C; onAirAt): a chunky rounded charcoal box on a short wall block with a little visor, a red glass face with fat
//     cream "ON AIR": dim plum before 301, emissive by onAirAt.on (0.4 on the cut, the overshoot 303, a faint hum).
//   THE EDIT MONITOR (EDMON_C; onAirAt.mon + playAt): a rounded bezel on a chunky wall mount: standby blue, warming up to a paused park frame
//     (a pause icon), ON 479+ THE MOVIE plays (the butterfly lands on the flower, BEAN smiles, a progress bar), the green "SYNCED" STAMP
//     slams on (stampAt 509 + a 2-frame fade-in), SETTLED ON 509, held.
//   THE DELAY CLOCK (CLOCK_C, CLOCK_R; delayCoverAt): a chunky teal drum clock on two round feet, a cream face, the hands at 10 + 2 (ten to
//     two), the red GAP WEDGE = the big lower sector between them with bold white "DELAY" (soft pulse 330-358); THE blue "LIVE" COVER slides
//     out of a little pocket on the clock's screen-left rim along a top rail 359-366 over the wedge (its leading edge = clockBodyAt.coverEdge),
//     SETTLED from 367.
//   THE CONVEYOR (BELT_A -> BELT_B at BELT_Y; cansAt): a chunky box belt at CHEST height (rounded side rails, end rollers, block legs, an end
//     stop at BELT_B) + a short feeder from the LEFT wall hatch (a's frame) to BELT_A; the soft square FLAP in the hatch swings as each can
//     passes. NO tubes, pipes or chutes.
//   THE FILM CANS (CANS / cansAt -> canBodyAt): three chunky round film cans standing on edge in little cradles, lids square to the belt,
//     each a colour with a cream label sticker + bold ink "EARS" / "TOUCH" / "EYES", lids square off the belt toward C3belt's side
//     (coplanar: the labels never overlap in a 3/4 view); they slide (the labels stay upright), keep a can's width
//     apart (canBodyAt spaces them: they leave the hatch one after another, the slots are unchanged), bump on arrival, EYES wobbles.
//   THE PLAY DOME (PLAY_C, PLAY_R; playAt): a big round green DOME on a chunky round base with a white play triangle (no text); pressed down
//     ON 479 (squash ~40 %), glowing green from 479.
// Rules: nothing pops (scale / ease in); text spelled exactly ("LIVE", "REPLAY", "ON AIR", "DELAY", "LIVE", "EARS", "TOUCH", "EYES",
// "SYNCED" are the ONLY words here); nothing in the watermark corner; nothing over faces; NO pipes / hoses / tubes / cables anywhere.
import * as THREE from "three";
import {
  SHOTS, PARK, STUDIO, V3, Place, PS_PAL, FPS, LIVE_POST_C, LIVE_C, LIVE_W, LIVE_H, FLOWER_C, FLOWER_R, WALL_MON_C, WALL_MON_W, WALL_MON_H,
  PIC_C, PIC_W, PIC_H, PIC_TILT, ONAIR_C, ONAIR_W, ONAIR_H, EDMON_C, EDMON_W, EDMON_H, CLOCK_C, CLOCK_R, PLAY_C, PLAY_R, BELT_A, BELT_B, BELT_W,
  BELT_Y, CAN_R, CANS, CREW_L, CREW_CHEST_Y, PIECES, ST_X0, ST_BACK_Z, CAMS,
  liveAt, wallMonAt, onAirAt, delayCoverAt, cansAt, playAt, pieceAt, pieceWho, piecePt, canPt, picGlowAt, smooth, clamp01,
} from "./story";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { Batch, tmat, sph, cylY, cylX, boxG } from "./body_mat";
import { rbox } from "./body_kit";
import {
  DynTex, stex, drawLiveBoard, LIVE_RIM, drawPiece, PIECE_PAD, drawLightTable, drawStatic, drawOnAir, drawEdMon, drawClockFace, drawCover,
  drawCanLid,
} from "./body_pstex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const place = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.translate(x, y, z); return g; };
const phong = (hex: string, o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: hex, ...o }));

// ---------------- local layout (metres) ----------------
/** THE "LIVE" BOARD's whole face (frame rim included): the screen is LIVE_W x LIVE_H */
export const LIVE_FACE_H = LIVE_H / (1 - 2 * LIVE_RIM), LIVE_FACE_W = LIVE_W + 2 * LIVE_RIM * LIVE_FACE_H;
/** one jigsaw piece's cell (PIC_W / 3 x PIC_H / 3) and its card (the cell + the knob pad each side) */
export const PIECE_W = PIC_W / 3, PIECE_H = PIC_H / 3, PIECE_CARD_W = PIECE_W * (1 + 2 * PIECE_PAD), PIECE_CARD_H = PIECE_H * (1 + 2 * PIECE_PAD);
const PIECE_PX = { w: 384, h: Math.round((384 * PIECE_CARD_H) / PIECE_CARD_W) };
const pieceTexes: THREE.Texture[] = [];
/** jigsaw piece k's painted card texture (alpha outside the outline; cast may reuse it for the HELD piece: same size PIECE_CARD_W x _H) */
export const pieceTex = (k: number) => {
  if (!pieceTexes[k]) pieceTexes[k] = stex(`ps_piece${k}`, PIECE_PX.w, PIECE_PX.h, (g) => drawPiece(g, PIECE_PX.w, PIECE_PX.h, k));
  return pieceTexes[k];
};
/** THE DELAY CLOCK: the face radius, the drum depth; THE "LIVE" COVER panel (clock-local: z = screen-left +, y up) */
const CLK_FACE = CLOCK_R * 0.9, CLK_D = 0.16;
export const COVER = { z0: 0.94 * CLOCK_R, z1: -0.86 * CLOCK_R, yTop: -0.06 * CLOCK_R, yBot: -0.84 * CLOCK_R };
/** THE FILM CANS: the drawn lid radius (a touch bigger than CAN_R: the cradle hides the difference), the can depth, the min spacing (m) */
export const CAN_LID_R = 0.17, CAN_DEPTH = 0.09, CAN_GAP = 0.36;   // cam pass: a touch bigger (labels >= 6 % in C3belt), slots 0.36 m apart
/** THE CONVEYOR: the belt line + length, the feeder from the left-wall hatch to BELT_A (metres along -x before A) */
const BELT_X = BELT_A[0], BELT_LEN = Math.hypot(BELT_B[0] - BELT_A[0], BELT_B[2] - BELT_A[2]), FEED = BELT_A[0] - ST_X0;
/** the cans' lids face square off the belt (perpendicular to it, on C3belt's side): the three lids are COPLANAR, so from any 3/4 view the
 *  labels never overlap one another (foreshortening narrows them, their height stays); fixed (they never turn while the camera glides) */
const CAN_YAW = (() => {
  const k = CAMS[3][2], p = canPt(0.85), dx = BELT_B[0] - BELT_A[0], dz = BELT_B[2] - BELT_A[2], L = Math.hypot(dx, dz);
  let nx = -dz / L, nz = dx / L;
  if (nx * (k.pos[0] - p[0]) + nz * (k.pos[2] - p[2]) < 0) { nx = -nx; nz = -nz; }
  return Math.atan2(nx, nz);
})();

// ---------------- CONTRACTS (world metres) ----------------
/** THE "LIVE" BOARD: C (world screen centre) + liveAt */
export const liveBodyAt = (id: number, t: number) => ({ ...liveAt(id, t), C: at(PARK, ...LIVE_C) });
/** THE FLOWER's dip (m, <= 0) when the butterfly lands (104 + 122) */
const flowerDip = (t: number) => { const f = t * FPS; let d = 0; for (const p of [104, 122]) if (f >= p) d -= 0.028 * Math.sin((f - p) * 0.42) * Math.exp(-(f - p) / 7); return d; };
/** THE FLOWER: the perch point on top of its head (world; fx's butterfly sits here; follows the dip) */
export const flowerTopAt = (t: number): V3 => at(PARK, FLOWER_C[0], FLOWER_C[1] + FLOWER_R * 0.6 + flowerDip(t), FLOWER_C[2]);
/** the TOSS point of jigsaw piece k (world): where it leaves the tossing crew member's mittens (cast holds it there until pieceAt.fly > 0;
 *  body draws it from then on): in front of that worker's chest, toward the table */
// (QA fix B3) the held piece sits at CHEST height below the mouth (c2 on its step: + its sole height): never across a face
export const tossPt = (k: number): V3 => { const L = CREW_L[pieceWho(k)]; return at(STUDIO, L[0] * 0.82, L[1] + CREW_CHEST_Y - 0.06, L[2] + 0.12); };
/** jigsaw piece k's centre while flying (world; a short arc from tossPt to its slot); null before the toss */
export const pieceFlyPt = (t: number, k: number): V3 | null => {
  const P = pieceAt(t, k);
  if (P.fly <= 0) return null;
  const p = lerp3(tossPt(k), piecePt(k), P.fly);
  return [p[0], p[1] + 0.18 * Math.sin(Math.PI * P.fly), p[2]];
};
/** THE DELAY CLOCK: C (world centre) + delayCoverAt; coverEdge = the "LIVE" cover's leading edge (world, at the panel's mid height: the
 *  editor's open palm meets it 357-368; it slides from the pocket (screen-left, +z) to the far rim (screen-right, -z)) */
export const clockBodyAt = (t: number) => {
  const D = delayCoverAt(t), C = at(STUDIO, ...CLOCK_C);
  return { ...D, C, coverEdge: [C[0] + CLK_D / 2 + 0.03, C[1] + (COVER.yTop + COVER.yBot) / 2, C[2] + COVER.z0 + (COVER.z1 - COVER.z0) * D.cover] as V3 };
};
/** THE PLAY DOME: top (world: the dome's top, where the editor's flat palm lands ON 479) + playAt */
export const playBodyAt = (id: number, t: number) => { const P = playAt(id, t); return { ...P, top: at(STUDIO, PLAY_C[0], PLAY_C[1] + PLAY_R * (1 - 0.4 * P.press), PLAY_C[2]) as V3 }; };
/** the cans' path: d metres along the line (d >= 0: BELT_A -> BELT_B; d < 0: the feeder from the hatch, toward -x) */
const pathPt = (d: number): V3 => {
  const c = canPt(0);
  if (d >= 0) return canPt(Math.min(1, d / BELT_LEN));
  return [c[0] + d, c[1], c[2]];
};
/** the cans' path distances now (spaced: a trailing can keeps CAN_GAP behind the one ahead; the slots are unchanged) */
const canDist = (t: number) => {
  const C = cansAt(t), d = C.map((c) => c.u * BELT_LEN);
  const order = [0, 1, 2].sort((a, b) => d[b] - d[a]);
  for (let j = 1; j < 3; j++) d[order[j]] = Math.min(d[order[j]], d[order[j - 1]] - CAN_GAP);
  // before 404 every can waits inside the wall
  return d.map((v, i) => (t * FPS < CANS[i].f0 ? -FEED - 0.5 : v));
};
/** THE FILM CAN i (CANS index): its world centre now (spaced; inside the hatch before it comes out) */
export const canBodyAt = (t: number, i: number): V3 => pathPt(canDist(t)[i]);
/** THE ON AIR LAMP: C (world) + onAirAt (lightfx centres its bloom here) */
export const onAirBodyAt = (id: number, t: number) => ({ ...onAirAt(id, t), C: at(STUDIO, ...ONAIR_C) });
/** THE WALL MONITOR + THE EDIT MONITOR centres (world; lightfx glows) */
export const wallMonBodyAt = (t: number) => ({ ...wallMonAt(t), C: at(STUDIO, ...WALL_MON_C) });
export const edMonBodyAt = (id: number, t: number) => ({ ...playAt(id, t), mon: onAirAt(id, t).mon, C: at(STUDIO, ...EDMON_C) });

const q = (v: number, n: number) => Math.round(v * n) / n;

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), studio: new THREE.Group() };
  // park
  private board = new DynTex(1024, Math.round((1024 * LIVE_FACE_H) / LIVE_FACE_W));
  private flowerHead = new THREE.Group();
  // studio
  private wallTex = new DynTex(1024, Math.round((1024 * WALL_MON_H) / WALL_MON_W)); private wallMat!: THREE.MeshPhongMaterial;
  private glass!: THREE.MeshPhongMaterial; private pieces: THREE.Mesh[] = [];
  private lampMat!: THREE.MeshPhongMaterial;
  private edTex = new DynTex(1024, Math.round((1024 * EDMON_H) / EDMON_W)); private edMat!: THREE.MeshPhongMaterial;
  private clockTex = new DynTex(768, 768);
  private cover!: THREE.Mesh; private coverTex!: THREE.Texture;
  private cans: THREE.Group[] = []; private flap = new THREE.Group(); private beltTex!: THREE.Texture;
  private dome = new THREE.Group(); private domeMat!: THREE.MeshPhongMaterial;
  constructor() {
    const p = this.groups.park, s = this.groups.studio;
    this.root.add(p, s); p.position.set(...PARK); s.position.set(...STUDIO);
    this.buildBoard(p); this.buildFlower(p);
    this.buildWallMon(s); this.buildPicture(s); this.buildOnAir(s); this.buildEdMon(s); this.buildClock(s); this.buildBelt(s); this.buildDome(s);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE "LIVE" BOARD =======================
  private buildBoard(p: THREE.Group) {
    const [x, y, z] = LIVE_C, [px, , pz] = LIVE_POST_C, W = LIVE_FACE_W, H = LIVE_FACE_H, yb = y - H / 2;
    const B = new Batch(0.2);
    B.add(place(rbox(W + 0.02, H + 0.02, 0.08, 0.035), x, y, z - 0.035), PS_PAL.liveFrameDk);           // the board's body
    B.add(place(rbox(0.11, yb + 0.04, 0.09, 0.03), px, (yb + 0.04) / 2, pz), PS_PAL.livePost);           // the chunky post (into the board)
    B.add(place(rbox(0.26, 0.07, 0.2, 0.03), px, 0.035, pz), PS_PAL.liveFrameDk);                        // its foot block on the lawn
    B.add(place(rbox(0.2, 0.06, 0.1, 0.02), px, yb - 0.01, pz - 0.01), PS_PAL.liveFrameDk);              // the collar under the board
    B.build(p, true);
    this.board.draw("init", (g) => drawLiveBoard(g, this.board.w, this.board.h, 0.5));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(W, H), tmat(this.board.tex, "paint", 0.32, { alphaTest: 0.5 }));
    face.position.set(x, y, z + 0.006); p.add(face);
  }
  // ======================= THE FLOWER =======================
  private buildFlower(p: THREE.Group) {
    const [x, y, z] = FLOWER_C, R = FLOWER_R;
    const B = new Batch(0.25);
    B.add(cylY(0.022, y - R * 0.3, x, (y - R * 0.3) / 2, z, 12, 0.026), PS_PAL.leaf);                     // the short thick stem
    B.add(place(sph(0.09, 0, 0, 0, 1, 0.32, 0.55, 14), x - 0.08, y * 0.32, z + 0.02), "#4aa04a");        // two round leaves
    B.add(place(sph(0.08, 0, 0, 0, 1, 0.32, 0.55, 14), x + 0.075, y * 0.5, z + 0.01), "#4aa04a");
    B.build(p, true);
    this.flowerHead.position.set(x, y, z); this.flowerHead.rotation.set(-0.55, 0.1, 0); p.add(this.flowerHead);
    const H = new Batch(0.3);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; const g = sph(R * 0.55, 0, 0, 0, 1, 0.72, 0.32, 16); g.rotateZ(a); H.add(place(g, Math.cos(a) * R * 0.78, Math.sin(a) * R * 0.78, -0.004), PS_PAL.flowerHero); }
    H.add(sph(R * 0.5, 0, 0, 0.01, 1, 1, 0.55, 18), PS_PAL.flowerEye);
    H.add(sph(R * 0.62, 0, 0, -0.02, 1, 1, 0.4, 14), PS_PAL.leaf);
    H.build(this.flowerHead, true);
  }
  // ======================= THE WALL MONITOR =======================
  private buildWallMon(s: THREE.Group) {
    const [x, y] = WALL_MON_C, zw = ST_BACK_Z, W = WALL_MON_W, H = WALL_MON_H;
    const B = new Batch(0.15);
    B.add(place(rbox(0.7, 0.5, 0.08, 0.03), x, y, zw + 0.04), PS_PAL.bezelDk);                              // the chunky wall mount
    B.add(place(rbox(W + 0.16, H + 0.16, 0.12, 0.06), x, y, zw + 0.14), PS_PAL.bezel);                     // the bezel
    B.add(place(sph(0.022, 0, 0, 0, 1, 1, 0.5, 10), x + W / 2 - 0.02, y - H / 2 - 0.04, zw + 0.2), "#7aff9a", "gloss"); // a tiny power LED
    B.build(s, true);
    this.wallTex.draw("init", (g) => drawStatic(g, this.wallTex.w, this.wallTex.h, 0, 0));
    this.wallMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: this.wallTex.tex, emissiveMap: this.wallTex.tex, emissive: new THREE.Color(0.85, 0.85, 0.85), specular: new THREE.Color(0.2, 0.2, 0.2), shininess: 60 }));
    this.wallMat.color.setScalar(0.12);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.wallMat); sc.position.set(x, y, zw + 0.205); s.add(sc);
  }
  // ======================= THE PICTURE (glass + pieces) =======================
  private buildPicture(s: THREE.Group) {
    const [x, y, z] = PIC_C;
    const gt = stex("ps_lighttable", 1024, Math.round((1024 * PIC_H) / PIC_W), (g) => drawLightTable(g, 1024, Math.round((1024 * PIC_H) / PIC_W)));
    this.glass = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: gt, emissiveMap: gt, emissive: new THREE.Color(0.16, 0.16, 0.16), specular: new THREE.Color(0.3, 0.3, 0.3), shininess: 70 }));
    const gm = new THREE.Mesh(new THREE.PlaneGeometry(PIC_W, PIC_H), this.glass); gm.position.set(x, y, z); gm.rotation.x = -PIC_TILT; s.add(gm);
    for (let k = 0; k < PIECES.length; k++) {
      const pm = tmat(pieceTex(k), "paint", 0.62, { alphaTest: 0.5, side: THREE.DoubleSide }); pm.color.setScalar(0.42);   // mostly self-lit: the art keeps its colours on the bright light table
      const m = new THREE.Mesh(new THREE.PlaneGeometry(PIECE_CARD_W, PIECE_CARD_H), pm);
      m.visible = false; m.rotation.order = "XYZ"; s.add(m); this.pieces.push(m);
    }
  }
  // ======================= THE "ON AIR" LAMP =======================
  private buildOnAir(s: THREE.Group) {
    const [, y, z] = ONAIR_C, x0 = ST_X0, W = ONAIR_W, H = ONAIR_H, D = 0.15;
    const B = new Batch(0.15);
    B.add(place(rbox(0.06, H * 0.6, W * 0.4, 0.02), x0 + 0.03, y, z), PS_PAL.bezelDk);                      // the short wall block
    B.add(place(rbox(D, H + 0.1, W + 0.1, 0.045), x0 + 0.06 + D / 2, y, z), PS_PAL.onAirBox);              // the lamp box
    B.add(place(rbox(D * 0.7, 0.035, W + 0.14, 0.015), x0 + 0.06 + D * 0.75, y + H / 2 + 0.065, z), PS_PAL.bezelDk); // the little visor
    B.build(s, true);
    const tex = stex("ps_onair", 1024, Math.round((1024 * H) / W), (g) => drawOnAir(g, 1024, Math.round((1024 * H) / W)));
    this.lampMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: tex, emissiveMap: tex, emissive: new THREE.Color(0, 0, 0), specular: new THREE.Color(0.6, 0.6, 0.6), shininess: 90 }));
    const f = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.lampMat); f.rotation.y = Math.PI / 2; f.position.set(x0 + 0.06 + D + 0.003, y, z); s.add(f);
  }
  // ======================= THE EDIT MONITOR =======================
  private buildEdMon(s: THREE.Group) {
    const [, y, z] = EDMON_C, x0 = ST_X0, W = EDMON_W, H = EDMON_H;
    const B = new Batch(0.15);
    B.add(place(rbox(0.08, 0.4, 0.5, 0.03), x0 + 0.04, y, z), PS_PAL.bezelDk);
    B.add(place(rbox(0.11, H + 0.14, W + 0.14, 0.05), x0 + 0.08 + 0.055, y, z), PS_PAL.bezel);
    B.add(place(sph(0.02, 0, 0, 0, 0.5, 1, 1, 10), x0 + 0.195, y - H / 2 - 0.035, z - W / 2 + 0.03), "#7aff9a", "gloss");
    B.build(s, true);
    this.edTex.draw("init", (g) => drawEdMon(g, this.edTex.w, this.edTex.h, 0, 0, 0, 0, 0));
    this.edMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: this.edTex.tex, emissiveMap: this.edTex.tex, emissive: new THREE.Color(0.2, 0.2, 0.2), specular: new THREE.Color(0.2, 0.2, 0.2), shininess: 60 }));
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.edMat); sc.rotation.y = Math.PI / 2; sc.position.set(x0 + 0.08 + 0.11 + 0.003, y, z); s.add(sc);
  }
  // ======================= THE DELAY CLOCK + THE "LIVE" COVER =======================
  private buildClock(s: THREE.Group) {
    const g = new THREE.Group(); g.position.set(...CLOCK_C); s.add(g);
    const R = CLOCK_R;
    const B = new Batch(0.2);
    B.add(cylX(R, CLK_D, 0, 0, 0, 40), PS_PAL.clockBody);                                                    // the drum
    B.add(place(new THREE.TorusGeometry(R * 0.95, R * 0.07, 10, 40).rotateY(Math.PI / 2), CLK_D / 2, 0, 0), PS_PAL.clockBodyDk); // the front bezel
    for (const sz of [-1, 1]) B.add(place(sph(R * 0.2, 0, 0, 0, 1, 0.55, 1, 14), 0, -R * 0.98, sz * R * 0.5), PS_PAL.clockBodyDk); // two round feet
    // the cover's top rail (chunky, across the face) + the pocket on the screen-left rim
    B.add(place(rbox(0.04, 0.035, COVER.z0 - COVER.z1 + 0.08, 0.012), CLK_D / 2 + 0.05, COVER.yTop + 0.02, (COVER.z0 + COVER.z1) / 2), PS_PAL.bezelDk);
    // (QA fix B4) the pocket is a short ROUNDED TAB (wide + soft corners), never a tall bare rod
    B.add(place(rbox(0.07, COVER.yTop - COVER.yBot + 0.02, 0.13, 0.055), CLK_D / 2 + 0.04, (COVER.yTop + COVER.yBot) / 2, COVER.z0 + 0.05), PS_PAL.liveBlue);
    B.build(g, true);
    this.clockTex.draw("init", (gg) => drawClockFace(gg, 768, 0));
    const face = new THREE.Mesh(new THREE.CircleGeometry(CLK_FACE, 48), tmat(this.clockTex.tex, "paint", 0.3));
    face.rotation.y = Math.PI / 2; face.position.set(CLK_D / 2 + 0.004, 0, 0); g.add(face);
    // THE "LIVE" COVER panel (slides out of the pocket: the visible part grows from the pocket edge; the texture slides with it)
    const cw = COVER.z0 - COVER.z1, ch = COVER.yTop - COVER.yBot;
    this.coverTex = stex("ps_cover", 768, Math.round((768 * ch) / cw), (gg) => drawCover(gg, 768, Math.round((768 * ch) / cw)));
    this.cover = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), tmat(this.coverTex, "paint", 0.3, { alphaTest: 0.5 }));
    this.cover.rotation.y = Math.PI / 2; this.cover.position.set(CLK_D / 2 + 0.03, (COVER.yTop + COVER.yBot) / 2, 0); this.cover.visible = false; g.add(this.cover);
  }
  // ======================= THE CONVEYOR + THE FILM CANS =======================
  private buildBelt(s: THREE.Group) {
    const x = BELT_X, za = BELT_A[2], zb = BELT_B[2], L = za - zb, zc = (za + zb) / 2, y = BELT_Y, w = BELT_W;
    const B = new Batch(0.18);
    for (const sx of [-1, 1]) B.add(place(rbox(0.06, 0.1, L + 0.1, 0.025), x + sx * (w / 2 + 0.03), y - 0.035, zc), PS_PAL.beltFrame);   // side rails (lip 1.5 cm above the belt)
    B.add(place(rbox(w + 0.04, 0.1, L, 0.02), x, y - 0.08, zc), PS_PAL.beltDk);                                                      // the body under the belt
    for (const zz of [za - 0.12, zc, zb + 0.3]) B.add(place(rbox(w * 0.7, y - 0.13, 0.12, 0.03), x, (y - 0.13) / 2, zz), PS_PAL.beltDk); // block legs
    for (const zz of [za, zb]) B.add(cylX(0.055, w + 0.02, x, y - 0.05, zz, 16), PS_PAL.bezel);                                     // end rollers
    B.add(place(rbox(w + 0.1, 0.14, 0.07, 0.025), x, y + 0.04, zb - 0.22), PS_PAL.beltFrame);                                          // the end stop
    // the feeder from the wall hatch to BELT_A (along x)
    const fx0 = ST_X0 + 0.02, fxc = (fx0 + x - w / 2) / 2, fl = x - w / 2 - fx0;
    for (const sz of [-1, 1]) B.add(place(rbox(fl + 0.06, 0.1, 0.06, 0.025), fxc, y - 0.035, za + sz * (w / 2 + 0.03)), PS_PAL.beltFrame);
    B.add(place(rbox(fl, 0.1, w + 0.04, 0.02), fxc, y - 0.08, za), PS_PAL.beltDk);
    B.add(place(rbox(0.12, y - 0.13, w * 0.7, 0.03), fx0 + 0.25, (y - 0.13) / 2, za), PS_PAL.beltDk);
    B.build(s, true);
    // the belt surfaces (ribbed, scrolling)
    this.beltTex = stex("ps_belt", 64, 256, (g) => { g.fillStyle = PS_PAL.belt; g.fillRect(0, 0, 64, 256); for (let i = 0; i < 8; i++) { g.fillStyle = "#2a2a36"; g.fillRect(0, i * 32, 64, 10); } });
    this.beltTex.wrapS = this.beltTex.wrapT = THREE.RepeatWrapping; this.beltTex.repeat.set(1, L / 0.12);
    const bm = new THREE.Mesh(new THREE.PlaneGeometry(w, L), tmat(this.beltTex, "rubber", 0.1)); bm.rotation.x = -Math.PI / 2; bm.position.set(x, y + 0.001, zc); s.add(bm);
    const ft = this.beltTex.clone(); ft.needsUpdate = true; ft.repeat.set(1, fl / 0.12);
    const fm = new THREE.Mesh(new THREE.PlaneGeometry(w, fl), tmat(ft, "rubber", 0.1)); fm.rotation.set(-Math.PI / 2, 0, Math.PI / 2); fm.position.set(fxc, y + 0.001, za); s.add(fm);
    // THE HATCH FLAP (a soft square panel hinged at its top, in a's hatch frame)
    this.flap.position.set(ST_X0 + 0.1, y + 0.47, za); s.add(this.flap);
    const F = new Batch(0.2);
    F.add(place(rbox(0.035, 0.44, 0.5, 0.03), 0, -0.22, 0), PS_PAL.panelDk);
    F.add(place(rbox(0.045, 0.05, 0.52, 0.02), 0, -0.02, 0), PS_PAL.bezelDk);
    F.build(this.flap, true);
    // THE FILM CANS
    for (const c of CANS) {
      const grp = new THREE.Group(); grp.rotation.y = CAN_YAW; s.add(grp);
      const tintHex = c.key === "ears" ? PS_PAL.canEars : c.key === "touch" ? PS_PAL.canTouch : PS_PAL.canEyes;
      const C = new Batch(0.25);
      const body = new THREE.CylinderGeometry(CAN_LID_R, CAN_LID_R, CAN_DEPTH, 40); body.rotateX(Math.PI / 2);
      C.add(body, new THREE.Color(tintHex).multiplyScalar(0.82).getStyle(), "gloss");
      const rim = new THREE.TorusGeometry(CAN_LID_R * 0.99, 0.012, 8, 40); C.add(place(rim, 0, 0, CAN_DEPTH / 2), new THREE.Color(tintHex).multiplyScalar(0.65).getStyle(), "gloss");
      C.build(grp, true);
      // the cradle (moves with the can, sits on the belt)
      const K = new Batch(0.2);
      K.add(place(rbox(0.26, 0.07, CAN_DEPTH + 0.04, 0.02), 0, -(canPt(0)[1] - BELT_Y) + 0.035, -0.01), PS_PAL.bezelDk);
      for (const sx of [-1, 1]) K.add(place(rbox(0.05, 0.06, CAN_DEPTH, 0.02), sx * 0.12, -(canPt(0)[1] - BELT_Y) + 0.08, -0.01), PS_PAL.bezelDk);   // low cheeks: below the label
      K.build(grp, true);
      const S = CAN_LID_R * 2 / 0.88, tex = stex(`ps_can_${c.key}`, 512, 512, (g) => drawCanLid(g, 512, tintHex, c.label));
      const lid = new THREE.Mesh(new THREE.PlaneGeometry(S, S), tmat(tex, "paint", 0.3, { alphaTest: 0.5 })); lid.position.z = CAN_DEPTH / 2 + 0.014; grp.add(lid);
      grp.visible = false; this.cans.push(grp);
    }
  }
  // ======================= THE PLAY DOME =======================
  private buildDome(s: THREE.Group) {
    const [x, y, z] = PLAY_C, R = PLAY_R;
    const B = new Batch(0.2);
    B.add(cylY(R * 1.35, y - 0.5 + 0.005, x, (y + 0.5) / 2, z, 32, R * 1.45), PS_PAL.bezel);
    B.add(place(new THREE.TorusGeometry(R * 1.12, R * 0.12, 10, 32).rotateX(Math.PI / 2), x, y + 0.004, z), PS_PAL.bezelDk);
    B.build(s, true);
    this.dome.position.set(x, y, z); s.add(this.dome);
    this.domeMat = twoTone(new THREE.MeshPhongMaterial({ color: PS_PAL.play, emissive: new THREE.Color(0, 0, 0), specular: new THREE.Color(0.7, 0.7, 0.7), shininess: 90 }));
    const d = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), this.domeMat); d.castShadow = true; this.dome.add(d);
    // the white play triangle on the dome's front shoulder (faces +x, points screen-right = -z)
    const tri = new THREE.Shape(); tri.moveTo(-0.045, 0.05); tri.lineTo(0.05, 0); tri.lineTo(-0.045, -0.05); tri.closePath();
    const tg = new THREE.ExtrudeGeometry(tri, { depth: 0.012, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2 });
    const tm = new THREE.Mesh(tg, phong("#ffffff", { emissive: new THREE.Color(0.25, 0.25, 0.25) }));
    const a = 0.75; tm.position.set(Math.sin(a) * R * 0.97, Math.cos(a) * R * 0.97, 0); tm.rotation.order = "YXZ"; tm.rotation.y = Math.PI / 2; tm.rotation.x = -(Math.PI / 2 - a); this.dome.add(tm);
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place, F = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === pl;
    if (pl === "park") {
      const L = liveAt(id, t), d = q(L.dot, 8);
      this.board.draw(String(d), (g) => drawLiveBoard(g, this.board.w, this.board.h, d));
      this.flowerHead.position.y = FLOWER_C[1] + flowerDip(t);
      return;
    }
    // ---- THE PICTURE BAY ----
    const W = wallMonAt(t), step = Math.floor(F / 4), pic = q(W.pic, 12);
    this.wallTex.draw(`${pic < 1 ? step : "x"}_${pic}`, (g) => drawStatic(g, this.wallTex.w, this.wallTex.h, step, pic));
    const gl = picGlowAt(t); this.glass.emissive.setScalar(0.16 + 0.3 * gl);
    this.pieces.forEach((m, k) => {
      const P = pieceAt(t, k), fp = pieceFlyPt(t, k);
      m.visible = id === 2 && !!fp;
      if (!fp) return;
      const n: V3 = [0, Math.sin(PIC_TILT), Math.cos(PIC_TILT)], lift = 0.006;
      m.position.set(fp[0] - STUDIO[0] + n[0] * lift, fp[1] + n[1] * lift, fp[2] + n[2] * lift);
      const u = smooth(P.fly), spin = (1 - u) * (k % 2 ? 1.4 : -1.4);
      m.rotation.set(-PIC_TILT * u - 0.2 * (1 - u), 0, spin);
      const sq = 1 + 0.1 * Math.sin(Math.PI * clamp01(P.snap)) * (P.snap < 1 ? 1 : 0);
      m.scale.set(sq, sq, 1);
    });
    // ---- THE CONTROL CORNER ----
    const On = onAirAt(id, t), on = Math.max(0, On.on) * (1 + 0.03 * On.buzz);
    this.lampMat.emissive.setScalar(0.22 + 0.78 * Math.min(1.15, on)); this.lampMat.color.setScalar(0.08);   // self-lit: the glass shows its own colours (the look's wash never bleaches it)
    const Pl = playAt(id, t), sk = clamp01((F - 501) / 2);
    const mon = q(On.mon, 16), mv = q(Pl.movie, 16), ph = Pl.movie > 0 ? Math.floor(Pl.ph / 2) * 2 : 0, sy = q(Pl.synced, 50);
    this.edTex.draw(`${mon}_${mv}_${ph}_${sy}_${q(sk, 4)}`, (g) => drawEdMon(g, this.edTex.w, this.edTex.h, mon, mv, ph, sy, q(sk, 4)));
    this.edMat.emissive.setScalar(0.3 + 0.62 * On.mon); this.edMat.color.setScalar(0.12);
    const D = delayCoverAt(t), wq = q(D.wedge, 8);
    this.clockTex.draw(String(wq), (g) => drawClockFace(g, 768, wq));
    const cv = D.cover;
    this.cover.visible = id === 3 && cv > 0.002;
    if (this.cover.visible) {
      const cw = COVER.z0 - COVER.z1, zEdge = COVER.z0 - cw * cv;
      this.cover.scale.x = cv; this.cover.position.z = (COVER.z0 + zEdge) / 2;
      this.coverTex.repeat.x = cv; this.coverTex.offset.x = 1 - cv;
    }
    // the cans + the belt scroll + the flap
    const dd = canDist(t), Cs = cansAt(t);
    this.cans.forEach((g, i) => {
      const dist = dd[i], p = pathPt(dist);
      g.visible = id === 3 && dist > -FEED + 0.05;
      g.position.set(p[0] - STUDIO[0], p[1], p[2]);
      const a = Cs[i].arrived, wob = Cs[i].wob;
      g.scale.set(1 + 0.05 * a, 1 - 0.08 * a, 1 + 0.05 * a);
      g.rotation.set(0, CAN_YAW, 0.12 * wob); g.position.y += 0.012 * Math.abs(wob);
    });
    const moving = F < 404 ? 0 : Math.min(F, 452) - 404;
    this.beltTex.offset.y = -moving * 0.08;
    let fl = 0; for (const v of dd) fl = Math.max(fl, Math.exp(-(((v + FEED - 0.12) / 0.2) ** 2)));
    this.flap.rotation.z = 0.9 * fl;
    // the dome
    const pr = Pl.press; this.dome.scale.set(1 + 0.1 * pr, 1 - 0.4 * pr, 1 + 0.1 * pr);
    const lit = Pl.lit; this.domeMat.emissive.setRGB(0.15 * lit, 0.75 * lit, 0.3 * lit);
  }
}
void NOINK; void boxG;
