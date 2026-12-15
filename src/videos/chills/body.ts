// OWNER: agent b (interior / props). The GAG MACHINES of "Song Chills", pure functions of (id, t) keyed off story songAt / jackpotAt /
// brainyAt / partyAt / beforeAt / scanAt. Art: body_chart.ts (canvas pictures); helpers: body_chkit.ts (+ the copied body_mat / body_kit).
//   THE SONG SCREEN (THE REWARD ROOM, shots 2 + 4; screenBodyAt): a chunky cartoon TV on the back wall: a rounded GOLD frame with little warm
//     bulbs (a slow twinkle), a deep navy screen; the fat rounded PROGRESS BAR (mint behind the playhead, dark ahead), a coral WAVEFORM (taller
//     toward the marker: "the build"), THE PLAYHEAD (a round white knob, ink rim) at songAt.pos, THE BEST PART STAR PIN at BEST_POS + the label
//     plate "BEST PART" (1.2 x 0.32 m, ~0.15 m condensed capitals) above it: it BLAZES gold with songAt.hit (lit plate + halo + star rays).
//     Shot 4: a warm dashed GAP band + chevrons between the playhead and the marker (beforeAt.sign): the "too early" gap reads.
//   THE DOPAMINE MACHINE (shots 2 + 4; machineBodyAt, machineButtonAt): a rounded cherry-red + gold slot / vending machine with a gold crown,
//     the "DOPAMINE" MARQUEE plate (0.8 x 0.28 m, ~0.15 m condensed capitals) in a gold border of 26 CHASING warm bulbs (jackpotAt.lights:
//     an idle chase, all blazing on the jackpot), three REELS in a gold bezel (idle: a note / a coin / a pink star; spinning blur bands; they
//     stop left -> right on three GOLD STARS), three round chest-height PUSH buttons on a console (gold / mint / pink; button 0 sinks 1.5 cm
//     with brainyAt.press; NO lever, NO handle, NO crank), the PAYOUT CHUTE (a dark mouth with a gold lip) just under the console, the wide
//     gold TRAY filling with coins (jackpotAt.pile) + the floor PILE of coins + a few gold stars round COIN_PILE_C (grows from the bottom).
//   THE DISCO BALL + THE SPOT CANS (shot 4; discoAt): a mirror-tile ball on a short chain lowering out of the ceiling (partyAt.drop, a little
//     bounce), spinning (partyAt.spin), its tiles glowing + a few soft glints (partyAt.on, never a strobe); four black spot cans on ceiling
//     yokes that tilt down from parked + light their coloured lenses (partyAt.on). lightfx draws the sparkles + the pools.
//   THE "BEFORE!" ARROW SIGN (shot 4; beforeBodyAt): a big red arrow board (BEF_W x BEF_H = 1.4 x 0.5 m, ~0.19 m condensed capitals) hanging
//     on a short brass pole from a hinge on the screen's bottom frame, tilted 22 deg so its tip points UP-RIGHT at the gap under the bar; it
//     swings + springs out from the hinge (beforeAt.sign: SETTLED ON 577, no motion on 577) + a tiny wiggle after (beforeAt.wig).
//   THE SCANNER + THE MONITOR (THE LAB, shot 3; scannerAt): a padded white BED (a teal-grey pedestal, the white mattress with a teal stripe;
//     top BED_Y) whose +x end sits under a cute round white DOME HOOD (a bonnet tilted back so BEAN's face stays OPEN to the lens) on a rounded
//     console; its teal RING round the rim lights ON "scanned" 408 (scanAt.on) + a soft glowing scan band sweeps over the hood (scanAt.sweep);
//     THE MONITOR on a white cart: a navy screen with a friendly cartoon BRAIN glowing gold (scanAt.brain) + a mint graph line drawing left ->
//     right (scanAt.graph). No words, no numbers.
// CONTRACT NOTES (for the lead): the "BEFORE!" board is BIGGER + moved (BEF_C / BEF_W / BEF_H / BEF_ROT here, the story BEFORE_* consts are
// unused): beforeBodyAt.C / tip return the real board. machineBodyAt.chute = the real chute mouth (0.6, 0.63, -1.15): PAYOUT_C (y .72) sat ON
// button 2. screenBodyAt.label = the real plate centre (0.12, 2.53). For 6 % letters (~0.15 m caps: "BEST PART", "DOPAMINE") the camera view
// must be <= ~2.5 m tall at the back wall; "BEFORE!" (~0.19 m) <= ~3.2 m (C2bar / C4party are ~4.1 / ~5.3 m tall in the first pass).
// The scanner bed does not slide (story beanLieHead is static): scanAt.slide is unused.
// Rules: nothing pops (scale / ease in); the ONLY words: "DOPAMINE", "BEST PART", "BEFORE!"; nothing in the watermark corner; nothing over
// faces; hands meet things EXACTLY (machineButtonAt); nothing stick- or knob-shaped near anyone's belly / hips.
import * as THREE from "three";
import {
  SHOTS, ROOF, BRAIN, LAB, V3, Place, CH_PAL, FPS, SCREEN_C, SCREEN_W, SCREEN_H, BAR_INSET, BEST_POS, MACHINE_C, MACHINE_W, MACHINE_D, MACHINE_H,
  MARQUEE_C, REELS_C, MACHINE_BTN_C, MACHINE_BTN_R, TRAY_C, COIN_PILE_C, DISCO_UP, DISCO_C, DISCO_R, STAGE_SPOTS, BR_CEIL,
  BED_C, BED_L, BED_W, BED_Y, DOME_C, DOME_R, MONITOR_C, MONITOR_W, MONITOR_H, MONITOR_YAW,
  songAt, jackpotAt, brainyAt, partyAt, beforeAt, scanAt, clamp01,
} from "./story";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { Batch, cylY, sph, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, hotMat, rrShape, extrude, fxCard, put, Dyn, glowDot, glintSprite, clampT } from "./body_chkit";
import {
  SCR_PX, drawScreen, LABEL_PX, bestLabelTex, MARQ_PX, marqueeTex, REEL_PX, drawReels, coinFaceTex, BEFORE_PX, beforeTex, discoTex, MON_PX, drawMonitor,
} from "./body_chart";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const TAU = Math.PI * 2;
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
// ---------------- layout (local to the place) ----------------
const barY = () => SCREEN_C[1] - SCREEN_H * 0.1;
/** the "BEST PART" plate (centre x / y, size) */
export const LABEL_X = 0.12, LABEL_Y = 2.53, LABEL_W = 1.2, LABEL_H = (LABEL_W * LABEL_PX.h) / LABEL_PX.w;
/** the "DOPAMINE" marquee plate size (centre MARQUEE_C) */
const MQ_W = 0.8, MQ_H = (MQ_W * MARQ_PX.h) / MARQ_PX.w;
/** the reel window */
const REEL_W = 0.66, REEL_H = (REEL_W * REEL_PX.h) / REEL_PX.w;
/** the machine's front face z, the chute mouth */
const MFZ = MACHINE_C[2] + MACHINE_D / 2;
const CHUTE: V3 = [0.6, 0.63, MFZ + 0.04];
/** THE "BEFORE!" board: centre, size, tilt (rad, + = the tip up), the hinge on the screen's bottom frame */
export const BEF_W = 1.7, BEF_H = (BEF_W * BEFORE_PX.h) / BEFORE_PX.w, BEF_ROT = 0.75; // QA B7: the tip aims UP into the gap (playhead -> BEST PART)
export const BEF_C: V3 = [-0.64, 1.55, SCREEN_C[2] + 0.17];
const BEF_HINGE: V3 = [-0.95, SCREEN_C[1] - SCREEN_H / 2 - 0.02, SCREEN_C[2] + 0.07];
/** the dome hood tilt (rad about x: the top leans back, the open front rim rises above BEAN's face) */
const DOME_TILT = -0.62, DOME_TILT_Z = -0.55;

