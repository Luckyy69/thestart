// OWNER: agent b (interior / props + overlays). The THINGS along "Tripback"'s country road, pure functions of (id, t). The spec (lead):
//   THE ROAD (every shot, world = local to FARM; loop-safe):
//     ROUND TREES: fat round leaf balls on short chunky trunks (no thin sticks), in loose clumps along the hills + a few near the verges (>= 0.6 m
//       outside the verge: story roadDist(x, z) >= ROAD_W / 2 + 1.3), denser toward HOME.
//     ROUND HAY BALES: fat round rolls lying in the cut fields (spiral end faces), some stacked in twos.
//     THE ARROW ROCK (story rockPt(), ROCK_R): a round grey boulder in the centre of the shot-2 turnaround, a fat white curved ARROW painted round
//       its top (an arrow shape only: no words); the car loops round it 98-112.
//     THE MAILBOX (story MAILBOX_P: the box centre; beside HOME's driveway entrance): a ROUND blue drum box (domed top, round door) sitting on a
//       FAT squat round barrel base (never a thin post or stick); a round red FLAG on its side: it BOINGS (story mailboxAt.boing: a damped
//       springy wobble about its base ON "home" 508 as the car swings past) and the FLAG pops UP ON 508 (mailboxAt.flag; folds down 700-712).
//     bushes + round flower clumps (lavender + poppies) along the verges.
// Rules: nothing pops on one frame; NO words anywhere (no signs, no letters on the mailbox); NOTHING ON POLES; nothing in the watermark corner;
// nothing tube-, hose-, stick-, straw- or pipe-shaped near the characters; no brands; nothing on the road itself (the car's path: roadDist <
// ROAD_W / 2 + 0.6), the turnarounds or the driveway loop.
// BUILT (agent b):
//   - TREES: ~70 loose clumps (denser toward HOME) + lone trees along the road (a rhythm for the riding shots); each = a short FAT tapered
//     trunk + 4 overlapping round leaf balls (two greens) + a light top ball, standing on sets_road hillH.
//   - HAY BALES: fat round rolls with rounded rims (lathe) lying on their side, a raised spiral (3 rings + a hub) on both end faces; pairs, a
//     few 2 + 1 stacks and strays, in the fields.
//   - VERGE DRESSING: round bushes (3 balls) + round flower clumps (a low green dome studded with lavender / poppy / white round blooms) along
//     both verges, 2.7-4.6 m from the road centre (the car's swept band ends at 1.65 m).
//   - THE ARROW ROCK: a lumpy round grey boulder (+ two round pebbles), a fat white curved U-TURN ARROW (a flat torus arc + a rounded flat
//     arrowhead) painted over its dome. CONTRACT NOTE: the car's rock U-turn circles roadPt(ROCK_S) at radius LANE = 0.9, so a rock ON
//     rockPt() would sit inside the car's body (0.14 m clearance). The rock is drawn at rockPt() + ROCK_FWD x forward (the smallest offset
//     with >= 0.35 m clear of the car's swept footprint 60-155, computed here; it returns to the centre by itself if the lead widens the turn
//     radius). The car then swings round in FRONT of it, the arrow pointing the turn.
//   - THE MAILBOX: a fat barrel base (bulging lathe + two cream hoops), a round blue drum box lying along x (a rounded back dome, a round door
//     with a rim + a round knob facing the road), a round red flag disc on a short fat rounded arm on its -z side (down = lying back along the
//     box; up ON 508), a round shrub at its foot. It boings about its base (mailboxAt.boing) with the box lagging on a spring.
//   - KEEP-OUTS (computed once from the story cameras + the car): every tree / bale / bush that would come within 2 m of any camera, sit
//     between a camera and the car / a face, block THE SUN DISC (shots 1, 3, 5) or reach the watermark corner (sets inWatermark) is dropped.
//     The road band, both turnarounds, the driveway, HOME, the mailbox and the windmill hill are kept clear.
import * as THREE from "three";
import {
  SHOTS, TB_PAL, MAILBOX_P, ROCK_R, ROAD_W, TURN_R, HOME_C, HOME_R, DRIVE_C, DRIVE_R, UTURN_S, ROCK_S, WINDMILL_C, CAR_L, CAR_W, FPS, TOTAL,
  rockPt, roadPt, roadYaw, roadDist, fwdOf, rightOf, carAt, carW, camBase, shotAt, headRestPt, sunDiscPt, mailboxAt, V3,
} from "./story";
import { hillH } from "./sets_road";
import { inWatermark } from "./sets";
import { Batch, sph, cylY, T, lathe, ringY, ringZ, extrude, hsh, TAU } from "./props_kit";

