// OWNER: agent c (cast). The supporting characters of "Stomach Eats Itself" (window cards). LEAD PLACEHOLDER: LABELLED figures at the right
// spots (the right scale). BUILD them from the blink / chills / stare / rightear FINAL casts (cast_bl_chars, cast_ch_chars + cast_ch_kit (the
// crew), cast_st_chars, cast_folk generic beans) with the ONE limb design + the ONE finger-level hand; every hand ON its grip point; arms never
// cross a face; faces never cropped; generic, no brands. **No hands in laps; nothing stick- or knob-shaped gripped at belly / hip height;
// hands travel at chest height or above. THE BELLY RULE: nobody touches, rubs or points at a belly, ever.**
//   TUMMY (shots 2-4 at tummySoles, TUMMY_SC; story tummyAt + memeAt + tummyBlinkAt): the stomach's mascot: a round PINK BEAN (SM_PAL.tummy /
//     tummyDk, a slightly rounder bean than BEAN, NOT an organ: no anatomy, no texture) in a YELLOW HARD HAT (ALWAYS on; a little brim + a
//     ridge) + an orange hi-vis VEST with silver stripes over the pink body, short bent arms in short pink sleeves (vest arm holes), little
//     brown boots; big cute cartoon eyes (round, shiny, simple lids: never half-lidded), a wide friendly mouth (never a tongue). Expressions
//     from tummyAt (present / cheer / sus / lean / shrug / proud / nod / alarm / worry / flinch / sad / trowel / tile / place / grin).
//     THE MEME "THE DEAD-INSIDE DEFLATE" 576-594 (memeAt; see story's header): grin -> a FLAT-LINE mouth, face to the lens, the slow ~6 %
//     squash + sinking shoulders, the hard hat sliding slowly askew, one eye-outline twitch ON 588. Eyes round + open + level throughout.
//     THE LAST TILE (shot 4): in his LEFT hand at chest height 550-562 (tummyAt.tile), pressed into tilePt(LAST_TILE) ON 562 (tummyAt.place):
//     the hand reaches sideways at chest height (tile row 0 sits at y TILE_Y0 + TILE_S / 2 ~ 1.05 m: Tummy's chest); you draw THE tile while
//     held (held = 1), body draws it from 562. His RIGHT hand: a short trowel at chest height (tummyAt.trowel): a flat diamond blade on a
//     short round grip, held level (never pointing at anyone, never at belly height).
//   THE CREW (shots 3 + 4, crewSoles(i), CREW_SC; crewAt): three cheerful worker beans in blue OVERALLS over long-sleeved shirts (mint / lilac /
//     yellow: SM_PAL.shirtA..C), white hard hats with an orange stripe, little boots. Shot 3: two of them carry SHORT slime ROLLERS (a fat
//     teal roller head on a SHORT handle, held in both hands at CHEST height, the head ON crewAt.roller against the tiles) and roll the coat
//     on 250-270 (crewAt.roll), a proud "ta-da" open palm at shoulder height 272-300, walk off left 300-325. Shot 4: three of them zip about
//     with trowels in the time-lapse (crewAt.zip: speed lines are fx's), cheer with open palms at shoulder height. Never behind anyone's hips,
//     never in front of a face, never crossing in front of Tummy's face.
//   BEAN ON THE MONITOR (shot 2; monAt + body monBodyAt): BEAN waist-up (the picnic hoodie, his burger) drawn ON THE SCREEN PLANE (monBodyAt
//     .screen, w, h, yaw), inside the screen rect, clipped to it (a soft scanline tint is fine): happily munching (chew), his eyes slide to
//     screen-left (look), THE GASP 142-148 (eyes wide, a small dark round mouth, NO tongue), whips the burger arm BEHIND HIS BACK at chest
//     height 147-157 (hide: the arm + burger disappear behind his body; never toward his belly), a nervous sweat drop (sweat). Body draws the
//     glass glare over him.
import { Pen, INK } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { V3, SM_PAL, TUMMY_SC, CREW_SC, CREW_N, tummySoles, crewSoles, tummyAt, crewAt, memeAt, monAt, monPt } from "./story";
import { CamB, cardOf } from "./fx_cam";
import { windowed, BB } from "./cast_tn_kit";

