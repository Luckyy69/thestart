// OWNER: cast. The supporting cast of "Off and On Again" (NEW drawings):
//   MESSENGERS: little ENVELOPE guys on red roller skates: a cream envelope body (flap on top, a red wax-seal NOSE at the
//     flap's tip, the face on the flap), the message written on the belly, stubby arms + legs; the lead wears a navy
//     postman's cap. Poses: skate | zoom (the lead: crouched, arms back, cap flying) | gulp (looking UP at the giant
//     shadow, knees knocking) | read (a newspaper) | watch (tapping his wristwatch) | honk (squeezing a bicycle horn) |
//     squash (squished in the pile-up) | hold (hanging on to the thrashing cable) | flung (tumbling, the flap torn open) |
//     charge (the stampede: wind-swept, determined).
//   OPERATORS: two cheery switchboard operators on little wooden rolling STEPS (so they see over the console): [0] a
//     beehive-hair lady with cat-eye glasses + a mint cardigan, [1] a bald guy with a walrus moustache, sleeve garters +
//     a bow tie. Poses: idle | wait (tapping the headset: "hello? hello?") | squint | erase (wiping the chalkboard with a
//     sponge) | shrug | lurch (grabbing the console) | chaos (buried in paper, four phones, smoking headsets, frazzled).
//   THE IT GUY: a GENERIC cartoon IT support guy (round glasses, a slate hoodie with a lightning-bolt nerve logo, lanyard
//     + ID badge, a headset, stubble, tired half-lidded eyes, a mug "HAVE YOU TRIED...?") slouched in a swivel chair:
//     meh | thumb | sip | reach; and his BUST for the TV video call: talk (open/closed) | mug (raises his mug).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, limb, glow, local, SH_SKIN, SH_CLOTH, HAND_WRIST, drawHand, HandK, FaceS, face, mixP, letter, puffPts, zig } from "./cast_kit";

const arm = (p: Pen, skin: string, sl: string, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.34, w = 34, slW = 52) => {
  limb(p, [sh, el, wr], skin, w, 5);
  if (sl) limb(p, [sh, mixP(sh, el, 0.9)], sl, slW, 5);
  const an = hand === "thumb" ? Math.PI / 2 + extra : Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra; // a thumbs-up always points UP
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), hk);
};

