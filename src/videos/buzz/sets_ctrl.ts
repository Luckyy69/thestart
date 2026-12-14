// OWNER: agent a (sets). THE MESSAGE CONTROL ROOM (local to HEAD; shot 2: look "ctrl"). BUILT in sets_bzctrl.ts (CtrlRoom): this module keeps the contract name CtrlShell.
// BUILD (contract: sets_layout HEADD; story HD_*, EYE_WIN_C, EYE_WIN_D, MSG_LAMP_C, MSG_LABEL_C, BOARD_*, BELL_C, MON_*, CONSOLE_*, WORKER_L,
// HEAD_BULB, HEAD_SUN_*).
// References (READ-ONLY): src/videos/earworm/sets_head.ts + sets_ewkit.ts / sets_ewtex.ts (the FINAL round attic under the skull dome with
// two eye windows + the view outside, baked AO), src/videos/glow/sets_cell.ts (a round painted interior).
//   - A ROUND, COSY teal-navy cartoon CONTROL ROOM inside his skull: soft quilted wall panels (cute, never anatomical, never brain folds),
//     a DOMED ribbed ceiling peaking at ceil, a plum floor + a round rug, a front wall behind every camera. NO floating box set.
//   - THE TWO ROUND EYE WINDOWS high in the back wall (eyeWin[i], eyeWinD across, thick brass rims + a soft lash awning): OUTSIDE the bus-stop
//     street seen from inside his head (a warm soft-focus painted view) + THE LOW SUN (HEAD_SUN_BEARING 270 / EL 8: behind them, a
//     backlight) = a visible source.
//   - The wall bracket for the "NEW MESSAGE?" lamp (msgLamp), the recess round the board (board), the monitors' wall housing (mon), the
//     hanging bulb's cord + socket at bulb; dressing: filing drawers (no words), a pinboard of blank cards, round wall gauges. Nothing in the
//     watermark corner (top-left of C2lamp, C2board + the glide).
//   - Keep clear: THE CONSOLE footprint (body's), THE WORKER at worker (+ 0.6 m: the slam + the cheer), the lamp + label + board + bell
//     (body's).
import { CtrlRoom } from "./sets_bzctrl";
export { HEAD_SUN_P, headDomeY } from "./sets_bzctrl";

/** THE MESSAGE CONTROL ROOM shell (sets.ts) */
export class CtrlShell extends CtrlRoom {}
