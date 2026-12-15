// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Stomach Eats Itself", pure functions of (id, t) keyed off story
// acidAt / acidBubble / gaugeAt / hatchAt / burgerAt / tileAt / slimeAt / splashAt / bigPlateAt / warnAt / calendarAt / monAt. LEAD
// PLACEHOLDER (boxes + labels). The spec (THE STOMACH, shots 2-4, all local to STOMACH):
//   THE ACID POOL SURFACE (POOL_C / POOL_W / POOL_D / ACID_Y; acidAt + acidBubble): a glowing LIME surface (emissive, soft painterly ripples
//     on acidAt.ph, pale-lime highlights, a darker green rim line where it meets the basin), ROUND bubbles rising + popping (acidBubble(i, f):
//     each a glossy lime dome with a white glint, popping into a tiny round ring), more + bigger with acidAt.churn, a few cute 4-point
//     sparkles (glyph drawSparkle) twinkling on it. NO goo strands, no drips, no tubes.
//   THE DROPPED BURGER + THE HATCH (hatchAt, burgerAt, HATCH_C / HATCH_D, BURGER_SPLASH): the round ceiling hatch door (hazard-striped rim)
//     swings open 56-60 + closes 74-80; the BURGER (glyph drawBurger, a camera-facing card ~0.38 m wide, NO bite marks) drops 60-68 with a
//     little spin, SPLASH ON 68 (a crown of 6-8 ROUND droplets arcing out + back), FIZZES 72-84 (drawBurger fizz: round bubbles + sparkles,
//     shrinking with burgerAt.scale), GONE ON 84 (a little "pop" ring of round bubbles + one sparkle, burgerAt.gone).
//   THE TILE BAND = THE STOMACH LINING (TILE_COLS x TILE_ROWS tiles of TILE_S from TILE_X0 / TILE_Y0 at TILE_Z; tileAt(id, t, c, r) per tile,
//     tilePt for centres): bubblegum-pink square tiles with white grout, a soft bevel; tileAt.on (old tile scale: 0 = a dark empty slot with
//     a little brick showing), .bites (scalloped bite notches out of a corner: glyph biteOut, crumbs), .biteK (the newest bite's grow-in,
//     SETTLED ON its frame), .crack (ink crack lines), .fall (the tile tips + drops to the walkway floor, one bounce + a clink, shrinks away:
//     no 1-frame pops), .fresh (the NEW shiny tile bouncing in, extra gloss), .held (LAST_TILE 550-562: Tummy's hand carries it: you draw
//     NOTHING for it then; from 562 you draw it in its slot: ONE tile, handed over on ONE frame at tilePt(LAST_TILE)), .slime (THE SLIME COAT on
//     that tile: a smooth GLOSSY translucent blue-green layer with soft white gleams, slightly raised; slimeAt.gloss = a bright gleam band
//     sweeping left -> right; slimeAt.wobble = a springy ripple ring round slimeAt.hitPt (THE BOING 296)). Never strings, never drips.
//     Redraw the band canvas only when a quantised tile state changes.
//   THE SPLASH (splashAt, SPLASH_FROM, slimeAt.hitPt; shot 3 288-310): a round lime blob arcs from the pool to the coated wall, SQUASHES on it
//     ON 296 (the coat wobbles), and 3-4 round droplets arc back into the pool. Never a string.
//   THE ACID GAUGE (GAUGE_C / GAUGE_R / GAUGE_YAW, ACID_PLATE_C / ACID_PLATE_W / ACID_PLATE_H; gaugeAt): a chunky brass gauge on a sturdy round
//     pedestal (pedestal + dial at the dial height: nothing knob-shaped near anyone's hips), glyph drawDial (needle = gaugeAt.needle mapped to
//     the sweep, the red zone at the top), under it the "ACID" plate (glyph drawPlate, >= 6 % in C2pool, glowing with gaugeAt.lit, SETTLED ON
//     30: only the glow changes).
//   "STOMACH" (RIM_PLATE_C / RIM_PLATE_W / RIM_PLATE_H): a cream plate with plum capitals on the pool's front rim (still).
//   THE MONITOR (MON_CART / MON_C / MON_W / MON_H / MON_YAW; monBodyAt): a chunky retro cream monitor on a sturdy teal wheeled cart (its top
//     shelf at Tummy's chest height), a dark screen + a soft glass glare drawn OVER BEAN (cast draws BEAN on the screen plane monBodyAt.screen).
//   THE BIG CEILING LAMP (LAMP_C; warnAt.lamp): a big round enamel lamp shade (teal) on a short rigid stem from the ceiling, a round glowing
//     bulb under it (emissive: warm white -> AMBER on the turn; one soft dip, never a strobe). THE TURN's visible cause: it must read in C3wall
//     ON 332. (Its bloom + light pool are lightfx's.)
//   THE "!" WARNING GAUGE (WARN_C / WARN_R; warnAt): a round dial on the wall above-left of the band (glyph drawDial with mid "!", needle
//     angle warnAt.spin, the "!" bouncing with warnAt.bang).
//   THE BIG PLATE (BIG_PLATE_C / BIG_PLATE_W / BIG_PLATE_H; bigPlateAt): a two-sided cream plate with a sunny rim + little bulbs, hung on
//     two short brackets above the band: face A "SLIME|SHIELD" (pops in SETTLED ON 273), face B "EVERY 3–5 DAYS" (two lines OK: "EVERY|3–5
//     DAYS"); it FLIPS on its horizontal hinge 541-548 (bigPlateAt.flip), SETTLED ON 549. Letters >= 6 % of the frame in C3wall / C4crew.
//     (If the plate font lacks the en dash, use "3-5"; spelling otherwise exact.)
//   THE TEAR-OFF CALENDAR (CAL_C / CAL_W / CAL_H; calendarAt): a pad of pages (glyph drawCalPage: red header bar, a big numeral, NO words)
//     hung on a nail; on each flip the top page curls up + off (calendarAt.flip) and flutters down out of frame.
// Rules: nothing pops (scale / ease in); text spelled exactly ("ACID", "STOMACH", "SLIME SHIELD", "EVERY 3–5 DAYS", calendar numerals are the
// ONLY words you draw); nothing in the watermark corner; nothing over faces; nothing stick- or knob-shaped near anyone's belly / hips; no
// levers; NO pipes / hoses / tubes / cables anywhere.
import * as THREE from "three";
import {
  SHOTS, PARK, STOMACH, V3, Place, SM_PAL, TILE_COLS, TILE_ROWS, TILE_S, TILE_X0, TILE_Y0, TILE_Z, POOL_C, POOL_W, POOL_D, ACID_Y, GAUGE_C,
  GAUGE_R, ACID_PLATE_C, ACID_PLATE_W, ACID_PLATE_H, RIM_PLATE_C, RIM_PLATE_W, RIM_PLATE_H, MON_CART, MON_C, MON_W, MON_H, MON_YAW, LAMP_C,
  HATCH_C, HATCH_D, BIG_PLATE_C, BIG_PLATE_W, BIG_PLATE_H, WARN_C, WARN_R, CAL_C, CAL_W, CAL_H, SM_CEIL,
  tileAt, gaugeAt, burgerAt, warnAt, bigPlateAt, calendarAt, acidAt, hatchAt,
} from "./story";
import { phBox, phLabel } from "./sets_ph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** THE MONITOR: screen (world: the screen centre, where cast draws BEAN), w, h, yaw (rad, the screen's facing turn about y) */
export const monBodyAt = (_id: number, _t: number) => ({ screen: at(STOMACH, ...MON_C), w: MON_W, h: MON_H, yaw: MON_YAW });
/** THE ACID GAUGE: C (world: the dial centre), r, plate (world: the "ACID" plate centre), + gaugeAt */
export const gaugeBodyAt = (id: number, t: number) => ({ ...gaugeAt(id, t), C: at(STOMACH, ...GAUGE_C), r: GAUGE_R, plate: at(STOMACH, ...ACID_PLATE_C) });
/** THE BIG PLATE: C (world), w, h, + bigPlateAt */
export const bigPlateBodyAt = (id: number, t: number) => ({ ...bigPlateAt(id, t), C: at(STOMACH, ...BIG_PLATE_C), w: BIG_PLATE_W, h: BIG_PLATE_H });
/** THE LAMP bulb (world) + warnAt (lightfx centres its bloom here) */
export const lampBodyAt = (id: number, t: number) => ({ ...warnAt(id, t), bulb: at(STOMACH, LAMP_C[0], LAMP_C[1] - 0.12, LAMP_C[2]) });
/** the acid surface height (world y) */
export const acidSurfaceY = () => STOMACH[1] + ACID_Y;

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), stomach: new THREE.Group() };
  private tiles: THREE.Mesh[] = []; private slimes: THREE.Mesh[] = [];
  private needle: THREE.Mesh; private burger: THREE.Mesh; private lamp: THREE.Mesh; private plateA: THREE.Mesh; private plateB: THREE.Mesh;
  private warn: THREE.Mesh; private hatch: THREE.Mesh; private acid: THREE.Mesh; private cal: THREE.Mesh[] = [];
  constructor() {
    const p = this.groups.park, s = this.groups.stomach;
    this.root.add(p, s); p.position.set(...PARK); s.position.set(...STOMACH);
    // ---- THE ACID POOL surface ----
    this.acid = phBox(s, SM_PAL.acid, POOL_C[0], ACID_Y - 0.01, POOL_C[2], POOL_W, 0.02, POOL_D);
    // ---- THE TILE BAND (one box per tile + a slime plate in front) ----
    for (let r = 0; r < TILE_ROWS; r++) for (let c = 0; c < TILE_COLS; c++) {
      const x = TILE_X0 + (c + 0.5) * TILE_S, y = TILE_Y0 + (r + 0.5) * TILE_S;
      this.tiles.push(phBox(s, (c + r) % 2 ? SM_PAL.tile : SM_PAL.tileDk, x, y, TILE_Z, TILE_S - 0.03, TILE_S - 0.03, 0.03));
      const m = phBox(s, SM_PAL.slime, x, y, TILE_Z + 0.025, TILE_S - 0.01, TILE_S - 0.01, 0.01); m.visible = false; this.slimes.push(m);
    }
    // ---- THE ACID GAUGE + "ACID" + "STOMACH" ----
    phBox(s, SM_PAL.brass, GAUGE_C[0], GAUGE_C[1] / 2, GAUGE_C[2] - 0.05, 0.18, GAUGE_C[1], 0.18);
    phBox(s, SM_PAL.gaugeFace, GAUGE_C[0], GAUGE_C[1], GAUGE_C[2], GAUGE_R * 2, GAUGE_R * 2, 0.06);
    this.needle = phBox(s, SM_PAL.needle, GAUGE_C[0], GAUGE_C[1], GAUGE_C[2] + 0.04, 0.03, GAUGE_R * 0.9, 0.01);
    phLabel(s, "smAcid", "ACID", ACID_PLATE_C[0], ACID_PLATE_C[1], ACID_PLATE_C[2], ACID_PLATE_W, ACID_PLATE_H, SM_PAL.plateBg, SM_PAL.plateInk);
    phLabel(s, "smRim", "STOMACH", RIM_PLATE_C[0], RIM_PLATE_C[1], RIM_PLATE_C[2], RIM_PLATE_W, RIM_PLATE_H, SM_PAL.plateBg, SM_PAL.plateInk);
    // ---- THE MONITOR + cart ----
    phBox(s, SM_PAL.cart, MON_CART[0], 0.6, MON_CART[2], 0.8, 1.2, 0.5);
    const mon = phBox(s, SM_PAL.monitor, MON_C[0], MON_C[1], MON_C[2] - 0.12, MON_W + 0.12, MON_H + 0.12, 0.3); mon.rotation.y = MON_YAW;
    // ---- THE LAMP, THE HATCH ----
    phBox(s, SM_PAL.lampShade, LAMP_C[0], LAMP_C[1], LAMP_C[2], 0.7, 0.25, 0.7);
    phBox(s, SM_PAL.steelDk, LAMP_C[0], (LAMP_C[1] + SM_CEIL) / 2, LAMP_C[2], 0.05, SM_CEIL - LAMP_C[1], 0.05);
    this.lamp = phBox(s, SM_PAL.lamp, LAMP_C[0], LAMP_C[1] - 0.16, LAMP_C[2], 0.26, 0.12, 0.26);
    this.hatch = phBox(s, SM_PAL.hazard, HATCH_C[0], HATCH_C[1] - 0.06, HATCH_C[2], HATCH_D, 0.04, HATCH_D);
    this.burger = phBox(s, SM_PAL.bun, 0, 0, 0, 0.38, 0.3, 0.3);
    // ---- THE WARNING GAUGE, THE BIG PLATE, THE CALENDAR ----
    this.warn = phLabel(s, "smWarn", "!", WARN_C[0], WARN_C[1], WARN_C[2], WARN_R * 2, WARN_R * 2, SM_PAL.gaugeFace, SM_PAL.gaugeRed);
    this.plateA = phLabel(s, "smSlime", "SLIME SHIELD", BIG_PLATE_C[0], BIG_PLATE_C[1], BIG_PLATE_C[2], BIG_PLATE_W, BIG_PLATE_H, SM_PAL.plateBg, SM_PAL.plateInk);
    this.plateB = phLabel(s, "smDays", "EVERY 3–5 DAYS", BIG_PLATE_C[0], BIG_PLATE_C[1], BIG_PLATE_C[2], BIG_PLATE_W, BIG_PLATE_H, SM_PAL.plateBg, SM_PAL.plateInk);
    for (let n = 1; n <= 20; n++) { const m = phLabel(s, `smCal${n}`, String(n), CAL_C[0], CAL_C[1], CAL_C[2], CAL_W, CAL_H, SM_PAL.calendar, SM_PAL.calInk); m.visible = false; this.cal.push(m); }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place !== "stomach") return;
    const A = acidAt(id, t);
    (this.acid.material as THREE.MeshLambertMaterial).emissive?.setRGB(0.25 * A.glow, 0.4 * A.glow, 0.05 * A.glow);
    for (let r = 0; r < TILE_ROWS; r++) for (let c = 0; c < TILE_COLS; c++) {
      const T = tileAt(id, t, c, r), i = r * TILE_COLS + c, k = Math.max(T.on, T.fresh), m = this.tiles[i];
      m.visible = k > 0.01 && !T.held; m.scale.setScalar(Math.max(0.01, k * (T.bites ? 0.85 : 1)));
      m.position.y = TILE_Y0 + (r + 0.5) * TILE_S - T.fall * (TILE_Y0 + (r + 0.5) * TILE_S - 0.15);
      const sl = this.slimes[i]; sl.visible = T.slime > 0.02 && m.visible; sl.scale.set(1, Math.max(0.01, T.slime), 1);
    }
    const G = gaugeAt(id, t); this.needle.rotation.z = (0.5 - G.needle) * 2.4;
    const Bg = burgerAt(id, t); this.burger.visible = Bg.on > 0 && Bg.scale > 0.01; this.burger.position.set(Bg.pos[0] - STOMACH[0], Bg.pos[1] - STOMACH[1], Bg.pos[2] - STOMACH[2]); this.burger.scale.setScalar(Math.max(0.01, Bg.scale)); this.burger.rotation.z = Bg.spin;
    this.hatch.rotation.x = -1.4 * hatchAt(id, t).open;
    const Wn = warnAt(id, t); (this.lamp.material as THREE.MeshLambertMaterial).emissive?.setRGB(1, 0.85 - 0.35 * Wn.lamp, 0.6 - 0.5 * Wn.lamp); this.warn.rotation.z = Wn.spin;
    const P = bigPlateAt(id, t); this.plateA.visible = P.on > 0.01 && P.flip < 0.5; this.plateB.visible = P.on > 0.01 && P.flip >= 0.5;
    for (const m of [this.plateA, this.plateB]) { m.scale.setScalar(Math.max(0.01, P.on)); m.rotation.x = Math.PI * P.flip * (m === this.plateB ? -1 : 1) + (m === this.plateB ? Math.PI : 0); }
    const C = calendarAt(id, t); this.cal.forEach((m, n) => { m.visible = n + 1 === Math.min(20, C.page); });
  }
}
