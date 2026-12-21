// OWNER: agent a. Light you can SEE (NOINK, soft, feathered: no hard shafts, no veil over a face): the sun's bloom (dims with sunCoverAt, flares back 186), the lab
// window's day / sunset / moon glow + floor pool (LAB_DAYS: it also turns the whole room light), the lamp dome, the cabinet screen, the moon night
// lamp, the dream moon + round fireflies, CONTACT SHADOWS under everything that stands or lands (they gather while a crate falls), and the crates'
// soft colour REFLECTIONS on the glossy dream floor.
import * as THREE from "three";
import { TONE, CHAR } from "../bridge/shade";
import { LookDef, LAB_DAYS, roomAt } from "./looks";
import { BLOCKS, BOARDS, blockAt, CABINET_C, SCREEN_C, SLEEP, LAB, LAB_WIN_C, cabinetAt, dimAt, wallOpenAt, meltAt, dreamAt, dreamO, sunCoverAt, poseAt, k1, hash2, cycSin, HOUSE_U, HOUSES_Z, V3 } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
import { DOME, NIGHT_LAMP } from "./sets_lab";
import { moonAt } from "./sets_dream";
import { sunId, sunNow } from "./sets_sky";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h);
const NF = 22, FF = ["#ffe6a0", "#9ff4ff", "#ffb8ec"];
/** the blocks that stand on a floor (row 0 of these boards) */
const FLOOR = BLOCKS.filter((b) => b.r === 0 && ["hook", "wall", "houses", "end"].includes(b.board));
export class LightFx {
  root = new THREE.Group(); private g: Glows; private sh: ShadePool[] = []; private rf: Pool[] = []; private who: ShadePool[] = []; private cab: ShadePool; private wp: Pool;
  constructor() {
    const o = V([0, 0, 0]), add = (a: V3, b: readonly number[]) => V([a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
    this.g = new Glows(this.root, [{ p: o.clone(), s: 1 }, { p: V([SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 0.02]), s: 1.25 }, { p: add(SLEEP, [NIGHT_LAMP[0], NIGHT_LAMP[1], NIGHT_LAMP[2] + 0.04]), s: 1.9 },
      { p: V([LAB_WIN_C[0], LAB_WIN_C[1], LAB_WIN_C[2] + 0.2]), s: 2.6 }, { p: add(LAB, [DOME[0], DOME[1] - 0.14, DOME[2] + 0.1]), s: 1.9 }, { p: o.clone(), s: 12 }, ...Array.from({ length: NF }, () => ({ p: o.clone(), s: 0.2 })), ...Array.from({ length: 6 }, () => ({ p: o.clone(), s: 1 }))], 0.3, true);
    for (const b of FLOOR) { this.sh.push(new ShadePool(this.root)); if (BOARDS[b.board].dream) this.rf.push(new Pool(this.root)); }
    this.who = [new ShadePool(this.root), new ShadePool(this.root)]; this.cab = new ShadePool(this.root); this.wp = new Pool(this.root);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const town = id === 1 || id === 2 || id === 6, S = sunNow(sunId(id, t), cam.position), flare = id === 2 ? k1(f, [[186, 0], [190, 1], [204, 0.25], [214, 0]]) : 0, dk = dreamAt(t), gs = this.g, O = wallOpenAt(t);
    // ---- the lab's day turns the whole room (after world set the look; the cast reads CHAR later this frame)
    const R = roomAt(f), D = LAB_DAYS[R.mode], lab = id === 3;
    if (lab) { TONE.uLitCol.value.set(...D.lit); TONE.uShadeCol.value.set(...D.shade); CHAR.uCharTint.value.set(...D.char); }
    // ---- glows
    gs.pos(0, S.p, S.r * (9 + 5 * flare)); gs.col(0, C("#ffb45a"), town ? (1 - meltAt(t)) * (1 - 0.8 * sunCoverAt(t)) * (0.42 + 0.35 * flare) : 0);
    gs.col(1, C("#8a7bff"), lab ? 0.3 * cabinetAt(t).glow : 0); gs.col(2, C("#ffcf80"), id === 4 ? (0.62 - 0.3 * dimAt(t)) * (1 - O.gone) * (1 - O.k) : 0);
    gs.col(3, C(D.win), lab ? 0.55 * D.winK : 0); gs.col(4, C("#ffc46a"), lab ? D.lampK : 0);
    const dO = dreamO(id), mo = moonAt(id); gs.pos(5, V([dO[0] + mo[0], dO[1] + mo[1] - 5 * (1 - dk), dO[2] + mo[2] + 0.5]), mo[3] * 2.6); gs.col(5, C("#a07cff"), 0.13 * dk);
    const du = id === 2 ? k1(f, [[219, 0], [238, 1]]) : 0; for (let i = 0; i < 6; i++) { gs.pos(6 + NF + i, V([((i >> 1) - 1) * HOUSE_U + (i % 2 ? 0.29 : -0.29) * HOUSE_U, 0.72 * HOUSE_U, HOUSES_Z + 0.46 * HOUSE_U]), 1.7); gs.col(6 + NF + i, C("#ffc050"), 0.5 * du); }
    for (let i = 0; i < NF; i++) { const a = hash2(i, 11), z = -3 - 7 * hash2(i, 13); gs.pos(6 + i, V([dO[0] + (a - 0.5) * (4 + Math.abs(z) * 0.9) + 0.18 * cycSin(f, 0.5, a), 0.35 + 3.4 * hash2(i, 12) + 0.14 * cycSin(f, 0.5, a * 3.7), dO[2] + z]), 0.16 + 0.14 * hash2(i, 14)); gs.col(6 + i, C(FF[i % 3]), dk * (0.8 + 0.4 * cycSin(f, 1, hash2(i, 15)))); }
    gs.commit(true);
    this.wp.set(V([LAB_WIN_C[0] + 0.25, 0.02, 0.35]), 1.5, 0.95, C(D.win), lab ? 0.42 * D.winK : 0);
    // ---- contact shadows + the glossy floor's colour reflections
    const shC = C(dk > 0.5 ? "#1a0a52" : town ? "#5a3a6a" : "#3a1440"); let ri = 0;
    const place = f >= 384 && f < 564 ? "sleep" : lab ? "lab" : "town";
    FLOOR.forEach((b, i) => {
      const q = BOARDS[b.board], inP = (b.board === "wall") === (place === "sleep") && place !== "lab", B = blockAt(b, f), on = inP && B.on, w = b.n * q.u, up = B.p[1] - q.o[1];
      const k = on ? Math.max(0, 1 - Math.max(0, up) / (q.u * 3.2)) * Math.min(1, B.k) * (b.board === "houses" ? 1 - Math.min(1, meltAt(t) * 3) : 1) : 0;
      this.sh[i].set(V([B.p[0], 0.012, B.p[2] + q.u * 0.12]), w * 0.62, q.u * 0.95, shC, 0.62 * k * k);
      if (q.dream) this.rf[ri++].set(V([B.p[0], 0.016, B.p[2] + q.u * 1.55]), w * 0.62, q.u * 1.35, C(b.col), 0.62 * k * dk * (1 + 1.2 * B.glow));
    });
    (["bean", "pal"] as const).forEach((n, i) => { const o = poseAt(n, t), up = o.p[1] + o.hop, k = o.on ? Math.max(0, 1 - up / 0.9) : 0, far = 1 + 0.5 * Math.min(1, up); this.who[i].set(V([o.p[0] + 0.02, 0.014, o.p[2] + 0.03]), 0.4 * far, 0.23 * far, shC, 0.66 * k); });
    this.cab.set(V([CABINET_C[0], 0.012, CABINET_C[2] + 0.15]), 0.8, 0.62, shC, lab ? 0.6 : 0);
  }
}
