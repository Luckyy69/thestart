// OWNER: agent a (sets). THE PARTY (local to YARD; shots 1, 3, 5: look "golden" throughout = THE LOOP). BUILT in sets_nmyard.ts (PartyYard): this module keeps the contract names YardShell + YARD_WIRES.
// BUILD (contract: sets_layout YARDD; story BEAN_L, SAM_L, SHAKE_C, FENCE_Z, HOUSE_X, STRING_POSTS, STRING_H, GRILL_C, PICNIC_C, GUEST_L,
// YARD_SUN_*).
// References (READ-ONLY, copy under your own prefix sets_nm*): src/videos/buzz/sets_bz*.ts + sets_kit / sets_paint / sets_tex (the FINAL
// painted shell recipe, baked AO, the watermark guard), any earlier garden set (src/videos/ruler/sets_garden*.ts, src/videos/swallow (picnic),
// src/videos/*/sets_*lawn* / *garden*, if present).
//   - A FULL, CLOSED cartoon BACKYARD at golden hour (painted, ink-lined, saturated): THE LAWN (mown stripes, daisies, a few fallen petals), THE
//     BACK FENCE at fenceZ (honey boards) + a dark HEDGE + round trees, the neighbours' LOW roofs + treetops beyond, THE LOW SUN over the fence
//     (world draws the disc at YARD_SUN_BEARING / EL: it must sit in OPEN sky between BEAN's and Sam's heads in C1hook and in frame in C1sam;
//     never behind a head, never under the hook band, never in the watermark corner), THE HOUSE's back wall screen-left at houseX (cream
//     weatherboards, a patio door + warm windows, NO words / logos, a terracotta patio), side fences + shrubs left + right.
//   - THE STRING-LIGHT POLES (stringPosts) + their WIRES (a soft sag, zig-zag at the back of the garden ONLY: the hook band rule in story) -
//     export the wire polylines as YARD_WIRES (body hangs the bulbs on them; lightfx glows them).
//   - Loop-safe sway only (leaves, bunting: cyc()). Nothing tall or bright under the hook band in C1hook (top 12-29 %), nothing in the
//     watermark corner (top-left of C1hook, C1why, C1sam, C3meme, C3say, C5meet + every glide; inWatermarkOf).
//   - Keep clear: BEAN + SAM (0.75 m), the grill + the picnic table (body's), the guests (0.4 m).
import { PartyYard } from "./sets_nmyard";
export { YARD_WIRES } from "./sets_nmyard";

/** THE PARTY shell (sets.ts): the lawn, the back fence + hedges + the low sun's open sky, the house + patio, the string-light poles + wires */
export class YardShell extends PartyYard {}
