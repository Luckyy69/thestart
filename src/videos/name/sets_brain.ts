// OWNER: agent a (sets). THE REHEARSAL ROOM (local to HEAD; shots 2 + 4: looks "rehearse" -> "spot" 391-399, "saved"). BUILT in sets_nmroom.ts (RehearsalRoom): this module keeps the contract name BrainShell.
// BUILD (contract: sets_layout HEADD; story HD_*, EYE_WIN_C, EYE_WIN_D, MIRROR_*, SERVE_*, TICKET_C, EAR_DOOR_*, EAR_WIN_*, MAIL_SLOT_C,
// TRAY_*, CABINET_*, DRAWER_C, WK_*_L, WORK_LAMP_C, SPOT_C, HEAD_SUN_*).
// References (READ-ONLY): src/videos/buzz/sets_bzctrl.ts + sets_bzkit.ts / sets_bztex.ts (the FINAL round control room under the skull dome
// with two eye windows + the view outside, baked AO), src/videos/earworm/sets_head.ts (the round attic).
//   - A ROUND, COSY cartoon BACKSTAGE DRESSING ROOM inside his skull: plum-and-gold quilted wall panels (cute, never anatomical, never brain
//     folds), gold trim, a DOMED ribbed ceiling peaking at ceil, a warm wood floor + a round rug, a front wall behind every camera. NO floating
//     box set.
//   - THE TWO ROUND EYE WINDOWS high in the back wall (eyeWin[i], eyeWinD across, brass rims + soft lash awnings): OUTSIDE the party seen from
//     inside his head (a warm soft-focus painted view: lawn, Sam's blurry teal shape, string lights) + THE LOW SUN (HEAD_SUN_BEARING 270 /
//     EL 8: behind them, a backlight) = a visible source.
//   - THE EAR DOOR's round opening + brass frame in the right wall (earDoor, earDoorD: body draws the door leaf + the porthole glass) and
//     behind it THE EAR HALL: a short, dusty-pink round corridor curving away to a soft warm glow (his ear): cosy, gold-trimmed, never fleshy;
//     the bubble flies down it to the porthole (story nameBubbleAt shot 2, x 4.6 -> 2.48).
//   - The spotlight's wall bracket (spot), the work lamp's ceiling cord (workLamp), the wall round the mirror (mirror) + under the mail slot
//     (slot) + the tray bracket (tray); dressing: a costume rail, a gold star on a hook, framed blank posters (no words), a stool.
//   - Keep clear: the worker's spots (wkMirror / wkDeli / wkTray + 0.5 m), the "NOW SERVING" pole + sign, the ticket post, the cabinet (body's),
//     the watermark corner (top-left of C2door, C2mirror, C2deli, C2mail, C4saved + every glide).
import { RehearsalRoom } from "./sets_nmroom";
export { HEAD_SUN_P, HEAD_SUN_D, headDomeY, HD_WALL_TOP } from "./sets_nmroom";

/** THE REHEARSAL ROOM shell (sets.ts) */
export class BrainShell extends RehearsalRoom {}
