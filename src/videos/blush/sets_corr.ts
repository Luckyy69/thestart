// OWNER: agent a (sets). THE CORRIDOR (local to CORR, sets_layout CORRD; shot 6, looks dusk -> glow): a school corridor after hours
// at blue dusk, running along -z. Banks of colourful LOCKERS (blue / orange / yellow, louvre vents, sticker shapes: star /
// heart / bolt, no text) down both walls on a dark plinth, a periwinkle wall above with a mustard stripe, classroom DOORS (honey
// wood, a little window; PIP's at the left, z CORRD.doorL, stands OPEN onto a dim classroom), cork NOTICE BOARDS with big
// simple kid drawings, a TROPHY CASE (gold cups on glass shelves), a wall drinking fountain, a clock, a drop ceiling with light
// panels OFF (two dim), a polished cream + slate tile floor; the FAR WINDOW at the end (z CORR_END, 2 x 3 panes) with the low
// setting sun on the horizon.
// Light: its OWN shader rig: the frozen world sun (5 deg, straight down the corridor) reaches the floor ONLY through the far
// window (analytic aperture + the world shadow map): ONE long warm streak down the floor, the cast's shadows falling toward the
// camera; deep blue shade everywhere else; "glow" (958-974) warms it all red-gold (rig dusk -> glow, sets_trig).
import * as THREE from "three";
import { CORR, CORR_END, BEAN6_L, blushAt } from "./story";
import { CORRD } from "./sets_layout";
import { Bat, TRS, V3 as v3, flat, wallX, wallZ, lset, imat, Aperture, C3 } from "./sets_kit";
import * as PT from "./sets_paint";
import { trigAt, feedRig, lamp, light, mixBoard } from "./sets_trig";
import { NOINK } from "../bridge/ink";

const D = CORRD, HW = D.halfW, CH = D.h, EZ = CORR_END, FZ = D.frontZ, LD = 0.46, LH = 1.9, PL = 0.12;
/** the FAR WINDOW (end wall): x0..x1, y0..y1 */
export const FWIN = { x0: -1.25, x1: 0.55, y0: 0.35, y1: 2.85 };
/** wall layout per side (z0 > z1, along -z): lockers | door | board | trophy | fountain | plain */
type Seg = [number, number, "lockers" | "door" | "board" | "trophy" | "fountain" | "plain"];
const LEFT: Seg[] = [[FZ, -1.05, "lockers"], [-1.05, -2.45, "door"], [-2.45, -6.6, "lockers"], [-6.6, -8.4, "board"], [-8.4, -12.6, "lockers"], [-12.6, -14.0, "door"], [-14.0, -15.2, "fountain"], [-15.2, EZ, "lockers"]];
const RIGHT: Seg[] = [[FZ, -6.4, "lockers"], [-6.4, -8.6, "trophy"], [-8.6, -10.2, "lockers"], [-10.2, -11.6, "door"], [-11.6, -13.2, "board"], [-13.2, EZ, "lockers"]];
const LCOL = ["#3a7ad8", "#ff8a3a", "#ffc83a", "#3a7ad8", "#4ab8a8", "#ff8a3a", "#ffc83a"];