// ======================================================================================================================
// MESSENGERS (local: wheel bottoms at (0, 0), ~540 units tall; card scale MSG_SC)
// ======================================================================================================================
export type MsgPose = "skate" | "zoom" | "gulp" | "read" | "watch" | "honk" | "squash" | "hold" | "flung" | "charge";
export type MsgS = { pose: MsgPose; text: string; lead: boolean; ph: number; light: number; lid: number };
const ENV = "#fff6e0", ENV_DK = "#e8d4ac", SEAL = "#e8303e", SKATE = "#ff4a4a", WHEEL = "#ffd23a", ARMS = "#fff6e0";
const skate = (p: Pen, c: P2, rot = 0) => local(p, c[0], c[1], rot, () => {
  p.poly(rrect(-40, -66, 34, -20, 14), SKATE, 4.5);
  p.poly(rrect(-46, -26, 50, -12, 5), "#7a2a3a", 4);
  for (const x of [-30, 34]) { p.ell(x, -8, 11, 11, WHEEL, 4); p.dot(x, -8, 3, INK); }
  p.stroke([[-18, -56], [10, -48]], 3.5, WHITE);
});
export const drawMessenger = (p: Pen, s: MsgS) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, ph = s.ph, lt = s.light, j = ph ? 6 : -6;
  const lean = P === "zoom" ? 0.32 : P === "charge" ? 0.22 : P === "skate" ? 0.08 : P === "gulp" ? -0.1 : 0;
  const sq = P === "squash" ? 0.8 : 1;
  // legs + skates (stay under the body; the body leans from the hips)
  const hipY = -150;
  const kneeIn = P === "gulp" ? (ph ? 10 : -10) : 0;
  const legs: [P2, P2, P2][] = P === "zoom" || P === "charge"
    ? [[[-40, hipY], [-70 + kneeIn, -110], [-70, -62]], [[40, hipY], [70, -120], [60, -62]]]
    : [[[-42, hipY], [-50 + kneeIn, -106], [-46, -62]], [[42, hipY], [50 - kneeIn, -106], [46, -62]]];
  for (const [a, b, c] of legs) { limb(p, [a, b, c], "#7a6a9a", 26, 4.5); }
  skate(p, [legs[0][2][0], 0], P === "flung" ? -0.3 : 0); skate(p, [legs[1][2][0], 0], P === "flung" ? 0.3 : 0);
  local(p, 0, hipY, lean, () => {
    local(p, 0, 0, 0, () => {
      const W2 = 150, H = 250 * sq, y0 = -H; // the envelope: x -150..150, y -250..0 (above the hips)
      // arms behind for zoom/charge
      const armsBack = P === "zoom" || P === "charge";
      if (armsBack) { arm(p, ARMS, "", [-130, y0 + 120], [-210, y0 + 170], [-260, y0 + 150 + j], "open", false, 0.6, 0.24, 24); arm(p, ARMS, "", [130, y0 + 120], [70, y0 + 200], [10, y0 + 230], "fist", true, 0, 0.22, 24); }
      const env = rrect(-W2, y0, W2, 0, 18);
      p.gradFill(env, ENV, ENV_DK, lt, 0.3); p.poly(env, null, 5.5);
      // the flap (open + torn when flung)
      if (P === "flung") { p.poly([[-W2 + 6, y0 + 4], [0, y0 - 120 + j], [W2 - 6, y0 + 4]], ENV_DK, 5); p.poly(rrect(-90, y0 - 40, 90, y0 + 30, 6), WHITE, 4); }
      else { p.poly([[-W2 + 4, y0 + 6], [0, y0 + 130 * sq], [W2 - 4, y0 + 6]], mul(ENV, [0.97, 0.94, 0.9]), 4.5); }
      // the message on the belly
      const words = s.text.split(" "), big = s.text.length > 9;
      if (words.length > 1 && big) { const half = Math.ceil(words.length / 2); letter(p, words.slice(0, half).join(" "), 0, y0 + 178 * sq, 30, "#2a3a8a", 0, 0, 270); letter(p, words.slice(half).join(" "), 0, y0 + 214 * sq, 30, "#2a3a8a", 0, 0, 270); }
      else letter(p, s.text, 0, y0 + 196 * sq, big ? 30 : 36, "#2a3a8a", 0, 0, 270);
      p.poly(rrect(W2 - 58, y0 + 14, W2 - 14, y0 + 62, 3), "#ff8a5a", 3); p.ell(W2 - 36, y0 + 38, 12, 12, null, 2.5); // a stamp
      // the face on the flap: the wax seal is the nose
      const fy = y0 + 92 * sq, fa = 62;
      let fe: FaceS = { e: "grin" };
      if (P === "zoom") fe = { e: "wheee" }; else if (P === "gulp") fe = { e: "gulp", look: [0, -1], shake: ph };
      else if (P === "read") fe = { e: "read" }; else if (P === "watch") fe = { e: "tsk", look: [0.6, 0.8] }; else if (P === "honk") fe = { e: "honk", shake: ph };
      else if (P === "squash") fe = { e: "smushed" }; else if (P === "hold") fe = { e: "scream", shake: ph }; else if (P === "flung") fe = { e: "tumble", shake: ph };
      else if (P === "charge") fe = { e: "determined" };
      local(p, 0, fy, 0, () => face(p, fe, fa, ENV, s.lid, { nose: SEAL, browW: 0.9 }));
      // arms (front)
      if (!armsBack) {
        if (P === "read") { // the newspaper held up, face peeking over it
          arm(p, ARMS, "", [-130, y0 + 140], [-150, y0 + 210], [-100, y0 + 170], "grip", false, 0, 0.22, 24);
          arm(p, ARMS, "", [130, y0 + 140], [150, y0 + 210], [100, y0 + 170], "grip", true, 0, 0.22, 24);
          const np: P2[] = [[-130, y0 + 120], [130, y0 + 112], [134, y0 + 250], [-126, y0 + 256]];
          p.poly(np, "#f4f0e6", 4.5); letter(p, "DAILY NERVE", 0, y0 + 145, 26, INK, 0, 0, 240);
          for (let i = 0; i < 4; i++) p.stroke([[-110, y0 + 175 + i * 18], [i % 2 ? 20 : 110, y0 + 175 + i * 18]], 5, rgba(INK, 0.45));
          p.poly(rrect(30, y0 + 175, 110, y0 + 235, 4), rgba("#8a9aaa", 0.6), 0);
        } else if (P === "watch") {
          arm(p, ARMS, "", [-130, y0 + 140], [-180, y0 + 220], [-140, y0 + 250], "rest", false, 1.4, 0.22, 24);
          arm(p, ARMS, "", [130, y0 + 140], [190, y0 + 150], [150, y0 + 90], "fist", true, -1.2, 0.22, 24);
          p.poly(rrect(160, y0 + 104, 196, y0 + 140, 6), "#ffd23a", 3.5); p.ell(178, y0 + 122, 12, 12, WHITE, 2); // the watch
          local(p, 104 + (ph ? 6 : 0), y0 + 92 + (ph ? 6 : 0), 0, () => drawHand(p, "point", ARMS, false), 0.22); // tap tap
        } else if (P === "honk") {
          arm(p, ARMS, "", [-130, y0 + 140], [-190, y0 + 200], [-150, y0 + 250], "rest", false, 1.4, 0.22, 24);
          arm(p, ARMS, "", [130, y0 + 140], [200, y0 + 140], [210, y0 + 70], "grip", true, 0, 0.22, 24);
          local(p, 210, y0 + 40, 0.3, () => { p.ell(0, 0, ph ? 22 : 30, ph ? 30 : 26, "#2a2a3a", 4); p.poly([[10, -20], [70, -60], [86, -30], [20, 6]], "#ffd23a", 4); p.ell(80, -46, 12, 22, "#ffd23a", 4); });
        } else if (P === "gulp" || P === "hold") {
          arm(p, ARMS, "", [-130, y0 + 140], [-190, y0 + 120 + j], [-200, y0 + 60], "splay", false, -0.2, 0.22, 24);
          arm(p, ARMS, "", [130, y0 + 140], [190, y0 + 120 - j], [200, y0 + 60], "splay", true, 0.2, 0.22, 24);
        } else if (P === "flung") {
          arm(p, ARMS, "", [-130, y0 + 140], [-210, y0 + 80 + j], [-240, y0 - 10], "splay", false, -0.3, 0.22, 24);
          arm(p, ARMS, "", [130, y0 + 140], [210, y0 + 200 - j], [260, y0 + 150], "splay", true, 0.8, 0.22, 24);
        } else {
          arm(p, ARMS, "", [-130, y0 + 140], [-190, y0 + 190 + j], [-230, y0 + 160], "open", false, 0.4, 0.22, 24);
          arm(p, ARMS, "", [130, y0 + 140], [190, y0 + 190 - j], [230, y0 + 160], "open", true, -0.4, 0.22, 24);
        }
      }
      // the lead's postman cap (flying off behind on zoom)
      if (s.lead) {
        const cap = (x: number, y: number, r: number) => local(p, x, y, r, () => {
          p.poly([...thru([-78, 0], [0, -62], [78, 0], 12)], "#2a3a7a", 5);
          p.poly(rrect(-84, -8, 84, 12, 6), "#1a2450", 4.5);
          p.poly([[-30, 10], [70, 8], [100, 28], [-30, 28]], INK, 0);
          p.ell(0, -26, 14, 12, "#ffd23a", 3);
        });
        if (P === "zoom") { cap(-230, y0 - 60 + j, -0.6); for (let i = 0; i < 3; i++) p.stroke([[-150 - i * 10, y0 - 30 + i * 30], [-200 - i * 10, y0 - 40 + i * 30]], 5, rgba(INK, 0.6)); }
        else cap(0, y0 + 6, P === "gulp" ? -0.12 : 0.05);
      }
      if (P === "squash") for (const sd of [-1, 1]) p.stroke(thru([sd * 160, y0 + 40], [sd * 176, y0 + 100], [sd * 160, y0 + 160], 6), 4, rgba(INK, 0.6));
    });
  });
  p.ol = olS;
};

