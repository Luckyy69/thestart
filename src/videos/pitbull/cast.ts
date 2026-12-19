// OWNER: agent c (cast + fx). Every CHARACTER of "Pitbull" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   PITBULL (cast_pb_rig pbRig + cast_pb drawPb*): THREE camera-exact layers of ONE card (the same unit system: nearer = an exact homothety
//     about the lens): BODY (torso + head; standing legs), LAP (the seated legs on the suitcase, in front of it), HANDS (sleeves, cuffs, held
//     items (THE PHONE, THE MIC, THE KEY over his shoulder) + mittens). THE KEY in THE TOWN rides its own card between the mayor + Pitbull:
//     its grips are handed to both rigs in WORLD space (each projects them onto its own HANDS card).
//   THE WRITER (BODY + HANDS: his mittens rest on the desk top in front of the laptop lid), THE MAYOR (BODY + HANDS), THE CROWD (one card
//     each, from behind), THE BEAR (one card, pop-scaled).
// SAFETY: mittens only (bump-free four-lobe open palms / smooth paddle fists), short bent sleeved arms, every hand + transition at chest
// height or above, never across a face, no lone digit, no thumbs-up, no raised lone mitten; no tongue, no open mouth. Faces never cropped.
// CONTRACTS (fx / lightfx / overlays read these): headAt, headScr, handAt, pbFeetAt, castAt, keyWorldAt, ticketHandAt, writerCatchAt,
// phoneWorldAt, Who; cast_pb pbPortraitURL (THE PRIZE CARD).
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { Pen } from "../bridge/toon";
import { V3, Who, FPS, SHOTS, anchorAt, headRestPt, bearAt, crowdAt, Pl, planeAt, hash2, keyAt, packageAt, MAYOR_PT, KEY_L, WRITER_SEAT, k1 } from "./story";
import { camB, ndc, visH, cardOf, Card, unitW, worldU, nearer } from "./fx_cam";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import { P2, local, cl01, lerp } from "./cast_kit";
import {
  M, UPM, drawPbHead, drawPbTorso, drawLeg, drawArm, PB_ARM, WR_ARM, MY_ARM, MS_PB, MS_SM, drawPhone, drawMic, drawKey, drawWriterTorso, drawWriterHead,
  drawMayorBody, drawMayorHead, drawCrowd, crowdLook, drawBear, P, PB_HR, sm, ArmD,
} from "./cast_pb";
import { pbRig, pbOrigin, PbRig, palmPt, wrRig, myRig } from "./cast_pb_rig";

export type { Who };
type Grips = (who: "pb" | "mayor") => { g: [P2, P2]; w: number; a: [number, number] } | null;

// ---------------- cards ----------------
const camC = (id: number, t: number): V3 => camOf(id, F(t)).C;
/** Pitbull's soles (world) */
export const pbFeetAt = (id: number, t: number): V3 => pbOrigin(id, t);
const pbCard = (id: number, t: number, C: V3): Card => cardOf(pbOrigin(id, t), 1, C);
const pbHandDz = (id: number, t: number) => {
  const f = t * FPS, pl = SHOTS[id - 1].place;
  if (pl === "kodiak") return 0.03 + 0.25 * k1(f, [[1280, 0], [1288, 1]]);
  if (pl === "isle") return lerp(0.3, 0.4, sm(pbRigAt(id, t).sit));
  return 0.3;
};
const WR_O = (): V3 => Pl("den", WRITER_SEAT[0], 0, WRITER_SEAT[2]);
const WR_HAND_DZ = 0.6, MY_HAND_DZ = 0.4;
const wrCard = (C: V3): Card => cardOf(WR_O(), 1, C);
const myCard = (C: V3): Card => cardOf(Pl("town", MAYOR_PT[0], MAYOR_PT[1], MAYOR_PT[2]), 1, C);

