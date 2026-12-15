// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Bones", pure functions of (id, t) keyed off story deadAt / aliveAt /
// munchAt / buildAt / dayAt / floodAt / planAt / planBlockAt / planGlowAt / yearsAt. BUILT (agent b). The spec:
//   THE PARK (shot 1, local to PARK): THE EXHIBIT (screen-right of BEAN; C1plinth 100-136):
//   THE TWO PLINTHS (ROCK_PLINTH_C, BRICK_PLINTH_C; PLINTH_W x PLINTH_D, top PLINTH_H): little cream marble museum plinths (a stepped base, a
//     square column, a moulded cap; ink lines).
//   THE DEAD ROCK (ROCK_C, ROCK_R): a lumpy grey cartoon rock (dull, speckles; NOT a skull, NOT a bone) sitting ON the left plinth's cap;
//     deadAt.thunk: a heavy little squash-wobble about its base ON "dead" 121.
//   THE "DEAD ROCK" PLATE (DEAD_PLATE_C, DEAD_PLATE_W x DEAD_PLATE_H on the rock plinth's front): a gold rim, a cream plate, TWO lines "DEAD"
//     / "ROCK" in fat plum capitals (cap 0.087 m each = the plate's full height), there from the start; THE RED MARKER X (glyph drawCross:
//     deadAt.s1 113-116, s2 116-119) drawn INTO the plate's canvas (redrawn only while a stroke grows), SETTLED from 119.
//   THE LIVING BONE BRICK (BRICK_C, BRICK_S): the SAME bone brick as the site's (body_bnkit brickGeo), 0.40 x 0.26 x BRICK_S, sitting ON the
//     right plinth's cap: dull (a greyed tint) + still until "rock" 128, then ALIVE (aliveAt): the tint warms to cream + a warm inner glow
//     (emissive brickGlow), a gentle breathing squash about its base, a tiny happy face (two dot eyes with shines + a smile + rosy cheeks)
//     opening 129-133 (eyes grow from 0: never a pop).
//   THE BONE SITE (shots 2 + 3, local to BONE):
//   THE OLD WALL (OLD_WALL_C; 4 courses x 4 bricks on the story slots oldBrickPt): DULL GREY old bricks (speckles, NO cracks). The bricks of
//     MUNCH_BITES are eaten one by one: ON the bite frame the brick swaps to its BITTEN variant (a cute two-scallop bite out of its top edge),
//     then shrinks into its base over the 3 frames after (munchAt's p), gone from bite + 3. Crumbs = fx.
//   THE NEW WALL (NEW_WALL_C; 4 courses x 4 fresh WHITE bricks) + the LAID bricks (slots newBrickPt(k), k < BUILD_LAYS.length): brick k is
//     drawn FROM ITS LAY FRAME ON (f >= BUILD_LAYS[k]; cast draws the carried brick BEFORE that frame, the SAME size BRICK_W x BRICK_H at the
//     SAME spot: a 1-frame hand-over) and lands with a soft squish (3 frames).
//   THE SUN WINDOW's SKY (SUNWIN_C, SUNWIN_R; dayAt): an unlit round sky disc (NOINK) INSIDE a's window reveal at WIN_SKY_Z = BN_BACK_Z - 0.3
//     (a's opening is a real hole with a 0.36 m reveal + a back cap at -0.355): noon blue + clouds + a round sun / night navy + stars + a crescent moon,
//     blended by dayAt.night, the sun + moon on their arcs (sunA / moonA). Redrawn only when the quantised state changes.
//   THE PLAN CORNER (shot 3; everything faces +x, against the LEFT wall):
//   THE RENOVATION PLAN (PLAN_C, PLAN_W x PLAN_H): a blueprint board in a chunky ink-blue frame, standing on a low chunky PLAN CABINET (two
//     drawers, block feet: no thin legs, no sticks), the header "RENOVATION" / "PLAN" (cap 0.164 m) on a cream strip, THE BONE BUDDY OUTLINE
//     (T-shirt + shorts; 8 blocks in PLAN_BLOCKS order: shoes, left leg, right leg, shorts, shirt, left sleeve, right sleeve, HEAD last (the
//     cute face completes ON 430-433)), each filling grey -> fresh white with a soft squish (planBlockAt), + the finished glow (planGlowAt).
//   THE YEARS COUNTER (YEARS_C, YEARS_W x YEARS_H): a chunky dark box on the wall, two cream SPLIT-FLAP digit windows (digits cap 0.2 m) over a
//     "YEARS" strip (cap 0.11 m); its face is dark until 367 and backlit by floodAt.counter (emissive); ROLLS 0 -> 10 450-465 (the top flap
//     falls on every step), "10 YEARS" SETTLED from 465.
//   THE X-RAY POSTER (XRAY_C, XRAY_W x XRAY_H): navy, the bone buddy chest-up in glowing blue lines (round skull, BIG CUTE EYES, smile,
//     T-shirt: NO ribs, NO pelvis), four round red pins.
//   THE SITE FLOODLIGHT (FLOOD_C, head FLOOD_HEAD_Y; floodAt): a ROUND drum lamp head (a thick round rim, a big ROUND lens turned 3/4 to the
//     lens) in a chunky yoke on a short FAT BOX STAND (a base block + a square column block: no thin poles, no cables); its lens is
//     emissive by floodAt.on (dark glass before 367, the clunk with the overshoot 369, a faint buzz). Its bloom + pool are a's.
// Rules: nothing pops (scale / ease in); the ONLY words: "DEAD" / "ROCK", "RENOVATION" / "PLAN", the counter's digits + "YEARS"; nothing in
// the watermark corner; nothing over faces; nothing stick- or knob-shaped near anyone; NO bone shapes except THE PLAN outline + the poster;
// NO pipes / hoses / tubes / cables anywhere.
import * as THREE from "three";
import {
  SHOTS, PARK, BONE, V3, Place, BN_PAL, FPS, PLINTH_W, PLINTH_D, PLINTH_H, ROCK_PLINTH_C, BRICK_PLINTH_C, ROCK_C, ROCK_R, BRICK_C, BRICK_S,
  DEAD_PLATE_C, DEAD_PLATE_W, DEAD_PLATE_H, OLD_WALL_C, NEW_WALL_C, OLD_WALL_D, OLD_WALL_H, BRICK_W, BRICK_H, MUNCH_BITES, BUILD_LAYS,
  SUNWIN_C, SUNWIN_R, PLAN_C, PLAN_W, PLAN_H, YEARS_C, YEARS_W, YEARS_H, XRAY_C, XRAY_W, XRAY_H, FLOOD_C, FLOOD_HEAD_Y, BN_BACK_Z, BN_X0,
  PLAN_BLOCKS, deadAt, aliveAt, dayAt, floodAt, planBlockAt, planGlowAt, yearsAt, oldBrickPt, newBrickPt, k1, smooth,
} from "./story";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { Batch, pmat, tmat, sph, boxG, cylZ, torusZ } from "./body_mat";
import { rbox, merge } from "./body_kit";
import { brickGeo, rockGeo } from "./body_bnkit";
import { DynTex, drawDeadPlate, drawPlan, drawCounter, drawSky, xrayTex } from "./body_bntex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- local layout (metres) ----------------
/** one site brick (the wall slots are BRICK_W x BRICK_H; a hair smaller so the ink reads the joints) */
export const SB_W = BRICK_W * 0.965, SB_H = BRICK_H * 0.94, SB_D = OLD_WALL_D * 0.94;
/** the living brick (sits on the brick plinth's cap) */
export const LB_W = 0.4, LB_H = 0.26, LB_D = BRICK_S;
const PL_CAP_H = 0.07, PL_BASE_H = 0.1;
/** the sky disc sits INSIDE a's window reveal (the opening is 0.36 deep, its back cap at BN_BACK_Z - 0.355) */
export const WIN_SKY_Z = BN_BACK_Z - 0.3;