// ---------------- CONTRACTS (world metres) ----------------
/** THE SONG SCREEN: C (world: the screen face centre), barL / barR (world: the bar's ends), head (world: the playhead knob centre), best (world:
 *  the BEST PART star pin), label (world: the "BEST PART" plate centre), + songAt */
export const screenBodyAt = (id: number, t: number) => {
  const S = songAt(id, t), C = at(BRAIN, ...SCREEN_C), x0 = SCREEN_C[0] - SCREEN_W / 2 + BAR_INSET, x1 = SCREEN_C[0] + SCREEN_W / 2 - BAR_INSET, y = barY();
  const px = (u: number) => x0 + (x1 - x0) * u;
  return { ...S, C, barL: at(BRAIN, x0, y, SCREEN_C[2] + 0.02), barR: at(BRAIN, x1, y, SCREEN_C[2] + 0.02), head: at(BRAIN, px(S.pos), y, SCREEN_C[2] + 0.03),
    best: at(BRAIN, px(BEST_POS), y + 0.08, SCREEN_C[2] + 0.03), label: at(BRAIN, LABEL_X, LABEL_Y, SCREEN_C[2] + 0.04) };
};
/** a machine PUSH BUTTON's cap top (world; Brainy's palm lands HERE; i 0..2 left -> right): button 0 sinks 0.015 m with brainyAt.press */
export const machineButtonAt = (id: number, t: number, i = 0): V3 =>
  at(BRAIN, MACHINE_BTN_C[0] + i * 0.14, MACHINE_BTN_C[1], MACHINE_BTN_C[2] + 0.04 - (i === 0 ? 0.015 * brainyAt(id, t).press : 0));
/** THE DOPAMINE MACHINE: marquee (world: the "DOPAMINE" plate centre), reels (world), chute (world: the payout mouth: fx's coins fly from
 *  here), tray (world: the tray centre), pileC (world: the floor pile centre; pile = jackpotAt.pile), + jackpotAt */
export const machineBodyAt = (id: number, t: number) => ({ ...jackpotAt(id, t), marquee: at(BRAIN, MARQUEE_C[0], MARQUEE_C[1], MFZ + 0.02), reels: at(BRAIN, ...REELS_C), chute: at(BRAIN, ...CHUTE),
  tray: at(BRAIN, ...TRAY_C), pileC: at(BRAIN, ...COIN_PILE_C) });
/** THE DISCO BALL: C (world: the ball centre, dropping DISCO_UP -> DISCO_C, a little bounce), r, spots (world: the four spot cans), + partyAt */
export const discoAt = (id: number, t: number) => {
  const P = partyAt(id, t), d = clamp01(P.drop), e = d * d * (3 - 2 * d), f = t * FPS;
  const bounce = id === 4 && f > 515 ? -0.035 * Math.sin((f - 515) / 2.2) * Math.exp(-(f - 515) / 5) : 0;
  const y = DISCO_UP[1] + (DISCO_C[1] - DISCO_UP[1]) * e + bounce;
  return { ...P, C: at(BRAIN, DISCO_C[0], y, DISCO_C[2]), r: DISCO_R, spots: STAGE_SPOTS.map((s) => at(BRAIN, ...s)) };
};
/** THE "BEFORE!" SIGN: C (world: the board centre), tip (world: the arrow tip), + beforeAt (sign = the settle scale) */
export const beforeBodyAt = (id: number, t: number) => ({ ...beforeAt(id, t), C: at(BRAIN, ...BEF_C),
  tip: at(BRAIN, BEF_C[0] + (Math.cos(BEF_ROT) * BEF_W) / 2, BEF_C[1] + (Math.sin(BEF_ROT) * BEF_W) / 2, BEF_C[2]) });
/** THE SCANNER: dome (world: the dome hood centre), bedTop (world: the mattress top centre), monitor (world: the monitor face centre), + scanAt */
export const scannerAt = (id: number, t: number) => ({ ...scanAt(id, t), dome: at(LAB, ...DOME_C), bedTop: at(LAB, BED_C[0], BED_Y, BED_C[2]), monitor: at(LAB, ...MONITOR_C) });