const P = TB_PAL;
const ROCK_COL = "#9a8e8c", BARREL = "#b07a4e", BARREL_DK = "#8a5a3a";
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** distance from point c to the segment a-b */
const segD = (c: V3, a: V3, b: V3) => {
  const ab = sub(b, a), ac = sub(c, a), L = dot(ab, ab), u = L > 0 ? Math.max(0, Math.min(1, dot(ac, ab) / L)) : 0;
  return Math.hypot(ac[0] - ab[0] * u, ac[1] - ab[1] * u, ac[2] - ab[2] * u);
};
/** distance from point c to the ray o + u d (u >= 0, d unit) */
const rayD = (c: V3, o: V3, d: V3) => { const oc = sub(c, o), u = Math.max(0, dot(oc, d)); return Math.hypot(oc[0] - d[0] * u, oc[1] - d[1] * u, oc[2] - d[2] * u); };

// ---------------- keep-outs (computed once) ----------------
type Smp = { cam: V3; tg: V3[]; sun: V3 | null };
let SMP: Smp[] | null = null;
/** one sample per frame: the camera + the points it must see (the car body, both heads) + the sun ray (shots 1, 3, 5) */
const samples = () => {
  if (SMP) return SMP;
  const s = sunDiscPt(), out: Smp[] = [];
  for (let f = 0; f < TOTAL; f++) {
    const id = shotAt(f).id, c = camBase(id, f), t = f / FPS;
    const d = sub(s, c.pos), n = Math.hypot(d[0], d[1], d[2]);
    out.push({ cam: c.pos, tg: [carW(t, [0, 0.45, 0.9]), carW(t, [0, 0.45, -0.9]), headRestPt("bean", t), headRestPt("pal", t)], sun: id === 2 || id === 4 ? null : [d[0] / n, d[1] / n, d[2] / n] });
  }
  SMP = out;
  return out;
};
/** may a round thing (centre c, radius r) stand here without crowding a camera, hiding the car / a face / the sun or entering the watermark? */
const clearOfCams = (c: V3, r: number) => {
  for (const S of samples()) {
    const dc = Math.hypot(c[0] - S.cam[0], c[1] - S.cam[1], c[2] - S.cam[2]);
    if (dc < r + 2.0) return false;
    if (S.sun && rayD(c, S.cam, S.sun) < r + 0.4) return false;
    if (dc > 140) continue;
    for (const g of S.tg) if (segD(c, S.cam, g) < r + 0.35) return false;
  }
  return !inWatermark(new THREE.Vector3(c[0], c[1], c[2]), r);
};
const UT = roadPt(UTURN_S), RK = roadPt(ROCK_S);
/** the static keep-outs: the road band, the turnarounds, HOME + its driveway, the mailbox, the windmill hill */
const freeGround = (x: number, z: number, r: number, roadM = 1.2) => {
  if (roadDist(x, z) < ROAD_W / 2 + roadM + r) return false;
  if (Math.hypot(x - RK[0], z - RK[2]) < TURN_R + 1.5 + r || Math.hypot(x - UT[0], z - UT[2]) < TURN_R + 1.5 + r) return false;
  if (Math.hypot(x - HOME_C[0], z - HOME_C[2]) < HOME_R + 3 + r || Math.hypot(x - DRIVE_C[0], z - DRIVE_C[2]) < DRIVE_R + 2 + r) return false;
  if (Math.hypot(x - MAILBOX_P[0], z - MAILBOX_P[2]) < 1.6 + r) return false;
  if (Math.hypot(x - WINDMILL_C[0], z - WINDMILL_C[2]) < 9 + r) return false;
  return true;
};

