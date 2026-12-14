// OWNER: agent c (cast). THE ONE ARM for "Body Alarm": every arm of every character (BEAN's pyjamas, the worker's boiler suit, the roommate's
// hoodie) is this SLEEVED arm (a cloth tube from the shoulder through the elbow down to a cuff at `sleeve` of the forearm; a short skin wrist
// only below the cuff) + the ONE finger-level hand (cast_tn_hand tnHand, the name kit's hand). Arms are solved by cast_tn_kit arm3 (3D IK at
// exact lengths, projected). CHANNEL SAFETY: safeTurn near edge-on, shortest-path wrist blends (mixArmS re-solves), never a lone finger.
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, mixP, INKS } from "./cast_kit";
import { tnHand } from "./cast_tn_hand";
import { ArmS, ARM_W, INK_W, handAng } from "./cast_rl_limb";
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

/** the sleeve's centre line S -> E -> cuff (a soft bend through the elbow) */
const sleevePath = (S: P2, E: P2, C: P2): P2[] => (Math.hypot(E[0] - mixP(S, C, 0.5)[0], E[1] - mixP(S, C, 0.5)[1]) < 1 ? [S, E, C] : thru(S, E, C, 14));

/** draw a sleeved arm: part "arm" (sleeve + wrist), "hand" (the finger-level hand), or "all" */
export const alArm = (p: Pen, A: ArmS, D: Dress, part: "all" | "arm" | "hand" = "all") => {
  const S: P2 = [A.S[0], A.S[1]], E: P2 = [A.E[0], A.E[1]], W: P2 = [A.W[0], A.W[1]], an = handAng(A), k = INKS.k;
  if (part !== "hand") {
    const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
    const C = mixP(E, W, D.sleeve), aw = ARM_W / k, cw = (ARM_W + (D.fat ?? 16)) / k;
    // the bare wrist below the cuff (short: never a long tan curve)
    if (D.sleeve < 0.98) { p.stroke([C, W], aw + 2 * INK_W, INK); p.stroke([C, W], aw, D.skin); }
    const path = sleevePath(S, E, C);
    p.stroke(path, cw + 2 * INK_W, INK); p.stroke(path, cw, D.cloth);
    // a soft fold shade along the underside + an elbow crease
    p.stroke(path.slice(Math.floor(path.length * 0.5)).map(([x, y]) => [x + 3, y + 5] as P2), cw * 0.28, rgba(D.clothDk, 0.35));
    const ed = Math.hypot(E[0] - S[0], E[1] - S[1]);
    if (ed > 8) { const u: P2 = [(E[0] - S[0]) / ed, (E[1] - S[1]) / ed], n: P2 = [-u[1], u[0]]; p.stroke(thru([E[0] + n[0] * cw * 0.3, E[1] + n[1] * cw * 0.3], [E[0] + u[0] * 6, E[1] + u[1] * 6], [E[0] - n[0] * cw * 0.25, E[1] - n[1] * cw * 0.25], 6), 2.6, rgba(D.clothDk, 0.7)); }
    // the cuff band
    const fd = Math.hypot(W[0] - E[0], W[1] - E[1]) || 1, fu: P2 = [(W[0] - E[0]) / fd, (W[1] - E[1]) / fd], fn: P2 = [-fu[1], fu[0]];
    const c0: P2 = [C[0] - fu[0] * 7 / k, C[1] - fu[1] * 7 / k];
    const cuff: P2[] = [[c0[0] + fn[0] * cw * 0.52, c0[1] + fn[1] * cw * 0.52], [C[0] + fn[0] * cw * 0.52, C[1] + fn[1] * cw * 0.52], [C[0] - fn[0] * cw * 0.52, C[1] - fn[1] * cw * 0.52], [c0[0] - fn[0] * cw * 0.52, c0[1] - fn[1] * cw * 0.52]];
    p.poly(cuff, D.cuff, 3.6);
  }
  if (part !== "arm") {
    local(p, W[0], W[1], an, () => { if (A.under) A.under(p, A); tnHand(p, A.H, { skin: D.skin }); if (A.over) A.over(p, A); }, A.hk ?? 1);
  }
};