// ---------------- THE KEY in THE TOWN (world space, handed between the mayor + Pitbull) ----------------
/** the key's centre (world), axis angle (card units, drawKey convention), shine, in shot 10 */
const townKey = (t: number) => {
  const f = t * FPS, K = keyAt(t), u = sm(K.pass), lift = 0.03 * Math.sin(Math.PI * u);
  const c = Pl("town", lerp(-0.33, 0.45, u), lerp(1.1, 1.22, u) + lift, -0.2 + lerp(0.3, 0.22, u));
  return { c, th: lerp(0.14, 0.5, u), shine: cl01((f - 1452) / 11), u };
};
const keyCardOf = (c: V3, C: V3): Card => cardOf([c[0], c[1], c[2]], 1, C);
/** the grips (key-local metres along its axis; + = toward the bow) */
const GRIPS = { mayor: [-0.17, -0.02] as [number, number], pb: [0.05, 0.15] as [number, number] };
const townGrips = (t: number, C: V3, KH: { pb: Card; mayor: Card }): Grips => {
  const k = townKey(t), Kc = keyCardOf(k.c, C), dir: P2 = [Math.cos(k.th), Math.sin(k.th)];
  return (who) => {
    const w = who === "mayor" ? 1 - sm((k.u - 0.3) / 0.4) : sm((k.u - 0.12) / 0.4);
    if (w < 0.001) return null;
    const g = GRIPS[who].map((s) => {
      const cu: P2 = [300 + dir[0] * M(s), 975 + dir[1] * M(s)], X = unitW(Kc, cu), hu = worldU(KH[who], X, C);
      return [(hu[0] - 300) / UPM, (975 - hu[1]) / UPM] as P2;
    }) as [P2, P2];
    return { g, w, a: [k.th, k.th] };
  };
};

// ---------------- rig memo ----------------
const memo = new Map<string, unknown>();
const mem = <T>(key: string, fn: () => T): T => {
  if (memo.has(key)) return memo.get(key) as T;
  const v = fn(); memo.set(key, v); if (memo.size > 256) memo.delete(memo.keys().next().value as string); return v;
};
const cKey = (C: V3) => C.map((v) => v.toFixed(3)).join(",");
const pbRigAt = (id: number, t: number, C0?: V3): PbRig => {
  if (id !== 10) return mem(`pb|${id}|${t.toFixed(4)}`, () => pbRig(id, t));
  const C = C0 ?? camC(id, t);
  return mem(`pb|${id}|${t.toFixed(4)}|${cKey(C)}`, () => {
    const KH = { pb: nearer(pbCard(id, t, C), C, 0.3), mayor: nearer(myCard(C), C, MY_HAND_DZ) };
    return pbRig(id, t, townGrips(t, C, KH));
  });
};
const myRigAt = (t: number, C: V3) => mem(`my|${t.toFixed(4)}|${cKey(C)}`, () => {
  const KH = { pb: nearer(pbCard(10, t, C), C, 0.3), mayor: nearer(myCard(C), C, MY_HAND_DZ) };
  return myRig(t, townGrips(t, C, KH));
});
const wrRigAt = (id: number, t: number) => mem(`wr|${id}|${t.toFixed(4)}`, () => wrRig(id, t));

