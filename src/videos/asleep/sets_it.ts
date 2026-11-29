// OWNER: sets agent. THE IT HELP DESK inside the nerve (shot 4), local to IT = (3000,0,0): a cosy, slightly nerdy little
// server room. Navy quilted acoustic walls, a raised floor with vent tiles, a dark ceiling with a (switched-off)
// fluorescent strip + mesh CABLE TRAYS full of bundled cables, two server RACKS on the left (rack units, handles,
// "DO NOT UNPLUG", blinking LEDs: two additive LED drawings swapped every 8 frames, never per frame) with drooping patch
// cables, the big glowing yellow nerve CABLE across the back wall (IT_CABLE: copper bands every 0.5 m, a lighter flowing
// stripe, brass wall brackets, a clamp-on "DIAGNOSTIC" probe box wired down to the desk), the HELP DESK (warm wood:
// keyboard, a stack of "OFF & ON" manuals, a rubber DUCK, sticky notes, an "I <3 NERVES" coaster, an anglepoise lamp)
// under a hanging "HELP DESK" sign, the swivel chair (the IT guy's card sits in front of it), a mini fridge ("SNACKS: IT
// DEPT ONLY") with a coffee machine on top, posters ("HAVE YOU TRIED...?", "DAYS SINCE LAST REBOOT: 0"), a hoodie on a
// hook. The back wall stays flat + clear inside WALL_CLEAR for props' wall screen + power button.
// Light: its OWN shader rig, no sun (we are inside the nerve): the wall screen's cyan glow, the warm desk lamp, the
// diagnostic monitor's green, the cable's warm glow along the top, faint rack LEDs, a cool navy ambient.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { IT, FPS } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, lump, LSet, lset, imat, setLights, setAperture, LDef } from "./sets_kit";
import * as TX from "./sets_tex";
import { ITD, IT_CABLE, DESK_IT, RACKS, WALL_CLEAR } from "./sets_layout";

const R = ITD, BZ = R.backZ, CB = IT_CABLE, D = DESK_IT;
const RW = 0.54, RH = 2.0, RD = 0.5;