/** the car's swept footprint clearance from a ground point (m; 0 = touching) over frames [a, b) */
const carClear = (p: V3, a: number, b: number) => {
  let m = 1e9;
  for (let f = a; f < b; f += 0.5) {
    const c = carAt(f / FPS), r = rightOf(c.yaw), fw = fwdOf(c.yaw), dx = p[0] - c.p[0], dz = p[2] - c.p[2];
    const ex = Math.max(0, Math.abs(dx * r[0] + dz * r[2]) - CAR_W / 2), ez = Math.max(0, Math.abs(dx * fw[0] + dz * fw[2]) - CAR_L / 2);
    m = Math.min(m, Math.hypot(ex, ez));
  }
  return m;
};
/** THE ARROW ROCK's offset forward of rockPt() (m): 0 when the car's loop clears a centred rock, else the smallest clear offset */
export const ROCK_FWD = (() => {
  const c = rockPt(), fw = fwdOf(roadYaw(ROCK_S));
  for (let o = 0; o <= TURN_R; o += 0.1) if (carClear([c[0] + fw[0] * o, 0, c[2] + fw[2] * o], 60, 155) >= ROCK_R + 0.35) return o;
  return TURN_R - ROCK_R;
})();
/** THE ARROW ROCK's drawn centre (world, ground) */
export const rockDrawn = (): V3 => { const c = rockPt(), fw = fwdOf(roadYaw(ROCK_S)); return [c[0] + fw[0] * ROCK_FWD, 0, c[2] + fw[2] * ROCK_FWD]; };

// ---------------- builders ----------------
/** a round tree at ground (x, z), size s (canopy ball radius ~1.05 s) */
const tree = (B: Batch, x: number, z: number, s: number, i: number) => {
  const y = hillH(x, z) - 0.15, ry = hsh(i, 9) * TAU;
  B.add(cylY(0.2 * s + 0.06, 1.25 * s, x, y + 0.62 * s, z, 12, 0.13 * s + 0.05), P.trunk, "matte");
  const g1 = i % 2 ? P.treeA : P.treeB, g2 = i % 2 ? P.treeB : P.treeA;
  const cy = y + 2.0 * s;
  B.add(sph(1.05 * s, x, cy, z, 1, 0.92, 1, 18), g1, "soft");
  for (let k = 0; k < 3; k++) {
    const a = ry + (k * TAU) / 3, rr = (0.62 + 0.14 * hsh(i, k)) * s;
    B.add(sph(rr, x + Math.cos(a) * 0.72 * s, cy - 0.12 * s + 0.2 * s * hsh(i, k + 4), z + Math.sin(a) * 0.72 * s, 1, 0.95, 1, 14), k === 1 ? g2 : g1, "soft");
  }
  B.add(sph(0.58 * s, x + 0.12 * s, cy + 0.62 * s, z - 0.1 * s, 1, 0.9, 1, 14), P.treeA, "soft");
};
/** a round hay bale (radius r, width w) lying on its side at ground (x, z), its axis turned ry; lift = extra height (stacked) */
const bale = (B: Batch, x: number, z: number, r: number, w: number, ry: number, lift = 0) => {
  const y = hillH(x, z) + r * 0.96 + lift, e = r * 0.16;
  const prof: [number, number][] = [[0, -w / 2], [r - e, -w / 2], [r - e * 0.3, -w / 2 + e * 0.3], [r, -w / 2 + e], [r, w / 2 - e], [r - e * 0.3, w / 2 - e * 0.3], [r - e, w / 2], [0, w / 2]];
  B.add(T(lathe(prof, 28), x, y, z, 0, ry, Math.PI / 2), P.hay, "matte");
  // the spiral end faces: 3 raised rings + a hub on both ends
  const ax: V3 = [Math.cos(ry), 0, -Math.sin(ry)];
  for (const sd of [-1, 1]) {
    const ex = x + ax[0] * sd * (w / 2 + 0.005), ez = z + ax[2] * sd * (w / 2 + 0.005);
    for (const k of [0.78, 0.53, 0.29]) B.add(T(new THREE.TorusGeometry(r * k, r * 0.045, 6, 28), ex, y, ez, 0, ry + Math.PI / 2, 0), P.hayDk, "matte");
    B.add(T(sph(r * 0.1, 0, 0, 0, 0.5, 1, 1, 10), ex, y, ez, 0, ry, 0), P.hayDk, "matte");
  }
};
/** a round bush (3 balls) at ground (x, z), size s */
const bush = (B: Batch, x: number, z: number, s: number, i: number) => {
  const y = hillH(x, z), a = hsh(i, 21) * TAU;
  B.add(sph(0.42 * s, x, y + 0.26 * s, z, 1, 0.85, 1, 14), i % 2 ? P.treeB : P.grassDk, "soft");
  B.add(sph(0.32 * s, x + Math.cos(a) * 0.38 * s, y + 0.2 * s, z + Math.sin(a) * 0.38 * s, 1, 0.85, 1, 12), P.treeA, "soft");
  B.add(sph(0.28 * s, x - Math.cos(a) * 0.36 * s, y + 0.18 * s, z - Math.sin(a) * 0.36 * s, 1, 0.85, 1, 12), P.treeA, "soft");
};
const BLOOM = [P.lavender, P.flag, "#ffffff", P.lavenderDk, P.sunflower];
/** a round flower clump: a low green dome studded with round blooms */
const clump = (B: Batch, x: number, z: number, s: number, i: number) => {
  const y = hillH(x, z);
  B.add(sph(0.38 * s, x, y + 0.08 * s, z, 1.25, 0.6, 1.25, 14), P.grassDk, "soft");
  const col = BLOOM[Math.floor(hsh(i, 31) * BLOOM.length)];
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * TAU + hsh(i, k + 40), rr = (k ? 0.3 : 0) * s;
    B.add(sph(0.085 * s, x + Math.cos(a) * rr, y + 0.27 * s - (k ? 0.04 * s : 0), z + Math.sin(a) * rr, 1, 0.8, 1, 8), k % 3 === 2 ? "#ffffff" : col, "paint");
  }
};