export class CorrShell {
  root = new THREE.Group();
  private S = lset();
  private ap: Aperture; private viewM: THREE.ShaderMaterial; private panelM: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, b = new Bat(), c = new Bat();
    G.position.set(...CORR);
    const M = {
      paint: imat(S, { spec: 25, specK: 0.15, rim: 0.05 }), wood: imat(S, { spec: 34, specK: 0.3, rim: 0.08 }), metal: imat(S, { spec: 80, specK: 0.7, rim: 0.15 }),
      glass: imat(S, { spec: 120, specK: 1.3, rim: 0.6 }), gold: imat(S, { spec: 90, specK: 1.2, rim: 0.4 }),
      floor: imat(S, { map: PT.corrFloorTex(), rep: [1 / 1.2, 1 / 1.2], spec: 90, specK: 0.9, rim: 0.05 }),
      wall: imat(S, { map: PT.corrWallTex(), rep: [0.5, 1 / 1.3], rim: 0.03 }),
    };
    const lockerM = [0, 1, 2, 3, 4].map((v) => imat(S, { map: PT.lockerTex(v), rep: [1, 1], spec: 60, specK: 0.4, rim: 0.08 }));
    // ---------------- shell: floor, ceiling (drop tiles + panels), the wall band above the lockers, the end wall + window ----------------
    b.add(flat(-HW, EZ, HW, FZ, 0, 1, 1), M.floor);
    b.add(flat(-HW, EZ, HW, FZ, CH), imat(S, { map: PT.ceilTex(), rep: [1 / 1.2, 1 / 1.2], rim: 0 }));
    this.panelM = imat(S, { col: "#e8ecf8", self: [0.12, 0.13, 0.16], rim: 0 });
    for (let z = FZ - 1.8; z > EZ + 1; z -= 3.6) c.box(this.panelM, -0.55, CH - 0.035, z - 0.3, 0.55, CH - 0.02, z + 0.3, "#ffffff");
    for (const sx of [-1, 1]) {
      const holes = (sx < 0 ? LEFT : RIGHT).filter((q) => q[2] === "door").map((q) => [Math.min(q[0], q[1]) + 0.15, Math.max(q[0], q[1]) - 0.15, 0, 2.3]);
      b.add(wallX(sx * HW, EZ, FZ, LH + PL, CH, holes), M.wall);
      b.add(wallX(sx * HW, EZ, FZ, 0, LH + PL, holes), M.paint, undefined, "#5a6a9a");
      b.box(M.paint, sx * HW - sx * 0.04, CH - 0.12, EZ, sx * HW, CH, FZ, "#e8ecf4");                                                // cornice
    }
    const W = FWIN, wc = (W.x0 + W.x1) / 2;
    b.add(wallZ(-HW, HW, 0, CH, EZ, [[W.x0, W.x1, W.y0, W.y1]]), M.wall);
    b.add(wallZ(-HW, HW, 0, CH, FZ), M.wall);
    {
      const T = 0.22;
      c.box(M.paint, W.x0 - 0.06, W.y0 - 0.07, EZ - T, W.x1 + 0.06, W.y0, EZ + 0.1, "#e8ecf4");
      c.box(M.paint, W.x0 - 0.06, W.y0, EZ - T, W.x0, W.y1, EZ + 0.02, "#e8ecf4"); c.box(M.paint, W.x1, W.y0, EZ - T, W.x1 + 0.06, W.y1, EZ + 0.02, "#e8ecf4");
      c.box(M.paint, W.x0 - 0.06, W.y1, EZ - T, W.x1 + 0.06, W.y1 + 0.07, EZ + 0.02, "#e8ecf4");
      c.box(M.paint, wc - 0.02, W.y0, EZ - T + 0.04, wc + 0.02, W.y1, EZ - T + 0.08, "#f4f6fa");
      for (const y of [W.y0 + (W.y1 - W.y0) / 3, W.y0 + (2 * (W.y1 - W.y0)) / 3]) c.box(M.paint, W.x0, y - 0.02, EZ - T + 0.04, W.x1, y + 0.02, EZ - T + 0.08, "#f4f6fa");
      this.viewM = mixBoard(PT.corrViewTex(false), PT.corrViewTex(true));
      const view = new THREE.Mesh(new THREE.PlaneGeometry(W.x1 - W.x0 + 2.4, (W.y1 - W.y0) + 2.0), this.viewM);
      view.position.set(wc, (W.y0 + W.y1) / 2, EZ - 1.6); view.layers.set(NOINK); view.frustumCulled = false; G.add(view);
      c.add(new THREE.CircleGeometry(0.26, 40), imat(S, { map: PT.hallClockTex(), self: [0.15, 0.15, 0.15], spec: 60, specK: 0.4 }), TRS(1.05, 2.84, EZ + 0.03));   // (qa C) off BEAN's hair tuft in C6end
      c.torus(M.metal, 0.27, 0.03, TRS(1.35, 2.55, EZ + 0.03), "#3a4a7a", Math.PI * 2, 8);
    }
    // ---------------- the WALLS: lockers, doors, boards, the trophy case, the fountain ----------------
    let lk = 0;
    const side = (sx: number, segs: Seg[]) => {
      const fx = sx * (HW - LD);
      for (const [z0, z1, kind] of segs) {
        const zA = Math.max(z0, z1), zB = Math.min(z0, z1);
        if (kind === "lockers") {
          c.box(M.paint, fx, 0, zB, sx * HW, PL, zA, "#2a2e4a");                                                                    // the plinth
          c.box(M.paint, fx - sx * 0.02, LH + PL, zB, sx * HW, LH + PL + 0.05, zA, "#3a3e5a");                                     // top cap
          const n = Math.floor((zA - zB) / 0.4), w = (zA - zB) / n;
          for (let i = 0; i < n; i++) {
            const z = zA - (i + 0.5) * w, col = LCOL[(lk + Math.floor(i / 3)) % LCOL.length];
            c.box(M.paint, fx, PL, z - w / 2, sx * HW, PL + LH, z + w / 2, col);
            c.add(new THREE.PlaneGeometry(w - 0.012, LH), lockerM[(lk * 7 + i) % 5], TRS(fx - sx * 0.003, PL + LH / 2, z, sx > 0 ? -Math.PI / 2 : Math.PI / 2), col);
          }
          lk += 3;
        } else if (kind === "door") {
          const zc = (zA + zB) / 2, dw = zA - zB - 0.3, open = sx < 0 && zA > -3;
          c.box(M.paint, sx * HW - sx * 0.08, 0, zA - 0.15, sx * HW, 2.3, zA - 0.08, "#e8ecf4"); c.box(M.paint, sx * HW - sx * 0.08, 0, zB + 0.08, sx * HW, 2.3, zB + 0.15, "#e8ecf4");
          c.box(M.paint, sx * HW - sx * 0.08, 2.3, zB + 0.08, sx * HW, 2.38, zA - 0.08, "#e8ecf4");
          if (!open) {
            c.box(M.wood, sx * HW - sx * 0.05, 0, zc - dw / 2, sx * HW - sx * 0.01, 2.28, zc + dw / 2, "#c8884a");
            c.box(M.glass, sx * HW - sx * 0.055, 1.35, zc - 0.2, sx * HW - sx * 0.05, 1.95, zc + 0.12, "#2a3a6a");
            c.sph(M.metal, TRS(sx * HW - sx * 0.08, 1.05, zc + dw / 2 - 0.1, 0, 0, 0, 0.035), 8, "#d8d8e0");
            b.box(M.paint, sx * HW - 0.001 * sx, 0, zB, sx * HW + sx * 0.001, 2.3, zA, "#3a3e5a");
          } else {
            // PIP's classroom: the door swung in, a dim room beyond (desks, a window glowing dusk blue, a globe)
            const hx = sx * HW, rx = sx * (HW + 2.4);
            c.box(M.wood, hx + sx * 0.02, 0, zA - 0.12, hx + sx * (dw + 0.02), 2.28, zA - 0.08, "#c8884a");
            c.box(M.glass, hx + sx * 0.25, 1.35, zA - 0.125, hx + sx * 0.6, 1.95, zA - 0.12, "#2a3a6a");
            b.add(flat(Math.min(hx, rx), zB - 1.2, Math.max(hx, rx), zA + 1.0, 0.001), M.paint, undefined, "#8a8ea8");
            b.add(wallX(rx, zB - 1.2, zA + 1.0, 0, CH), M.paint, undefined, "#a8b0d0");
            b.add(wallZ(Math.min(hx, rx), Math.max(hx, rx), 0, CH, zB - 1.2), M.paint, undefined, "#a8b0d0");
            b.add(wallZ(Math.min(hx, rx), Math.max(hx, rx), 0, CH, zA + 1.0), M.paint, undefined, "#a8b0d0");
            b.add(flat(Math.min(hx, rx), zB - 1.2, Math.max(hx, rx), zA + 1.0, CH), M.paint, undefined, "#c8cce0");
            c.add(new THREE.PlaneGeometry(1.6, 1.4), imat(S, { col: "#6a8ad8", self: [0.55, 0.6, 0.95], rim: 0 }), TRS(rx - sx * 0.01, 1.7, (zA + zB) / 2, sx > 0 ? -Math.PI / 2 : Math.PI / 2));
            for (const [dx, dz] of [[1.0, -0.6], [1.7, 0.4], [1.0, 0.9]]) { c.box(M.wood, hx + sx * dx - 0.3, 0.7, zc + dz - 0.22, hx + sx * dx + 0.3, 0.74, zc + dz + 0.22, "#d8a860"); for (const [a, bq] of [[-0.26, -0.18], [0.26, -0.18], [-0.26, 0.18], [0.26, 0.18]]) c.rod(M.metal, v3(hx + sx * dx + a, 0, zc + dz + bq), v3(hx + sx * dx + a, 0.7, zc + dz + bq), 0.015, 5, "#8a8ea8"); }
          }
        } else if (kind === "board") {
          c.add(new THREE.PlaneGeometry(zA - zB - 0.3, 0.92), imat(S, { map: PT.noticeTex(lk % 2), self: [0.1, 0.1, 0.1], rim: 0.04 }), TRS(sx * HW - sx * 0.03, 1.45, (zA + zB) / 2, sx > 0 ? -Math.PI / 2 : Math.PI / 2));
          c.box(M.paint, sx * HW - sx * 0.25, 0, zB + 0.1, sx * HW, 0.75, zA - 0.1, "#5a6a9a");                                    // a low radiator cover
          for (let k = 0; k < 8; k++) c.box(M.metal, sx * HW - sx * 0.26, 0.15, zB + 0.25 + k * ((zA - zB - 0.5) / 7) - 0.02, sx * HW - sx * 0.24, 0.65, zB + 0.25 + k * ((zA - zB - 0.5) / 7) + 0.02, "#c8cce0");
          lk++;
        } else if (kind === "trophy") {
          const x0 = sx * (HW - 0.5);
          c.box(M.wood, x0, 0, zB + 0.1, sx * HW, 0.85, zA - 0.1, "#7a4a2a");
          c.box(M.wood, x0, 2.1, zB + 0.1, sx * HW, 2.25, zA - 0.1, "#7a4a2a");
          c.box(M.paint, sx * HW - sx * 0.02, 0.85, zB + 0.1, sx * HW, 2.1, zA - 0.1, "#3a2a5a");
          for (const y of [1.25, 1.68]) c.box(M.glass, x0, y - 0.01, zB + 0.12, sx * HW, y + 0.01, zA - 0.12, "#dff0ff");
          const cups = [[0.86, -0.3, 0.32], [0.86, 0.35, 0.26], [1.27, -0.55, 0.22], [1.27, 0.05, 0.3], [1.27, 0.6, 0.2], [1.7, -0.2, 0.28], [1.7, 0.45, 0.22]];
          for (const [y, dz, h] of cups) {
            const z = (zA + zB) / 2 + dz, x = sx * (HW - 0.25);
            c.lathe(M.gold, [[0.001, 0], [0.07, 0], [0.07, 0.03], [0.02, 0.05], [0.02, h * 0.45], [0.09, h * 0.6], [0.1, h], [0.001, h * 0.7]], TRS(x, y + 0.01, z), 20, "#ffcf3a");
            c.torus(M.gold, 0.05, 0.012, TRS(x, y + h * 0.75, z + 0.1, 0, 0, Math.PI / 2), "#ffcf3a", Math.PI * 2, 6); c.torus(M.gold, 0.05, 0.012, TRS(x, y + h * 0.75, z - 0.1, 0, 0, Math.PI / 2), "#ffcf3a", Math.PI * 2, 6);
          }
          c.add(new THREE.PlaneGeometry(zA - zB - 0.2, 1.25), M.glass, TRS(x0, 1.475, (zA + zB) / 2, sx > 0 ? -Math.PI / 2 : Math.PI / 2), "#e8f4ff");
        } else if (kind === "fountain") {
          const z = (zA + zB) / 2;
          c.rbox(M.metal, 0.4, 0.22, 0.5, 0.06, TRS(sx * (HW - 0.2), 0.85, z), "#c8ccd8");
          c.box(M.metal, sx * (HW - 0.12), 0.3, z - 0.12, sx * HW, 0.75, z + 0.12, "#9aa0b0");
          c.cyl(M.metal, 0.02, 0.02, 0.08, 8, TRS(sx * (HW - 0.28), 1.0, z), "#e8e8f0");
        }
      }
    };
    side(-1, LEFT); side(1, RIGHT);
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
    this.ap = { c: v3(CORR[0] + wc, CORR[1] + (W.y0 + W.y1) / 2, CORR[2] + EZ), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: (W.x1 - W.x0) / 2, hh: (W.y1 - W.y0) / 2, bays: 2, pier: 0.022, arch: false, cols: 0, rows: 3, bar: 0.022 };
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f, "dusk");
    this.root.visible = true;
    const C = (x: number, y: number, z: number): [number, number, number] => [CORR[0] + x, CORR[1] + y, CORR[2] + z];
    const warm = Math.max(0, Math.min(1, (rg.sun[0] - TRIG_DUSK_SUN) / 0.4)), gk = blushAt(id, t).glow;
    this.viewM.uniforms.k.value = warm;
    (this.viewM.uniforms.tint.value as THREE.Vector3).set(rg.view[0] * rg.em, rg.view[1] * rg.em, rg.view[2] * rg.em);
    const L = [
      light(C((FWIN.x0 + FWIN.x1) / 2, 1.6, CORR_END + 1.2), [rg.sun[0] * 0.12, rg.sun[1] * 0.1, rg.sun[2] * 0.09] as C3, 1, 3.5),   // the far window's glow on its end walls
      light(C(0, 0.4, -9.0), [rg.sun[0] * 0.05, rg.sun[1] * 0.035, rg.sun[2] * 0.02] as C3, 1, 5.0),                                    // warm bounce off the sunlit floor streak (far)
      light(C(0.2, 0.35, -1.5), [rg.sun[0] * 0.045, rg.sun[1] * 0.03, rg.sun[2] * 0.018] as C3, 1, 3.2),                               // ... and near the cast
      light(C(0, 2.2, 4.5), rg.fill, 1.2, 7.0),                                                                                        // the cool fill from behind the camera
      lamp(C(0, CH - 0.2, -5.4), rg, 0.5, 3.0, [0.85, 0.9, 1.1]), lamp(C(0, CH - 0.2, -12.6), rg, 0.4, 3.0, [0.85, 0.9, 1.1]),          // two dim ceiling panels left on
      light(C(-3.4, 1.7, -1.75), [0.12, 0.16, 0.38], 1, 2.6),                                                                          // PIP's classroom: a blue window glow
      // (qa B) "Turn red.": BEAN GLOWS like a lamp: a warm red point light at his head spills on PIP, the lockers + the floor
      light(C(BEAN6_L[0], 1.25, BEAN6_L[2] + 0.35), [3.2 * gk, 1.05 * gk, 0.55 * gk], 1, 3.4),
    ];
    (this.panelM.uniforms.uSelf.value as THREE.Vector3).set(0.12 + 0.2 * rg.lamp[0], 0.13 + 0.2 * rg.lamp[1], 0.16 + 0.2 * rg.lamp[2]);
    feedRig(this.S, id, rg, t, CORR, [-HW, 0, CORR_END], [HW, CH, D.frontZ], L, 0.55, [this.ap], 0.35);
  }
}
const TRIG_DUSK_SUN = 4.2;