// ---------------- local glow textures ----------------
const rectGlowTex = (key: string, rgb: string) => clampT(ctex(`chb_rect_${key}`, 512, 256, (g) => {
  for (let i = 0; i < 24; i++) { const k = i / 24; g.fillStyle = `rgba(${rgb},${0.05 * (1 - k) + 0.01})`; const m = 120 * (1 - k); g.beginPath(); g.ellipse(256, 128, Math.max(8, 256 - m * 1.6 + 40), Math.max(4, 128 - m * 0.7 + 10), 0, 0, TAU); g.fill(); }
}));
const holedRect = (w: number, h: number, r: number, hw: number, hh: number, hr: number) => { const s = rrShape(w, h, r); s.holes.push(rrShape(hw, hh, hr)); return s; };
const basic = (map: THREE.Texture | null, hex = "#ffffff") => new THREE.MeshBasicMaterial({ map, color: hex, toneMapped: false });
const op = (m: THREE.Mesh | THREE.Sprite, a: number, k = 1) => { const mat = m.material as THREE.MeshBasicMaterial; m.visible = a > 0.005; mat.color.setScalar(k * a); };
const BTN_COLS = [CH_PAL.btnA, CH_PAL.btnB, CH_PAL.btnC];

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { roof: new THREE.Group(), brain: new THREE.Group(), lab: new THREE.Group() };
  // THE REWARD ROOM
  private scr = new Dyn(SCR_PX.w, SCR_PX.h); private labelMat!: THREE.MeshPhongMaterial; private labelHalo!: THREE.Mesh; private frameBulbs: THREE.Mesh[] = [];
  private mqMat!: THREE.MeshPhongMaterial; private mqHalo!: THREE.Mesh; private bulbs: THREE.Mesh[] = []; private reels = new Dyn(REEL_PX.w, REEL_PX.h); private reelHalo!: THREE.Mesh;
  private btn0!: THREE.Group; private btnMats: THREE.MeshPhongMaterial[] = [];
  private trayCoins!: THREE.InstancedMesh; private pileCoins!: THREE.InstancedMesh; private pileStars!: THREE.InstancedMesh; private pileGlints: THREE.Sprite[] = [];
  private nTray = 0; private nPile = 0; private nStars = 0;
  private disco!: THREE.Group; private ball!: THREE.Mesh; private ballMat!: THREE.MeshPhongMaterial; private chain!: THREE.Mesh; private discoGlints: THREE.Sprite[] = []; private discoHalo!: THREE.Sprite;
  private spots: { g: THREE.Group; lens: THREE.Mesh; glow: THREE.Sprite; aim: THREE.Quaternion; park: THREE.Quaternion; col: string }[] = [];
  private bef!: THREE.Group;
  // THE LAB
  private ring!: THREE.Mesh; private ringGlow!: THREE.Mesh; private band!: THREE.Mesh; private mon = new Dyn(MON_PX.w, MON_PX.h); private monHalo!: THREE.Mesh;
  constructor() {
    const r = this.groups.roof, b = this.groups.brain, l = this.groups.lab;
    this.root.add(r, b, l); r.position.set(...ROOF); b.position.set(...BRAIN); l.position.set(...LAB);
    this.buildScreen(b); this.buildMachine(b); this.buildCoins(b); this.buildDisco(b); this.buildBefore(b);
    this.buildScanner(l); this.buildMonitor(l);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================================================== THE SONG SCREEN
  private buildScreen(b: THREE.Group) {
    const g = new THREE.Group(); g.position.set(...SCREEN_C); b.add(g);
    const W = SCREEN_W, H = SCREEN_H, B = new Batch(0.18);
    B.add(put(rbox(W + 0.12, H + 0.12, 0.16, 0.05), 0, 0, -0.09), "#3a2440", "paint");                                                    // the TV body
    B.add(put(extrude(holedRect(W + 0.2, H + 0.2, 0.09, W - 0.01, H - 0.01, 0.05), 0.07, 0.02), 0, 0, 0.01), CH_PAL.screenFrame, "brass");  // the gold frame
    B.add(put(extrude(holedRect(W + 0.03, H + 0.03, 0.06, W - 0.012, H - 0.012, 0.05), 0.02, 0.006), 0, 0, 0.045), "#fff0b8", "brass");   // the inner bead
    B.build(g);
    // little warm bulbs round the frame (a slow twinkle)
    const per: [number, number][] = [];
    for (let i = 0; i < 9; i++) { const x = -W / 2 + (i + 0.5) * (W / 9); per.push([x, H / 2 + 0.065], [x, -H / 2 - 0.065]); }
    for (let i = 0; i < 4; i++) { const y = -H / 2 + (i + 0.5) * (H / 4); per.push([-W / 2 - 0.065, y], [W / 2 + 0.065, y]); }
    for (const [x, y] of per) { const m = mk(new THREE.SphereGeometry(0.019, 12, 8), hotMat("#fff0b0", 1.2), false); m.position.set(x, y, 0.05); g.add(m); this.frameBulbs.push(m); }
    // the screen canvas
    const s = mk(new THREE.PlaneGeometry(W, H), basic(this.scr.tex), false); s.position.z = 0.006; g.add(s);
    // THE BEST PART plate (+ its halo, the blaze)
    this.labelMat = texMat(bestLabelTex(false), 0.42, { shininess: 20 }) as THREE.MeshPhongMaterial;
    const label = mk(new THREE.PlaneGeometry(LABEL_W, LABEL_H), this.labelMat, false); label.position.set(LABEL_X - SCREEN_C[0], LABEL_Y - SCREEN_C[1], 0.04); g.add(label);
    this.labelHalo = fxCard(LABEL_W * 1.7, LABEL_H * 3.0, rectGlowTex("best", "255,200,80"), { add: true, order: 6 }); this.labelHalo.position.set(LABEL_X - SCREEN_C[0], LABEL_Y - SCREEN_C[1], 0.03); this.labelHalo.visible = false; g.add(this.labelHalo);
  }

  // ======================================================== THE DOPAMINE MACHINE
  private buildMachine(b: THREE.Group) {
    const g = new THREE.Group(); g.position.set(MACHINE_C[0], 0, MACHINE_C[2]); b.add(g);
    const W = MACHINE_W, D = MACHINE_D, H = MACHINE_H, fz = D / 2, B = new Batch(0.2);
    B.add(put(rbox(W + 0.06, 0.08, D + 0.06, 0.025), 0, 0.04, 0), CH_PAL.machineGold, "brass");                               // the gold plinth
    B.add(put(rbox(W, H - 0.08, D, 0.1), 0, 0.08 + (H - 0.08) / 2, 0), CH_PAL.machine, "gloss");                                 // the body
    B.add(put(rbox(W + 0.04, 0.05, D + 0.04, 0.02), 0, H - 0.02, 0), CH_PAL.machineGold, "brass");                              // the top rim
    B.add(put(new THREE.CylinderGeometry(D / 2 - 0.04, D / 2 - 0.04, W - 0.06, 32, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(Math.PI / 2), 0, H, 0), CH_PAL.machine, "gloss");  // the crown
    B.add(sph(0.06, 0, H + D / 2 - 0.03, 0, 1, 1, 1, 18), CH_PAL.machineGold, "brass");                                         // the crown ball
    for (const s of [-1, 1]) B.add(put(rbox(0.04, H - 0.2, 0.04, 0.015), s * (W / 2 + 0.005), 0.1 + (H - 0.2) / 2, fz - 0.03), CH_PAL.machineGold, "brass");   // gold corner strips
    // the marquee's gold border (the bulbs sit on it) + a dark back
    const my = MARQUEE_C[1];
    B.add(put(extrude(holedRect(MQ_W + 0.1, MQ_H + 0.11, 0.05, MQ_W - 0.01, MQ_H - 0.01, 0.04), 0.035, 0.01), 0, my, fz + 0.012), CH_PAL.machineGold, "brass");
    B.add(put(rbox(MQ_W, MQ_H, 0.01, 0.004), 0, my, fz + 0.002), "#5a1a24", "paint");
    // the reel window bezel
    const ry = REELS_C[1];
    B.add(put(extrude(holedRect(REEL_W + 0.08, REEL_H + 0.08, 0.04, REEL_W - 0.005, REEL_H - 0.005, 0.03), 0.04, 0.012), 0, ry, fz + 0.012), CH_PAL.machineGold, "brass");
    // the button console (a rounded cream ledge at chest height) + 3 gold collars
    const by = MACHINE_BTN_C[1], bx0 = MACHINE_BTN_C[0] - MACHINE_C[0], bzTop = MACHINE_BTN_C[2] + 0.04 - MACHINE_C[2];
    B.add(put(rbox(0.56, 0.17, 0.08, 0.03), bx0 + 0.14, by, fz + 0.02), "#fff4dc", "gloss");
    for (let i = 0; i < 3; i++) B.add(put(new THREE.CylinderGeometry(MACHINE_BTN_R + 0.016, MACHINE_BTN_R + 0.02, 0.02, 28).rotateX(Math.PI / 2), bx0 + i * 0.14, by, fz + 0.065), CH_PAL.machineGold, "brass");
    // the payout chute (a dark mouth in a gold lip) + the tray (a wide gold dish with a lip)
    const cx = CHUTE[0] - MACHINE_C[0], cy = CHUTE[1];
    B.add(put(extrude(holedRect(0.26, 0.11, 0.04, 0.2, 0.06, 0.025), 0.05, 0.012), cx, cy, fz + 0.02), CH_PAL.machineGold, "brass");
    B.add(put(rbox(0.2, 0.06, 0.02, 0.02), cx, cy, fz + 0.004), "#1a0c14", "matte");
    const tx = TRAY_C[0] - MACHINE_C[0], tz = TRAY_C[2] - MACHINE_C[2], ty = TRAY_C[1];
    B.add(put(rbox(0.5, 0.025, 0.26, 0.012), tx, ty - 0.02, tz), CH_PAL.machineGold, "brass");
    B.add(put(rbox(0.5, 0.06, 0.02, 0.01), tx, ty + 0.005, tz + 0.12), CH_PAL.machineGold, "brass");
    for (const s of [-1, 1]) B.add(put(rbox(0.02, 0.06, 0.26, 0.01), tx + s * 0.24, ty + 0.005, tz), CH_PAL.machineGold, "brass");
    // side + lower panel decor: a big gold star on each side, two gold bands
    for (const s of [-1, 1]) {
      const st = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k / 10) * TAU, q = k % 2 ? 0.06 : 0.13; if (k) st.lineTo(Math.cos(a) * q, -Math.sin(a) * q); else st.moveTo(Math.cos(a) * q, -Math.sin(a) * q); }
      B.add(put(extrude(st, 0.02, 0.006), s * (W / 2 + 0.006), 1.05, 0, 0, (s * Math.PI) / 2, 0), CH_PAL.machineGold, "brass");
    }
    B.add(put(rbox(W - 0.08, 0.03, 0.01, 0.01), 0, 0.42, fz + 0.002), CH_PAL.machineGold, "brass");
    B.add(put(rbox(W - 0.08, 0.03, 0.01, 0.01), 0, 0.3, fz + 0.002), CH_PAL.machineGold, "brass");
    B.build(g);
    // THE MARQUEE plate + its halo + 26 chasing bulbs on the border
    this.mqMat = texMat(marqueeTex(false), 0.45, { shininess: 20 }) as THREE.MeshPhongMaterial;
    const mq = mk(new THREE.PlaneGeometry(MQ_W, MQ_H), this.mqMat, false); mq.position.set(0, my, fz + 0.01); g.add(mq);
    this.mqHalo = fxCard(MQ_W * 1.9, MQ_H * 3.2, rectGlowTex("marquee", "255,190,90"), { add: true, order: 5 }); this.mqHalo.position.set(0, my, fz + 0.04); this.mqHalo.visible = false; g.add(this.mqHalo);
    const bw = MQ_W + 0.05, bh = MQ_H + 0.055, pts: [number, number][] = [];
    for (let i = 0; i < 10; i++) pts.push([-bw / 2 + (i + 0.5) * (bw / 10), bh / 2]);
    for (let i = 0; i < 3; i++) pts.push([bw / 2, bh / 2 - (i + 0.5) * (bh / 3)]);
    for (let i = 0; i < 10; i++) pts.push([bw / 2 - (i + 0.5) * (bw / 10), -bh / 2]);
    for (let i = 0; i < 3; i++) pts.push([-bw / 2, -bh / 2 + (i + 0.5) * (bh / 3)]);
    for (const [x, y] of pts) { const m = mk(new THREE.SphereGeometry(0.016, 12, 8), hotMat("#fff0b0", 1), false); m.position.set(x, my + y, fz + 0.035); g.add(m); this.bulbs.push(m); }
    // THE REELS (a canvas) + a warm halo when they land on the stars
    const rl = mk(new THREE.PlaneGeometry(REEL_W, REEL_H), basic(this.reels.tex), false); rl.position.set(0, ry, fz + 0.006); g.add(rl);
    this.reelHalo = fxCard(REEL_W * 1.6, REEL_H * 2.6, rectGlowTex("reels", "255,210,100"), { add: true, order: 5 }); this.reelHalo.position.set(0, ry, fz + 0.03); this.reelHalo.visible = false; g.add(this.reelHalo);
    // THE BUTTONS: round glossy caps facing the lens (cap front = machineButtonAt); button 0 sinks with the press
    for (let i = 0; i < 3; i++) {
      const cg = new THREE.Group(); cg.position.set(bx0 + i * 0.14, by, bzTop); g.add(cg);
      const m = colMat(BTN_COLS[i], { shininess: 90, specular: new THREE.Color(0.6, 0.58, 0.55) }, 0.22) as THREE.MeshPhongMaterial;
      cg.add(mk(new THREE.SphereGeometry(MACHINE_BTN_R, 28, 12, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, 0.4).translate(0, 0, -0.024), m, false));
      cg.add(mk(new THREE.CylinderGeometry(MACHINE_BTN_R, MACHINE_BTN_R, 0.03, 28).rotateX(Math.PI / 2).translate(0, 0, -0.039), m, false));
      const hi = mk(new THREE.SphereGeometry(0.014, 10, 6).scale(1.4, 0.8, 0.3), hotMat("#ffffff", 0.9), false); hi.position.set(-0.02, 0.022, -0.004); cg.add(hi);
      if (i === 0) this.btn0 = cg;
      this.btnMats.push(m);
    }
  }

  // ======================================================== THE COINS (tray + floor pile, instanced, growing with jackpotAt.pile)
  private buildCoins(b: THREE.Group) {
    const face = texMat(coinFaceTex(), 0.5, { shininess: 70, specular: new THREE.Color(0.7, 0.6, 0.3) });
    const side = colMat("#f0b030", { shininess: 70 }, 0.45);
    const coinGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.009, 20);
    const place = (n: number, fn: (i: number, o: THREE.Object3D) => void, geo: THREE.BufferGeometry, mats: THREE.Material | THREE.Material[]) => {
      const im = new THREE.InstancedMesh(geo, mats, n), o = new THREE.Object3D(), list: { y: number; m: THREE.Matrix4 }[] = [];
      for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); fn(i, o); o.updateMatrix(); list.push({ y: o.position.y, m: o.matrix.clone() }); }
      list.sort((a, c) => a.y - c.y).forEach((e, i) => im.setMatrixAt(i, e.m));
      im.count = 0; im.layers.set(NOINK); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; b.add(im); return im;
    };
    // the tray: 46 coins lying in the dish
    this.nTray = 46;
    this.trayCoins = place(this.nTray, (i, o) => {
      const layer = Math.floor(i / 16);
      o.position.set(TRAY_C[0] - 0.21 + 0.42 * hs(i, 11), TRAY_C[1] - 0.002 + 0.012 * layer + 0.006 * hs(i, 13), TRAY_C[2] - 0.1 + 0.2 * hs(i, 12));
      o.rotation.set((hs(i, 14) - 0.5) * 0.5, hs(i, 15) * 3, (hs(i, 16) - 0.5) * 0.5);
    }, coinGeo, [side, face, face]);
    // the floor pile: a round mound of 150 coins (+ 14 gold stars)
    this.nPile = 150; const R = 0.36, Hh = 0.17;
    this.pileCoins = place(this.nPile, (i, o) => {
      const rr = R * Math.sqrt(hs(i, 21)), a = hs(i, 22) * TAU, top = Hh * Math.pow(1 - rr / R, 1.3);
      o.position.set(COIN_PILE_C[0] + Math.cos(a) * rr * 1.15, 0.005 + top * Math.pow(hs(i, 23), 0.6), COIN_PILE_C[2] + Math.sin(a) * rr * 0.8);
      o.rotation.set((hs(i, 24) - 0.5) * 1.4, hs(i, 25) * 3, (hs(i, 26) - 0.5) * 1.4);
    }, coinGeo, [side, face, face]);
    const st = new THREE.Shape();
    for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, q = k % 2 ? 0.014 : 0.045; if (k) st.lineTo(Math.cos(a) * q, Math.sin(a) * q); else st.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
    this.nStars = 14;
    this.pileStars = place(this.nStars, (i, o) => {
      const rr = R * 0.8 * Math.sqrt(hs(i, 31)), a = hs(i, 32) * TAU;
      o.position.set(COIN_PILE_C[0] + Math.cos(a) * rr * 1.15, 0.03 + Hh * (1 - rr / R) * 0.9, COIN_PILE_C[2] + Math.sin(a) * rr * 0.8);
      o.rotation.set(-0.9 + hs(i, 33) * 0.6, hs(i, 34), hs(i, 35) * 2);
    }, extrude(st, 0.012, 0.004, 2), colMat("#ffd23a", { shininess: 60 }, 0.45));
    // a few soft glints that twinkle on the pile
    for (let i = 0; i < 5; i++) { const s = glintSprite(); s.scale.setScalar(0.09); s.position.set(COIN_PILE_C[0] + (hs(i, 41) - 0.5) * 0.5, 0.07 + 0.08 * hs(i, 42), COIN_PILE_C[2] + 0.12 + 0.1 * hs(i, 43)); s.visible = false; b.add(s); this.pileGlints.push(s); }
  }

  // ======================================================== THE DISCO BALL + THE SPOT CANS
  private buildDisco(b: THREE.Group) {
    this.disco = new THREE.Group(); this.disco.position.set(DISCO_C[0], DISCO_UP[1], DISCO_C[2]); this.disco.visible = false; b.add(this.disco);
    const dt = discoTex();
    this.ballMat = new THREE.MeshPhongMaterial({ map: dt, color: "#ffffff", specular: new THREE.Color(1, 1, 1), shininess: 120, flatShading: true, emissive: new THREE.Color(0, 0, 0), emissiveMap: dt });
    this.ball = mk(new THREE.SphereGeometry(DISCO_R, 32, 16), this.ballMat, false); this.disco.add(this.ball);
    const cap = new Batch(0.2); cap.add(cylY(0.05, 0.05, 0, DISCO_R + 0.01, 0, 16, 0.035), "#c8ccd8", "chrome"); cap.build(this.disco);
    this.chain = mk(new THREE.CylinderGeometry(0.01, 0.01, 1, 8).translate(0, 0.5, 0), colMat("#b8bcc8", { shininess: 90 }), false); this.chain.position.y = DISCO_R + 0.03; this.disco.add(this.chain);
    for (let i = 0; i < 7; i++) { const s = glintSprite(); s.visible = false; this.disco.add(s); this.discoGlints.push(s); }
    this.discoHalo = glowDot("disco", "rgba(230,220,255,0.7)", "rgba(160,120,255,0.25)"); this.discoHalo.scale.setScalar(DISCO_R * 5); this.discoHalo.visible = false; this.disco.add(this.discoHalo);
    // the spot cans: a ceiling rod + a yoke + a black can; the lens aims at the room centre when ON (parked tilted up-out when off)
    const cols = [CH_PAL.spotA, CH_PAL.spotB, CH_PAL.spotC, CH_PAL.spotD];
    STAGE_SPOTS.forEach((P, i) => {
      const Y = new Batch(0.15), L = BR_CEIL - P[1] + 0.2;
      Y.add(cylY(0.012, L, P[0], P[1] + L / 2 + 0.05, P[2], 8), "#2a2a34", "paint");
      Y.add(put(new THREE.TorusGeometry(0.1, 0.012, 6, 20, Math.PI), P[0], P[1] + 0.02, P[2], 0, 0, Math.PI), "#2a2a34", "paint");
      Y.build(b);
      const g = new THREE.Group(); g.position.set(...P); b.add(g);
      const CB = new Batch(0.15);
      CB.add(cylY(0.075, 0.2, 0, 0, 0, 20, 0.085), "#22222c", "gloss");
      CB.add(cylY(0.09, 0.025, 0, -0.1, 0, 20), "#3a3a48", "chrome");
      CB.build(g);
      const lens = mk(new THREE.CircleGeometry(0.075, 24).rotateX(Math.PI / 2), basic(null, "#202028"), false); lens.position.y = -0.114; g.add(lens);
      const glow = glowDot(`spot${i}`, "rgba(255,255,255,0.9)", "rgba(255,255,255,0.3)"); glow.scale.setScalar(0.4); glow.position.y = -0.14; glow.visible = false; g.add(glow);
      const tgt = new THREE.Vector3(P[0] * 0.25, 0, -0.6 + P[2] * 0.15), dir = tgt.sub(new THREE.Vector3(...P)).normalize();
      const aim = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
      const pdir = new THREE.Vector3(Math.sign(P[0]) * 0.9, -0.25, Math.sign(P[2]) * 0.3).normalize();
      const park = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), pdir);
      g.quaternion.copy(park);
      this.spots.push({ g, lens, glow, aim, park, col: cols[i] });
    });
  }

  // ======================================================== THE "BEFORE!" SIGN
  private buildBefore(b: THREE.Group) {
    const HB = new Batch(0.2); HB.add(put(rbox(0.12, 0.05, 0.05, 0.015), BEF_HINGE[0], BEF_HINGE[1] + 0.01, BEF_HINGE[2] - 0.02), CH_PAL.screenFrame, "brass"); HB.build(b);
    const hinge = new THREE.Group(); hinge.position.set(...BEF_HINGE); hinge.visible = false; b.add(hinge); this.bef = hinge;
    const lc = new THREE.Vector3(BEF_C[0] - BEF_HINGE[0], BEF_C[1] - BEF_HINGE[1], BEF_C[2] - BEF_HINGE[2]);
    // the pole: the hinge -> the board's upper middle (a short brass rod, above everyone)
    const top = lc.clone().add(new THREE.Vector3(-Math.sin(BEF_ROT) * BEF_H * 0.3, Math.cos(BEF_ROT) * BEF_H * 0.3, -0.02));
    const PB = new Batch(0.2);
    PB.add(rod3([0, 0, 0], [top.x, top.y, top.z], 0.016, 10), CH_PAL.screenFrame, "brass");
    PB.add(sph(0.03, 0, 0, 0, 1, 1, 1, 12), CH_PAL.screenFrame, "brass");
    PB.build(hinge);
    const board = new THREE.Group(); board.position.copy(lc); board.rotation.z = BEF_ROT; hinge.add(board);
    const back = new Batch(0.2); back.add(put(rbox(BEF_W * 0.6, BEF_H * 0.6, 0.025, 0.01), -BEF_W * 0.1, 0, -0.016), "#7a1418", "paint"); back.build(board);
    board.add(mk(new THREE.PlaneGeometry(BEF_W, BEF_H), texMat(beforeTex(), 0.5, { transparent: true, alphaTest: 0.5 }), false));
  }

  // ======================================================== THE SCANNER
  private buildScanner(l: THREE.Group) {
    const B = new Batch(0.2), z = BED_C[2];
    B.add(put(rbox(BED_L * 0.78, 0.5, BED_W * 0.66, 0.08), BED_C[0] - 0.12, 0.25, z), "#8ab8b4", "paint");                          // the pedestal
    B.add(put(rbox(BED_L * 0.82, 0.04, BED_W * 0.72, 0.02), BED_C[0] - 0.12, 0.02, z), "#5a8a88", "rubber");                       // its foot
    B.add(put(rbox(BED_L, 0.06, BED_W + 0.02, 0.025), BED_C[0], BED_Y - 0.13, z), "#d8e4e2", "gloss");                            // the slab
    B.add(put(rbox(BED_L - 0.02, 0.11, BED_W, 0.05), BED_C[0], BED_Y - 0.055, z), CH_PAL.scanner, "matte");                      // the mattress
    B.add(put(rbox(BED_L - 0.01, 0.025, BED_W + 0.006, 0.01), BED_C[0], BED_Y - 0.075, z), CH_PAL.scanRing, "gloss");            // the teal stripe
    // the console under the dome (+x end)
    const cx = DOME_C[0] + 0.47;
    B.add(put(rbox(0.3, DOME_C[1] - 0.06, 0.7, 0.1), cx, (DOME_C[1] - 0.06) / 2, z), "#eef2f0", "gloss");
    B.add(put(rbox(0.34, 0.05, 0.74, 0.02), cx, 0.025, z), "#9ab8b4", "rubber");
    B.build(l);
    // THE DOME HOOD: a white bonnet (outer gloss + a pale inner), tilted back so the front rim rises above his face
    const g = new THREE.Group(); g.position.set(...DOME_C); g.rotation.set(DOME_TILT, 0, DOME_TILT_Z, "ZXY"); l.add(g);
    const R = DOME_R;
    g.add(mk(new THREE.SphereGeometry(R, 48, 18, 0, TAU, 0, Math.PI / 2), colMat("#fbfdfc", { shininess: 70, specular: new THREE.Color(0.5, 0.5, 0.5) }, 0.18)));
    g.add(mk(new THREE.SphereGeometry(R * 0.94, 48, 18, 0, TAU, 0, Math.PI / 2), colMat("#d6e6e4", { side: THREE.BackSide }, 0.2), false));
    const RB = new Batch(0.2); RB.add(put(new THREE.TorusGeometry(R * 0.97, 0.03, 10, 64), 0, 0, 0, Math.PI / 2, 0, 0), "#e6eeec", "gloss"); RB.build(g);
    // THE RING (lights ON "scanned") + its soft glow + the scan band
    this.ring = mk(new THREE.TorusGeometry(R * 0.97, 0.016, 8, 64).rotateX(Math.PI / 2), basic(null, "#5a8a88"), false); this.ring.position.y = 0.012; g.add(this.ring);
    this.ringGlow = mk(new THREE.TorusGeometry(R * 0.97, 0.034, 8, 64).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#3ae0d0", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), false);
    this.ringGlow.layers.set(NOINK); this.ringGlow.renderOrder = 6; this.ringGlow.visible = false; g.add(this.ringGlow);
    this.band = mk(new THREE.TorusGeometry(1, 0.012, 6, 64).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#8afff0", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), false);
    this.band.layers.set(NOINK); this.band.renderOrder = 6; this.band.visible = false; g.add(this.band);
  }

  // ======================================================== THE MONITOR (on a white cart)
  private buildMonitor(l: THREE.Group) {
    const g = new THREE.Group(); g.position.set(MONITOR_C[0], 0, MONITOR_C[2]); g.rotation.y = MONITOR_YAW; l.add(g);
    const yb = MONITOR_C[1] - MONITOR_H / 2 - 0.04, B = new Batch(0.2);
    B.add(put(rbox(0.72, 0.9, 0.46, 0.06), 0, 0.5, -0.05), "#f4f6f4", "gloss");                                  // the cart cabinet
    B.add(put(rbox(0.74, 0.04, 0.48, 0.02), 0, 0.96, -0.05), "#cfe4e0", "gloss");                                // its top
    for (const s of [-1, 1]) for (const u of [-1, 1]) B.add(sph(0.035, s * 0.3, 0.035, -0.05 + u * 0.17, 1, 1, 1, 12), "#3a4a52", "rubber");   // round castors
    B.add(put(rbox(0.6, 0.03, 0.01, 0.01), 0, 0.72, 0.18), "#8ab8b4", "paint");                                 // drawer lines
    B.add(put(rbox(0.6, 0.03, 0.01, 0.01), 0, 0.42, 0.18), "#8ab8b4", "paint");
    B.add(put(rbox(0.22, yb - 0.98 + 0.04, 0.08, 0.03), 0, (0.98 + yb) / 2, -0.06), "#dfe6e4", "gloss");       // the neck (a short wide block)
    B.add(put(rbox(MONITOR_W + 0.08, MONITOR_H + 0.08, 0.07, 0.035), 0, MONITOR_C[1], -0.02), "#e8eeec", "gloss");   // the bezel
    B.build(g);
    const s = mk(new THREE.PlaneGeometry(MONITOR_W, MONITOR_H), basic(this.mon.tex), false); s.position.set(0, MONITOR_C[1], 0.017); g.add(s);
    this.monHalo = fxCard(MONITOR_W * 1.5, MONITOR_H * 1.6, rectGlowTex("monitor", "255,200,110"), { add: true, order: 5 }); this.monHalo.position.set(-0.15, MONITOR_C[1], 0.03); this.monHalo.visible = false; g.add(this.monHalo);
  }

  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    const q = (x: number, n: number) => Math.round(x * n) / n;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "brain") {
      // ---- THE SONG SCREEN ----
      const S = songAt(id, t), Bf = beforeAt(id, t), hit = clamp01(S.hit), gapK = id === 4 ? clamp01(Bf.sign) : 0;
      const ph = Math.floor((((f / 46) % 1) + 1) % 1 * 48) / 48;
      const yBar = SCR_PX.h / 2 + ((SCREEN_C[1] - barY()) / SCREEN_H) * SCR_PX.h, u0 = BAR_INSET / SCREEN_W;
      const st = { pos: q(S.pos, 200), best: BEST_POS, hit: q(hit, 20), gap: q(gapK * (0.8 + 0.2 * Math.sin(f / 5)), 20), ph, x0: u0 * SCR_PX.w, x1: (1 - u0) * SCR_PX.w, yBar, dim: 0 };
      this.scr.set(`${st.pos}|${st.hit}|${st.gap}|${ph}`, (g) => drawScreen(g, st));
      const lit = hit > 0.5, lm = this.labelMat, ltex = bestLabelTex(lit);
      if (lm.map !== ltex) { lm.map = ltex; lm.emissiveMap = ltex; lm.needsUpdate = true; }
      lm.emissive.setScalar(0.42 + 0.45 * hit);
      op(this.labelHalo, hit, 1.1);
      this.frameBulbs.forEach((m, i) => (m.material as THREE.MeshBasicMaterial).color.set("#fff0b0").multiplyScalar(0.9 + 0.35 * (0.5 + 0.5 * Math.sin(f / 9 + i * 1.7)) + 0.6 * hit));
      // ---- THE MACHINE ----
      const J = jackpotAt(id, t), blaze = J.lights > 0.9 ? 1 : 0, burst = clamp01(J.burst);
      const ml = this.mqMat, mtex = marqueeTex(blaze > 0);
      if (ml.map !== mtex) { ml.map = mtex; ml.emissiveMap = mtex; ml.needsUpdate = true; }
      ml.emissive.setScalar(0.45 + 0.1 * blaze + 0.1 * burst);
      op(this.mqHalo, 0.3 + 0.3 * blaze, 0.8 + 0.4 * burst);
      const speed = blaze ? 10 : 18;
      this.bulbs.forEach((m, i) => {
        const c = 0.5 + 0.5 * Math.cos(TAU * (i / 6 - f / speed)), k = blaze ? 1.1 + 0.6 * c + 0.4 * burst : 0.35 + 1.0 * c * c;
        (m.material as THREE.MeshBasicMaterial).color.set(CH_PAL.bulbOn).multiplyScalar(k);
      });
      // the reels stop left -> right while spin falls (1 -> 0) and land on the stars
      const sp = J.spin, stopAt = [0.67, 0.33, 0.0];
      const reels = [0, 1, 2].map((i) => {
        const stopped = J.stars > 0.01 && sp <= stopAt[i] + 1e-6;
        return { sp: stopped ? 0 : sp, st: stopped ? (i === 2 ? clamp01(J.stars) : 1) : 0, s: (f * (0.31 + 0.07 * i)) % 1 };
      });
      const rkey = reels.map((r) => `${q(r.sp, 10)},${q(r.st, 10)},${r.sp > 0.01 ? Math.floor(f) : 0}`).join("|");
      this.reels.set(rkey, (g) => drawReels(g, reels));
      op(this.reelHalo, J.stars * (0.6 + 0.4 * blaze), 1.1);
      const press = brainyAt(id, t).press;
      this.btn0.position.z = MACHINE_BTN_C[2] + 0.04 - MACHINE_C[2] - 0.015 * press;
      this.btnMats.forEach((m, i) => m.emissive.set(BTN_COLS[i]).multiplyScalar(0.22 + (i === 0 ? 0.5 * press : 0) + 0.25 * blaze));
      // the coins: the tray fills first, then the floor pile grows (bottom up)
      const pile = clamp01(J.pile);
      this.trayCoins.count = Math.round(this.nTray * clamp01(pile * 1.8));
      this.pileCoins.count = Math.round(this.nPile * clamp01((pile - 0.15) / 0.85));
      this.pileStars.count = Math.round(this.nStars * clamp01((pile - 0.3) / 0.7));
      this.pileGlints.forEach((s, i) => { const k = pile > 0.5 ? Math.pow(Math.max(0, Math.sin(f / 7 + i * 2.1)), 3) : 0; op(s, k, 1.2); s.scale.setScalar(0.05 + 0.06 * k); });
      // ---- THE DISCO BALL + THE SPOTS ----
      const D = discoAt(id, t), on = clamp01(D.on);
      this.disco.visible = id === 4 && D.drop > 0.001;
      if (this.disco.visible) {
        this.disco.position.y = D.C[1] - BRAIN[1];
        this.ball.rotation.y = D.spin;
        this.chain.scale.y = Math.max(0.01, BR_CEIL + 0.3 - (D.C[1] + DISCO_R + 0.03));
        this.ballMat.emissive.setScalar(0.12 + 0.75 * on);
        op(this.discoHalo, on, 0.55);
        const cp = cam.position.clone().sub(new THREE.Vector3(...D.C)).normalize();
        this.discoGlints.forEach((s, i) => {
          const a = hs(i, 51) * TAU + D.spin * 0.6, e = (hs(i, 52) - 0.5) * 1.4;
          const v = new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
          const k = on * Math.pow(Math.max(0, v.dot(cp)), 6) * (0.6 + 0.4 * Math.sin(f / 4 + i));
          op(s, k, 1.4); s.scale.setScalar(0.12 + 0.14 * k); s.position.copy(v.multiplyScalar(DISCO_R * 1.02));
        });
      }
      this.spots.forEach((S2, i) => {
        const k = id === 4 ? clamp01(D.on * 1.1 - i * 0.03) : 0, e = k * k * (3 - 2 * k);
        S2.g.quaternion.copy(S2.park).slerp(S2.aim, e);
        (S2.lens.material as THREE.MeshBasicMaterial).color.set("#202028").lerp(new THREE.Color(S2.col).multiplyScalar(1.6), k);
        S2.glow.visible = k > 0.01; (S2.glow.material as THREE.SpriteMaterial).color.set(S2.col).multiplyScalar(0.8 * k);
      });
      // ---- "BEFORE!" ----
      const sign = Bf.sign;
      this.bef.visible = id === 4 && sign > 0.005;
      if (this.bef.visible) { this.bef.scale.setScalar(Math.max(0.01, sign)); this.bef.rotation.z = 0.5 * (1 - Math.min(1, sign)) + Bf.wig; }
    } else if (place === "lab") {
      const S = scanAt(id, t), on = clamp01(S.on);
      (this.ring.material as THREE.MeshBasicMaterial).color.set("#5a8a88").lerp(new THREE.Color(CH_PAL.scanRing).multiplyScalar(1.7), on);
      this.ringGlow.visible = on > 0.005; (this.ringGlow.material as THREE.MeshBasicMaterial).color.set(CH_PAL.scanRing).multiplyScalar(on * (0.4 + 0.12 * S.sweep));
      // the scan band glides over the hood between the rim (polar 90 deg) and near the top (30 deg)
      const th = Math.PI / 2 - (Math.PI / 3) * (0.5 + 0.5 * Math.sin(((f - 402) / 30) * Math.PI)), R = DOME_R * 1.008;
      this.band.scale.set(R * Math.sin(th), 1, R * Math.sin(th)); this.band.position.y = R * Math.cos(th);
      this.band.visible = on > 0.005; (this.band.material as THREE.MeshBasicMaterial).color.set("#8afff0").multiplyScalar(on * 0.7);
      const br = q(S.brain, 24), gr = q(S.graph, 120), mo = q(Math.max(on, 0.35), 12);
      this.mon.set(`${br}|${gr}|${mo}`, (g) => drawMonitor(g, br, gr, mo));
      op(this.monHalo, S.brain * 0.6, 0.6);
    }
  }
}
