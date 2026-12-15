// OWNER: agent c (cast). The supporting characters of "Bones" (window cards). LEAD PLACEHOLDER: LABELLED figures at the right spots (the
// right scale). BUILD them from the upside FINAL cast_ud_chars (Brainy: a round chubby bean seen behind his desk = the model for THE BONE BUDDY
// behind its planter) + the stomach FINAL cast_sm_chars / cast_sm_kit (Tummy's crew of round blob workers = the model for THE CREW), with
// round mitten-ish cartoon hands; every hand ON its grip point; arms never cross a face; faces never cropped; generic cartoon characters only,
// no brands. **No hands in laps; nothing stick- or knob-shaped gripped at belly / hip height; hands travel at chest height or above. NO
// CHARACTER DIRECTLY BEHIND ANOTHER's hips. ROUND + WIDE bodies: NEVER a tall capsule silhouette.**
//   THE BONE BUDDY "buddy" (shots 1 + 4 at buddySoles, BUDDY_SC, standing BEHIND THE PLANTER (props': it hides everything below the shirt
//     hem: the buddy is only ever seen CHEST-UP), facing the lens; story buddyAt + buddyBlinkAt): a cute kid SKELETON drawn like a kids'
//     Halloween sticker, NOT scary: a big ROUND bone-white skull-head (boneWhite / boneShade: soft, smooth, a gentle cheekbone shading only)
//     with BIG CUTE CARTOON EYES (white eyes, dark pupils, big shines, simple lids: NEVER empty sockets, never dark holes), a small cute nose
//     dot (never a nose hole), rosy cheeks, a wide happy SMILE with a simple tooth line (cute, never a grimace, never a jaw gap); a LONG-
//     SLEEVED orange T-SHIRT (buddyShirt / buddyShirtDk, a white star print) with sleeves to the wrists + round white MITTEN hands (NO arm
//     bones, NO ribs, NO collarbones, NO spine, NO pelvis anywhere); its head centre at BEAN's SHOULDER height (BUDDY_HEAD). Moves from
//     buddyAt: wave (its RIGHT open mitten at shoulder height, wag = loop-safe side to side: THE LOOP needs 0 == 663), hop (a happy shoulder
//     hop on "younger"), look (at BEAN in THE MEME), clap (open mittens at chest height on "thirty"), badge (its round "10" BADGE (badge10
//     rosette with gold rim + bold white "10"; >= 6 % in C4meme) held UP in BOTH mittens at CHEST height, SETTLED ON 544; badgeWag 590-612;
//     poof 626-634: the badge shrinks away), its smile always on.
//   THE CREW (shot 2; crewAt + crewBlinkAt + munchAt / buildAt + body biteBrickAt / layBrickAt): CREW_SC, ~CREW_H tall, ROUND + WIDE blobs
//     (wider than tall), big cute eyes, tiny stubby arms with mitten hands, little feet:
//     - MUNCHERS "m0" / "m1" (osteoclasts; munchSoles(i), MUNCH_YAW: 3/4 toward the lens, toward THE OLD WALL): purple-blue (muncher /
//       muncherDk), a tiny white CHEF BIB + a little chef hat (bib), a small silver FORK (fork / forkDk: SHORT, held at CHEST height, tines
//       toward the brick or up) + a napkin-free happy face: ON each bite (munchAt.bite, who = which muncher) the fork + the muncher's cheeks go
//       to the brick (biteBrickAt) for a cute NIBBLE (round puffed cheeks + a closed-mouth chew: NEVER a tongue, never a wide chomping wedge
//       mouth like a game character), crumbs are fx's.
//     - BUILDERS "b0" / "b1" (osteoblasts; buildSoles(i), BUILD_YAW): orange (builder / builderDk) in yellow HARD HATS (hardHat) + little
//       hi-vis vests (vest), a small TROWEL (trowel + trowelGrip: SHORT, held at CHEST height): on each lay (buildAt.lay, who) the builder
//       carries a fresh WHITE brick in BOTH mittens at CHEST height from the pallet (palletPt) to its slot (layBrickAt), sets it down ON the
//       lay frame (the brick hands over to body on that frame at that spot), pats it with the trowel; proud little nods.
//     - pop (crewAt.pop[i]: each pops up into view with a springy squash 151-167: "Tiny cells"), hello (a cheery open-palm wave at shoulder
//       height 156-170), mug (288-366: a COFFEE MUG (mug / coffee) in the free hand at chest height, sipping from below between bites / lays:
//       "Every day", unbothered), stretch (a happy little arms-up stretch at shoulder height 330-346).
//   THE CHIEFS (shot 3; chiefAt + chiefBlinkAt; chiefSoles): "cm" the muncher chief (a taller chef hat, a big fork held UP at shoulder
//     height when cheering, never at the hips) screen-left of THE PLAN board; "cb" the builder chief (a hard hat + a CLIPBOARD held at chest
//     height) between the board + THE YEARS COUNTER: squint (a cute squint as the floodlight clunks on), present (open palms toward the board
//     at chest height 403-425), look (at the board 425-442; "cb" at the counter 452-466), cheer + hop (both open palms up at shoulder height
//     466-491). Never in front of the board's outline or the counter's digits.
import { Pen, INK } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, BN_PAL, BUDDY_SC, CREW_SC, buddySoles, munchSoles, buildSoles, chiefSoles, buddyAt, crewAt, munchAt, buildAt, chiefAt,
} from "./story";
import { CamB, cardOf } from "./fx_cam";
import { windowed, BB } from "./cast_tn_kit";

