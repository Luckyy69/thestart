// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Blink Blackout", pure functions of (id, t) keyed off story dayAt /
// projAt / screenAt / filmAt / editorAt. LEAD PLACEHOLDER (boxes + labels). The spec:
//   THE DAY CLOCK (THE PROMENADE, shot 2; CLOCK_C / CLOCK_R / CLOCK_YAW; dayAt; clockBodyAt): a big ROUND pie-chart sign on a white pole
//     planted on the paving (the pole from the ground to under the face: a sign WITH a pole; nobody holds it): a cream face with a thick ink
//     rim, a little smiling SUN icon in the day part, 24 tiny tick dots round the rim (no numbers); THE NAVY WEDGE sweeps open clockwise from
//     12 o'clock to dayAt.slice of the circle (0.1 = 36 deg, 228-239) with a crisp ink edge; the "10%" PLATE (glyph drawPlate, cream + navy, or
//     white digits on the wedge if it reads) beside the wedge, >= 6 % of the frame height in C2clock, SETTLED ON 239 (dayAt.label); ON "dark"
//     the wedge turns into a NIGHT SKY (dayAt.night: deep blue, a lemon CRESCENT MOON (glyph drawMoon) + 3-5 tiny white stars (drawSparkle),
//     settled 344; stars twinkle with dayAt.twinkle). Redraw the face canvas only when its quantised state changes.
//   THE CINEMA SCREEN (THE EDITING ROOM, shot 3; SCREEN_C / SCREEN_W / SCREEN_H; projAt.screen + screenAt; screenBodyAt): a big cream screen
//     with a thin black border on the back wall (curtains are the set's). Its CONTENT = what BEAN sees: before 446 the promenade at sunset (a
//     soft painted view: the sea, the low sun, a beach hut: SOFT, slightly hazy, no characters), brightness = projAt.screen (dim before the
//     lamp); 446-458 crossfade (screenAt.mirror) to HIS VIEW OF THE HAND MIRROR: an OVAL MIRROR RIM (MIRROR_RX x MIRROR_RY round SCREEN_C: a
//     pink plastic rim with a white highlight, NO handle in view) over a soft pale backdrop (the sky behind him); cast draws BEAN's REFLECTION
//     head + shoulders inside it (REFL_HEAD, REFL_SC). screenAt.shine: a soft diagonal shine sweeping across 586-598. The screen NEVER goes
//     dark, never a black frame.
//   "EDITING ROOM" MARQUEE (shot 3; EDIT_SIGN_C / W / H): a brass-framed plate above the screen (glyph drawPlate, cream + ruby letters, a row
//     of little warm bulbs round it), >= 6 % in C3room.
//   THE PROJECTOR (shot 3; PROJ_C / PROJ_LENS; projAt; projBodyAt): a cute vintage film projector (rounded dark-green body, two big chrome
//     REELS on arms on top turning with projAt.reel, a chrome LENS barrel aimed at SCREEN_C, a round LAMP HOUSING with vents at the back that
//     blazes warm with projAt.lamp (emissive, eased; the beam glow is lightfx's)) on a tall sturdy tripod stand (it stands alone screen-right
//     in the foreground, nobody near it). NO lever, NO crank, NO handle; if a switch shows it is a round push button on the body.
//   THE LIGHT-BOX DESK (shot 3; DESK_C / DESK_W / DESK_D / DESK_Y; deskTop): a tall walnut editing desk, a solid front panel (it hides the
//     editor's hips), a glowing milky-glass TOP at DESK_Y (the editor's CHEST height; emissive, soft), a little round tape dispenser at the
//     back corner; the scissors + the tape roll are cast's (in his gloves).
//   THE FILM STRIP (shot 3; STRIP_C / STRIP_L / STRIP_W / STRIP_N / DARK_IDX; filmAt; stripFrameAt, snipAt): FLAT on the glass top along x
//     (glyph drawFilmStrip: an amber base, square sprocket holes on both edges, STRIP_N pale frames each with a tiny sunset scene; the DARK_IDX
//     BLINK frames deep NAVY (never pure black) with a tiny closed-eye lash curve); it slides in from screen-left 436-450 (filmAt.slide). ON
//     "deletes" 523 (filmAt.cut) the navy frames come free, then TUMBLE as flat squares off the desk's right edge into the bin 524-536
//     (filmAt.drop: seeded arcs, a little spin, all inside the bin by 536); the gaps close up (filmAt.join 552-566: the pale frames slide
//     together); clear TAPE strips over each joint (filmAt.tape 560-580). Never tube- or ribbon-like in the air (the strip stays flat on the
//     glass; only the cut squares fly).
//   THE "DELETED" BIN (shot 3; BIN_C / BIN_R / BIN_H; filmAt.pile; binAt): a round tin wastebasket with a rim, a red plate "DELETED" on its
//     front (glyph drawPlate, white letters, >= 6 % in C3desk, readable from 530 and ON 536), the navy squares visible in its mouth (pile).
//   THE "NO BLINKS" STAMP (shot 3; STAMP_C / STAMP_W / STAMP_H; filmAt.stamp; stampBodyAt): a red rubber-stamp plate (glyph drawStamp: a rough
//     inky rectangle frame + "NO BLINKS", slightly rotated) slamming onto the screen's lower-right corner, SETTLED ON 586 (no scaling ON 586),
//     >= 6 %, never over the reflection's face.
// Rules: nothing pops (scale / ease in); text spelled exactly ("10%", "EDITING ROOM", "DELETED", "NO BLINKS" are the ONLY words you draw);
// nothing in the watermark corner; nothing over faces; hands meet things EXACTLY (shared contract points: stripFrameAt / snipAt / deskTop);
// nothing stick- or knob-shaped near anyone's belly / hips.
// BUILT (agent b). Label sizes (letters >= 6 % need these plates; see the report): "10%" plate TEN_W x TEN_H on the clock face's lower-right,
// "EDITING ROOM" two-line marquee MARQ_W x MARQ_H above the screen, "DELETED" plate BINP_W x BINP_H bolted on the bin's front, "NO BLINKS"
// stamp NOB_W x NOB_H across the screen's lower third (in front of the mirror mask). THE MIRROR MASK: a plane carrying the same screen image
// with an oval hole, IN FRONT of the reflection card (its shoulders end at the pink rim), easing forward 446-458 so its ink line fades in.
import * as THREE from "three";
import {
  SHOTS, PROM, EDIT, V3, Place, BL_PAL, CLOCK_C, CLOCK_R, CLOCK_YAW, SCREEN_C, SCREEN_W, SCREEN_H, MIRROR_RX, MIRROR_RY, EDIT_SIGN_C,
  PROJ_C, PROJ_LENS, DESK_C, DESK_W, DESK_D, DESK_Y, STRIP_C, STRIP_L, STRIP_W, STRIP_N, DARK_IDX, BIN_C, BIN_R, BIN_H, FPS,
  dayAt, projAt, screenAt, filmAt, clamp01, smooth,
} from "./story";
import { NOINK } from "../bridge/ink";
import { Batch, tmat, cylY, cylZ, cylX, torusZ, sph, boxG, rod3, glowSprite } from "./body_mat";
import { rbox } from "./body_kit";
import {
  DynTex, plainMat, CLOCK_PX, drawClockFace, plateTex, stampTex, SCR_W, SCR_H, drawScreen, mirrorMaskTex, reelTex, grilleTex, frameTex,
} from "./body_bltex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- local layout (metres; the plates are sized for the >= 6 % label rule) ----------------
/** the "10%" plate on the clock face (face-local: x right, y up, z out of the face) */
export const TEN_L: V3 = [0.17, -0.22, 0.035], TEN_W = 0.76, TEN_H = 0.39;   // (QA B5) +15 %: letters >= 6 %
/** the "EDITING ROOM" marquee (two lines, above the screen; replaces the 1.3 x .27 placeholder size) */
export const MARQ_C: V3 = [EDIT_SIGN_C[0], 3.35, EDIT_SIGN_C[2]], MARQ_W = 1.85, MARQ_H = 0.78;
/** the "NO BLINKS" stamp (across the screen's lower third, in front of the mirror mask) */
export const NOB_C: V3 = [0.06, 1.06, SCREEN_C[2] + 0.17], NOB_W = 1.8, NOB_H = 0.6;   // (QA A4) below the oval rim: the face is never covered   // (cam pass) >= 6 % in C3deskB ON 586
/** the "DELETED" plate (bolted on the bin's front, overhanging it a little each side) */
/** (QA A3) the "DELETED" plate pops in from scale 0 over 532-536 (just after "deletes" 523 + the drop), settled ON 536 */
export const binPlatePop = (f: number) => (f < 532 ? 0 : f >= 536 ? 1 - smooth((f - 546) / 4) : f < 534.5 ? 1.1 * smooth((f - 532) / 2.5) : 1.1 - 0.1 * smooth((f - 534.5) / 1.5));
export const BINP_W = 1.2, BINP_H = 0.4, BINP_Y = 0.62, BINP_TILT = -0.7, BINP_DX = -0.08;   // (cam pass) bigger + leaning back toward C3deskA: >= 6 % ON 536
const SCR_Z = SCREEN_C[2];
const maskZ = (mirror: number) => SCR_Z + 0.015 + 0.12 * smooth(mirror);

