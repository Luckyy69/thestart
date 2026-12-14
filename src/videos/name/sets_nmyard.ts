// OWNER: agent a (sets). THE PARTY (local to YARD; shots 1, 3, 5: look "golden" throughout = THE LOOP). A full, CLOSED cartoon BACKYARD at
// golden hour, lit by the WORLD rig (bridge two-tone + the world sun's shadow map: the cast, the props + the set agree; the low sun at
// YARD_SUN 268 / 5 sits right over the back fence = a BACKLIGHT: long shadows run toward the lens, the fronts are in blue shade):
//   THE LAWN: a soft mown lawn (grassHD + vertex-colour MOWN STRIPES running away from the lens, darker near the fence + the house: baked
//     AO), daisies + a few clover tufts kept off every contract spot.
//   THE BACK FENCE at FENCE_Z: honey vertical boards (1.45 m: LOW, so the sun disc sits whole in open sky over it), posts with caps, a
//     FLOWER BED at its foot in the middle (tulips + daisies: low), clipped HEDGES in front of it at the SIDES only (never on the sun line).
//   BEYOND: a soft meadow running to a LOW far tree belt + a hazy lavender ridge (all < 1.6 deg high on the sun line: the disc is never
//     clipped), the neighbours' two LOW cottages with terracotta roofs at the sides, round trees behind the fence corners (tall ones only
//     outside the hook frame: nothing tall under the hook band in C1hook), two thin gold clouds low near the horizon (never in the hook band,
//     never in the watermark corner).
//   THE HOUSE (screen-left, HOUSE_X): cream weatherboards, a warm glass PATIO DOOR + two windows with warm interiors (no words), white trim,
//     an eave + gutter + terracotta roof; a terracotta PATIO with flags + pots of flowers.
//   THE STRING-LIGHT POLES (STRING_POSTS): wooden poles on round footings with ball caps; THE WIRES (YARD_WIRES: a soft sag, zig-zag at the
//     back of the garden; body hangs the bulbs on them, lightfx glows them) as thin dark cords.
//   CLOSED: a side fence + shrubs on the right, a hedge row behind the lens.
// Keep clear: BEAN + SAM (0.75 m), the grill (0.5 m), the picnic table (1.3 m), the guests (0.45 m). The watermark corner (inWatermark: every
// party camera, glides included) gets no dressing. Nothing moves (THE LOOP is trivially seamless).
import * as THREE from "three";
import { YARD } from "./story";
import { YARDD, inWatermark } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { grassHD, cloudHD, CLOUD_GOLD, rng } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_nmkit";
import * as T from "./sets_nmtex";

const D = YARDD, FZ = D.fenceZ, HX = D.houseX, SX = 6.5, FH = 1.45;
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => new THREE.Vector3(YARD[0] + x, YARD[1] + y, YARD[2] + z);
const WM = (x: number, y: number, z: number, r: number) => inWatermark(WP(x, y, z), r);
/** the hook camera's eye (first pass C1hook) + the sun's horizontal bearing: the sun-line test for far dressing */
const EYE = new THREE.Vector3(-0.3, 1.2, 2.9), SB = THREE.MathUtils.degToRad(D.sunBearing), SUN_EL = 5;
const SDX = Math.cos(SB), SDZ = Math.sin(SB);
/** true when a thing at (x, z) with top y would poke into the sun disc (bearing within ~4.5 deg, top above ~1.8 deg) */
const onSunLine = (x: number, z: number, top: number, rad = 0) => {
  const dx = x - EYE.x, dz = z - EYE.z, d = Math.hypot(dx, dz);
  if (dx * SDX + dz * SDZ <= 0) return false;
  const lat = Math.abs(dx * SDZ - dz * SDX) - rad, a = Math.atan2(Math.max(0, lat), d) * 57.3;
  return a < 4.6 && Math.atan2(top - EYE.y, d) * 57.3 > SUN_EL - 3.4;
};
/** the YARD keep-out spots: [x, z, radius] */
const KEEP: [number, number, number][] = [
  [D.bean[0], D.bean[2], 0.75], [D.sam[0], D.sam[2], 0.75], [(D.bean[0] + D.sam[0]) / 2, 0.3, 0.7], [D.grill[0], D.grill[2], 0.8], [D.picnic[0], D.picnic[2], 1.5],
  ...D.guests.map((g) => [g[0], g[2], 0.6] as [number, number, number]), ...D.stringPosts.map((p) => [p[0], p[2], 0.25] as [number, number, number]),
];
const clear = (x: number, z: number, r = 0) => KEEP.every(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) > kr + r);