export class Props {
  root = new THREE.Group();
  private road = new THREE.Group();
  private mail = new THREE.Group(); private box = new THREE.Group(); private flag = new THREE.Group();
  constructor() {
    this.root.add(this.road);
    const B = new Batch(0.25);
    // ---- TREES: loose clumps (denser toward HOME) ----
    for (let c = 0; c < 70; c++) {
      const near = c < 16;
      const cx = near ? (hsh(c, 1) - 0.5) * 70 : (hsh(c, 1) - 0.5) * 170, cz = near ? 30 - hsh(c, 2) * 80 : 40 - hsh(c, 2) * 370;
      const m = 2 + Math.floor(hsh(c, 3) * 5);
      for (let j = 0; j < m; j++) {
        const i = c * 10 + j, a = hsh(i, 5) * TAU, d = j ? 2.6 + hsh(i, 6) * 4.5 : 0;
        const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, s = 0.85 + hsh(i, 7) * 0.75, r = 1.9 * s;
        if (!freeGround(x, z, r * 0.6, 1.3)) continue;
        if (!clearOfCams([x, hillH(x, z) + 2.0 * s, z], r)) continue;
        tree(B, x, z, s, i);
      }
    }
    // ---- lone trees beside the road (a rhythm for the riding shots) ----
    for (let i = 0; i < 90; i++) {
      const sR = 4 + i * 4.3 + hsh(i, 11) * 2, p = roadPt(sR), rt = rightOf(roadYaw(sR)), sd = hsh(i, 12) < 0.5 ? -1 : 1, off = 6.5 + hsh(i, 13) * 6;
      if (hsh(i, 14) < 0.45) continue;
      const x = p[0] + rt[0] * sd * off, z = p[2] + rt[2] * sd * off, s = 0.8 + hsh(i, 15) * 0.5, r = 1.9 * s;
      if (!freeGround(x, z, r * 0.6, 1.3)) continue;
      if (!clearOfCams([x, hillH(x, z) + 2.0 * s, z], r)) continue;
      tree(B, x, z, s, 1000 + i);
    }
    // ---- HAY BALES: pairs + a few 2 + 1 stacks + strays in the cut fields ----
    for (let c = 0; c < 26; c++) {
      const cx = (hsh(c, 51) - 0.5) * 150, cz = 30 - hsh(c, 52) * 340, ry = hsh(c, 53) * TAU, r = 0.62, w = 1.15;
      if (!freeGround(cx, cz, 3, 2.5) || !clearOfCams([cx, hillH(cx, cz) + 0.8, cz], 2.6)) continue;
      const ax: V3 = [Math.cos(ry), 0, -Math.sin(ry)], pr: V3 = [Math.sin(ry), 0, Math.cos(ry)];
      bale(B, cx - pr[0] * 0.66, cz - pr[2] * 0.66, r, w, ry);
      bale(B, cx + pr[0] * 0.66, cz + pr[2] * 0.66, r, w, ry);
      if (c % 4 === 0) bale(B, cx, cz, r, w, ry, r * 1.0);
      else if (c % 3 === 0) bale(B, cx + ax[0] * 2.2 + pr[0] * 1.6, cz + ax[2] * 2.2 + pr[2] * 1.6, r, w, ry + 0.6);
    }
    // ---- VERGE DRESSING: round bushes + flower clumps along both verges ----
    for (let i = 0; i < 260; i++) {
      const sR = 1 + i * 1.55 + hsh(i, 61) * 1.2, p = roadPt(sR), rt = rightOf(roadYaw(sR)), sd = i % 2 ? 1 : -1, off = 2.7 + hsh(i, 62) * 1.9;
      if (hsh(i, 63) < 0.3) continue;
      const x = p[0] + rt[0] * sd * off, z = p[2] + rt[2] * sd * off, isB = hsh(i, 64) < 0.35, s = isB ? 0.9 + hsh(i, 65) * 0.6 : 0.8 + hsh(i, 65) * 0.5;
      const r = isB ? 0.75 * s : 0.5 * s;
      if (roadDist(x, z) < ROAD_W / 2 + 0.75 + r * 0.5) continue;
      if (!freeGround(x, z, 0, -10) || Math.hypot(x - RK[0], z - RK[2]) < TURN_R + 0.6 || Math.hypot(x - UT[0], z - UT[2]) < TURN_R + 0.6) continue;
      if (!clearOfCams([x, hillH(x, z) + r * 0.5, z], r)) continue;
      if (isB) bush(B, x, z, s, i); else clump(B, x, z, s, i);
    }
    // ---- THE ARROW ROCK (+ two pebbles) with its painted white U-turn arrow ----
    {
      const c = rockDrawn(), R = ROCK_R, cy = R * 0.5, sy = 0.78, yaw = roadYaw(ROCK_S);
      const rock = sph(R, 0, 0, 0, 1, sy, 0.94, 26);
      const pa = rock.getAttribute("position") as THREE.BufferAttribute;
      for (let k = 0; k < pa.count; k++) {
        const x = pa.getX(k), y = pa.getY(k), z = pa.getZ(k), w = 1 + 0.05 * Math.sin(x * 5.1 + z * 3.3) + 0.04 * Math.cos(y * 6.2 - x * 2.7);
        pa.setXYZ(k, x * w, y * w, z * w);
      }
      rock.computeVertexNormals();
      rock.rotateY(yaw); rock.translate(c[0], cy, c[2]);
      // a mid warm grey (the white arrow must read on it from the high wide)
      B.add(rock, ROCK_COL, "matte");
      const rt = rightOf(yaw), fw = fwdOf(yaw);
      B.add(sph(0.22, c[0] + rt[0] * 0.95 + fw[0] * 0.3, 0.08, c[2] + rt[2] * 0.95 + fw[2] * 0.3, 1, 0.6, 1, 12), P.rockDk, "matte");
      B.add(sph(0.15, c[0] - rt[0] * 0.9 + fw[0] * 0.45, 0.05, c[2] - rt[2] * 0.9 + fw[2] * 0.45, 1, 0.6, 1, 10), P.rock, "matte");
      // the arrow: a flat torus arc (~245 deg) hugging the dome + a rounded flat arrowhead at its end, a hair proud of the surface
      const ar = R * 0.5, top = cy + R * sy * Math.sqrt(1 - (ar / R) ** 2) * 1.1 + 0.035, arc = TAU * 0.68, spin = yaw + 0.9;
      const ring = new THREE.TorusGeometry(ar, 0.095, 8, 40, arc);
      ring.scale(1, 1, 0.45); ring.rotateX(-Math.PI / 2); ring.rotateY(spin); ring.translate(c[0], top, c[2]);
      B.add(ring, P.arrowPaint, "paint");
      const head = new THREE.Shape();
      head.moveTo(-0.17, 0); head.quadraticCurveTo(-0.2, 0.03, -0.15, 0.06); head.lineTo(-0.02, 0.24); head.quadraticCurveTo(0, 0.27, 0.02, 0.24);
      head.lineTo(0.15, 0.06); head.quadraticCurveTo(0.2, 0.03, 0.17, 0); head.closePath();
      const hg = extrude(head, 0.03, 0.01, 2), px = Math.cos(arc) * ar, pz = -Math.sin(arc) * ar;
      hg.rotateX(-Math.PI / 2); hg.rotateY(arc); hg.translate(px, 0, pz); hg.rotateY(spin); hg.translate(c[0], top + 0.01, c[2]);
      B.add(hg, P.arrowPaint, "paint");
    }
    B.build(this.road);
    // ---- THE MAILBOX (pivots at its base for the boing) ----
    this.mail.position.set(MAILBOX_P[0], hillH(MAILBOX_P[0], MAILBOX_P[2]), MAILBOX_P[2]);
    this.road.add(this.mail);
    const by = MAILBOX_P[1] - this.mail.position.y, top = by - 0.26;
    const M = new Batch(0.25);
    // a fat squat WOODEN barrel (warm brown + two darker hoops: reads apart from the blue box)
    // (QA B9) a FAT round barrel: wider than the box drum is long (never a stump or a post)
    M.add(lathe([[0, 0], [0.34, 0], [0.4, top * 0.25], [0.42, top * 0.5], [0.4, top * 0.75], [0.34, top], [0, top]], 32), BARREL, "matte");
    M.add(ringY(0.4, 0.03, 0, top * 0.22, 0, 32, 8), BARREL_DK, "paint");
    M.add(ringY(0.4, 0.03, 0, top * 0.78, 0, 32, 8), BARREL_DK, "paint");
    M.add(sph(0.3, -0.34, 0.18, -0.4, 1, 0.8, 1, 14), P.treeB, "soft");
    M.add(sph(0.22, 0.26, 0.14, -0.44, 1, 0.8, 1, 12), P.treeA, "soft");
    M.build(this.mail);
    // the box on a spring at the barrel's top: a drum lying along x (the road side +x), a rounded back dome, a round door facing the road
    this.box.position.set(0, top, 0); this.mail.add(this.box);
    const X = new Batch(0.25), br = 0.24, bl = 0.46, cyb = by - top;
    X.add(T(new THREE.CylinderGeometry(br, br, bl, 32), 0, cyb, 0, 0, 0, Math.PI / 2), P.mailbox, "gloss");
    X.add(sph(br, -bl / 2, cyb, 0, 0.45, 1, 1, 24), P.mailbox, "gloss");
    // the round door: a soft domed blue lid with a cream rim + a round cream knob near its top
    X.add(sph(br * 0.99, bl / 2, cyb, 0, 0.22, 1, 1, 28), P.mailbox, "gloss");
    X.add(T(ringZ(br * 0.97, 0.026, 0, 0, 0, 36, 8), bl / 2, cyb, 0, 0, Math.PI / 2, 0), P.trim, "paint");
    X.add(sph(0.05, bl / 2 + br * 0.2, cyb + br * 0.55, 0, 1, 1, 1, 10), P.trim, "paint");
    X.add(cylY(0.11, 0.07, 0, 0.03, 0, 20), P.mailboxDk, "paint");
    X.build(this.box);
    // THE FLAG: a short fat rounded arm + a round red disc, pivoting on the box's -z side (down = lying back along the box)
    this.flag.position.set(-0.04, cyb, -br - 0.03); this.box.add(this.flag);
    const F = new Batch(0.25);
    // (QA B9) a SHORT FAT rounded arm (no thin stalk) + a big round disc
    F.add(T(new THREE.CapsuleGeometry(0.06, 0.1, 4, 12), 0, 0.09, 0), P.flag, "paint");
    F.add(T(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 24), 0, 0.26, 0, Math.PI / 2, 0, 0), P.flag, "paint");
    F.add(sph(0.045, 0, 0, 0, 1, 1, 0.8, 10), P.mailboxDk, "paint");
    F.build(this.flag);
  }
  update(id: number, t: number, _f: number, _cam?: THREE.Camera) {
    this.road.visible = SHOTS[id - 1].place === "farm";
    const m = mailboxAt(t), a = Math.abs(m.boing);
    // the boing: the whole mailbox rocks about its base, the box lags on its spring (+ a little squash)
    this.mail.rotation.z = m.boing;
    this.box.rotation.z = m.boing * 0.6;
    this.box.scale.set(1 + 0.06 * a, 1 - 0.08 * a, 1 + 0.06 * a);
    // the flag: down = lying back along the box (-x), up = straight up
    this.flag.rotation.z = (Math.PI / 2) * (1 - m.flag);
  }
}
