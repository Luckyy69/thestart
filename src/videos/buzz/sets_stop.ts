// OWNER: agent a (sets). THE BUS STOP (local to STOP; shots 1, 3, 4: looks "golden", "golden" -> "dusk" 387-405, "dusk" -> "golden" 662-686).
// BUILT in sets_bzstreet.ts (StreetShell): this module keeps the contract name StopShell.
// BUILD (contract: sets_layout STOPD; story KERB_X, ROAD_Y, QUEUE_L, SHELTER_*, AD_*, BUS_POLE_L, BUS_FLAG_*, BOARD9_*, STREETLAMP_L,
// LAMP_HEAD, PIGEON_L, STOP_SUN_*, cloudAt).
// References (READ-ONLY, copy under your own prefix sets_bz*): src/videos/earworm/sets_ew*.ts + sets_kit / sets_paint / sets_tex (the FINAL
// painted shell recipe, baked AO, the watermark guard), src/videos/glow/sets_room.ts (the window view + the low sun outside), any earlier
// street / town set (src/videos/*/sets_town*.ts, sets_street*.ts, bridge/build.ts town kit, if present).
//   - A FULL, LIVED-IN cartoon CITY STREET at golden hour (painted, ink-lined, saturated): the pavement slabs, the kerb at kerbX, the road
//     beyond (roadY), terraced shop fronts + flats on the left behind the shelter (brick + cream, awnings, warm windows, NO words / logos),
//     plane trees along the kerb, the far side of the road (houses, trees), the street running down -z for 80+ m to LOW rooftops, the open
//     sky at the far end where THE LOW SUN sits (world draws the disc at STOP_SUN_BEARING / EL: keep it in open sky in C1queue + C3turn,
//     never behind a head, never in the watermark corner, never under the hook text in C1hook 0-75).
//   - THE CLOUD (story cloudAt(id, t): cover 0..1, slide in disc diameters): a big soft cartoon cumulus card in the sky along the sun's
//     direction (closer than the disc, NOINK, depthWrite false, renderOrder above the disc), lit with a gold rim while it hides the sun; it
//     slides over the disc 372-396 (THE TURN: in frame in C3turn) and off it 662-684 (THE LOOP). Never in C1hook's frame.
//   - THE SHELTER (shelterX0..X1 x shelterZ0..Z1, roof shelterH): a teal frame, pale glass panels (flat tint, no hard reflection lines), a
//     thin roof, a wooden bench; its near end panel frame faces the lens (body draws THE SCREEN-TIME GAUGE in it: leave the panel face plain).
//   - THE BUS-STOP POLE (busPole) + the round red flag (busFlag, a simple white bus silhouette, no words) + the arrival-board housing at board9
//     (body draws the board face); THE STREETLAMP post + arm to lampHead (body draws the bulb, lightfx the glow + pool).
//   - Loop-safe sway only (trees, awnings: cyc()).
//   - The watermark corner (top-left of C1hook, C1felt, C1queue, C3turn, C3use, C4meme, C4follow + every glide; inWatermarkOf) = plain sky or
//     a plain wall only: no sun, no sign, no bright window, no lamp there. Nothing bright under the hook text (top 12-35 % in C1hook 0-75).
//   - Keep clear: BEAN at bean (0.75 m round him), the queue spots (0.45 m), the pigeons' perches.
import { StreetShell } from "./sets_bzstreet";

/** THE BUS STOP shell (sets.ts): the street, the shelter, the pole + flag + board housing, the streetlamp, the sky + THE CLOUD */
export class StopShell extends StreetShell {}