// ======================================================================================================================
// OPERATORS (local: floor at (0, 0); they stand on a 0.5 m rolling step; card scale OP_SC)
// ======================================================================================================================
export type OpPose = "idle" | "wait" | "squint" | "erase" | "shrug" | "lurch" | "chaos";
export type OpS = { i: number; pose: OpPose; ph: number; light: number; lid: number };
export const OP_STEP = 290; // the step's top (units above the floor)
export const OP_HEAD = 405; // head centre above the soles (units)
const OP = [
  { skin: "#ffd8c0", top: "#7adcb8", topDk: "#4aa888", hair: "#b03a6a", a: 80 },
  { skin: "#f0c09a", top: "#f4f0e0", topDk: "#c8c0a8", hair: "#5a3a22", a: 84 },
];
export const drawOperator = (p: Pen, s: OpS) => {
  const olS = p.ol; p.ol = 5;
  const o = OP[s.i], lt = s.light, P = s.pose, ph = s.ph, j = ph ? 8 : -8, sd = s.i === 0 ? 1 : -1; // sd: toward the FOOT lamp
  // the rolling step (wood, two casters)
  p.poly(rrect(-120, -OP_STEP, 120, -30, 10), "#b8804a", 5);
  p.stroke([[-110, -OP_STEP + 70], [110, -OP_STEP + 70]], 4, rgba("#6a4020", 0.6)); p.stroke([[-110, -OP_STEP + 160], [110, -OP_STEP + 160]], 4, rgba("#6a4020", 0.6));
  for (const x of [-80, 80]) { p.ell(x, -16, 16, 16, "#3a3a46", 4); }
  local(p, 0, -OP_STEP, 0, () => {
    const lean = P === "wait" ? sd * 0.12 : P === "squint" ? -0.1 : P === "lurch" ? (ph ? 0.06 : -0.06) : P === "chaos" ? (ph ? 0.05 : -0.05) : 0;
    // legs (short, on the step)
    for (const x of [-38, 38]) { limb(p, [[x, -150], [x, -18]], s.i === 0 ? "#5a4a8a" : "#3a3a4a", 40, 5); p.ell(x + (x < 0 ? -8 : 8), -12, 30, 14, INK, 0); }
    if (s.i === 0) p.poly([[-90, -250], [90, -250], [104, -120], [-104, -120]], "#5a4a8a", 5); // her skirt
    local(p, 0, -180, lean, () => {
      const Hy = -(OP_HEAD - 180), a = o.a;
      // torso
      const tp = blobPts(0, -120, { a: 112, b: 120, nTop: 2.2, nBot: 2.6, egg: 0.1, asym: 0, rot: 0, noise: 0.01, seed: 40 + s.i }, 50);
      p.shadedFill(tp, o.top, o.topDk, lt, 112, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
      if (s.i === 0) { for (let k = 0; k < 4; k++) p.dot(0, -200 + k * 36, 7, WHITE); p.stroke([[0, -230], [0, -10]], 3, rgba(INK, 0.5)); }
      else { // bow tie + sleeve garters
        p.poly([[0, -222], [-34, -240], [-34, -204]], "#e8303e", 4); p.poly([[0, -222], [34, -240], [34, -204]], "#e8303e", 4); p.dot(0, -222, 8, "#b02030");
        for (let k = 0; k < 3; k++) p.dot(0, -180 + k * 40, 6, "#c8c0a8");
      }
      // neck + head
      p.poly(rrect(-30, Hy + 0.6 * a, 30, -220, 12), o.skin, 4.5);
      const H: P2 = [0, Hy];
      // arms
      const sl = o.top, sk = o.skin;
      const SR: P2 = [-96, -200], SL: P2 = [96, -200];
      switch (P) {
        case "idle":
          arm(p, sk, sl, SR, [-120, -100], [-70, -40], "rest", false, 1.4); arm(p, sk, sl, SL, [120, -100], [70, -40], "rest", true, -1.4); break;
        case "wait": // one hand pressing the earpiece (tap tap), the other holding up a dead patch cord
          if (s.i === 0) { arm(p, sk, sl, SR, [-130, -260], [-96, H[1] - 6 + (ph ? 8 : 0)], "point", false, 0.4); arm(p, sk, sl, SL, [150, -140], [190, -210], "grip", true, 0); local(p, 190, -238, 0.3, () => { p.stroke(thru([0, 0], [30, 60], [10, 140], 8), 8, "#3a2a2a"); p.poly(rrect(-8, -40, 8, 0, 3), "#c8a03a", 3); }); }
          else { arm(p, sk, sl, SL, [130, -260], [96, H[1] - 6 + (ph ? 8 : 0)], "point", true, -0.4); arm(p, sk, sl, SR, [-150, -140], [-190, -210], "grip", false, 0); local(p, -190, -238, -0.3, () => { p.stroke(thru([0, 0], [-30, 60], [-10, 140], 8), 8, "#3a2a2a"); p.poly(rrect(-8, -40, 8, 0, 3), "#c8a03a", 3); }); }
          break;
        case "squint": // glasses pushed up, leaning in
          arm(p, sk, sl, SR, [-120, -120], [-60, -60], "rest", false, 1.4); arm(p, sk, sl, SL, [130, -250], [70, H[1] + 0.1 * a], "point", true, -0.6); break;
        case "erase": // the sponge arm scrubbing (screen left = toward the chalkboard)
          arm(p, sk, sl, SL, [120, -100], [70, -40], "rest", true, -1.4);
          arm(p, sk, sl, SR, [-180, -170 + j], [-250 + j * 2, -140], "grip", false, -1.2);
          local(p, -300 + j * 2, -150, 0.2, () => { p.poly(rrect(-50, -34, 50, 34, 14), "#ffd23a", 5); for (let k = 0; k < 6; k++) p.dot(-30 + (k % 3) * 30, -14 + Math.floor(k / 3) * 26, 6, "#e8b02a"); });
          break;
        case "shrug":
          arm(p, sk, sl, SR, [-150, -150], [-200, -230], "open", false, -0.9); arm(p, sk, sl, SL, [150, -150], [200, -230], "open", true, 0.9); break;
        case "lurch": // both hands grabbing the console edge below
          arm(p, sk, sl, SR, [-150, -110], [-140, 20], "grip", false, 3.1); arm(p, sk, sl, SL, [150, -110], [140, 20], "grip", true, -3.1); break;
        case "chaos": { // four phones at once: two in the hands, two wedged at the ears
          const ph2 = (x: number, y: number, r: number) => local(p, x, y, r, () => { p.poly(rrect(-22, -70, 22, 70, 16), "#1a1a24", 4.5); p.ell(0, -62, 30, 18, "#1a1a24", 4.5); p.ell(0, 62, 30, 18, "#1a1a24", 4.5); });
          arm(p, sk, sl, SR, [-170, -230 + j], [-200, -330], "grip", false, 0); ph2(-205, -370, -0.5);
          arm(p, sk, sl, SL, [170, -230 - j], [200, -330], "grip", true, 0); ph2(205, -370, 0.5);
          break;
        }
      }
      // the head
      local(p, H[0], H[1], P === "wait" ? sd * 0.1 : P === "squint" ? -0.12 : P === "chaos" ? (ph ? 0.06 : -0.06) : 0, () => {
        if (s.i === 0) { // the BEEHIVE (frazzled into a lightning ball in chaos)
          if (P === "chaos") { const fr: P2[] = []; for (let k = 0; k < 28; k++) { const an = (k / 28) * Math.PI * 2, r = (k % 2 ? 0.9 : 1.25 + 0.15 * rnd(3, k)) * a * 1.3; fr.push([Math.cos(an) * r, -0.7 * a + Math.sin(an) * r * 0.95]); } p.poly(fr, o.hair, 5); }
          else { const bh = puffPts(0, -1.15 * a, 0.92 * a, 0.95 * a, 9, 12, 1.06); p.poly(bh, o.hair, 5); p.clip(bh, () => { for (let k = 0; k < 4; k++) p.arc(0, -1.15 * a, (0.3 + k * 0.17) * a, (0.32 + k * 0.17) * a, 200, 320, 4, rgba(INK, 0.35)); }); p.poly(rrect(-0.3 * a, -0.62 * a, 0.3 * a, -0.48 * a, 6), "#ffd23a", 3.5); }
        }
        for (const e of [-1, 1]) p.ell(e * 0.98 * a, 0.08 * a, 0.17 * a, 0.23 * a, o.skin, 4.5);
        const hp = blobPts(0, 0, headBlob(50 + s.i * 7, a, 0));
        p.shadedFill(hp, o.skin, mul(o.skin, SH_SKIN), lt, a, 0.4);
        if (s.i === 1) p.clip(hp, () => { p.ell(-0.3 * a, -0.6 * a, 0.25 * a, 0.12 * a, rgba(WHITE, 0.5), 0); p.poly([[-a * 1.1, -0.1 * a], [-0.7 * a, -0.1 * a], [-0.6 * a, 0.35 * a], [-a * 1.1, 0.35 * a]], o.hair, 0); p.poly([[a * 1.1, -0.1 * a], [0.7 * a, -0.1 * a], [0.6 * a, 0.35 * a], [a * 1.1, 0.35 * a]], o.hair, 0); }); // bald + side tufts
        p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
        let fe: FaceS = { e: "jolly" };
        if (P === "wait") fe = { e: "hello", look: [sd * 0.8, 0.2] }; else if (P === "squint") fe = { e: "suspect", look: [-0.8, 0] };
        else if (P === "erase") fe = { e: "deadpan", look: [-0.9, -0.3] }; else if (P === "shrug") fe = { e: "shrug" };
        else if (P === "lurch") fe = { e: "gasp", shake: ph }; else if (P === "chaos") fe = { e: s.i ? "scream" : "zap", shake: ph, k: 1 };
        face(p, fe, a, o.skin, s.lid, { nose: s.i ? "#e88a6a" : undefined, mouthDy: s.i ? 6 : 0 });
        if (s.i === 1) { // the walrus moustache
          for (const e of [-1, 1]) p.poly([[0, 0.28 * a], [e * 0.5 * a, 0.3 * a], [e * 0.62 * a, 0.55 * a], [e * 0.3 * a, 0.42 * a], [0, 0.4 * a]], "#5a3a22", 4);
        }
        if (s.i === 0 && P !== "chaos") { // cat-eye glasses (pushed up onto the beehive while squinting)
          const gy = P === "squint" ? -0.72 * a : -0.08 * a;
          for (const e of [-1, 1]) p.poly([[e * 0.12 * a, gy - 0.12 * a], [e * 0.6 * a, gy - 0.26 * a], [e * 0.66 * a, gy + 0.12 * a], [e * 0.2 * a, gy + 0.18 * a]], P === "squint" ? "#e8305a" : null, 5);
          p.stroke([[-0.12 * a, gy - 0.05 * a], [0.12 * a, gy - 0.05 * a]], 5);
        }
        // the headset (band over the head, one cup + a mic)
        const sm = P === "chaos";
        p.stroke(thru([-1.02 * a, 0.05 * a], [0, -1.25 * a], [1.02 * a, 0.05 * a], 12), 12, INK); p.stroke(thru([-1.02 * a, 0.05 * a], [0, -1.25 * a], [1.02 * a, 0.05 * a], 12), 6, "#4a4a5a");
        p.ell(-1.02 * a, 0.08 * a, 0.2 * a, 0.26 * a, "#3a3a4a", 4.5);
        p.stroke(thru([-1.0 * a, 0.25 * a], [-0.8 * a, 0.6 * a], [-0.3 * a, 0.62 * a], 8), 6, INK); p.ell(-0.28 * a, 0.62 * a, 0.08 * a, 0.06 * a, "#3a3a4a", 3);
        if (sm) { for (let k = 0; k < 2; k++) { const x = (k ? 1.0 : -1.0) * a; const pts: P2[] = []; for (let q2 = 0; q2 <= 16; q2++) { const u = q2 / 16; pts.push([x + 0.15 * a * Math.sin(u * 9 + ph * 2), -0.1 * a - u * 1.0 * a]); } p.stroke(pts, 20, rgba("#6a6a7a", 0.5)); p.stroke(pts, 9, rgba("#d8d8e4", 0.8)); } }
        if (sm) for (let k = 0; k < 3; k++) { const st = zig([(-0.6 + 0.6 * k) * a, -1.4 * a], [(-0.5 + 0.6 * k) * a, -1.8 * a], 3, 0.06 * a, k + ph); p.stroke(st, 10, INK); p.stroke(st, 4, "#fff27a"); }
        if (sm) { // two more phones wedged at the ears
          for (const e of [-1, 1]) local(p, e * 1.05 * a, 0.1 * a, e * 0.4, () => { p.poly(rrect(-16, -60, 16, 60, 12), "#2a1a24", 4); });
        }
      });
      // buried in paper: a drift of message slips around the torso
      if (P === "chaos") for (let k = 0; k < 9; k++) {
        const x = -150 + k * 38, y = -60 - 40 * Math.sin((k / 8) * Math.PI) + (k % 2) * 16;
        local(p, x, y, (rnd(k, 4) - 0.5) * 1.2 + (ph ? 0.08 : -0.08), () => { p.poly(rrect(-34, -24, 34, 24, 3), k % 3 ? "#fffbe8" : "#ffe0f0", 3.5); p.stroke([[-22, -6], [22, -6]], 3, rgba(INK, 0.5)); p.stroke([[-22, 6], [10, 6]], 3, rgba(INK, 0.5)); });
      }
    });
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE IT GUY (local: floor at (0, 0) under his chair; card scale IT_SC). Generic cartoon, no likeness.
// ======================================================================================================================
export type ItPose = "meh" | "thumb" | "sip" | "reach";
export type ItS = { pose: ItPose; ph: number; light: number; lid: number };
const IT_SKIN = "#f2c8a4", HOOD = "#5a6a8a", HOOD_DK = "#3e4a66", IT_HAIR = "#3a2a22";
export const IT_HEAD = 694; // head centre above the floor (units)
const glasses = (p: Pen, a: number, dx = 0) => {
  for (const e of [-1, 1]) p.ell(dx + e * 0.37 * a, -0.06 * a, 0.27 * a, 0.25 * a, rgba("#cfe8ff", 0.25), 5);
  p.stroke([[dx - 0.1 * a, -0.08 * a], [dx + 0.1 * a, -0.08 * a]], 5);
};
const mug = (p: Pen, x: number, y: number, r: number, k = 1) => local(p, x, y, r, () => {
  p.poly(rrect(-44 * k, -56 * k, 44 * k, 56 * k, 12 * k), "#fbf6ec", 4.5);
  p.arc(52 * k, 0, 22 * k, 26 * k, -80, 80, 12 * k, INK); p.arc(52 * k, 0, 22 * k, 26 * k, -80, 80, 6 * k, "#fbf6ec");
  letter(p, "HAVE YOU", 0, -18 * k, 15 * k, "#e8303e", 0, 0, 80 * k); letter(p, "TRIED...?", 0, 4 * k, 15 * k, "#2a3a8a", 0, 0, 80 * k);
  p.ell(0, -56 * k, 40 * k, 8 * k, "#5a3018", 3);
});
const itHead = (p: Pen, a: number, fe: FaceS, lid: number, lt: number, turn: number) => {
  for (const e of [-1, 1]) p.ell(e * 0.98 * a, 0.08 * a, 0.17 * a, 0.23 * a, IT_SKIN, 4.5);
  const hp = blobPts(0, 0, headBlob(71, a, 0));
  p.shadedFill(hp, IT_SKIN, mul(IT_SKIN, SH_SKIN), lt, a, 0.4);
  p.clip(hp, () => { p.ell(0, 0.55 * a, 0.75 * a, 0.42 * a, rgba("#6a5a5a", 0.22), 0); for (let k = 0; k < 30; k++) p.dot(-0.55 * a + rnd(7, k) * 1.1 * a, 0.35 * a + rnd(8, k) * 0.5 * a, 2.2, rgba("#3a2a22", 0.45)); }); // stubble
  p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
  // bags under the eyes (tired)
  for (const e of [-1, 1]) p.arc(turn * 0.15 * a + e * 0.37 * a, 0.14 * a, 0.18 * a, 0.06 * a, 20, 160, 3, rgba("#8a5a7a", 0.7));
  face(p, fe, a, IT_SKIN, lid, { shift: turn, nose: "#e8a08a" });
  glasses(p, a, turn * 0.45 * a * 0.95);
  // messy short hair
  const cap: P2[] = [...thru([-1.0 * a, -0.1 * a], [-0.85 * a, -0.95 * a], [0, -1.06 * a], 10), ...thru([0, -1.06 * a], [0.85 * a, -0.95 * a], [1.0 * a, -0.1 * a], 10).slice(1), [0.8 * a, -0.5 * a], [0.5 * a, -0.62 * a], [0.3 * a, -0.48 * a], [0, -0.6 * a], [-0.35 * a, -0.5 * a], [-0.6 * a, -0.62 * a], [-0.85 * a, -0.45 * a]];
  p.poly(cap, IT_HAIR, 5);
  // the headset
  p.stroke(thru([-1.02 * a, 0.05 * a], [0, -1.2 * a], [1.02 * a, 0.05 * a], 12), 11, INK);
  for (const e of [-1, 1]) p.ell(e * 1.02 * a, 0.08 * a, 0.19 * a, 0.25 * a, "#2a2a36", 4.5);
  p.stroke(thru([1.0 * a, 0.25 * a], [0.8 * a, 0.62 * a], [0.32 * a, 0.64 * a], 8), 6, INK); p.ell(0.3 * a, 0.64 * a, 0.07 * a, 0.055 * a, "#2a2a36", 3);
};
const hoodie = (p: Pen, c: P2, RX: number, RY: number, lt: number) => {
  const tp = blobPts(c[0], c[1], { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 77 }, 50);
  p.shadedFill(tp, HOOD, HOOD_DK, lt, RX, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
  // hood bunched behind the neck + drawstrings + a pocket + the lightning-bolt nerve logo
  p.poly(thru([c[0] - 0.6 * RX, c[1] - 0.86 * RY], [c[0], c[1] - 0.6 * RY], [c[0] + 0.6 * RX, c[1] - 0.86 * RY], 10), mul(HOOD, [0.85, 0.85, 0.9]), 4.5);
  for (const e of [-1, 1]) p.stroke([[c[0] + e * 0.18 * RX, c[1] - 0.75 * RY], [c[0] + e * 0.2 * RX, c[1] - 0.35 * RY]], 4, "#e8e8f0");
  p.poly(rrect(c[0] - 0.5 * RX, c[1] + 0.25 * RY, c[0] + 0.5 * RX, c[1] + 0.6 * RY, 14), mul(HOOD, [0.92, 0.92, 0.95]), 4);
  p.poly([[c[0] + 0.35 * RX, c[1] - 0.5 * RY], [c[0] + 0.48 * RX, c[1] - 0.5 * RY], [c[0] + 0.4 * RX, c[1] - 0.3 * RY], [c[0] + 0.52 * RX, c[1] - 0.3 * RY], [c[0] + 0.3 * RX, c[1] - 0.02 * RY], [c[0] + 0.38 * RX, c[1] - 0.24 * RY], [c[0] + 0.27 * RX, c[1] - 0.24 * RY]], "#ffd23a", 3);
  // the lanyard + ID badge
  p.stroke(thru([c[0] - 0.3 * RX, c[1] - 0.8 * RY], [c[0] - 0.05 * RX, c[1] - 0.1 * RY], [c[0] + 0.05 * RX, c[1] - 0.8 * RY], 8), 6, "#3aa8ff");
  local(p, c[0] - 0.02 * RX, c[1] - 0.02 * RY, 0.08, () => { p.poly(rrect(-30, -6, 30, 70, 6), WHITE, 4); p.poly(rrect(-20, 6, 4, 34, 3), "#9ab0c8", 0); p.stroke([[-20, 48], [20, 48]], 4, rgba(INK, 0.6)); p.stroke([[-20, 58], [10, 58]], 4, rgba(INK, 0.6)); letter(p, "IT", 14, 20, 16, "#e8303e", 0); });
};
export const drawItGuy = (p: Pen, s: ItS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, P = s.pose, a = 92;
  // the swivel chair: 5-star base, gas lift, seat, backrest (behind him)
  p.stroke([[0, -40], [0, -300]], 22, INK); p.stroke([[0, -40], [0, -300]], 12, "#8a8a9a");
  for (const x of [-150, -75, 0, 75, 150]) { p.stroke([[0, -40], [x, -14]], 16, INK); p.stroke([[0, -40], [x, -14]], 8, "#4a4a5a"); p.ell(x, -12, 13, 12, "#2a2a36", 3.5); }
  p.poly(rrect(-150, -680, 150, -330, 50), "#2a3a4a", 5); p.poly(rrect(-120, -650, 120, -360, 40), "#3a4e62", 0);
  p.poly(rrect(-180, -350, 180, -300, 22), "#2a3a4a", 5);
  // legs: slouched, knees forward, sneakers
  for (const e of [-1, 1]) { limb(p, [[e * 60, -330], [e * 100, -300], [e * 110, -60]], "#4a5272", 60, 5); p.ell(e * 100, -306, 44, 40, "#4a5272", 5); p.poly(rrect(e * 110 - 50, -60, e * 110 + 50, -8, 16), "#e8e8f0", 5); }
  // the hoodie torso (slouched low in the chair)
  hoodie(p, [0, -470], 150, 160, lt);
  const H: P2 = [P === "reach" ? 20 : 0, -IT_HEAD + (P === "sip" ? 6 : 0)];
  p.poly(rrect(H[0] - 32, H[1] + 0.6 * a, H[0] + 32, -590, 12), IT_SKIN, 4.5);
  // arms
  const SR: P2 = [-130, -580], SL: P2 = [130, -580], sl = HOOD;
  if (P === "sip") {
    arm(p, IT_SKIN, sl, SR, [-140, -400], [-40, H[1] + 0.95 * a], "grip", false, 0.3, 0.34, 34, 58);
    mug(p, -20, H[1] + 0.68 * a, 0.12);
  } else {
    arm(p, IT_SKIN, sl, SR, [-170, -410], [-140, -330], "grip", false, 0.2, 0.34, 34, 58);
    mug(p, -138, -360, 0.05);
  }
  if (P === "thumb") arm(p, IT_SKIN, sl, SL, [210, -500], [270, -580], "thumb", false, -0.6, 0.34, 34, 58);
  else if (P === "reach") arm(p, IT_SKIN, sl, SL, [230, -640], [290, -760], "point", true, 0.2, 0.34, 34, 58);
  else arm(p, IT_SKIN, sl, SL, [190, -420], [150, -330], "rest", true, -1.5, 0.34, 34, 58);
  const fe: FaceS = P === "sip" ? { e: "itSip" } : P === "reach" ? { e: "itMeh", look: [0.9, -0.5] } : { e: "itMeh", look: [1, 0.2] };
  local(p, H[0], H[1], P === "sip" ? -0.05 : 0.04, () => itHead(p, a, fe, P === "sip" ? 0 : s.lid, lt, 0.35));
  if (P === "sip") for (let k = 0; k < 2; k++) { const pts: P2[] = []; for (let q2 = 0; q2 <= 12; q2++) { const u = q2 / 12; pts.push([-10 + k * 26 + 10 * Math.sin(u * 7 + k), H[1] + 0.1 * a - u * 120]); } p.stroke(pts, 8, rgba(WHITE, 0.7)); }
  p.ol = olS;
};
/** the IT guy's BUST for the TV video call (local: the bust bottom centre at (0, 0)) */
export type ItTvS = { talk: number; mug: number; light: number; lid: number };
export const drawItTv = (p: Pen, s: ItTvS) => {
  const olS = p.ol; p.ol = 7;
  const a = 150, lt = s.light;
  hoodie(p, [0, -150], 260, 240, lt);
  const H: P2 = [0, -560];
  p.poly(rrect(-50, H[1] + 0.6 * a, 50, -330, 16), IT_SKIN, 6);
  if (s.mug > 0.5) { arm(p, IT_SKIN, HOOD, [210, -280], [290, -230], [280, -440], "grip", true, 0, 0.5, 54, 86); mug(p, 280, -510, 0.08, 1.4); }
  else { arm(p, IT_SKIN, HOOD, [-210, -280], [-220, -120], [-110, -230], "grip", false, 0.4, 0.5, 54, 86); mug(p, -100, -270, 0.05, 1.4); }
  local(p, H[0], H[1], 0, () => itHead(p, a, { e: s.talk ? "itTalk" : "itMeh" }, s.lid, lt, 0));
  p.ol = olS;
};
void rad; void glow; void SH_CLOTH;