export class ItRoom {
  root = new THREE.Group(); S: LSet = lset();
  private ledMats: THREE.MeshBasicMaterial[] = []; private ledTex: THREE.Texture[][] = [];
  private cableUv!: THREE.BufferAttribute; private cableV0!: Float32Array; private lampBulb: THREE.Mesh;
  constructor() {
    const G = this.root, S = this.S;
    G.position.set(...IT);
    const b = new Bat(), fu = new Bat(), sh = new Bat();
    const navy = imat(S, { map: TX.navyTex(), rep: [1 / 1.2, 1 / 1.2], rim: 0.06 }), floor = imat(S, { map: TX.itFloorTex(), rep: [1 / 1.2, 1 / 1.2], spec: 50, specK: 0.35 });
    const paint = imat(S, { spec: 25, specK: 0.15 }), metal = imat(S, { spec: 80, specK: 0.8, rim: 0.2 }), brass = imat(S, { spec: 70, specK: 1.0, rim: 0.3 });
    const plastic = imat(S, { spec: 50, specK: 0.45, rim: 0.12 }), wood = imat(S, { map: TX.walnutTex(), rep: [2, 2], spec: 35, specK: 0.3 }), cloth = imat(S, { rim: 0.2 });
    const ceramic = imat(S, { spec: 60, specK: 0.5, rim: 0.15 });
    const brassGlow = imat(S, { spec: 70, specK: 1.0, rim: 0.3, self: [0.5, 0.35, 0.12] });

    // ---------------- floor, walls, ceiling ----------------
    b.add(flat(R.x0, BZ, R.x1, R.frontZ, 0), floor);
    sh.add(wallZ(R.x0, R.x1, 0, R.ceilY, BZ), navy);
    sh.add(wallX(R.x0, BZ, R.frontZ, 0, R.ceilY), navy); sh.add(wallX(R.x1, BZ, R.frontZ, 0, R.ceilY), navy);
    sh.add(flat(R.x0, BZ, R.x1, R.frontZ, R.ceilY), paint, undefined, "#1a2038");
    fu.box(paint, R.x0, 0, BZ, R.x1, 0.09, BZ + 0.015, "#2a3458");                                                   // skirting
    fu.box(paint, R.x0, 0, BZ, R.x0 + 0.015, 0.09, R.frontZ, "#2a3458"); fu.box(paint, R.x1 - 0.015, 0, BZ, R.x1, 0.09, R.frontZ, "#2a3458");
    // the switched-off fluorescent strip + two mesh cable trays along the ceiling, stuffed with cable bundles
    sh.box(metal, -0.9, R.ceilY - 0.07, -0.35, 0.9, R.ceilY, -0.1, "#c8ccd8"); fu.box(plastic, -0.86, R.ceilY - 0.075, -0.32, 0.86, R.ceilY - 0.07, -0.13, "#e8ecf4");
    for (const tz of [-1.05, 0.6]) {
      const ty = R.ceilY - 0.2;
      for (const s of [-1, 1]) fu.box(metal, R.x0, ty, tz + s * 0.14 - 0.004, R.x1, ty + 0.07, tz + s * 0.14 + 0.004, "#8a90a0");
      fu.box(metal, R.x0, ty - 0.004, tz - 0.14, R.x1, ty, tz + 0.14, "#6a7080");
      for (let x = R.x0 + 0.3; x < R.x1; x += 0.8) fu.rod(metal, v3(x, ty + 0.07, tz), v3(x, R.ceilY, tz), 0.006, 5, "#8a90a0");
      ["#3a6ad0", "#e8b23a", "#2f8a8a", "#d8443a", "#5ad06a"].forEach((c, i) => fu.tube(plastic, [v3(R.x0, ty + 0.02, tz - 0.09 + i * 0.045), v3(-0.6, ty + 0.025 + (i % 2) * 0.01, tz - 0.08 + i * 0.04), v3(0.6, ty + 0.02, tz - 0.1 + i * 0.045), v3(R.x1, ty + 0.025, tz - 0.09 + i * 0.045)], 0.014, 40, c, 6));
    }

    // ---------------- the NERVE CABLE across the back wall (emissive skin, the stripe flows), brass brackets, the probe ----------------
    {
      const ct = TX.cableTex();
      const len = CB.x1 - CB.x0 + 0.4;
      const cab = new THREE.Mesh(new THREE.CylinderGeometry(CB.r, CB.r, len, 32, 1, true), imat(S, { map: ct, emap: true, em: [1.25, 1.1, 0.95], rep: [1, len / 0.5] }));
      cab.geometry.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(cab.geometry.getAttribute("position").count * 3).fill(1), 3));
      this.cableUv = cab.geometry.getAttribute("uv") as THREE.BufferAttribute; this.cableV0 = Float32Array.from(this.cableUv.array as ArrayLike<number>);
      cab.rotation.z = Math.PI / 2; cab.position.set((CB.x0 + CB.x1) / 2, CB.y, CB.z); cab.frustumCulled = false; G.add(cab);
      for (let x = CB.x0 + 0.35; x < CB.x1; x += 0.8) {
        if (x > 1.15 && x < 1.5) continue;
        fu.torus(brassGlow, CB.r + 0.012, 0.012, TRS(x, CB.y, CB.z, Math.PI / 2), "#ffd070", Math.PI * 1.25, 8);
        sh.box(brass, x - 0.035, CB.y - 0.03, BZ, x + 0.035, CB.y + 0.03, CB.z - CB.r * 0.6, "#b8903a");
        for (const s of [-1, 1]) fu.sph(brass, TRS(x + s * 0.022, CB.y, BZ + 0.012, 0, 0, 0, 0.008), 6, "#e8c060");
      }
      // the DIAGNOSTIC probe clamped round the cable (x 1.32), its wire coiling down to the desk
      const px = 1.32;
      sh.rbox(plastic, 0.2, 0.14, 0.12, 0.02, TRS(px, CB.y - 0.02, CB.z + CB.r + 0.04), "#e8e4d8", 3);
      fu.plane(imat(S, { map: TX.itSignTex("probe") }), 0.17, 0.085, TRS(px, CB.y - 0.01, CB.z + CB.r + 0.101));
      for (const s of [-1, 1]) fu.torus(metal, CB.r + 0.01, 0.016, TRS(px + s * 0.12, CB.y, CB.z, Math.PI / 2), "#4a4e5a", Math.PI * 2, 8);
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 40; k++) { const u = k / 40, y = CB.y - 0.09 - u * (CB.y - 0.09 - D.c[1] - 0.02), a = u * Math.PI * 9; pts.push(v3(px + 0.06 + 0.025 * Math.cos(a) * Math.sin(u * Math.PI), y, CB.z + CB.r + 0.05 + 0.025 * Math.sin(a) * Math.sin(u * Math.PI) + u * 0.12)); }
      fu.tube(plastic, pts, 0.005, 120, "#1a1a24", 5);
      const pl = new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 2.4, 0.9), fog: false }));
      pl.position.set(px + 0.075, CB.y + 0.03, CB.z + CB.r + 0.1); pl.layers.set(NOINK); G.add(pl);
    }

    // ---------------- the server RACKS (left): cabinets, front panels, LED layers, patch cables ----------------
    RACKS.forEach((rk, i) => {
      const [x, , zf] = rk;
      sh.box(metal, x - RW / 2, 0, BZ + 0.01, x + RW / 2, RH, zf - 0.004, "#20242e");
      fu.plane(imat(S, { map: TX.rackTex(i + 1), spec: 50, specK: 0.3, self: [0.25, 0.3, 0.45] }), RW, RH * 0.948, TRS(x, RH / 2, zf));
      sh.box(metal, x - RW / 2 - 0.01, RH - 0.04, BZ + 0.01, x + RW / 2 + 0.01, RH + 0.03, zf + 0.02, "#2a2e3a");      // the top cap
      fu.box(metal, x - RW / 2 - 0.01, 0, zf - 0.03, x + RW / 2 + 0.01, 0.05, zf + 0.02, "#2a2e3a");                // the plinth
      const tex = [0, 1].map((ph) => TX.ledTex(i + 1, ph));
      this.ledTex.push(tex);
      const lm = new THREE.MeshBasicMaterial({ map: tex[0], transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      this.ledMats.push(lm);
      const lp = new THREE.Mesh(new THREE.PlaneGeometry(RW, RH * 0.948), lm);
      lp.position.set(x, RH / 2, zf + 0.008); lp.layers.set(NOINK); lp.frustumCulled = false; lp.renderOrder = 3; G.add(lp);
      // patch cables: droopy loops across the front
      ["#3a6ad0", "#e8b23a", "#d8443a", "#5ad06a"].forEach((c, k) => {
        const y = 1.65 - k * 0.32 - i * 0.07, xa = x - 0.16, xb = x + 0.12 - (k % 2) * 0.08;
        fu.tube(plastic, [v3(xa, y, zf + 0.012), v3(xa + 0.02, y - 0.1, zf + 0.04), v3((xa + xb) / 2, y - 0.16 - k * 0.02, zf + 0.05), v3(xb - 0.02, y - 0.08, zf + 0.04), v3(xb, y - 0.03, zf + 0.012)], 0.007, 24, c, 6);
      });
      // a cable bundle from the rack top up to the ceiling tray
      for (let k = 0; k < 3; k++) fu.tube(plastic, [v3(x - 0.1 + k * 0.06, RH, BZ + 0.2), v3(x - 0.1 + k * 0.06, RH + 0.2, BZ + 0.3 + k * 0.02), v3(x - 0.08 + k * 0.05, R.ceilY - 0.2, -1.05)], 0.012, 16, ["#2a2e3a", "#3a6ad0", "#e8b23a"][k], 6);
    });

    // ---------------- the "DAYS SINCE LAST REBOOT: 0" sign (above the cable) + the "HAVE YOU TRIED...?" poster + a hoodie on a hook ----------------
    {
      const M = TRS(-0.2, 2.37, BZ + 0.012);
      sh.box(paint, -0.44, -0.12, -0.012, 0.44, 0.12, 0.012, "#c8a040", M);
      fu.plane(imat(S, { map: TX.itSignTex("days"), spec: 40, specK: 0.2 }), 0.84, 0.21, MM(M, TRS(0, 0, 0.0135)));
      const P = TRS(1.4, 1.42, BZ + 0.004, 0, 0, -0.03);
      fu.plane(imat(S, { map: TX.itSignTex("tried"), spec: 30, specK: 0.15 }), 0.38, 0.522, P);
      for (const [dx, dy] of [[-0.17, 0.24], [0.17, 0.24]]) fu.sph(plastic, MM(P, TRS(dx, dy, 0.004, 0, 0, 0, 0.012)), 8, "#e8443a");
      // the hoodie on its hook (x 1.83): a hanging lumpy body, a hood, two limp sleeves, a lightning-bolt patch
      const hx = 1.82, hy = 1.62;
      fu.add(new THREE.CylinderGeometry(0.012, 0.012, 0.06, 8), brass, TRS(hx, hy + 0.02, BZ + 0.03, 0, Math.PI / 2), "#d8a840");
      sh.add(lump(0.15, 0.3, 0.06, 7, 0.08, 18, false), cloth, TRS(hx, hy - 0.3, BZ + 0.08), "#5a5a6a");
      sh.add(lump(0.09, 0.08, 0.05, 8, 0.1, 14, false), cloth, TRS(hx, hy - 0.02, BZ + 0.07), "#4a4a5a");
      for (const s of [-1, 1]) fu.tube(cloth, [v3(hx + s * 0.13, hy - 0.08, BZ + 0.08), v3(hx + s * 0.17, hy - 0.3, BZ + 0.09), v3(hx + s * 0.15, hy - 0.55, BZ + 0.1)], 0.035, 12, "#5a5a6a", 8);
      const bolt = new THREE.Shape([new THREE.Vector2(0.01, 0.05), new THREE.Vector2(-0.03, -0.005), new THREE.Vector2(0.0, -0.005), new THREE.Vector2(-0.015, -0.05), new THREE.Vector2(0.03, 0.01), new THREE.Vector2(0.0, 0.01)]);
      fu.add(new THREE.ShapeGeometry(bolt), paint, TRS(hx, hy - 0.22, BZ + 0.142), "#ffd23a");
    }

    // ---------------- the mini FRIDGE (under the screen, left) + a coffee machine on top ----------------
    {
      const fx0 = -0.6, fx1 = -0.12, fz1 = BZ + 0.46, fh = 0.58;
      sh.rbox(ceramic, fx1 - fx0, fh, fz1 - BZ - 0.02, 0.03, TRS((fx0 + fx1) / 2, fh / 2, (BZ + fz1) / 2 + 0.01), "#e8e4d8", 3);
      fu.box(metal, fx0 + 0.04, fh - 0.12, fz1, fx0 + 0.06, fh - 0.04, fz1 + 0.03, "#8a90a0");
      fu.plane(imat(S, { map: TX.itSignTex("fridge") }), 0.24, 0.12, TRS((fx0 + fx1) / 2 + 0.04, 0.36, fz1 + 0.002, 0, 0, 0.05));
      const cx = (fx0 + fx1) / 2;
      sh.rbox(plastic, 0.2, 0.3, 0.2, 0.025, TRS(cx, fh + 0.15, BZ + 0.2), "#2a2a34", 3);
      fu.lathe(imat(S, { spec: 90, specK: 1.0, rim: 0.5 }), [[0.001, 0], [0.06, 0], [0.07, 0.06], [0.05, 0.12], [0.03, 0.13], [0.001, 0.13]], TRS(cx, fh + 0.02, BZ + 0.32), 18, "#6a4030");
      const on = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.4, 0.2), fog: false }));
      on.position.set(cx + 0.06, fh + 0.24, BZ + 0.302); on.layers.set(NOINK); G.add(on);
    }

    // ---------------- the HELP DESK (warm wood top, metal legs, a drawer pedestal) + its clutter ----------------
    {
      const [cx, ty, cz] = D.c, x0 = cx - D.w / 2, x1 = cx + D.w / 2, z0 = cz - D.d / 2, z1 = cz + D.d / 2;
      sh.box(wood, x0, ty - 0.035, z0, x1, ty, z1, "#b8804a");
      for (const [x, z] of [[x0 + 0.04, z0 + 0.04], [x0 + 0.04, z1 - 0.04]]) sh.box(metal, x - 0.02, 0, z - 0.02, x + 0.02, ty - 0.035, z + 0.02, "#3a3e4a");
      sh.box(paint, x1 - 0.38, 0, z0 + 0.02, x1 - 0.02, ty - 0.035, z1 - 0.02, "#2e3650");
      for (let k = 0; k < 3; k++) { fu.box(paint, x1 - 0.37, 0.05 + k * 0.22, z1 - 0.02, x1 - 0.03, 0.25 + k * 0.22, z1 - 0.015, "#3a4466"); fu.box(metal, x1 - 0.24, 0.2 + k * 0.22, z1 - 0.015, x1 - 0.16, 0.215 + k * 0.22, z1 + 0.005, "#c8ccd8"); }
      fu.box(paint, x0 + 0.06, ty - 0.33, z0 + 0.02, x0 + 0.08, ty - 0.035, z1 - 0.06, "#3a3e4a");                             // modesty panel
      // the keyboard + a mouse on a pad
      sh.rbox(plastic, 0.42, 0.025, 0.14, 0.008, TRS(cx - 0.04, ty + 0.0125, cz + 0.17, 0.05), "#2a2e3a", 2);
      fu.plane(imat(S, { map: TX.itSignTex("kbd") }), 0.4, 0.125, MM(TRS(cx - 0.04, ty + 0.0255, cz + 0.17), TRS(0, 0, 0, 0.05, -Math.PI / 2)));
      fu.box(cloth, cx + 0.21, ty, cz + 0.08, cx + 0.41, ty + 0.003, cz + 0.26, "#d8443a");
      fu.add(lump(0.028, 0.018, 0.045, 3, 0.02, 12, true), plastic, TRS(cx + 0.31, ty + 0.003, cz + 0.17), "#e8e8f0");
      // the stack of OFF & ON manuals (right) + a slanted one
      const man = imat(S, { map: TX.itSignTex("manual") });
      [0.05, -0.08, 0.03].forEach((rot, k) => sh.box(paint, -0.12, 0, -0.16, 0.12, 0.05, 0.16, ["#d8443a", "#3a6ad0", "#e8b23a"][k], MM(TRS(x1 - 0.17, ty + k * 0.05, cz - 0.08), TRS(0, 0, 0, rot))));
      fu.plane(man, 0.05, 0.2, MM(TRS(x1 - 0.17, ty + 0.025, cz - 0.08), MM(TRS(0, 0, 0, 0.05), TRS(0, 0, 0.1605))));
      fu.plane(imat(S, { map: TX.itSignTex("manual") }), 0.05, 0.2, MM(TRS(x1 - 0.17, ty + 0.075, cz - 0.08), MM(TRS(0, 0, 0, -0.08), TRS(0, 0, 0.1605))));
      // the rubber DUCK (debugging), facing the IT guy's chair
      {
        const dx = x0 + 0.12, dz = cz + 0.2, dy = ty;
        sh.add(lump(0.05, 0.04, 0.042, 31, 0.03, 14, false), plastic, TRS(dx, dy + 0.035, dz, -0.6), "#ffd23a");
        sh.add(lump(0.032, 0.032, 0.032, 32, 0.02, 12, false), plastic, TRS(dx - 0.032, dy + 0.085, dz + 0.02, -0.6), "#ffd23a");
        fu.add(new THREE.ConeGeometry(0.014, 0.03, 8), plastic, TRS(dx - 0.055, dy + 0.08, dz + 0.04, -0.6, 0, Math.PI / 2 + 0.3), "#ff8a2a");
        for (const s of [-1, 1]) fu.sph(plastic, TRS(dx - 0.05 + s * 0.012, dy + 0.095, dz + 0.035 + s * 0.012, 0, 0, 0, 0.006), 6, "#111111");
      }
      // sticky notes on the desk + the "I <3 NERVES" coaster
      const st = imat(S, { map: TX.itSignTex("sticky") });
      [[x0 + 0.25, cz - 0.05, 0.3], [x0 + 0.33, cz - 0.17, -0.2]].forEach(([x, z, r]) => fu.plane(st, 0.075, 0.075, MM(TRS(x, ty + 0.0015, z), TRS(0, 0, 0, r, -Math.PI / 2))));
      fu.cyl(cloth, 0.045, 0.045, 0.004, 24, TRS(x0 + 0.1, ty + 0.002, cz - 0.14), "#fbf1d8");
      fu.plane(imat(S, { map: TX.itSignTex("coaster") }), 0.088, 0.088, MM(TRS(x0 + 0.1, ty + 0.0045, cz - 0.14), TRS(0, 0, 0, 0.3, -Math.PI / 2)));
      // sticky notes on the wall above the desk
      [[1.07, 1.12, 0.1], [1.12, 0.98, -0.12], [1.7, 1.05, 0.06]].forEach(([x, y, r]) => fu.plane(st, 0.075, 0.075, TRS(x, y, BZ + 0.004, 0, 0, r)));
      // the anglepoise desk lamp (back right corner), warm bulb
      {
        const ax = x1 - 0.12, az = z0 + 0.1;
        sh.cyl(metal, 0.06, 0.07, 0.025, 20, TRS(ax, ty + 0.0125, az), "#d8443a");
        const p1 = v3(ax, ty + 0.025, az), p2 = v3(ax + 0.02, ty + 0.34, az + 0.04), p3 = v3(ax - 0.02, ty + 0.46, az + 0.3);
        sh.rod(metal, p1, p2, 0.008, 6, "#d8443a"); sh.rod(metal, p2, p3, 0.008, 6, "#d8443a");
        sh.sph(metal, TRS(p2.x, p2.y, p2.z, 0, 0, 0, 0.016), 8, "#2a2a34");
        sh.lathe(metal, [[0.012, 0.0], [0.03, -0.02], [0.07, -0.1], [0.075, -0.11]], MM(TRS(p3.x, p3.y, p3.z), TRS(0, 0, 0, 0, 0.5, 0)), 24, "#d8443a");
        this.lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.9, 1.1), fog: false }));
        this.lampBulb.position.copy(p3).add(v3(0, -0.065, 0.035)); this.lampBulb.layers.set(NOINK); G.add(this.lampBulb);
      }
      // the hanging HELP DESK sign over it (two chains from the ceiling)
      const hy = 2.18, hz = cz + 0.05;
      fu.plane(imat(S, { map: TX.itSignTex("help"), self: [0.25, 0.3, 0.4] }), 0.62, 0.155, TRS(cx - 0.05, hy, hz));
      sh.box(paint, cx - 0.36, hy - 0.09, hz - 0.012, cx + 0.26, hy + 0.09, hz - 0.002, "#1a2a5a");
      for (const s of [-1, 1]) fu.rod(metal, v3(cx - 0.05 + s * 0.25, hy + 0.09, hz - 0.006), v3(cx - 0.05 + s * 0.25, R.ceilY, hz - 0.006), 0.003, 4, "#8a90a0");
    }

    // ---------------- the swivel CHAIR (the IT guy's card stands in front of it) ----------------
    {
      const cx = 0.52, cz = -0.76, M = TRS(cx, 0, cz, 0.3);
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        fu.add(new THREE.BoxGeometry(0.26, 0.03, 0.04), metal, MM(M, TRS(Math.cos(a) * 0.13, 0.07, Math.sin(a) * 0.13, -a)), "#2a2a34");
        fu.sph(plastic, MM(M, TRS(Math.cos(a) * 0.26, 0.03, Math.sin(a) * 0.26, 0, 0, 0, 0.03)), 8, "#1a1a20");
      }
      sh.cyl(metal, 0.025, 0.03, 0.36, 12, MM(M, TRS(0, 0.26, 0)), "#8a90a0");
      sh.rbox(cloth, 0.48, 0.08, 0.46, 0.035, MM(M, TRS(0, 0.47, 0)), "#2f8a8a", 3);
      sh.rod(metal, v3(0, 0.46, -0.2).applyMatrix4(M), v3(0, 0.66, -0.25).applyMatrix4(M), 0.02, 8, "#2a2a34");
      sh.rbox(cloth, 0.44, 0.5, 0.07, 0.05, MM(M, TRS(0, 0.88, -0.25, 0, -0.12)), "#2f8a8a", 3);
      for (const s of [-1, 1]) { sh.rod(metal, v3(s * 0.23, 0.48, 0.0).applyMatrix4(M), v3(s * 0.24, 0.66, -0.02).applyMatrix4(M), 0.012, 6, "#2a2a34"); sh.rbox(plastic, 0.05, 0.03, 0.22, 0.01, MM(M, TRS(s * 0.24, 0.67, -0.03)), "#2a2a34", 2); }
    }
    void WALL_CLEAR;
    b.build(G); fu.build(G, false); sh.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, f: number) {
    const S = this.S;
    S.u.uMapK.value = 1; S.u.uOpen.value = 0;
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...IT);
    (S.u.uBA0.value as THREE.Vector3).set(R.x0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(R.x1, R.ceilY, R.frontZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.6; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const hum = 1 + 0.04 * Math.sin(t * 2.3);
    const L: LDef[] = [
      { p: v3(0.05, 1.45, BZ + 0.5), c: [0.9 * hum, 1.7 * hum, 2.4 * hum], r: 2.0 },           // the big wall screen's cyan glow
      { p: v3(D.c[0] + 0.3, D.c[1] + 0.32, D.c[2] + 0.1), c: [2.6, 1.7, 0.8], r: 0.9 },         // the warm anglepoise pool on the desk (lamp: desk back-RIGHT corner, head over the desk's right end)
      { p: v3(1.4, 1.0, -0.6), c: [0.25, 1.0, 0.45], r: 1.0 },                                  // the diagnostic monitor's green
      { p: v3(-1.0, CB.y - 0.2, CB.z + 0.35), c: [1.5, 0.9, 0.3], r: 1.2 },                     // the cable's warm glow along the top
      { p: v3(0.9, CB.y - 0.2, CB.z + 0.35), c: [1.5, 0.9, 0.3], r: 1.2 },
      { p: v3(-1.25, 1.0, -0.55), c: [0.15, 0.5, 0.38], r: 1.0 },                               // rack LEDs
      { p: v3(0.2, 1.7, 2.6), c: [0.35, 0.45, 0.85], r: 4.5 },                                  // a cool navy fill from the front
      { p: v3(-0.2, 2.3, -0.9), c: [0.5, 0.42, 0.3], r: 1.0 },                                  // spill of the cable onto the sign + ceiling
    ];
    setLights(S, L, [0.5, 0.6, 1.05], [0.2, 0.21, 0.34]);
    // the stripe flows along the cable (1.5 m/s); the rack LEDs swap drawings every 8 frames (staggered per rack)
    const off = ((t * 1.5) / (CB.x1 - CB.x0 + 0.4)) % 1, ua = this.cableUv.array as Float32Array;
    for (let i = 1; i < ua.length; i += 2) ua[i] = this.cableV0[i] + off;
    this.cableUv.needsUpdate = true;
    this.ledMats.forEach((m, i) => { const ph = Math.floor((f + i * 5) / 8) % 2; if (m.map !== this.ledTex[i][ph]) { m.map = this.ledTex[i][ph]; m.needsUpdate = true; } });
    void FPS; void this.lampBulb;
  }
}