// ---------------- CONTRACTS (world metres) ----------------
/** THE LIVING BONE BRICK: C (world centre), s (size), + aliveAt (lightfx: its glow; fx: its sparkles) */
export const brickBodyAt = (id: number, t: number) => ({ ...aliveAt(id, t), C: at(PARK, ...BRICK_C), s: BRICK_S });
/** THE SUN WINDOW: C (world centre), r, + dayAt (lightfx: its glow) */
export const windowBodyAt = (_id: number, t: number) => ({ ...dayAt(t), C: at(BONE, ...SUNWIN_C), r: SUNWIN_R });
/** THE SITE FLOODLIGHT: head (world: the lens centre), + floodAt (lightfx centres its bloom here) */
export const floodBodyAt = (id: number, t: number) => ({ ...floodAt(id, t), head: at(BONE, FLOOD_C[0], FLOOD_HEAD_Y, FLOOD_C[2]) });
/** the old brick being bitten right now (world centre; cast's fork meets it; null when no bite is in progress) */
export const biteBrickAt = (t: number): V3 | null => {
  const f = t * FPS, i = MUNCH_BITES.findIndex((b) => f >= b - 2 && f < b + 2);
  return i < 0 ? null : oldBrickPt(i);
};
/** the new brick being set right now (world centre where it LANDS; cast carries it there from the pallet; null when no lay is in progress) */
export const layBrickAt = (t: number): V3 | null => {
  const f = t * FPS, i = BUILD_LAYS.findIndex((b) => f >= b - 6 && f < b + 3);
  return i < 0 ? null : newBrickPt(i);
};