// ---------------- CONTRACTS (world metres) ----------------
/** THE DAY CLOCK: C (world: the face centre), r, yaw, label (world: the "10%" plate centre), + dayAt */
export const clockBodyAt = (id: number, t: number) => {
  const D = dayAt(id, t), c = Math.cos(CLOCK_YAW), s = Math.sin(CLOCK_YAW);
  return { ...D, C: at(PROM, ...CLOCK_C), r: CLOCK_R, yaw: CLOCK_YAW,
    label: at(PROM, CLOCK_C[0] + TEN_L[0] * c + TEN_L[2] * s, CLOCK_C[1] + TEN_L[1], CLOCK_C[2] - TEN_L[0] * s + TEN_L[2] * c) };
};
/** THE CINEMA SCREEN: C (world: the face centre), w, h, mirror rim radii rx / ry, bright (projAt.screen), + screenAt */
export const screenBodyAt = (id: number, t: number) => ({ ...screenAt(id, t), bright: projAt(id, t).screen, C: at(EDIT, ...SCREEN_C), w: SCREEN_W, h: SCREEN_H, rx: MIRROR_RX, ry: MIRROR_RY });
/** THE PROJECTOR: C (world: the body centre), lens (world: the lens tip: the beam starts here), + projAt */
export const projBodyAt = (id: number, t: number) => ({ ...projAt(id, t), C: at(EDIT, ...PROJ_C), lens: at(EDIT, ...PROJ_LENS) });
/** the light-box desk top centre (world) */
export const deskTop = (): V3 => at(EDIT, DESK_C[0], DESK_Y, DESK_C[2]);
/** the CENTRE of film-strip frame i (world, on the glass; i 0..STRIP_N-1 left -> right; the strip slides in with filmAt.slide, the pale frames
 *  close up with filmAt.join): the editor's gloves + the scissors + the tape land here */