/** THE STRING-LIGHT WIRES (local to YARD): polylines (12 samples each) with a soft sag; body hangs the bulbs on them, lightfx glows them */
export const YARD_WIRES: [number, number, number][][] = (() => {
  const P = D.stringPosts, H = D.stringH, pairs: [number, number][] = [[0, 1], [0, 3], [2, 1], [2, 3]];
  return pairs.map(([a, b]) => Array.from({ length: 12 }, (_, i) => {
    const u = i / 11, A = P[a], B = P[b];
    return [A[0] + (B[0] - A[0]) * u, H - 0.35 * Math.sin(Math.PI * u), A[2] + (B[2] - A[2]) * u] as [number, number, number];
  }));
})();

export class PartyYard {
  root = new THREE.Group();
  constructor() {
    const G = new THREE.Group(); G.position.set(...YARD); this.root.add(G);
    const B = new Bat(), veg = new Batch(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Zn = V(0, 0, -1);
    const r = rng(4242);
    const mPaint = hm("nmyPaint", { vertexColors: true }), mWood = hm("nmyWood", { vertexColors: true }), mGloss = hp("nmyGloss", { vertexColors: true, shininess: 60 });
    // ================================================== THE LAWN (mown stripes + baked AO near the fence + the house)
    {
      const stripe = (x: number) => { const s = Math.sin((x + 0.3) * Math.PI / 1.15); return 0.5 + 0.5 * Math.tanh(s * 3); };
      const col = (p: THREE.Vector3) => {
        const k = 0.9 + 0.12 * stripe(p.x);
        let ao = 1 - 0.32 * Math.exp(-(p.z - FZ) / 0.9) - 0.28 * Math.exp(-(p.x - HX) / 1.0) - 0.2 * Math.exp(-(SX - p.x) / 0.9);
        ao = Math.max(0.45, ao);
        return C("#ffffff").multiplyScalar(k * ao).lerp(C("#7a86d8"), (1 - ao) * 0.35);
      };
      B.add(surf(V(0, 0, 0), X, Zn, HX, SX, -9, -FZ, [], 0.22, col), hm("nmyLawn", { map: rep2(grassHD(), 0.25, 0.25), vertexColors: true }));
    }
    // the meadow beyond the fence (to the far ridge) + behind the side fence + the house: one big ground plane, hazy toward the horizon
    {
      const g = new THREE.PlaneGeometry(700, 700, 70, 70).rotateX(-Math.PI / 2).translate(0, -0.03, -340);
      const p = g.getAttribute("position") as THREE.BufferAttribute, cl: number[] = [];
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), far = Math.min(1, Math.max(0, (-z - 12) / 160));
        const c = C("#8ac04e").lerp(C("#c8c070"), far * 0.7).lerp(C("#e8b890"), far * far * 0.6);
        cl.push(c.r, c.g, c.b);
      }
      g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("nmyMeadow", { map: rep2(grassHD(), 70, 70), vertexColors: true })); m.receiveShadow = true; m.frustumCulled = false; G.add(m);
    }
    // ================================================== THE BACK FENCE (honey boards, posts + caps) + THE SIDE FENCE (right)
    {
      const mF = hm("nmyFence", { map: rep2(T.fenceTex(), 1, 1), vertexColors: true });
      B.box(mF, HX, 0, FZ - 0.03, SX, FH, FZ + 0.03, "#ffffff");
      // a scalloped top edge: a rounded cap rail + posts every 2.2 m
      B.box(mWood, HX, FH - 0.04, FZ - 0.05, SX, FH + 0.02, FZ + 0.06, "#c8884a");
      for (let x = HX + 0.4; x < SX; x += 2.2) {
        B.box(mWood, x - 0.06, 0, FZ + 0.03, x + 0.06, FH + 0.1, FZ + 0.12, "#b8783e");
        B.sph(mWood, TRS(x, FH + 0.14, FZ + 0.075, 0, 0, 0, [0.075, 0.06, 0.075]), 12, "#c8884a");
      }
      B.box(mF, SX - 0.03, 0, FZ, SX + 0.03, FH, 9, "#ffffff", undefined);
      B.box(mWood, SX - 0.05, FH - 0.04, FZ, SX + 0.06, FH + 0.02, 9, "#c8884a");
      for (let z = FZ + 2.2; z < 9; z += 2.2) { B.box(mWood, SX - 0.12, 0, z - 0.06, SX - 0.03, FH + 0.1, z + 0.06, "#b8783e"); B.sph(mWood, TRS(SX - 0.075, FH + 0.14, z, 0, 0, 0, [0.075, 0.06, 0.075]), 12, "#c8884a"); }
    }
    // ================================================== THE FLOWER BED (middle of the back fence) + HEDGES at the sides + shrubs
    {
      const bx0 = -2.3, bx1 = 1.2, bz = FZ + 0.45;
      B.box(mPaint, bx0, -0.02, FZ + 0.05, bx1, 0.05, FZ + 0.85, "#7a4a32");
      for (let x = bx0 - 0.05; x < bx1 + 0.05; x += 0.35) B.box(mPaint, x, 0, FZ + 0.84, x + 0.33, 0.1, FZ + 0.9, "#c8b49a");
      const tul = ["#ff4a5a", "#ffd23a", "#ff8ac0", "#ffffff", "#ff7a3a"];
      for (let i = 0; i < 46; i++) {
        const x = bx0 + 0.1 + (bx1 - bx0 - 0.2) * r(), z = bz - 0.3 + 0.6 * r(), h = 0.28 + 0.22 * r(), c = tul[Math.floor(r() * tul.length)];
        B.rod(mPaint, V(x, 0.04, z), V(x, h, z), 0.008, 5, "#3e8a3a");
        B.sph(mPaint, TRS(x, h + 0.03, z, 0, 0, 0, [0.04, 0.055, 0.04]), 10, c);
        if (i % 3 === 0) B.sph(mPaint, TRS(x + 0.04, 0.1, z, r() * 3, 0, 0.6, [0.05, 0.012, 0.025]), 6, "#4e9a3a");
      }
      for (let i = 0; i < 9; i++) addVeg(veg, "bush", bx0 + 0.2 + i * 0.4, 0, FZ + 0.25, 0.42 + 0.12 * r(), 900 + i, 1);
      // clipped hedges in front of the fence, sides only (never on the sun line)
      for (const x of [HX + 1.7, SX - 1.7, SX - 4.0]) addVeg(veg, "hedge", x, 0, FZ + 0.55, 1.25, 310 + x * 7, 0);
      // round shrubs in the corners + along the side fence
      for (const [x, z, h] of [[SX - 0.7, -4.6, 1.2], [SX - 0.8, 0.5, 1.1], [SX - 0.6, 4.0, 1.3], [HX + 0.7, 5.2, 1.0], [SX - 0.9, -6.6, 1.0]] as [number, number, number][]) {
        if (clear(x, z, 0.4) && !WM(x, h, z, h * 0.6)) addVeg(veg, "bush", x, 0, z, h, 700 + x * 13 + z, 0);
      }
    }
    // ================================================== BEYOND THE FENCE: trees, the neighbours' cottages, the far tree belt + the ridge
    {
      // round trees behind the fence: tall ones only OUTSIDE the hook frame; smaller ones near the frame edges
      const trees: [number, number, number, "round" | "fat" | "tall"][] = [
        [-3.7, FZ - 1.8, 3.3, "round"], [3.4, FZ - 2.2, 3.1, "fat"], [-7.6, FZ - 3.5, 6.4, "round"], [7.8, FZ - 2.5, 6.2, "fat"],
        [10.5, -2, 5.8, "round"], [-9.5, -0.5, 6.0, "tall"], [5.6, FZ - 9, 4.2, "round"], [-5.8, FZ - 10, 4.0, "fat"],
      ];
      trees.forEach(([x, z, h, k], i) => {
        if (onSunLine(x, z, h, 0.4 * h) || WM(x, h * 0.65, z, h * 0.45)) return;
        addVeg(veg, k, x, 0, z, h, 1200 + i * 31, 0);
      });
      // the neighbours' cottages (low; their roofs below the hook band)
      const cottage = (x0: number, x1: number, z0: number, z1: number, wallH: number, ridge: number, wall: string, roof: string) => {
        if (onSunLine((x0 + x1) / 2, (z0 + z1) / 2, ridge, (x1 - x0) / 2)) return;
        B.box(mPaint, x0, 0, z0, x1, wallH, z1, wall);
        const zc = (z0 + z1) / 2, hd = (z1 - z0) / 2 + 0.3, ro = new THREE.Shape([new THREE.Vector2(-hd, 0), new THREE.Vector2(hd, 0), new THREE.Vector2(0, ridge - wallH)]);
        B.add(new THREE.ExtrudeGeometry(ro, { depth: x1 - x0 + 0.5, bevelEnabled: false }), mPaint, TRS(x0 - 0.25, wallH, zc, Math.PI / 2), roof);
        for (let x = x0 + 0.8; x < x1 - 0.5; x += 1.6) B.box(mGloss, x, wallH * 0.45, z1, x + 0.7, wallH * 0.8, z1 + 0.04, "#ffd890");
        B.box(mPaint, x1 - 1.2, ridge - 0.6, zc - 0.25, x1 - 0.8, ridge + 0.4, zc + 0.25, "#b86a4a");
      };
      cottage(-11, -5.2, FZ - 9, FZ - 4.5, 2.4, 4.0, "#f0d0a8", "#c8604a");
      cottage(4.6, 10.5, FZ - 9.5, FZ - 5.0, 2.3, 3.8, "#e8c8d0", "#b85a48");
      // the far tree belt (low on the sun line) + a hazy lavender ridge
      for (let i = 0; i < 70; i++) {
        const x = -70 + i * 2.1 + (r() - 0.5) * 1.2, z = -62 - 24 * r(), h0 = 3.2 + 2.8 * r();
        let h = h0;
        if (onSunLine(x, z, h, 0.4 * h)) h = Math.min(h, 2.4);
        if (onSunLine(x, z, h, 0.4 * h)) continue;
        addVeg(veg, r() < 0.6 ? "round" : "fat", x, 0, z, h, 2000 + i, 2);
      }
      const ridge = new THREE.Shape(); ridge.moveTo(-400, -2);
      for (let i = 0; i <= 80; i++) { const x = -400 + i * 10, y = 4.2 + 2.2 * Math.sin(x * 0.012 + 1.3) + 1.4 * Math.sin(x * 0.031); ridge.lineTo(x, y); }
      ridge.lineTo(400, -2);
      const rm = new THREE.Mesh(new THREE.ShapeGeometry(ridge), new THREE.MeshBasicMaterial({ color: C("#c8a0b8"), fog: true }));
      rm.position.set(0, 0, -230); rm.frustumCulled = false; G.add(rm);
      const rm2 = new THREE.Mesh(new THREE.ShapeGeometry(ridge), new THREE.MeshBasicMaterial({ color: C("#b49ab8"), fog: true }));
      rm2.position.set(60, -1.5, -320); rm2.scale.set(1.3, 1.5, 1); rm2.frustumCulled = false; G.add(rm2);
    }
    // ================================================== THE HOUSE (screen-left: weatherboards, patio door, windows, eave, roof) + PATIO
    {
      const z0 = -16, z1 = 9, wh = 2.9;
      const mW = hm("nmyWeather", { map: rep2(T.weatherTex(), 1, 1), vertexColors: true });
      B.add(surf(V(HX, 0, 0), V(0, 0, -1), Y, -z1, -z0, 0, wh, [[1.5, 3.6, 0, 2.15], [5.6, 7.2, 1.0, 2.1], [-2.6, -1.0, 1.0, 2.1]], 0.25,
        (p) => C("#ffffff").multiplyScalar(1 - 0.25 * Math.exp(-p.y / 0.5))), mW);
      // the patio door (glass panes over a warm interior) + the windows; white trim
      const inner = hm("nmyInner", { vertexColors: true }), glass = hp("nmyGlass", { vertexColors: true, shininess: 90, transparent: true, opacity: 0.55 });
      const opening = (za: number, zb: number, ya: number, yb: number, panes: number) => {
        B.box(inner, HX - 0.6, ya, za, HX - 0.55, yb, zb, "#ffd49a");                        // the warm room behind (a lamp-lit back wall)
        B.box(inner, HX - 0.6, ya, za, HX, ya + 0.02, zb, "#c88a5a");                          // the sill floor
        B.box(glass, HX - 0.03, ya, za, HX - 0.02, yb, zb, "#b8d0ff");
        const t = 0.06;
        B.box(mPaint, HX - 0.02, yb, za - t, HX + 0.04, yb + t, zb + t, "#fff8ee"); B.box(mPaint, HX - 0.02, ya - t, za - t, HX + 0.05, ya, zb + t, "#fff8ee");
        for (let k = 0; k <= panes; k++) { const z = za + ((zb - za) * k) / panes; B.box(mPaint, HX - 0.02, ya, z - t / 2, HX + 0.03, yb, z + t / 2, "#fff8ee"); }
      };
      opening(-3.6, -1.5, 0, 2.15, 2); opening(-7.2, -5.6, 1.0, 2.1, 2); opening(1.0, 2.6, 1.0, 2.1, 2);
      // eave, gutter, roof
      B.box(mPaint, HX - 0.2, wh, z0, HX + 0.45, wh + 0.14, z1, "#fff8ee");
      B.cyl(mGloss, 0.06, 0.06, z1 - z0, 12, TRS(HX + 0.48, wh + 0.04, (z0 + z1) / 2, 0, Math.PI / 2), "#e8e4e0");
      const roof = new THREE.Shape([new THREE.Vector2(0.45, 0), new THREE.Vector2(-3.6, 0), new THREE.Vector2(-3.6, 2.0)]);
      B.add(new THREE.ExtrudeGeometry(roof, { depth: z1 - z0, bevelEnabled: false }), hm("nmyRoof", { vertexColors: true }), TRS(HX, wh + 0.14, z0, 0), "#c8604a");
      B.box(mPaint, HX - 0.3, 0, z0, HX, 0.25, z1, "#d8c0a0");                                  // a plinth
      // the patio: terracotta flags + a step + pots of flowers
      B.box(hm("nmyPatio", { map: rep2(T.patioTex(), 1 / 1.2, 1 / 1.2), vertexColors: true }), HX, -0.02, -6.2, HX + 2.0, 0.035, 2.6, "#ffffff");
      B.box(mPaint, HX + 2.0, -0.02, -6.2, HX + 2.06, 0.03, 2.6, "#d8b49a");
      const pots: [number, number, number, string][] = [[HX + 0.35, -1.0, 0.32, "#ff4a7a"], [HX + 0.3, -4.1, 0.28, "#ffd23a"], [HX + 0.4, 0.4, 0.24, "#ff8a3a"], [HX + 1.6, -5.8, 0.3, "#ff6ad0"]];
      pots.forEach(([x, z, s, c], i) => {
        if (!clear(x, z, 0.2) || WM(x, 0.6, z, 0.4)) return;
        B.lathe(mPaint, [[0, 0], [s * 0.8, 0], [s, s * 1.2], [s * 1.08, s * 1.25], [s * 1.08, s * 1.36], [s * 0.95, s * 1.36]], TRS(x, 0.03, z), 20, "#c8603a");
        addVeg(veg, "bush", x, s * 1.2, z, s * 1.7, 4000 + i, 1);
        for (let k = 0; k < 7; k++) { const a = r() * 6.28, rr = s * (0.4 + 0.6 * r()); B.sph(mPaint, TRS(x + Math.cos(a) * rr, s * 1.2 + s * (0.9 + 0.7 * r()), z + Math.sin(a) * rr, 0, 0, 0, 0.045), 8, c); }
      });
    }
    // ================================================== THE STRING-LIGHT POLES + THE WIRES
    {
      for (const p of D.stringPosts) {
        const [x, , z] = p, h = D.stringH + 0.12;
        B.cyl(mPaint, 0.13, 0.15, 0.08, 18, TRS(x, 0.02, z), "#b8b0a8");
        B.cyl(mWood, 0.045, 0.055, h, 12, TRS(x, h / 2, z), "#8a5a32");
        B.sph(mWood, TRS(x, h + 0.04, z, 0, 0, 0, 0.06), 12, "#c8884a");
        B.cyl(mGloss, 0.012, 0.012, 0.1, 6, TRS(x, D.stringH - 0.02, z, 0, 0, Math.PI / 2), "#2a2230");
      }
      for (const Wp of YARD_WIRES) B.tube(mPaint, Wp.map((q) => V(q[0], q[1], q[2])), 0.007, 44, "#2a2230", 6);
    }
    // ================================================== THE LAWN DRESSING: daisies + clover (off every contract spot, off the lens; NOINK: no
    // ink specks on the tiny shapes)
    {
      const B = new Bat();
      for (let i = 0; i < 220; i++) {
        const x = HX + 0.6 + (SX - HX - 1.2) * r(), z = FZ + 1.2 + (9 - FZ - 1.4) * r();
        if (!clear(x, z, 0.15) || (z > 1.2 && Math.abs(x + 0.3) < 1.4)) continue;
        if (x < HX + 2.2 && z > -6.4 && z < 2.8) continue;                                     // not on the patio
        const s = 0.75 + 0.5 * r();
        if (r() < 0.75) {
          for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.28; B.sph(mPaint, TRS(x + Math.cos(a) * 0.022 * s, 0.03, z + Math.sin(a) * 0.022 * s, -a, 0, 0, [0.018 * s, 0.006, 0.009 * s]), 6, "#fffaf0"); }
          B.sph(mPaint, TRS(x, 0.034, z, 0, 0, 0, [0.011 * s, 0.008, 0.011 * s]), 6, "#ffc83a");
        } else for (let k = 0; k < 3; k++) { const a = (k / 3) * 6.28 + r(); B.sph(mPaint, TRS(x + Math.cos(a) * 0.03, 0.02, z + Math.sin(a) * 0.03, 0, 0, 0, [0.028, 0.008, 0.028]), 6, "#4e9a3a"); }
      }
      B.build(G, false, NOINK);
    }
    // ================================================== CLOSED BEHIND THE LENS: a hedge row + a tree
    for (let x = HX + 1.6; x < SX; x += 3.2) addVeg(veg, "hedge", x, 0, 8.6, 1.4, 5000 + x, 1);
    // ================================================== THE SKY: two thin gold clouds low near the horizon (out of the hook band + the corner)
    {
      const cl: [number, number, number][] = [[255, 6.5, 300], [284, 8.5, 360], [300, 5.5, 260], [236, 5.0, 320]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 1500;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.2 + Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        if (WM(cp.x, cp.y, cp.z, w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(971 + i, CLOUD_GOLD), transparent: true, opacity: 0.85, depthWrite: false, fog: false }), 0, true));
        m.position.copy(cp); m.lookAt(0, cp.y, 0); m.scale.set(w, w * 0.55, 1); m.layers.set(NOINK); m.renderOrder = -0.5; m.frustumCulled = false; G.add(m);
      });
    }
    B.build(G, true);
    veg.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* nothing moves: THE LOOP is seamless */ }
}