// ---------------- helpers ----------------
const basic = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, fog: false, toneMapped: true });
const phong = (hex: string, o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: hex, ...o }));
const place = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.translate(x, y, z); return g; };
/** yaw / pitch so that local +z looks from p toward q (rotation order YXZ) */
const aim = (o: THREE.Object3D, p: V3, q: V3) => {
  const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
  o.rotation.order = "YXZ"; o.rotation.y = Math.atan2(dx, dz); o.rotation.x = -Math.atan2(dy, Math.hypot(dx, dz));
};

type Laid = { m: THREE.Mesh; y0: number };
type Eaten = { whole: THREE.Mesh; bit: THREE.Mesh; y0: number };

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), bone: new THREE.Group() };
  // park
  private floodG = new THREE.Group();
  private plate = new DynTex(1024, Math.round((1024 * DEAD_PLATE_H) / DEAD_PLATE_W));
  private rock = new THREE.Group(); private brick = new THREE.Group(); private brickMat!: THREE.MeshPhongMaterial;
  private face = new THREE.Group(); private eyes: THREE.Object3D[] = []; private smile!: THREE.Object3D;
  // bone
  private eaten: Eaten[] = []; private laid: Laid[] = [];
  private sky = new DynTex(512, 512);
  private planTex = new DynTex(1024, 1024); private counterTex = new DynTex(1024, 640); private counterMat!: THREE.MeshPhongMaterial;
  private lensMat!: THREE.MeshPhongMaterial;
  private bulbMat!: THREE.MeshBasicMaterial; private haloMat!: THREE.MeshBasicMaterial;
  constructor() {
    const p = this.groups.park, b = this.groups.bone;
    this.root.add(p, b); p.position.set(...PARK); b.position.set(...BONE);
    this.buildExhibit(p);
    this.buildWalls(b);
    this.buildWindow(b);
    this.buildPlan(b);
    this.buildCounter(b);
    this.buildPoster(b);
    this.floodG = new THREE.Group(); b.add(this.floodG); this.buildFlood(this.floodG);   // cam pass: the floodlight shows in shot 3 only
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE EXHIBIT =======================
  private buildExhibit(p: THREE.Group) {
    const B = new Batch(0.22);
    for (const c of [ROCK_PLINTH_C, BRICK_PLINTH_C]) {
      const [x, , z] = c, W = PLINTH_W, D = PLINTH_D;
      B.add(place(rbox(W + 0.08, PL_BASE_H * 0.55, D + 0.08, 0.02), x, PL_BASE_H * 0.275, z), BN_PAL.plinthDk);
      B.add(place(rbox(W + 0.03, PL_BASE_H * 0.5, D + 0.03, 0.015), x, PL_BASE_H * 0.8, z), BN_PAL.plinth);
      B.add(place(rbox(W, PLINTH_H - PL_BASE_H - PL_CAP_H, D, 0.02), x, (PLINTH_H - PL_CAP_H + PL_BASE_H) / 2, z), BN_PAL.plinth);
      B.add(place(rbox(W + 0.03, PL_CAP_H * 0.45, D + 0.03, 0.012), x, PLINTH_H - PL_CAP_H * 0.775, z), BN_PAL.plinthDk);
      B.add(place(rbox(W + 0.07, PL_CAP_H * 0.6, D + 0.07, 0.02), x, PLINTH_H - PL_CAP_H * 0.3, z), BN_PAL.plinth);
      // a soft marble vein (a flat sliver on the side)
      B.add(place(boxG(0.006, 0.3, 0.08), x + W / 2 + 0.001, 0.45, z + 0.05), "#e6dccb");
    }
    B.build(p, true);
    // THE DEAD ROCK (pivot at its base, on the cap)
    this.rock.position.set(ROCK_C[0], PLINTH_H, ROCK_C[2]); p.add(this.rock);
    const rk = new THREE.Mesh(rockGeo(ROCK_R), pmat("paint", THREE.FrontSide, 0.12)); rk.castShadow = rk.receiveShadow = true; rk.rotation.y = 0.5; this.rock.add(rk);
    // THE "DEAD ROCK" PLATE (+ its thin gold backing)
    const [px, py, pz] = DEAD_PLATE_C;
    const back = new THREE.Mesh(rbox(DEAD_PLATE_W * 0.985, DEAD_PLATE_H * 0.985, 0.014, 0.03), phong(BN_PAL.goldDk));
    back.position.set(px, py, pz - 0.004); p.add(back);
    this.plate.draw("0_0", (g) => drawDeadPlate(g, this.plate.w, this.plate.h, 0, 0));
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(DEAD_PLATE_W, DEAD_PLATE_H), tmat(this.plate.tex, "paint", 0.3, { alphaTest: 0.5 }));
    pl.position.set(px, py, pz + 0.0045); p.add(pl);
    // THE LIVING BONE BRICK (pivot at its base, on the cap)
    this.brick.position.set(BRICK_C[0], PLINTH_H, BRICK_C[2]); p.add(this.brick);
    this.brickMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", vertexColors: true, specular: new THREE.Color(0.12, 0.11, 0.1), shininess: 24, emissive: new THREE.Color(0, 0, 0) }));
    const pores: [number, number, number][] = [[-0.15, -0.055, 0.03], [-0.13, 0.068, 0.02], [0.155, 0.05, 0.032], [0.15, -0.07, 0.022], [0.0, 0.09, 0.016]];
    const bg = brickGeo(LB_W, LB_H, LB_D, "new", 7, false, pores); bg.translate(0, LB_H / 2, 0);
    const bm = new THREE.Mesh(bg, this.brickMat); bm.castShadow = bm.receiveShadow = true; this.brick.add(bm);
    // the tiny happy face
    this.face.position.set(0, LB_H * 0.5, LB_D / 2 + 0.002); this.brick.add(this.face);
    const inkM = phong(BN_PAL.ink, { shininess: 60, specular: new THREE.Color(0.3, 0.3, 0.3) }), whiteM = new THREE.MeshBasicMaterial({ color: "#ffffff", fog: false });
    for (const s of [-1, 1]) {
      const e = new THREE.Group(); e.position.set(s * 0.062, 0.022, 0); this.face.add(e);
      e.add(new THREE.Mesh(sph(0.022, 0, 0, 0, 0.85, 1.1, 0.35, 16), inkM));
      const sh = new THREE.Mesh(sph(0.007, 0.006, 0.01, 0.007, 1, 1, 0.5, 8), whiteM); sh.layers.set(NOINK); e.add(sh);
      this.eyes.push(e);
      const ck = new THREE.Mesh(sph(0.02, s * 0.11, -0.022, 0, 1.2, 0.7, 0.25, 12), phong(BN_PAL.cheek, { transparent: true, opacity: 0.8, depthWrite: false }));
      ck.layers.set(NOINK); this.eyes.push(ck);
      this.face.add(ck);
    }
    const sm = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.0075, 8, 20, Math.PI), inkM); sm.rotation.z = Math.PI; sm.position.set(0, -0.012, 0.004);
    this.smile = sm; this.face.add(sm);
  }

  // ======================= THE TWO WALLS =======================
  private buildWalls(b: THREE.Group) {
    const statics: THREE.BufferGeometry[] = [];
    // OLD wall: rows 0..3 (top -> bottom); slot k = row * 4 + col is eaten if k < MUNCH_BITES.length
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const k = r * 4 + c, q = oldBrickPt(k), x = q[0] - BONE[0], y = q[1], z = q[2];
      if (k < MUNCH_BITES.length) {
        const mk = (bite: boolean) => { const m = new THREE.Mesh(brickGeo(SB_W, SB_H, SB_D, "old", 100 + k, bite), pmat("paint", THREE.FrontSide, 0.15)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; b.add(m); return m; };
        const e = { whole: mk(false), bit: mk(true), y0: y - SB_H / 2 }; e.bit.visible = false; this.eaten.push(e);
      } else statics.push(place(brickGeo(SB_W, SB_H, SB_D, "old", 100 + k), x, y, z));
    }
    // NEW wall: 4 full courses (the slots below newBrickPt(0..3))
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const q = newBrickPt(c), y = OLD_WALL_H - BRICK_H / 2 - BRICK_H * r;
      statics.push(place(brickGeo(SB_W, SB_H, SB_D, "new", 200 + r * 4 + c), q[0] - BONE[0], y, q[2]));
    }
    const sm = new THREE.Mesh(merge(statics, true), pmat("paint", THREE.FrontSide, 0.15)); sm.castShadow = sm.receiveShadow = true; b.add(sm);
    // the LAID bricks
    for (let k = 0; k < BUILD_LAYS.length; k++) {
      const q = newBrickPt(k), m = new THREE.Mesh(brickGeo(SB_W, SB_H, SB_D, "new", 300 + k), pmat("paint", THREE.FrontSide, 0.15));
      m.position.set(q[0] - BONE[0], q[1], q[2]); m.castShadow = m.receiveShadow = true; m.visible = false; b.add(m);
      this.laid.push({ m, y0: q[1] - SB_H / 2 });
    }
  }

  // ======================= THE SUN WINDOW's SKY =======================
  private buildWindow(b: THREE.Group) {
    this.sky.draw("init", (g) => drawSky(g, 512, 0, 0, Math.PI));
    const d = new THREE.Mesh(new THREE.CircleGeometry(SUNWIN_R + 0.004, 64), basic(this.sky.tex));
    d.position.set(SUNWIN_C[0], SUNWIN_C[1], WIN_SKY_Z); d.layers.set(NOINK); b.add(d);
  }

  // ======================= THE RENOVATION PLAN =======================
  private buildPlan(b: THREE.Group) {
    const [x, y, z] = PLAN_C, x0 = BN_X0;
    const B = new Batch(0.2);
    // the frame (a chunky ink-blue rim round the board)
    B.add(place(rbox(0.06, PLAN_H + 0.1, PLAN_W + 0.1, 0.025), x - 0.005, y, z), "#1a3a78");
    // THE PLAN CABINET (low, chunky, two drawers, block feet) the board stands on
    const cabH = y - PLAN_H / 2 - 0.05, cabX = x0 + 0.17;
    B.add(place(rbox(0.32, cabH - 0.08, PLAN_W * 0.9, 0.03), cabX, 0.08 + (cabH - 0.08) / 2, z), BN_PAL.plank);
    B.add(place(rbox(0.36, 0.05, PLAN_W * 0.94, 0.02), cabX, cabH - 0.02, z), BN_PAL.plankDk);
    for (const s of [-1, 1]) {
      B.add(place(rbox(0.02, (cabH - 0.2) * 0.42, PLAN_W * 0.38, 0.008), cabX + 0.165, 0.12 + (cabH - 0.12) * (s < 0 ? 0.3 : 0.72), z), "#d89a5a");
      B.add(place(sph(0.022, 0, 0, 0, 0.6, 1, 1, 10), cabX + 0.18, 0.12 + (cabH - 0.12) * (s < 0 ? 0.3 : 0.72), z), BN_PAL.brass);
      B.add(place(rbox(0.3, 0.08, 0.16, 0.02), cabX, 0.04, z + s * PLAN_W * 0.36), BN_PAL.plankDk);
    }
    // the board's back plate (between the frame and the cabinet top: it stands on the cabinet)
    B.add(place(rbox(0.05, 0.08, PLAN_W * 0.5, 0.02), x - 0.01, y - PLAN_H / 2 - 0.04, z), "#1a3a78");
    B.build(b, true);
    this.planTex.draw("init", (g) => drawPlan(g, 1024, [0, 0, 0, 0, 0, 0, 0, 0], 0));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(PLAN_W, PLAN_H), tmat(this.planTex.tex, "paint", 0.16));
    face.rotation.y = Math.PI / 2; face.position.set(x + 0.027, y, z); b.add(face);
  }

  // ======================= THE YEARS COUNTER =======================
  private buildCounter(b: THREE.Group) {
    const [x, y, z] = YEARS_C;
    const B = new Batch(0.15);
    B.add(place(rbox(0.12, YEARS_H, YEARS_W, 0.035), x, y, z), BN_PAL.counter);
    for (const s of [-1, 1]) B.add(place(rbox(0.1, 0.06, 0.08, 0.015), x - 0.02, y + YEARS_H / 2 + 0.02, z + s * YEARS_W * 0.32), BN_PAL.counterDk);
    B.build(b, true);
    this.counterTex.draw("init", (g) => drawCounter(g, 1024, 640, 0));
    this.counterMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: this.counterTex.tex, emissiveMap: this.counterTex.tex, emissive: new THREE.Color(0, 0, 0), specular: new THREE.Color(0.15, 0.15, 0.15), shininess: 40 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(YEARS_W * 0.985, YEARS_H * 0.985), this.counterMat);
    face.rotation.y = Math.PI / 2; face.position.set(x + 0.062, y, z); b.add(face);
  }

  // ======================= THE X-RAY POSTER =======================
  private buildPoster(b: THREE.Group) {
    const [x, y, z] = XRAY_C;
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(XRAY_W, XRAY_H), tmat(xrayTex(), "paint", 0.55));
    pm.rotation.y = Math.PI / 2; pm.position.set(x + 0.012, y, z); b.add(pm);
    const B = new Batch(0.3);
    B.add(place(boxG(0.01, XRAY_H * 0.99, XRAY_W * 0.99), x + 0.003, y, z), BN_PAL.ink);
    for (const sy of [-1, 1]) for (const sz of [-1, 1]) B.add(place(sph(0.022, 0, 0, 0, 0.6, 1, 1, 12), x + 0.025, y + sy * (XRAY_H / 2 - 0.04), z + sz * (XRAY_W / 2 - 0.04)), BN_PAL.calRed, "gloss");
    B.build(b, false);
  }

  // ======================= THE SITE FLOODLIGHT =======================
  private buildFlood(b: THREE.Group) {
    // qa fix (B1): a classic ROUND stage lamp: a short fat drum head with a big ROUND glowing lens turned 3/4 toward the lens (screen-right,
    // toward the chief + the board), in a chunky yoke on a short FAT BOX STAND; fully in frame screen-left in C3plan (no poles, no cables).
    const [x, , z] = FLOOD_C, hy = FLOOD_HEAD_Y, R = 0.11;
    const B = new Batch(0.18);
    B.add(place(rbox(0.3, 0.1, 0.3, 0.035), x, 0.05, z), BN_PAL.floodDk);
    B.add(place(rbox(0.15, hy - 0.3, 0.15, 0.04), x, 0.1 + (hy - 0.3) / 2 - 0.01, z), BN_PAL.hazard);
    B.add(place(rbox(0.2, 0.05, 0.2, 0.02), x, hy - 0.2, z), BN_PAL.floodDk);
    B.build(b, true);
    const head = new THREE.Group(); head.position.set(x, hy, z); b.add(head);
    aim(head, [x, hy, z], [x + 1.0, hy + 0.12, z - 0.75]);
    const H = new Batch(0.2);
    H.add(cylZ(R, 0.15, 0, 0, 0, 32), BN_PAL.hazard);                                   // the fat round drum
    H.add(cylZ(R * 0.82, 0.05, 0, 0, -0.09, 28), BN_PAL.floodDk);                      // the rear cap
    H.add(torusZ(R, 0.024, 0, 0, 0.075, 40, 10), BN_PAL.floodDk);                          // the thick round front rim
    for (const s of [-1, 1]) H.add(place(rbox(0.04, 0.15, 0.08, 0.015), s * (R + 0.035), -0.06, 0), BN_PAL.floodDk);   // the yoke cheeks
    H.add(place(rbox(2 * R + 0.11, 0.04, 0.08, 0.015), 0, -0.14, 0), BN_PAL.floodDk);
    H.build(head, true);
    const N = new Batch(0.18); N.add(place(rbox(0.09, 0.06, 0.09, 0.02), x, hy - 0.16, z), BN_PAL.floodDk); N.build(b, true);
    this.lensMat = twoTone(new THREE.MeshPhongMaterial({ color: "#5a5a64", emissive: new THREE.Color(0, 0, 0), specular: new THREE.Color(0.8, 0.8, 0.8), shininess: 90 }));
    const lens = new THREE.Mesh(cylZ(R * 0.86, 0.02, 0, 0, 0.075, 40), this.lensMat); head.add(lens);
    // a soft hot-white centre "bulb" disc on the lens (reads as the light source)
    this.bulbMat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0, fog: false, depthWrite: false });
    const bulb = new THREE.Mesh(new THREE.CircleGeometry(R * 0.5, 32), this.bulbMat); bulb.position.set(0, 0, 0.087); head.add(bulb);
    // the BLOOM DISC: a soft warm radial glow round the lens (additive; on with floodAt.on)
    const cv = document.createElement("canvas"); cv.width = cv.height = 128;
    const g2 = cv.getContext("2d")!, gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,255,245,1)"); gr.addColorStop(0.28, "rgba(255,246,214,0.85)"); gr.addColorStop(0.55, "rgba(255,226,160,0.3)"); gr.addColorStop(1, "rgba(255,210,130,0)");
    g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    this.haloMat = new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false });
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(R * 4.2, R * 4.2), this.haloMat); halo.position.set(0, 0, 0.095); halo.renderOrder = 5; head.add(halo);
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place, F = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === pl;
    this.floodG.visible = id === 3;
    if (pl === "park") {
      const D = deadAt(id, t), A = aliveAt(id, t);
      const q = (v: number) => Math.round(v * 24) / 24;
      this.plate.draw(`${q(D.s1)}_${q(D.s2)}`, (g) => drawDeadPlate(g, this.plate.w, this.plate.h, q(D.s1), q(D.s2)));
      this.rock.scale.set(1 + 0.07 * D.thunk, 1 - 0.12 * D.thunk, 1 + 0.07 * D.thunk);
      // the living brick: dull -> alive
      const gl = A.glow;
      this.brick.scale.set(1 - 0.015 * A.breath, 1 + 0.035 * A.breath, 1 - 0.015 * A.breath);
      this.brickMat.color.setRGB(0.8 + 0.2 * gl, 0.79 + 0.21 * gl, 0.78 + 0.22 * gl);
      const c = new THREE.Color(BN_PAL.brickGlow); this.brickMat.emissive.setRGB(c.r * 0.42 * gl, c.g * 0.42 * gl, c.b * 0.42 * gl);
      const fc = A.face;
      this.face.visible = fc > 0.01;
      for (const e of this.eyes) e.scale.set(0.5 + 0.5 * fc, Math.max(0.01, fc), 1);
      this.smile.scale.setScalar(Math.max(0.01, fc));
    }
    if (pl === "bone") {
      // the bites (swap to the bitten brick ON the bite frame, shrink into its base over 3 frames)
      this.eaten.forEach((e, k) => {
        const b = MUNCH_BITES[k];
        if (F < b) { e.whole.visible = true; e.bit.visible = false; return; }
        e.whole.visible = false;
        const s = 1 - smooth((F - b) / 3);
        e.bit.visible = s > 0.02;
        e.bit.scale.set(Math.max(0.02, 0.4 + 0.6 * s), Math.max(0.02, s), Math.max(0.02, 0.4 + 0.6 * s));
        e.bit.position.y = e.y0 + (SB_H / 2) * s;
      });
      // the lays (drawn from the lay frame on, a soft squish)
      this.laid.forEach((L, k) => {
        const b = BUILD_LAYS[k];
        L.m.visible = F >= b - 0.01;
        if (F < b - 0.01) return;
        const sy = k1(F, [[b, 0.86], [b + 1.5, 1.05], [b + 3, 1]]), sx = 1 + (1 - sy) * 0.5;
        L.m.scale.set(sx, sy, sx); L.m.position.y = L.y0 + (SB_H / 2) * sy;
      });
      // the window sky
      const Dy = dayAt(t), qn = Math.round(Dy.night * 40) / 40, qs = Math.round(Dy.sunA * 60) / 60, qm = Math.round(Dy.moonA * 60) / 60;
      this.sky.draw(`${qn}_${qs}_${qm}`, (g) => drawSky(g, 512, qn, qs, qm));
      // THE PLAN
      const fills = PLAN_BLOCKS.map((_, i) => Math.round(planBlockAt(t, i) * 12) / 12), glow = Math.round(planGlowAt(t) * 20) / 20;
      this.planTex.draw(fills.join("_") + "_" + glow, (g) => drawPlan(g, 1024, fills, glow));
      // THE YEARS COUNTER
      const v = Math.round(yearsAt(t) * 40) / 40;
      this.counterTex.draw(String(v), (g) => drawCounter(g, 1024, 640, v));
      const Fl = floodAt(id, t), cb = 0.5 * Math.min(1.15, Fl.counter);
      this.counterMat.emissive.setRGB(cb, cb * 0.96, cb * 0.88);
      // THE FLOODLIGHT lens
      const on = Fl.on * (1 + 0.025 * Fl.buzz);
      this.lensMat.emissive.setRGB(1.25 * on, 1.18 * on, 0.98 * on);
      this.lensMat.color.setRGB(0.35 + 0.65 * Math.min(1, on), 0.35 + 0.65 * Math.min(1, on), 0.4 + 0.55 * Math.min(1, on));
      this.bulbMat.opacity = 0.9 * Math.min(1, on); this.haloMat.opacity = 0.75 * Math.min(1.2, on);
    }
  }
}
