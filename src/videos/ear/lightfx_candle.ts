// OWNER: looks agent. The 1704 candles' light level (a leaf module: imports story only, so sets.ts can read it for its
// flame cards without an import cycle). Deterministic gentle flicker (a few slow, small sines: never a strobe); on the
// "reveal" ramp (story LOOK_RAMPS bologna -> reveal) every candle except REVEAL_CANDLE dims to a low ember while the
// reveal candle swells; the eureka (BEAT.invent) gives the reveal candle a little flare.
import { LOOK_RAMPS, BEAT, FPS, smooth } from "./story";

/** index into sets.CANDLES of the ONE candle that stays lit for the reveal (the candle by the book, between the doctor
 *  and the patient) */
export const REVEAL_CANDLE = 2;
const R = LOOK_RAMPS.find((r) => r[1] === "reveal") ?? (["bologna", "reveal", 946, 972, "bologna"] as const);
/** 0..1: how far the room has dropped to one candle at (id, t) */
export const revealK = (id: number, t: number) => (id === 5 ? smooth((t * FPS - R[2]) / Math.max(1, R[3] - R[2])) : 0);
/** gentle flicker multiplier (~0.9..1.1) of candle i at t */
export const flicker = (t: number, i: number) =>
  1 + 0.055 * Math.sin(t * 7.3 + i * 1.7) + 0.035 * Math.sin(t * 12.7 + i * 4.1) + 0.025 * Math.sin(t * 2.9 + i * 0.6);
/** the light level of candle i at (id, t): 1 = normal, the others fall to ~0.18 on the reveal, the reveal candle rises
 *  to ~1.45 (+ a short flare on the eureka). sets.ts may scale its flame cards by this. */
export const candleK = (id: number, t: number, i: number) => {
  if (id !== 5) return 0;
  const r = revealK(id, t), fl = flicker(t, i);
  if (i !== REVEAL_CANDLE) return fl * (1 - 0.82 * r);
  const eu = smooth((t * FPS - (BEAT.invent - 3)) / 4) * (1 - smooth((t * FPS - (BEAT.invent + 4)) / 12));
  return fl * (1 + 0.45 * r + 0.35 * eu);
};