export const stripFrameAt = (id: number, t: number, i: number): V3 => {
  const F = filmAt(id, t), fw = STRIP_L / STRIP_N;
  const shift = DARK_IDX.filter((k) => k < i).length * fw * F.join;   // the closing-up: frames right of a gap slide left
  const x = STRIP_C[0] - STRIP_L / 2 + fw * (i + 0.5) - (1 - F.slide) * 1.6 - (DARK_IDX.indexOf(i) >= 0 ? 0 : shift);
  return at(EDIT, x, STRIP_C[1], STRIP_C[2]);
};
/** where the SCISSORS close ON 523 (world: the middle of the navy run on the strip) */
export const snipAt = (id: number, t: number): V3 => {
  const A = stripFrameAt(id, t, DARK_IDX[0]), B = stripFrameAt(id, t, DARK_IDX[DARK_IDX.length - 1]);
  return [(A[0] + B[0]) / 2, A[1] + 0.01, A[2]];
};
/** THE BIN: mouth (world: the rim centre: the navy squares drop in here), plate (world: the "DELETED" plate centre), + filmAt.pile */
export const binAt = (id: number, t: number) => ({ pile: filmAt(id, t).pile, mouth: at(EDIT, BIN_C[0], BIN_H, BIN_C[2]), plate: at(EDIT, BIN_C[0] + BINP_DX, BINP_Y, BIN_C[2] + BIN_R + 0.1) });
/** THE "NO BLINKS" STAMP: C (world), s (the slam scale: filmAt.stamp) */
export const stampBodyAt = (id: number, t: number) => ({ C: at(EDIT, ...NOB_C), s: filmAt(id, t).stamp });