/** LEAD PLACEHOLDER figure (design units: soles y 975, centre x 300) */
const phFig = (p: Pen, label: string, col: string, hat?: string, skin = "#ffe2c2") => {
  const g = p.g;
  p.ell(300, 700, 190, 270, col, 8); p.ell(300, 330, 150, 140, skin, 8); p.dot(250, 300, 16, INK); p.dot(350, 300, 16, INK);
  if (hat) p.ell(300, 210, 160, 70, hat, 8);
  g.fillStyle = "#ffffff"; g.font = "bold 46px sans-serif"; g.textAlign = "center"; g.fillText(label, 300, 720);
};
const FIG_BB: BB = [80, 40, 520, 990];
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the head-centre height above the soles of a placeholder figure, per unit scale */
const HEAD_Y = 1.25;
export type SmWho = "tummy" | "w0" | "w1" | "w2" | "monBean";
const solesOf = (id: number, t: number, who: string): V3 =>
  who === "tummy" ? tummySoles(id, t) : who === "monBean" ? at(monPt(), 0, -0.3, 0.02) : crewSoles(id, t, Number(who.slice(1)));
const scOf = (who: string) => (who === "tummy" ? TUMMY_SC : who === "monBean" ? 0.35 : CREW_SC);

/** the head centre (world) of a supporting character (rough: the placeholder figure's head) */
export const smCharHead = (id: number, t: number, who: SmWho | string): V3 => at(solesOf(id, t, who), 0, HEAD_Y * scOf(who), 0.02);
/** a supporting character's hand (world, the palm centre; ROUGH: in front of the chest). side R = his RIGHT (screen-left when facing the
 *  lens), L = his LEFT. TUMMY's LEFT holds THE LAST TILE (550-562), his RIGHT the trowel; the crew's hands the roller / trowel grip */
export const smHandAt = (id: number, t: number, who: SmWho | string, side: "R" | "L" = "R"): V3 =>
  at(smCharHead(id, t, who), (side === "R" ? -0.18 : 0.18) * scOf(who), -0.45 * scOf(who), 0.18);

export const smChars = (P: Place[], B: CamB, id: number, t: number, C: V3) => {
  const fig = (who: SmWho | string, label: string, col: string, hat?: string, skin?: string) => {
    const K = cardOf(solesOf(id, t, who), scOf(who), C);
    windowed(P, B, `${who}|${label}`, K, FIG_BB, (p) => phFig(p, label, col, hat, skin), { shadow: who !== "monBean", cap: 1024 });
  };
  if (id >= 2 && id <= 4) {
    const T = tummyAt(id, t), M = memeAt(id, t);
    const lab = M.on > 0.5 ? "MEME" : T.place > 0.5 ? "PRESS!" : T.tile > 0.5 ? "TILE" : T.grin > 0.5 ? "GRIN" : T.alarm > 0.5 ? "!!" : T.worry > 0.5 ? "WORRY"
      : T.shrug > 0.5 ? "SHRUG" : T.cheer > 0.5 ? "YAY" : T.sus > 0.5 ? "SUS" : T.proud > 0.5 ? "PROUD" : "TUMMY";
    fig("tummy", lab, SM_PAL.vest, SM_PAL.hat, SM_PAL.tummy);
    for (let i = 0; i < CREW_N; i++) {
      const W = crewAt(id, t, i);
      if (!W.on) continue;
      fig(`w${i}`, W.roller ? "ROLL" : W.proud > 0.5 ? "TA-DA" : W.zip > 0.5 ? "ZIP" : `CREW ${i}`, SM_PAL.overall, SM_PAL.crewHat);
    }
  }
  if (id === 2) {
    const Mo = monAt(id, t);
    fig("monBean", Mo.hide > 0.5 ? "HIDE" : Mo.gasp > 0.5 ? "GASP" : "BEAN", SM_PAL.hoodie, SM_PAL.hair);
  }
};