/** LEAD PLACEHOLDER figure (design units: soles y 975, centre x 300) */
const phFig = (p: Pen, label: string, col: string, hat?: string, skin = "#ffe2c2", round = false) => {
  const g = p.g;
  if (round) { p.ell(300, 700, 260, 250, col, 8); p.dot(240, 640, 22, INK); p.dot(360, 640, 22, INK); }
  else { p.ell(300, 760, 190, 210, col, 8); p.ell(300, 400, 170, 160, skin, 8); p.dot(245, 380, 22, INK); p.dot(355, 380, 22, INK); }
  if (hat) p.ell(300, round ? 470 : 250, 150, 60, hat, 8);
  g.fillStyle = "#ffffff"; g.font = "bold 46px sans-serif"; g.textAlign = "center"; g.fillText(label, 300, round ? 800 : 820);
};
const FIG_BB: BB = [20, 40, 580, 990];
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the head-centre height above the soles of a placeholder figure, per unit scale (the buddy: BUDDY_HEAD; the crew: the blob's eye line) */
const HEAD_Y: Record<string, number> = { buddy: 1.06 / BUDDY_SC, crew: 0.62 / CREW_SC };
export type BnWho = "buddy" | "m0" | "m1" | "b0" | "b1" | "cm" | "cb";
const solesOf = (id: number, t: number, who: string): V3 =>
  who === "buddy" ? buddySoles(id, t) : who === "m0" ? munchSoles(0) : who === "m1" ? munchSoles(1) : who === "b0" ? buildSoles(0) : who === "b1" ? buildSoles(1)
    : who === "cm" ? chiefSoles("m") : chiefSoles("b");
const scOf = (who: string) => (who === "buddy" ? BUDDY_SC : CREW_SC);
const headK = (who: string) => (who === "buddy" ? HEAD_Y.buddy : HEAD_Y.crew);

/** the head centre (world) of a supporting character (rough: the placeholder figure's head; the crew's = the blob's eye line) */
export const bnCharHead = (id: number, t: number, who: BnWho | string): V3 => at(solesOf(id, t, who), 0, headK(who) * scOf(who), 0.02);
/** a supporting character's hand (world, the palm / mitten centre; ROUGH: in front of the chest). side R = its RIGHT (screen-left when facing
 *  the lens), L = its LEFT. The buddy's RIGHT waves; both hold the "10" badge; the crew's tool hand = R, the mug hand = L */
export const bnHandAt = (id: number, t: number, who: BnWho | string, side: "R" | "L" = "R"): V3 =>
  at(bnCharHead(id, t, who), (side === "R" ? -0.18 : 0.18) * scOf(who), (who === "buddy" ? -0.32 : -0.2) * scOf(who), 0.18);

/** every supporting character's cards */
export const bnChars = (P: Place[], B: CamB, id: number, t: number, C: V3) => {
  const fig = (who: BnWho, label: string, col: string, hat?: string, skin?: string, round = false) => {
    const K = cardOf(solesOf(id, t, who), scOf(who), C);
    windowed(P, B, `${who}|${label}`, K, FIG_BB, (p) => phFig(p, label, col, hat, skin, round), { shadow: true, cap: 1024 });
  };
  if (id === 1 || id === 4) {
    const Bd = buddyAt(id, t);
    const lab = Bd.badge > 0.5 ? "10!" : Bd.clap > 0.5 ? "CLAP" : Bd.wave > 0.5 ? "WAVE" : "BUDDY";
    fig("buddy", lab, BN_PAL.buddyShirt, undefined, BN_PAL.boneWhite);
  }
  if (id === 2) {
    const Cr = crewAt(id, t), M = munchAt(t), Bu = buildAt(t);
    const lab = (i: number, base: string, act: string, on: boolean) => (Cr.hello > 0.5 ? "HI" : on ? act : Cr.mug > 0.5 ? "MUG" : base) + (Cr.pop[i] < 0.5 ? "." : "");
    fig("m0", lab(0, "MUNCH", "NOM", M.bite > 0.5 && M.who === 0), BN_PAL.muncher, BN_PAL.bib, undefined, true);
    fig("m1", lab(1, "MUNCH", "NOM", M.bite > 0.5 && M.who === 1), BN_PAL.muncher, BN_PAL.bib, undefined, true);
    fig("b0", lab(2, "BUILD", "LAY", Bu.lay > 0.5 && Bu.who === 0), BN_PAL.builder, BN_PAL.hardHat, undefined, true);
    fig("b1", lab(3, "BUILD", "LAY", Bu.lay > 0.5 && Bu.who === 1), BN_PAL.builder, BN_PAL.hardHat, undefined, true);
  }
  if (id === 3) {
    const Ch = chiefAt(id, t);
    const lab = Ch.cheer > 0.5 ? "YAY" : Ch.present > 0.5 ? "TA-DA" : Ch.squint > 0.5 ? "!" : "CHIEF";
    fig("cm", lab, BN_PAL.muncher, BN_PAL.bib, undefined, true);
    fig("cb", lab, BN_PAL.builder, BN_PAL.hardHat, undefined, true);
  }
};
