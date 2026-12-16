// OWNER: agent c (cast). THE ONE ARM for "Dreams": every arm of every character (BEAN's pyjamas, the worker's boiler suit, the roommate's
// hoodie) is this SLEEVED arm (a cloth tube from the shoulder through the elbow down to a cuff at `sleeve` of the forearm; a short skin wrist
// only below the cuff) + the ONE finger-level hand (cast_tn_hand tnHand, the name kit's hand). Arms are solved by cast_tn_kit arm3 (3D IK at
// exact lengths, projected). CHANNEL SAFETY: safeTurn near edge-on, shortest-path wrist blends (mixArmS re-solves), never a lone finger.
import { handAng } from "./cast_rl_limb";
import { ArmX, sm } from "./cast_tn_kit";

export type Dress = { skin: string; cloth: string; clothDk: string; cuff: string; /** 0..1 how far down the forearm the sleeve reaches */ sleeve: number; /** the sleeve's extra width (units) */ fat?: number };

/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick: near edge-on it
 *  is turned toward HORIZONTAL and its fingers CUP together (graded curls: never one stick). keepIndex: a point keeps its index straight. */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.1 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? handAng(A)) + dir * sd * 1.2 * b };
};