// ---------------- contracts ----------------
/** the head centre of a character (world, as drawn) */
export const headAt = (id: number, t: number, who: Who = "pb"): V3 => {
  const C = camC(id, t);
  if (who === "pb") return unitW(pbCard(id, t, C), pbRigAt(id, t, C).B.hc);
  if (who === "writer") return unitW(wrCard(C), wrRigAt(id, t).hc);
  if (who === "mayor") return unitW(myCard(C), myRigAt(t, C).hc);
  if (who === "bear") { const a = anchorAt("bear", id), s = Math.max(0.05, bearAt(t).pop); return [a[0], a[1] + 0.33 * s, a[2]]; }
  return headRestPt(who, id);
};
/** a hand (world, the palm centre on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "pb"): V3 => {
  const C = camC(id, t), i = side === "R" ? 0 : 1;
  if (who === "pb") { const r = pbRigAt(id, t, C); return unitW(nearer(pbCard(id, t, C), C, pbHandDz(id, t)), palmPt(r.arms[i], MS_PB)); }
  if (who === "writer") { const r = wrRigAt(id, t); return unitW(nearer(wrCard(C), C, WR_HAND_DZ), palmPt(r.arms[i], MS_SM)); }
  if (who === "mayor") { const r = myRigAt(t, C); return unitW(nearer(myCard(C), C, MY_HAND_DZ), palmPt(r.arms[i], MS_SM)); }
  const h = headAt(id, t, who);
  return [h[0] + (side === "R" ? -0.18 : 0.18), h[1] - 0.45, h[2] + 0.1];
};
/** (fx) THE KEY's centre in world (shot 10: its own card; shot 11: over Pitbull's shoulder), null when not shown */
export const keyWorldAt = (id: number, t: number): V3 | null => {
  if (id === 10) return townKey(t).c;
  if (id === 11) { const C = camC(id, t), r = pbRigAt(id, t, C); if (!r.key) return null; return unitW(nearer(pbCard(id, t, C), C, pbHandDz(id, t)), r.key.c); }
  return null;
};
/** (fx: the paper-plane ticket in shot 6) the palm it sits on: Pitbull's LEFT mitten (screen-right: he tosses it off screen-right) */
export const ticketHandAt = (id: number, t: number): V3 => handAt(id, t, "L", "pb");
/** (fx: the ticket's landing in shot 7) the point between the writer's catching mittens (world, HANDS layer) */
export const writerCatchAt = (id: number, t: number): V3 => { const C = camC(id, t), r = wrRigAt(id, t); return unitW(nearer(wrCard(C), C, WR_HAND_DZ), r.catchPt); };
/** (fx: the phone buzz arcs) the phone's centre (world) */
export const phoneWorldAt = (id: number, t: number): V3 | null => { const C = camC(id, t), r = pbRigAt(id, t, C); return r.phone ? unitW(nearer(pbCard(id, t, C), C, pbHandDz(id, t)), r.phone.c) : null; };
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "pb"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H);
  const rm = who === "bear" ? 0.13 : who === "pb" ? 0.25 : who === "crowd" ? 0.2 : 0.22, r = (rm / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

// ---------------- drawing helpers ----------------
const armBB = (A: ArmD): P2[] => [A.S, A.E, [A.W[0] - M(0.13), A.W[1] - M(0.13)], [A.W[0] + M(0.13), A.W[1] + M(0.13)]];
const squashed = (p: Pen, sq: number, fn: () => void) => { if (sq < 0.003) { fn(); return; } local(p, 300, 975, 0, () => local(p, -300, -975, 0, fn), 1 + 0.07 * sq, 1 - 0.11 * sq); };
const drawPbLegs = (p: Pen, r: PbRig, lt: number) => {
  for (const i of [0, 1]) drawLeg(p, r.legs.hip[i], r.legs.knee[i], r.legs.ankle[i], i ? 1 : -1, M(0.15), P.suit, P.suitDk, P.shoe, lt, 0.7);
};
const drawPbHands = (p: Pen, r: PbRig, lt: number) => {
  const [R, L] = r.arms;
  if (r.phone) {
    drawArm(p, R, PB_ARM, lt, { noHand: true }); drawArm(p, L, PB_ARM, lt, { noHand: true });
    drawPhone(p, r.phone.c, r.phone.k, r.phone.glow, r.phone.tilt);
    drawArm(p, R, PB_ARM, lt); drawArm(p, L, PB_ARM, lt);
    return;
  }
  if (r.key) drawKey(p, r.key.c, r.key.th, r.key.L, r.key.k, r.key.a, r.key.shine);
  if (r.mic) drawMic(p, r.mic.c, r.mic.a);
  drawArm(p, R, PB_ARM, lt); drawArm(p, L, PB_ARM, lt);
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, f = F(t), B = camOf(id, f, cam), C = B.C, pl = SHOTS[id - 1].place, lt = lightOf(cam);
  // ---- PITBULL ----
  const pbShown = pl === "isle" || pl === "miami" || pl === "hangar" || pl === "town" || (pl === "kodiak" && planeAt(t).door > 0.05);
  if (pbShown) {
    const r = pbRigAt(id, t, C), K = pbCard(id, t, C), KH = nearer(K, C, pbHandDz(id, t)), sq = r.sq;
    const kB = fkey({ B: r.B, F: r.F, lap: r.lap, legs: r.lap ? 0 : r.legs, sq, lt });
    const hb = PB_HR * 1.3;
    const bodyPts: P2[] = [[r.B.hc[0] - hb, r.B.hc[1] - hb], [r.B.hc[0] + hb, r.B.hc[1] + hb], [r.B.x0 - M(0.32), r.B.hip + M(0.15)], [r.B.x0 + M(0.32), r.B.sh]];
    if (!r.lap) bodyPts.push([300 - M(0.25), 975 + M(0.05)], [300 + M(0.25), 975]);
    windowed(out.places, B, `pbBody|${id}|${kB}`, K, bbOf(bodyPts, M(0.04)), (p) => squashed(p, sq, () => { if (!r.lap) drawPbLegs(p, r, lt); drawPbTorso(p, r.B, lt); drawPbHead(p, r.B, r.F, lt); }), { shadow: true, cap: 2048 });
    if (r.lap) {
      const KL = nearer(K, C, 0.32);
      windowed(out.places, B, `pbLap|${id}|${fkey({ l: r.legs, sq, lt })}`, KL, bbOf([[300 - M(0.3), r.legs.hip[0][1] - M(0.1)], [300 + M(0.3), 975 + M(0.06)]], M(0.03)), (p) => squashed(p, sq, () => drawPbLegs(p, r, lt)), { shadow: false, cap: 1600 });
    }
    const hp: P2[] = [...armBB(r.arms[0]), ...armBB(r.arms[1])];
    if (r.key) { const kr = r.key.L * 0.6; hp.push([r.key.c[0] - kr, r.key.c[1] - kr], [r.key.c[0] + kr, r.key.c[1] + kr]); }
    if (r.mic) hp.push([r.mic.c[0] - M(0.08), r.mic.c[1] - M(0.18)]);
    const kH = fkey({ a: r.arms, ph: r.phone, mic: r.mic, key: r.key, sq, lt });
    windowed(out.places, B, `pbHands|${id}|${kH}`, KH, bbOf(hp, M(0.05)), (p) => squashed(p, sq, () => drawPbHands(p, r, lt)), { shadow: false, cap: 2048 });
  }
  // ---- THE KEY in THE TOWN (its own card between them) ----
  if (pl === "town") {
    const k = townKey(t), Kc = keyCardOf(k.c, C), L = M(KEY_L);
    windowed(out.places, B, `pbKeyT|${fkey({ th: k.th, s: k.shine })}`, Kc, bbOf([[300 - L * 0.6, 975 - L * 0.6], [300 + L * 0.6, 975 + L * 0.6]], 4), (p) => drawKey(p, [300, 975], k.th, L, 1, 1, k.shine), { shadow: true, cap: 1280 });
  }
  // ---- THE WRITER ----
  if (pl === "den") {
    const r = wrRigAt(id, t), K = wrCard(C), KH = nearer(K, C, WR_HAND_DZ);
    const hb = M(0.205) * 1.5;
    windowed(out.places, B, `wrBody|${id}|${fkey({ hc: r.hc, tl: r.tilt, hs: r.hs, sh: r.sh, F: r.F, lt })}`, K, bbOf([[r.hc[0] - hb, r.hc[1] - hb * 1.1], [r.hc[0] + hb, r.hc[1] + hb], [300 - M(0.32), r.sh + M(0.56)]], M(0.03)), (p) => { drawWriterTorso(p, r.sh, lt); drawWriterHead(p, r.hc, r.tilt, r.hs, r.F, lt); }, { shadow: false, cap: 2048 });
    windowed(out.places, B, `wrHands|${id}|${fkey({ a: r.arms, lt })}`, KH, bbOf([...armBB(r.arms[0]), ...armBB(r.arms[1])], M(0.04)), (p) => { drawArm(p, r.arms[0], WR_ARM, lt); drawArm(p, r.arms[1], WR_ARM, lt); }, { shadow: false, cap: 2048 });
  }
  // ---- THE MAYOR ----
  if (pl === "town") {
    const r = myRigAt(t, C), K = myCard(C), KH = nearer(K, C, MY_HAND_DZ), hb = M(0.215) * 1.5;
    windowed(out.places, B, `myBody|${fkey({ hc: r.hc, tl: r.tilt, sh: r.sh, l: r.lid, s: r.smile, lt })}`, K, bbOf([[r.hc[0] - hb, r.hc[1] - hb * 1.2], [r.hc[0] + hb, r.hc[1] + hb], [300 - M(0.34), 975 + M(0.06)]], M(0.03)), (p) => { drawMayorBody(p, r.sh, r.hip, lt); drawMayorHead(p, r.hc, r.tilt, r.lookX, r.lid, r.smile, lt); }, { shadow: true, cap: 2048 });
    windowed(out.places, B, `myHands|${fkey({ a: r.arms, lt })}`, KH, bbOf([...armBB(r.arms[0]), ...armBB(r.arms[1])], M(0.04)), (p) => { drawArm(p, r.arms[0], MY_ARM, lt); drawArm(p, r.arms[1], MY_ARM, lt); }, { shadow: false, cap: 2048 });
  }
  // ---- THE BEAR + THE CROWD ----
  if (pl === "hangar") {
    const Bt = bearAt(t), a = anchorAt("bear", id), Pk = packageAt(t);
    if (Bt.pop > 0.02) {
      const s = Math.max(0.05, Bt.pop), wig = 0.06 * Bt.wiggle * (0.3 + 0.7 * cl01(Bt.jingle * 2)) + 0.05 * Bt.jingle * Math.sin(f * 1.3);
      windowed(out.places, B, `br|${fkey({ s, wig, h: Pk.bells > 0.3 ? 1 : 0, lt })}`, cardOf(a, s, C), bbOf([[300 - M(0.2), 975 - M(0.5)], [300 + M(0.2), 975 + M(0.02)]], 4), (p) => drawBear(p, wig, Pk.bells > 0.3 ? 1 : 0.3, lt), { shadow: false, cap: 1280 });
    }
    const Cw = crowdAt(t);
    // a chunky crowd that fits C9show WHOLE (every member's both palms in frame; the frame bottom crops their bodies): 3 + 2
    const SPOTS: [number, number][] = [[-0.55, -2.4], [0.0, -2.4], [0.55, -2.4], [-0.32, -1.2], [0.34, -1.2]];
    SPOTS.forEach(([x0, z], j) => {
      {
        const x = x0, rw = 0; void rw;
        const ph = Math.round(((Cw.bounce + hash2(j, 1) * 0.35) % 1) * 12) / 12, hop = 0.035 * Cw.cheer * Math.pow(Math.max(0, Math.cos(ph * Math.PI * 2)), 2);
        const Lk = crowdLook(j), up = 0.75 + 0.25 * Cw.cheer;
        windowed(out.places, B, `cr|${j}|${fkey({ u: up, ph, lt })}`, cardOf(Pl("hangar", x, hop, z), 1, C), bbOf([[300 - M(0.55), 975 - M(Lk.h + 0.35)], [300 + M(0.55), 975 - M(0.25)]], 4), (p) => drawCrowd(p, Lk, up, lt, ph), { shadow: false, cap: 800 });
      }
    });
  }
  return out;
};
