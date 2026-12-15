// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Bones", pure functions of (id, t) keyed off story deadAt / aliveAt /
// munchAt / buildAt / dayAt / floodAt / planAt / planBlockAt / planGlowAt / yearsAt. LEAD PLACEHOLDER (boxes + labels). The spec:
//   THE PARK (shot 1, local to PARK): THE EXHIBIT (screen-right of BEAN; C1plinth 100-136):
//   THE TWO PLINTHS (ROCK_PLINTH_C, BRICK_PLINTH_C; PLINTH_W x PLINTH_D, top PLINTH_H): little cream marble museum plinths (a moulded top + base,
//     soft AO, ink lines).
//   THE DEAD ROCK (ROCK_C, ROCK_R): a grey lumpy cartoon rock (dull, a few speckles; NOT a skull, NOT a bone shape) on the left plinth; deadAt
//     .thunk: a heavy little squash-wobble ON "dead" 121.
//   THE "DEAD ROCK" PLATE (DEAD_PLATE_C, DEAD_PLATE_W x DEAD_PLATE_H; glyph drawPlate, TWO lines "DEAD" / "ROCK", cream + plum capitals, a gold
//     rim) on the rock plinth's front, there from the start (never pops); ON "aren't" two fat RED MARKER strokes cross it out (glyph drawCross:
//     deadAt.s1 113-116, s2 116-119), SETTLED from 119 (ON "dead" 121 + "rock" 128 the crossed plate is still + readable); each line >= 6 % of the
//     frame height in C1plinth.
//   THE LIVING BONE BRICK (BRICK_C, BRICK_S): a chunky rounded cream HONEYCOMB BONE BRICK (round honey pores, ink lines: the SAME brick as the
//     site's) on the right plinth: dull + still until "rock" 128, then ALIVE (aliveAt: the warm inner glow (emissive), a gentle breathing
//     squash, a tiny happy face (two dot eyes + a smile) opening 129-133). The push 136-150 dives into one of its round pores (DIVE_SCR).
//   THE BONE SITE (shots 2 + 3, local to BONE):
//   THE OLD WALL (OLD_WALL_C, OLD_WALL_W x OLD_WALL_D x OLD_WALL_H; BRICK_W x BRICK_H courses): DULL GREY old bricks (brickOld: a few
//     speckles, NO cracks, nothing gory); the top courses are EATEN brick by brick (munchAt: MUNCH_BITES.length bricks, slots story
//     oldBrickPt(k)): each bitten brick shows a round cartoon "bite" notch, then shrinks away over 3 frames (never pops); crumbs are fx's.
//   THE NEW WALL (NEW_WALL_C, same size): fresh WHITE honeycomb bricks; buildAt adds BUILD_LAYS.length bricks on top (slots story newBrickPt(k)):
//     each arrives in a builder's hands (cast draws the carried brick until the lay frame; you draw it from the lay frame on, at the SAME spot:
//     a 1-frame hand-over) and lands with a soft squish.
//   THE SUN WINDOW's SKY (SUNWIN_C, SUNWIN_R; dayAt): a round sky disc behind the window frame (a's): noon blue with a warm low band + a round
//     cartoon SUN (sunA) / night navy with stars + a round cartoon MOON (moonA) arcing across; blended by dayAt.night (every state held >= 4
//     frames through the swoops 296-314: never a strobe); emissive enough to read as a light source.
//   THE PLAN CORNER (shot 3):
//   THE RENOVATION PLAN (PLAN_C, PLAN_W x PLAN_H, on the left wall, facing +x, on chunky box legs): a blueprint-blue board with a white grid,
//     the header "RENOVATION PLAN" (two words, bold capitals on a cream strip, >= 6 % in C3plan), and the SKELETON OUTLINE = the bone buddy's
//     silhouette in T-shirt + shorts (a cute round skull with big cute eyes + a smile, a T-shirt, two sleeves, shorts, two legs as plain
//     rounded columns, two shoes: PLAN_BLOCKS.length blocks; NO pelvis, NO ribs, NO knobbed bones): each block fills grey -> fresh white with a
//     soft squish (planBlockAt), COMPLETE + SETTLED ON 433; a soft white glow round it (planGlowAt).
//   THE YEARS COUNTER (YEARS_C, YEARS_W x YEARS_H; yearsAt): a chunky dark counter box with two cream FLIP-DIGIT windows (the number) over a
//     "YEARS" strip; dark until 367, its backlight blinks on with the floodlight (floodAt.counter); ROLLS 0 -> 10 450-465 (the digits flip),
//     "10 YEARS" SETTLED from 465 (ON 467 / 474: no motion); >= 6 % in C3years.
//   THE X-RAY POSTER (XRAY_C, XRAY_W x XRAY_H): a cartoon X-ray of the bone buddy (dark navy with a glowing blue cute skull + T-shirt outline,
//     chest-up: NO ribs, NO pelvis), pinned at the corners.
//   THE SITE FLOODLIGHT (FLOOD_C, head FLOOD_HEAD_Y; floodAt): a chunky square floodlight head on a fat BOX STAND (no thin poles, no cables),
//     aimed at the board; its lens is emissive by floodAt.on (the clunk ON 367 with the overshoot 369); its bloom + pool are a's.
// Rules: nothing pops (scale / ease in); text spelled exactly ("DEAD ROCK", "RENOVATION PLAN", the counter's "0".."10" + "YEARS" are the ONLY
// words you draw); nothing in the watermark corner; nothing over faces; nothing stick- or knob-shaped near anyone's belly / hips; NO bone
// shapes except THE PLAN outline + the poster; NO pipes / hoses / tubes / cables anywhere.
import * as THREE from "three";
import {
  SHOTS, PARK, BONE, V3, Place, BN_PAL, FPS, PLINTH_W, PLINTH_D, PLINTH_H, ROCK_PLINTH_C, BRICK_PLINTH_C, ROCK_C, ROCK_R, BRICK_C, BRICK_S,
  DEAD_PLATE_C, DEAD_PLATE_W, DEAD_PLATE_H, OLD_WALL_C, NEW_WALL_C, OLD_WALL_W, OLD_WALL_D, OLD_WALL_H, BRICK_W, BRICK_H, MUNCH_BITES, BUILD_LAYS,
  SUNWIN_C, SUNWIN_R, PLAN_C, PLAN_W, PLAN_H, YEARS_C, YEARS_W, YEARS_H, XRAY_C, XRAY_W, XRAY_H, FLOOD_C, FLOOD_HEAD_Y,
  deadAt, aliveAt, munchAt, buildAt, dayAt, floodAt, planAt, yearsAt, oldBrickPt, newBrickPt,
} from "./story";
import { phBox, phLabel } from "./sets_ph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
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

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), bone: new THREE.Group() };
  private rock: THREE.Mesh; private brick: THREE.Mesh; private cross: THREE.Mesh[] = [];
  private oldB: THREE.Mesh[] = []; private newB: THREE.Mesh[] = []; private sky: THREE.Mesh; private lens: THREE.Mesh;
  private blocks: THREE.Mesh[] = []; private years: THREE.Mesh[] = [];
  constructor() {
    const p = this.groups.park, b = this.groups.bone;
    this.root.add(p, b); p.position.set(...PARK); b.position.set(...BONE);
    // ---- THE EXHIBIT ----
    for (const c of [ROCK_PLINTH_C, BRICK_PLINTH_C]) phBox(p, BN_PAL.plinth, c[0], PLINTH_H / 2, c[2], PLINTH_W, PLINTH_H, PLINTH_D);
    this.rock = phBox(p, BN_PAL.rock, ROCK_C[0], ROCK_C[1], ROCK_C[2], ROCK_R * 2, ROCK_R * 1.5, ROCK_R * 1.8);
    this.brick = phBox(p, BN_PAL.brickNew, BRICK_C[0], BRICK_C[1], BRICK_C[2], BRICK_S, BRICK_S * 0.8, BRICK_S);
    phLabel(p, "bnDead", "DEAD ROCK", DEAD_PLATE_C[0], DEAD_PLATE_C[1], DEAD_PLATE_C[2], DEAD_PLATE_W, DEAD_PLATE_H, BN_PAL.plateBg, BN_PAL.plateInk);
    for (const s of [1, -1]) {
      const m = phBox(p, BN_PAL.crossRed, DEAD_PLATE_C[0], DEAD_PLATE_C[1], DEAD_PLATE_C[2] + 0.01, DEAD_PLATE_W * 1.05, 0.035, 0.005);
      m.rotation.z = s * 0.6; m.visible = false; this.cross.push(m);
    }
    // ---- THE BONE SITE: the two walls (placeholder: the lower courses as one box, the top-course bricks as separate boxes) ----
    phBox(b, BN_PAL.brickOld, OLD_WALL_C[0], (OLD_WALL_H - 3 * BRICK_H) / 2, OLD_WALL_C[2], OLD_WALL_W, OLD_WALL_H - 3 * BRICK_H, OLD_WALL_D);
    phBox(b, BN_PAL.brickNew, NEW_WALL_C[0], OLD_WALL_H / 2, NEW_WALL_C[2], OLD_WALL_W, OLD_WALL_H, OLD_WALL_D);
    for (let k = 0; k < MUNCH_BITES.length; k++) { const q = oldBrickPt(k); this.oldB.push(phBox(b, BN_PAL.brickOldDk, q[0] - BONE[0], q[1], q[2], BRICK_W * 0.94, BRICK_H * 0.9, OLD_WALL_D * 0.9)); }
    for (let k = 0; k < BUILD_LAYS.length; k++) {
      const q = newBrickPt(k), m = phBox(b, BN_PAL.brickNew, q[0] - BONE[0], q[1], q[2], BRICK_W * 0.94, BRICK_H * 0.9, OLD_WALL_D * 0.9);
      m.visible = false; this.newB.push(m);
    }
    // ---- THE SUN WINDOW's sky disc ----
    this.sky = phBox(b, BN_PAL.winDay, SUNWIN_C[0], SUNWIN_C[1], SUNWIN_C[2] + 0.01, SUNWIN_R * 2, SUNWIN_R * 2, 0.01);
    // ---- THE PLAN CORNER (on the LEFT wall, facing +x) ----
    phBox(b, BN_PAL.planBoard, PLAN_C[0], PLAN_C[1], PLAN_C[2], 0.05, PLAN_H, PLAN_W);
    const hdr = phLabel(b, "bnPlan", "RENOVATION PLAN", PLAN_C[0] + 0.03, PLAN_C[1] + PLAN_H * 0.4, PLAN_C[2], PLAN_W * 0.9, PLAN_H * 0.16, BN_PAL.plateBg, BN_PAL.plateInk);
    hdr.rotation.y = Math.PI / 2;
    for (let i = 0; i < 8; i++) this.blocks.push(phBox(b, BN_PAL.planOld, PLAN_C[0] + 0.035, PLAN_C[1] + PLAN_H * (0.22 - 0.075 * i), PLAN_C[2], 0.01, PLAN_H * 0.065, PLAN_W * (i === 0 ? 0.22 : 0.34)));
    phBox(b, BN_PAL.counter, YEARS_C[0], YEARS_C[1], YEARS_C[2], 0.12, YEARS_H, YEARS_W);
    for (let n = 0; n <= 10; n++) {
      const m = phLabel(b, `bnYears${n}`, `${n} YEARS`, YEARS_C[0] + 0.07, YEARS_C[1], YEARS_C[2], YEARS_W * 0.9, YEARS_H * 0.7, BN_PAL.digitBg, BN_PAL.digit);
      m.rotation.y = Math.PI / 2; m.visible = false; this.years.push(m);
    }
    phBox(b, BN_PAL.xray, XRAY_C[0], XRAY_C[1], XRAY_C[2], 0.02, XRAY_H, XRAY_W);
    phBox(b, BN_PAL.flood, FLOOD_C[0], (FLOOD_HEAD_Y - 0.2) / 2, FLOOD_C[2], 0.32, FLOOD_HEAD_Y - 0.2, 0.32);                       // the box stand
    this.lens = phBox(b, BN_PAL.floodLens, FLOOD_C[0], FLOOD_HEAD_Y, FLOOD_C[2], 0.4, 0.3, 0.2);
    this.lens.lookAt(PLAN_C[0], PLAN_C[1], PLAN_C[2]);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "park") {
      const D = deadAt(id, t), A = aliveAt(id, t);
      this.cross[0].visible = D.s1 > 0.01; this.cross[0].scale.x = Math.max(0.01, D.s1);
      this.cross[1].visible = D.s2 > 0.01; this.cross[1].scale.x = Math.max(0.01, D.s2);
      this.rock.scale.set(1 + 0.08 * D.thunk, 1 - 0.1 * D.thunk, 1 + 0.08 * D.thunk);
      this.brick.scale.setScalar(1 + 0.03 * A.breath);
      (this.brick.material as THREE.MeshLambertMaterial).emissive?.setRGB(0.5 * A.glow, 0.4 * A.glow, 0.15 * A.glow);
    }
    if (place === "bone") {
      const M = munchAt(t), B = buildAt(t);
      this.oldB.forEach((m, k) => { const g = Math.max(0, Math.min(1, M.p * MUNCH_BITES.length - k)); m.visible = g < 0.99; m.scale.setScalar(Math.max(0.01, 1 - g)); });
      this.newB.forEach((m, k) => { m.visible = B.p * BUILD_LAYS.length - k > 0.01; });
      const Dy = dayAt(t); (this.sky.material as THREE.MeshLambertMaterial).color.set(Dy.night > 0.5 ? BN_PAL.winNight : BN_PAL.winDay);
      const Fl = floodAt(id, t); (this.lens.material as THREE.MeshLambertMaterial).emissive?.setRGB(1.4 * Fl.on, 1.3 * Fl.on, 1.1 * Fl.on);
      const P = planAt(t); this.blocks.forEach((m, i) => { (m.material as THREE.MeshLambertMaterial).color.set(P * 8 > i + 0.5 ? BN_PAL.planNew : BN_PAL.planOld); });
      const Y = Math.floor(yearsAt(t)); this.years.forEach((m, n) => { m.visible = id === 3 && n === Y; });
    }
  }
}