/** the joints a tape strip covers once the strip has closed up: the pale frame pairs either side of each removed navy run */
const JOINTS: [number, number][] = (() => {
  const out: [number, number][] = [];
  for (let i = 0; i < STRIP_N - 1; i++) {
    if (DARK_IDX.indexOf(i) >= 0) continue;
    let j = i + 1; while (j < STRIP_N && DARK_IDX.indexOf(j) >= 0) j++;
    if (j > i + 1 && j < STRIP_N) out.push([i, j]);
  }
  return out;
})();
/** a navy blink frame's flight into the bin (local EDIT coords): seeded quadratic arc, a little spin; u 0..1 */
const dropPose = (k: number, u: number, S: V3) => {
  const E: V3 = [BIN_C[0] + (k - 1) * 0.07, BIN_H - 0.07 - 0.025 * k, BIN_C[2] + (k % 2 ? 0.05 : -0.04)];
  const M: V3 = [(S[0] + E[0]) / 2 + 0.12, Math.max(S[1], E[1]) + 0.3 + 0.06 * k, (S[2] + E[2]) / 2 + 0.06];
  const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u;
  const p: V3 = [a * S[0] + b * M[0] + c * E[0], a * S[1] + b * M[1] + c * E[1], a * S[2] + b * M[2] + c * E[2]];
  const sd = k % 2 ? -1 : 1;
  // falls like a flat card: a gentle tilt (never edge-on to the lens: no stick shapes) + a spin about the vertical
  return { p, rx: Math.sin(u * Math.PI) * 0.35 * sd, ry: u * Math.PI * (1.1 + 0.4 * k) * sd, rz: Math.sin(u * Math.PI * 2) * 0.2 * sd };
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { prom: new THREE.Group(), edit: new THREE.Group() };
  // the day clock
  private face = new DynTex(CLOCK_PX, CLOCK_PX); private ten!: THREE.Mesh;
  // the screen
  private scr = new DynTex(SCR_W, SCR_H); private scrMat!: THREE.MeshBasicMaterial; private maskMat!: THREE.MeshBasicMaterial; private mask!: THREE.Mesh;
  // the projector
  private reels: THREE.Mesh[] = []; private lampMat!: THREE.MeshBasicMaterial; private lensMat!: THREE.MeshBasicMaterial; private lampGlow!: THREE.Sprite; private ventMat!: THREE.MeshBasicMaterial;
  // the desk + the strip + the bin + the stamp
  private glassMat!: THREE.MeshLambertMaterial; private frames: THREE.Group[] = []; private overlays: THREE.MeshBasicMaterial[] = [];
  private clockG!: THREE.Group; private tapes: THREE.Mesh[] = []; private stamp: THREE.Mesh; private binPlate!: THREE.Group; private bulbs: THREE.Mesh[] = []; private bulbMat: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const p = this.groups.prom, e = this.groups.edit;
    this.root.add(p, e); p.position.set(...PROM); e.position.set(...EDIT);
    this.buildClock(p);
    this.buildScreen(e);
    this.buildProjector(e);
    this.buildDesk(e);
    this.buildBin(e);
    // ---- THE "NO BLINKS" STAMP ----
    this.stamp = new THREE.Mesh(new THREE.PlaneGeometry(NOB_W, NOB_H), tmat(stampTex(1536, 512), "paint", 0.45, { alphaTest: 0.5 }));
    this.stamp.position.set(...NOB_C); this.stamp.visible = false; this.stamp.layers.set(NOINK); e.add(this.stamp);   // NOINK: its worn specks must not get ink rings
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE DAY CLOCK =======================
  private buildClock(p: THREE.Group) {
    const clock = new THREE.Group(); clock.position.set(...CLOCK_C); clock.rotation.y = CLOCK_YAW; p.add(clock); this.clockG = clock;
    const B = new Batch(0.2), R = CLOCK_R, gy = -CLOCK_C[1];
    B.add(cylY(0.038, -gy - 0.05, 0, gy / 2 - 0.025, -0.07, 16), BL_PAL.pole, "gloss");                 // the white pole: ground -> behind the face
    B.add(cylY(0.17, 0.05, 0, gy + 0.025, -0.07, 28), BL_PAL.pole, "paint");                             // its round foot plate
    B.add(cylY(0.06, 0.1, 0, gy + 0.08, -0.07, 18), BL_PAL.pole, "paint");
    B.add(boxG(0.1, 0.14, 0.06, 0, -R * 0.55, -0.045), BL_PAL.pole, "paint");                           // the bracket
    B.add(cylZ(R * 1.0, 0.05, 0, 0, -0.026, 64), "#e8d2a8", "paint");                                      // the face's thick back disc
    B.build(clock);
    this.face.draw("init", (g) => drawClockFace(g, 0, 0, 0));
    const faceM = new THREE.Mesh(new THREE.CircleGeometry(R, 96), tmat(this.face.tex, "paint", 0.35));
    faceM.position.z = 0.0005; faceM.receiveShadow = true; clock.add(faceM);
    this.ten = new THREE.Mesh(new THREE.PlaneGeometry(TEN_W, TEN_H), tmat(plateTex("ten", "10%", 768, 396, BL_PAL.wedge, "#ffffff"), "paint", 0.4, { alphaTest: 0.5 }));
    this.ten.position.set(...TEN_L); this.ten.visible = false; clock.add(this.ten);
  }

  // ======================= THE CINEMA SCREEN + THE MARQUEE =======================
  private buildScreen(e: THREE.Group) {
    const B = new Batch(0.25);
    B.add(boxG(SCREEN_W + 0.08, SCREEN_H + 0.08, 0.03, SCREEN_C[0], SCREEN_C[1], SCR_Z - 0.02), BL_PAL.ink, "matte");    // the thin black border
    // the marquee's brass frame + backing
    B.add(rbox(MARQ_W + 0.12, MARQ_H + 0.12, 0.05, 0.03).translate(MARQ_C[0], MARQ_C[1], MARQ_C[2] - 0.035), BL_PAL.brass, "brass");
    B.build(e);
    drawScreen(this.scr.g, 0, 0, 0, MIRROR_RX, MIRROR_RY, SCREEN_W, SCREEN_H); this.scr.tex.needsUpdate = true;
    this.scrMat = new THREE.MeshBasicMaterial({ map: this.scr.tex, color: new THREE.Color(0.42, 0.42, 0.42), fog: false });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN_W, SCREEN_H), this.scrMat); scr.position.set(SCREEN_C[0], SCREEN_C[1], SCR_Z); e.add(scr);
    this.maskMat = new THREE.MeshBasicMaterial({ map: this.scr.tex, alphaMap: mirrorMaskTex(MIRROR_RX, MIRROR_RY, SCREEN_W, SCREEN_H), alphaTest: 0.5, color: new THREE.Color(0.42, 0.42, 0.42), fog: false });
    this.mask = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN_W, SCREEN_H), this.maskMat); this.mask.position.set(SCREEN_C[0], SCREEN_C[1], maskZ(0)); this.mask.visible = false; e.add(this.mask);
    // "EDITING ROOM" (two lines, cream + ruby, a warm backlit glow)
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(MARQ_W, MARQ_H), tmat(plateTex("edit", "EDITING|ROOM", 1280, 540, BL_PAL.board, BL_PAL.velvet, 0.35), "paint", 0.5, { alphaTest: 0.5 }));
    plate.position.set(...MARQ_C); e.add(plate);
    // the little warm bulbs round the frame (practicals: NOINK)
    const hw = MARQ_W / 2 + 0.03, hh = MARQ_H / 2 + 0.03, geo = new THREE.SphereGeometry(0.026, 12, 8);
    const pts: [number, number][] = [];
    const nx = 11, ny = 4;
    for (let i = 0; i <= nx; i++) { const x = -hw + (2 * hw * i) / nx; pts.push([x, hh], [x, -hh]); }
    for (let j = 1; j < ny; j++) { const y = -hh + (2 * hh * j) / ny; pts.push([-hw, y], [hw, y]); }
    pts.forEach(([x, y], i) => {
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.2, 0.6), fog: false }); this.bulbMat.push(m);
      const b = new THREE.Mesh(geo, m); b.position.set(MARQ_C[0] + x, MARQ_C[1] + y, MARQ_C[2] - 0.005); b.layers.set(NOINK); b.userData.i = i; e.add(b); this.bulbs.push(b);
    });
  }

  // ======================= THE PROJECTOR =======================
  private buildProjector(e: THREE.Group) {
    const C = new THREE.Vector3(...PROJ_C), L = new THREE.Vector3(...PROJ_LENS), S = new THREE.Vector3(...SCREEN_C);
    const dx = L.x - C.x, dz = L.z - C.z, len = Math.hypot(dx, dz);
    const yaw = Math.atan2(-dx, -dz), pitch = Math.atan2(S.y - L.y, Math.hypot(S.x - L.x, S.z - L.z)) * 0.6;
    const body = new THREE.Group(); body.position.copy(C); body.rotation.set(pitch, yaw, 0, "YXZ"); e.add(body);
    const B = new Batch(0.22);
    B.add(rbox(0.32, 0.27, 0.44, 0.07), BL_PAL.projector, "gloss");                                  // the rounded body (lens end = local -z)
    B.add(rbox(0.34, 0.06, 0.46, 0.025).translate(0, -0.13, 0), BL_PAL.projectorDk, "paint");         // the base band
    B.add(cylZ(0.062, len - 0.2, 0, 0.0, -0.2 - (len - 0.2) / 2 + 0.02, 24), BL_PAL.chrome, "chrome");   // the lens barrel (tip at -len)
    B.add(torusZ(0.064, 0.014, 0, 0, -len + 0.012, 28, 8), BL_PAL.chrome, "chrome");
    B.add(cylZ(0.13, 0.16, 0, 0.01, 0.27, 32), BL_PAL.projectorDk, "paint");                           // THE LAMP HOUSING (round, at the back)
    for (const z of [0.22, 0.27, 0.32]) B.add(torusZ(0.132, 0.012, 0, 0.01, z, 32, 8), BL_PAL.chrome, "chrome");
    B.add(torusZ(0.125, 0.016, 0, 0.01, 0.352, 32, 8), BL_PAL.brass, "brass");
    B.add(cylY(0.055, 0.1, 0, 0.17, 0.27, 16), BL_PAL.projectorDk, "paint");                            // the little chimney
    B.add(cylY(0.072, 0.02, 0, 0.225, 0.27, 16), BL_PAL.chrome, "chrome");
    // the reel arms (the reels are in the body's side plane: they face the room camera)
    B.add(boxG(0.03, 0.26, 0.03, 0.0, 0.25, -0.12), BL_PAL.projectorDk, "paint");
    B.add(boxG(0.03, 0.26, 0.03, 0.0, 0.25, 0.14), BL_PAL.projectorDk, "paint");
    B.add(cylX(0.03, 0.12, 0, 0.38, -0.12, 12), BL_PAL.chrome, "chrome"); B.add(cylX(0.03, 0.12, 0, 0.38, 0.14, 12), BL_PAL.chrome, "chrome");
    // the round red push button (no lever, no crank, no handle)
    B.add(cylX(0.05, 0.03, -0.17, 0.03, 0.06, 20), BL_PAL.chrome, "chrome");
    B.add(sph(0.036, -0.185, 0.03, 0.06, 0.55, 1, 1, 16), BL_PAL.btn, "gloss");
    B.build(body);
    // the reels (discs in the local yz plane)
    const rf = tmat(reelTex(), "paint", 0.25), rs = tmat(reelTex(), "chrome", 0.2);
    for (const [z, r] of [[-0.12, 0.17], [0.14, 0.17]] as [number, number][]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.045, 40), [rs, rf, rf]);
      m.geometry.rotateZ(Math.PI / 2); m.position.set(0, 0.38, z); m.castShadow = true; body.add(m); this.reels.push(m);
    }
    // the lamp's back cap (warm grille: blazes with projAt.lamp) + vents + the lens glass
    this.lampMat = new THREE.MeshBasicMaterial({ map: grilleTex(), color: new THREE.Color(0.3, 0.24, 0.18), fog: false });
    const cap = new THREE.Mesh(new THREE.CircleGeometry(0.112, 32), this.lampMat); cap.position.set(0, 0.01, 0.356); body.add(cap);
    this.ventMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 0.14, 0.1), fog: false });
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
      const v = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.016), this.ventMat);
      v.position.set(sd * 0.1345, 0.05 - i * 0.04, 0.27); v.rotation.y = sd * Math.PI / 2; body.add(v);
    }
    this.lensMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.28, 0.35), fog: false });
    const lg = new THREE.Mesh(new THREE.CircleGeometry(0.052, 28), this.lensMat); lg.position.set(0, 0, -len - 0.001); lg.rotation.y = Math.PI; body.add(lg);
    this.lampGlow = glowSprite("bl_lampglow", "rgba(255,236,190,1)", "rgba(255,180,90,0.35)"); this.lampGlow.position.set(0, 0.01, 0.4); this.lampGlow.scale.setScalar(0.01); body.add(this.lampGlow);
    // the tall sturdy tripod stand (unpitched, world-up)
    const T = new Batch(0.2), top = C.y - 0.16;
    T.add(cylY(0.09, 0.06, C.x, top, C.z, 20), BL_PAL.projectorDk, "paint");                          // the yoke head
    T.add(cylY(0.035, top - 0.45, C.x, (top + 0.45) / 2, C.z, 14), BL_PAL.chrome, "chrome");           // the centre column
    T.add(cylY(0.06, 0.08, C.x, 0.47, C.z, 16), BL_PAL.projectorDk, "paint");
    for (let i = 0; i < 3; i++) {
      const a = yaw + (i / 3) * Math.PI * 2 + 0.6;
      T.add(rod3([C.x, 0.47, C.z], [C.x + Math.sin(a) * 0.36, 0.02, C.z + Math.cos(a) * 0.36], 0.022, 10), BL_PAL.projectorDk, "paint");
      T.add(sph(0.035, C.x + Math.sin(a) * 0.36, 0.02, C.z + Math.cos(a) * 0.36, 1, 0.6, 1, 10), BL_PAL.ink, "rubber");
    }
    T.build(e);
  }

  // ======================= THE LIGHT-BOX DESK + THE FILM STRIP =======================
  private buildDesk(e: THREE.Group) {
    const B = new Batch(0.22), x = DESK_C[0], z = DESK_C[2], top = DESK_Y;
    B.add(rbox(DESK_W, top - 0.03, DESK_D, 0.03).translate(x, (top - 0.03) / 2, z), BL_PAL.wood, "paint");     // the solid walnut body
    B.add(rbox(DESK_W + 0.04, 0.05, DESK_D + 0.04, 0.02).translate(x, top - 0.03, z), BL_PAL.woodDk, "paint");  // the top frame (glass inset)
    // the front panels (inset) + the brass trim
    for (const sx of [-1, 1]) B.add(rbox(DESK_W * 0.42, top * 0.62, 0.02, 0.02).translate(x + sx * DESK_W * 0.235, top * 0.42, z + DESK_D / 2 + 0.006), BL_PAL.woodDk, "paint");
    B.add(boxG(DESK_W + 0.02, 0.025, 0.02, x, top - 0.08, z + DESK_D / 2 + 0.012), BL_PAL.brass, "brass");
    B.add(boxG(DESK_W + 0.04, 0.05, DESK_D + 0.04, x, 0.025, z), BL_PAL.woodDk, "paint");                     // the plinth
    // the little round tape dispenser at the back-right corner
    B.add(cylY(0.05, 0.05, x + DESK_W / 2 - 0.08, top + 0.03, z - DESK_D / 2 + 0.09, 20), BL_PAL.brass, "brass");
    B.add(torusZ(0.035, 0.012, x + DESK_W / 2 - 0.08, top + 0.085, z - DESK_D / 2 + 0.09, 20, 8), BL_PAL.tapeRoll, "gloss");
    B.build(e);
    // the glowing milky glass top (its surface exactly at DESK_Y)
    this.glassMat = new THREE.MeshLambertMaterial({ color: BL_PAL.deskTop, emissive: new THREE.Color(BL_PAL.deskGlow), emissiveIntensity: 0.4 });
    const glass = new THREE.Mesh(new THREE.BoxGeometry(DESK_W * 0.95, 0.02, DESK_D * 0.9), this.glassMat); glass.position.set(x, top - 0.01, z); glass.receiveShadow = true; e.add(glass);
    // THE FILM STRIP: one flat plane per frame (pale sunset / NAVY blink frames with a navy overlay fading in 444-450)
    const fw = STRIP_L / STRIP_N, pg = new THREE.PlaneGeometry(fw * 1.002, STRIP_W);
    for (let i = 0; i < STRIP_N; i++) {
      const g = new THREE.Group(), dark = DARK_IDX.indexOf(i) >= 0;
      const base = new THREE.Mesh(pg, tmat(frameTex(false), "paint", 0.45)); base.rotation.x = -Math.PI / 2; g.add(base);
      if (dark) {
        const om = new THREE.MeshBasicMaterial({ map: frameTex(true), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false, color: new THREE.Color(0.9, 0.9, 0.95) });
        const ov = new THREE.Mesh(pg, om); ov.rotation.x = -Math.PI / 2; ov.position.y = 0.0015; ov.layers.set(NOINK); ov.renderOrder = 2; g.add(ov);
        this.overlays.push(om);
      }
      g.position.set(0, STRIP_C[1] + 0.002, STRIP_C[2]); g.visible = false; e.add(g); this.frames.push(g);
    }
    // THE TAPE (clear strips over each joint, pulled across the strip with filmAt.tape)
    for (let j = 0; j < JOINTS.length; j++) {
      const tm = new THREE.MeshBasicMaterial({ color: BL_PAL.tape, transparent: true, opacity: 0.6, depthWrite: false, fog: false });
      const t = new THREE.Mesh(new THREE.PlaneGeometry(fw * 0.38, STRIP_W * 1.2).translate(0, -STRIP_W * 0.6, 0), tm);
      t.rotation.x = -Math.PI / 2; t.layers.set(NOINK); t.renderOrder = 3; t.visible = false; e.add(t); this.tapes.push(t);
    }
  }

  // ======================= THE "DELETED" BIN =======================
  private buildBin(e: THREE.Group) {
    const B = new Batch(0.22), x = BIN_C[0], z = BIN_C[2];
    const outer = new THREE.CylinderGeometry(BIN_R, BIN_R * 0.86, BIN_H, 40, 1, true); outer.translate(x, BIN_H / 2, z);
    B.add(outer, BL_PAL.bin, "chrome");
    const inner = new THREE.CylinderGeometry(BIN_R * 0.97, BIN_R * 0.83, BIN_H - 0.01, 40, 1, true); inner.translate(x, BIN_H / 2, z);
    B.add(inner, BL_PAL.binDk, "paint", THREE.BackSide);
    B.add(cylY(BIN_R * 0.85, 0.012, x, 0.01, z, 32), BL_PAL.binDk, "paint");                       // the bottom (seen through the mouth)
    B.add(torusZ(BIN_R, 0.018, 0, 0, 0, 40, 8).rotateX(Math.PI / 2).translate(x, BIN_H, z), BL_PAL.bin, "chrome");   // the rolled rim
    for (const y of [0.1, 0.42, 0.72]) { const r = BIN_R * (0.86 + 0.14 * (y / BIN_H)); B.add(torusZ(r + 0.004, 0.008, 0, 0, 0, 40, 6).rotateX(Math.PI / 2).translate(x, y, z), BL_PAL.binDk, "chrome"); }
    // the plate's two bolts
    B.build(e);
    // (QA A3) the plate + its backing + bolts live in one group, hidden until the bonk: it POPS in 532-536 (binPlatePop), settled ON 536
    // on the bin's front, tipped back to face the high desk camera; C3deskA now holds to 545 and binPlatePop takes it away 546-550 (never clipped)
    const pg = new THREE.Group(); pg.position.set(x + BINP_DX, BINP_Y, z + BIN_R + 0.1); pg.rotation.x = BINP_TILT; pg.visible = false; e.add(pg); this.binPlate = pg;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(BINP_W, BINP_H), tmat(plateTex("deleted", "DELETED", 1024, 342, BL_PAL.binPlate, BL_PAL.binInk), "paint", 0.45, { alphaTest: 0.5 }));
    pg.add(plate);
    // a shallow backing so the plate is a solid sign (not a decal floating off a round tin)
    const back = new THREE.Mesh(rbox(BINP_W * 0.96, BINP_H * 0.9, 0.025, 0.02), plainMat(BL_PAL.binPlate));
    back.position.set(0, 0, -0.018); pg.add(back);
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(sph(0.016, sx * (BINP_W / 2 - 0.05), 0, 0.015, 1, 1, 0.5, 10), plainMat(BL_PAL.chrome)); pg.add(b); }
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    this.clockG.visible = id === 2;   // (cam pass) THE DAY CLOCK stands nearer BEAN now: shown only in shot 2 (it appears ON the cut 175)
    if (id === 2) {
      const D = dayAt(id, t);
      const sq = Math.round(D.slice * 2000), nq = Math.round(D.night * 24), tq = Math.round(D.twinkle * 16);
      this.face.draw(`${sq}|${nq}|${tq}`, (g) => drawClockFace(g, sq / 2000, nq / 24, tq / 16));
      this.ten.visible = D.label > 0.01; this.ten.scale.setScalar(Math.max(0.01, D.label));
    } else if (id === 3) {
      const S = screenBodyAt(id, t), Pj = projAt(id, t), F = filmAt(id, t);
      // the screen: never dark (0.42 before the lamp -> 1)
      const mq = Math.round(S.mirror * 24), shF = S.shine > 0.005 ? Math.round(f) : -1;
      this.scr.draw(`${mq}|${shF}`, (g) => drawScreen(g, mq / 24, S.shine, clamp01((f - 586) / 12), MIRROR_RX, MIRROR_RY, SCREEN_W, SCREEN_H));
      const br = 0.42 + 0.58 * S.bright;
      this.scrMat.color.setScalar(br); this.maskMat.color.setScalar(br);
      this.mask.visible = S.mirror > 0.004; this.mask.position.z = maskZ(S.mirror);
      // the projector: the lamp blazes (eased by projAt.lamp), the reels turn
      const L = Pj.lamp;
      this.lampMat.color.setRGB(0.3 + 2.1 * L, 0.24 + 1.7 * L, 0.18 + 1.0 * L);
      this.ventMat.color.setRGB(0.2 + 1.8 * L, 0.14 + 1.25 * L, 0.1 + 0.6 * L);
      this.lensMat.color.setRGB(0.25 + 2.4 * L, 0.28 + 2.1 * L, 0.35 + 1.5 * L);
      this.lampGlow.scale.setScalar(0.01 + 0.55 * L); (this.lampGlow.material as THREE.SpriteMaterial).opacity = Math.min(1, L);
      this.reels.forEach((r, i) => { r.rotation.x = -Pj.reel * (i ? 1.15 : 1); });
      // the marquee bulbs: warm, a slow gentle chase once the lamp is on
      this.bulbs.forEach((b, i) => { const k = 0.75 + 0.25 * L * Math.sin(f * 0.35 + (b.userData.i as number) * 1.3); this.bulbMat[i].color.setRGB(1.7 * k, 1.25 * k, 0.6 * k); });
      // the light-box glows up with the lamp
      this.glassMat.emissiveIntensity = 0.4 + 0.5 * L;
      // the strip
      const x0 = DESK_C[0] - DESK_W / 2 + 0.03;
      let dk = 0;
      this.frames.forEach((g, i) => {
        const P = stripFrameAt(id, t, i), dark = DARK_IDX.indexOf(i) >= 0;
        g.position.set(P[0] - EDIT[0], P[1] - EDIT[1] + 0.002, P[2] - EDIT[2]); g.rotation.set(0, 0, 0);
        g.visible = F.slide > 0.001 && P[0] - EDIT[0] > x0;                          // never in the air beyond the desk's left edge
        if (dark) {
          const k = dk++;
          this.overlays[k].opacity = F.dark;
          if (F.cut > 0.5) {
            // the snipped square (freed ON 523) tumbles into the bin 524-536 (staggered; all in by 536), then rests in the bin's mouth
            const u = clamp01((F.drop - 0.12 * k) / 0.76), D = dropPose(k, u, [P[0] - EDIT[0], P[1] - EDIT[1] + 0.002, P[2] - EDIT[2]]);
            g.position.set(...D.p); g.rotation.set(D.rx, D.ry, D.rz, "YXZ"); g.visible = true;
            // the base (pale) plane hides once the square is in the air (only the navy square flies)
            (g.children[0] as THREE.Mesh).visible = u < 0.02;
            (g.children[1] as THREE.Mesh).visible = true;
          } else { (g.children[0] as THREE.Mesh).visible = true; }
        }
      });
      // the tape over each joint (pulled across one after the other)
      const fw = STRIP_L / STRIP_N;
      this.tapes.forEach((m, j) => {
        const k = clamp01(F.tape * JOINTS.length - j);
        m.visible = k > 0.01;
        if (m.visible) {
          const A = stripFrameAt(id, t, JOINTS[j][0]);
          m.position.set(A[0] - EDIT[0] + fw / 2, STRIP_C[1] + 0.0045, STRIP_C[2] - STRIP_W * 0.6);
          m.scale.set(1, Math.max(0.01, k), 1);
        }
      });
      const bp = binPlatePop(f); this.binPlate.visible = bp > 0.01; this.binPlate.scale.setScalar(Math.max(0.01, bp));
      this.stamp.visible = F.stamp > 0.01; this.stamp.scale.setScalar(Math.max(0.01, F.stamp));
    }
  }
}
