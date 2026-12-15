// OWNER: agent c (cast). The supporting characters of "Upside Down" (window cards). LEAD PLACEHOLDER: LABELLED figures at the right spots
// (the right scale). BUILD them from the stomach / blink / rightear FINAL casts (cast_sm_chars + cast_sm_kit (Tummy + the crew), cast_folk
// generic beans) with the ONE limb design + the ONE finger-level hand; every hand ON its grip point; arms never cross a face; faces never
// cropped; generic cartoon people only, no brands, never a real person. **No hands in laps; nothing stick- or knob-shaped gripped at belly /
// hip height; hands travel at chest height or above. NO CHARACTER DIRECTLY BEHIND ANOTHER's hips.**
//   BRAINY (shot 2 at brainySoles, BRAINY_SC, standing BEHIND his projection desk (the desk hides him below the waist: nothing of his hands
//     ever goes below the desk top), facing the lens; story brainyAt + brainyBlinkAt): the projectionist of the eye cinema: a round PINK
//     BEAN (UD_PAL.brainy / brainyDk) whose head-top carries a few soft cartoon brain-fold SWIRLS (brainFold: 3-4 simple curved ink lines,
//     cute, NOT anatomical, no wet texture) under a little red usher's CAP (cap + capBand: ALWAYS on), a red WAISTCOAT (waistcoat) with gold
//     buttons over cream long sleeves (sleeve) with neat cuffs; big cute cartoon eyes (round, shiny, simple lids: never half-lidded), a wide
//     friendly mouth (never a tongue). Expressions from brainyAt: look (lens / over his shoulder at THE SCREEN / down at THE BUTTON), watch,
//     wave (RIGHT open palm at shoulder height), sneak (shifty side glance + a hunched lean), press (his LEFT FLAT OPEN PALM comes DOWN onto
//     the dome ON 182: flipBtnPt; the palm faces down, fingers together), taDa (two open palms at chest height), proud, relax (hands loosely
//     clasped at CHEST height, never in a lap).
//   THE SCIENTIST "sci" (shot 3 at sciSoles, SCI_SC; UPRIGHT: castAt turns his cards with flipPlaces; story sciAt + sciBlinkAt + memeAt +
//     adaptAt): a GENERIC cartoon 1890s gentleman bean (NEVER named, never a likeness of anyone): neat side-parted hair (sciHair), a friendly
//     bushy moustache (moustache: drawn ON the face, never a pipe, never anything in his mouth but the teacup rim during THE SIP), a tweed
//     jacket (tweed / tweedDk) over a white shirt (shirt: sleeves with little garters where they show) + a red bow tie, grey trousers, brown
//     shoes; big round cute eyes. THE GOGGLES (sciAt.goggles 0..2): CHUNKY ROUND BRASS goggles (goggleRim / goggleRimDk: two thick round rims
//     + a short bridge + a leather strap (strap) round the back of his head; clear pale glass (goggleGlass) with a glint; his eyes stay
//     READABLE through it; NO tubes, nothing hanging): 0 resting on the cushion (body draws them while 0; you from the grab 316), 1 held in both
//     hands at chest height, 2 ON his face (lifted with the hands at the SIDES of his head, never across his face; settled ON 324). The
//     hold props are YOURS: the goggles from 316, the teacup + saucer (china / chinaRim; the saucer flat in his LEFT palm at chest height, the
//     cup on it or lifted by its handle in his RIGHT fingers), the teapot (teapot 420-446, RIGHT hand by its handle at chest height, the
//     spout tilted toward the cup: pour), the folded newspaper (paper 506-544: a folded sheet, grey squiggle "text" only, NO readable words,
//     held below his chin). The tea droplets (miss) are fx's. THE MEME "THE TOTALLY-NORMAL SIP" 547-586 (memeAt; see story's header).
//     Dizzy (344-450): a gentle sway (dizzy, wobble), eyes round + open (never spirals), a brave little smile; THE BONK (bump ON 392: his
//     RIGHT SHOULDER meets the hat stand: a small squash; the stand wobbles: body; stars: fx); his hat never falls (he wears none: the bowler
//     hangs on the stand). "After a while" (adaptAt climbing 450-500): calm, upright posture, the stroll 466-494 (walk), the wave 497-506.
import { Pen, INK } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { V3, UD_PAL, BRAINY_SC, SCI_SC, brainySoles, sciSoles, brainyAt, sciAt, memeAt } from "./story";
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
export type UdWho = "brainy" | "sci";
const solesOf = (id: number, t: number, who: string): V3 => (who === "brainy" ? brainySoles(id, t) : sciSoles(id, t));
const scOf = (who: string) => (who === "brainy" ? BRAINY_SC : SCI_SC);

/** the head centre (world, UNFLIPPED) of a supporting character (rough: the placeholder figure's head) */
export const udCharHead = (id: number, t: number, who: UdWho | string): V3 => at(solesOf(id, t, who), 0, HEAD_Y * scOf(who), 0.02);
/** a supporting character's hand (world, UNFLIPPED, the palm centre; ROUGH: in front of the chest). side R = his RIGHT (screen-left when
 *  facing the lens), L = his LEFT. BRAINY's LEFT slaps THE FLIP BUTTON (182); the scientist's LEFT holds the saucer, his RIGHT the cup /
 *  teapot / newspaper */
export const udHandAt = (id: number, t: number, who: UdWho | string, side: "R" | "L" = "R"): V3 =>
  at(udCharHead(id, t, who), (side === "R" ? -0.18 : 0.18) * scOf(who), -0.45 * scOf(who), 0.18);

/** every supporting character's cards. The scientist's go through `flip` (cast.ts flipPlaces: he stays upright while the study rolls) */
export const udChars = (P: Place[], B: CamB, id: number, t: number, C: V3, flip?: (i0: number) => void) => {
  const fig = (who: UdWho, label: string, col: string, hat?: string, skin?: string) => {
    const K = cardOf(solesOf(id, t, who), scOf(who), C);
    windowed(P, B, `${who}|${label}`, K, FIG_BB, (p) => phFig(p, label, col, hat, skin), { shadow: true, cap: 1024 });
  };
  if (id === 2) {
    const R = brainyAt(id, t);
    const lab = R.press > 0.5 ? "PRESS" : R.taDa > 0.5 ? "TA-DA" : R.wave > 0.5 ? "WAVE" : R.sneak > 0.5 ? "SNEAK" : R.relax > 0.5 ? "RELAX" : R.watch > 0.5 ? "WATCH" : "BRAINY";
    fig("brainy", lab, UD_PAL.waistcoat, UD_PAL.cap, UD_PAL.brainy);
  }
  if (id === 3) {
    const S = sciAt(id, t), M = memeAt(id, t), i0 = P.length;
    const lab = M.on > 0.5 ? "SIP" : S.read > 0.5 ? "READ" : S.wave > 0.5 ? "WAVE" : S.pour > 0.5 ? "POUR" : S.bump > 0.3 ? "BONK" : S.dizzy > 0.5 ? "DIZZY"
      : S.goggles > 1.5 ? "GOGGLES" : S.goggles > 0.5 ? "HOLD" : S.proud > 0.5 ? "PROUD" : "SCI";
    fig("sci", lab, UD_PAL.tweed, UD_PAL.goggleRim, UD_PAL.sciSkin);
    flip?.(i0);
  }
};
