// OWNER: agent a (sets). THE BOOTH inside his head (local to BOOTH; shot 3: looks "booth" -> "projector" 644-662), lit by its OWN rig
// (sets_kit imat, blended booth -> projector by rigAt exactly like world.lookAt):
//   A CLOSED, cosy projection / control booth (NOT anatomy, NO words): honey wood boards on the floor + a round ringed rug, a warm wood
//   wainscot with a brass chair rail, quilted button-tufted cream padding above, a padded tufted ceiling crossed by wooden beams (never a flat
//   dark band), a brass-trimmed front wall behind every camera.
//   THE EYE-WINDOW: a round HOLE cut in the back wall (EYE_L, EYE_R) with a chunky riveted brass bezel + a short dark tunnel and a backstop
//   (body's iris + live picture fill it; no void even with the iris open).
//   THE PORTHOLE (PORT_L, PORT_R): a riveted brass porthole cut through the back wall; behind it the painted evening sky with the LOW SUN
//   (emissive) = THE visible key source before the turn; the rig's low sun comes in through it (an oval aperture).
//   CONSOLES: an L of low navy desks in the back-left corner (under the porthole) + one along the right wall, with painted dials (needles, no
//   numerals), knobs and little glowing lamp domes (amber / teal / red; steady: shot 3 is not in the loop). Clear of the switch, the
//   operator, the projector, the lightbox, the bin and the editor's walk line.
//   TWO PENDANT LAMPS (cord, a brass-rimmed green enamel shade, a visible bulb) hang from the ceiling beams (dropped automatically when one
//   would show in the watermark corner of a still booth camera).
//   THE TURN (644-662): the rig blends to "projector": the projector's lamp becomes a warm point light at its lens (projectorAt.on: the burst)
//   + a soft-edged warm SPOT from the lens onto the eye-window wall (cause + effect in one frame), the shade warms.
import * as THREE from "three";
import { BOOTH, Look } from "./story";
import { BOOTHD, worldSun, rigAt, inWatermarkOf } from "./sets_layout";
import { projectorAt } from "./body";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, Aperture, LDef, MOpt, shapeWall, rectPts, ellPts } from "./sets_kit";
import * as T from "./sets_mitex";

const D = BOOTHD, X0 = D.x0, X1 = D.x1, BZ = D.backZ, FZ = D.frontZ, CEIL = D.ceil;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(BOOTH[0] + x, BOOTH[1] + y, BOOTH[2] + z);
const TAU = Math.PI * 2, WAIN = 0.84;
/** the console lamp domes (local) + their colours (lightfx glows) */
export const CONSOLE_LAMPS: { p: THREE.Vector3; c: string }[] = [];
/** the pendant bulbs actually built (local) */
export const PENDANTS: THREE.Vector3[] = [];
/** the porthole's sky disc (local centre) */
export const PORT_SKY = v3(D.port[0], D.port[1], BZ - 0.16);

type Rig = { au: C3; ad: C3; sun: C3; port: C3; lamps: C3; pend: C3; cool: C3; eye: C3; lens: C3; flood: C3; beam: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  booth: { au: [0.36, 0.4, 0.64], ad: [0.2, 0.2, 0.34], sun: [2.4, 1.55, 0.9], port: [0.9, 0.55, 0.32], lamps: [0.5, 0.36, 0.2], pend: [0.75, 0.55, 0.3], cool: [0.16, 0.2, 0.42], eye: [0.26, 0.32, 0.42], lens: [0, 0, 0], flood: [0, 0, 0], beam: [0, 0, 0] },
  projector: { au: [0.48, 0.42, 0.44], ad: [0.28, 0.22, 0.24], sun: [1.6, 1.05, 0.6], port: [0.6, 0.38, 0.22], lamps: [0.42, 0.3, 0.16], pend: [0.55, 0.4, 0.22], cool: [0.12, 0.12, 0.26], eye: [0.2, 0.22, 0.26], lens: [3.2, 2.2, 1.0], flood: [0.7, 0.46, 0.22], beam: [3.2, 2.4, 1.25] },
};

export class BoothShell {
  root = new THREE.Group();
  private S = lset();
  private ap: Aperture;
  private ems: [THREE.ShaderMaterial, C3][] = [];
  constructor() {
    const G = this.root, S = this.S, b = new Bat(), c = new Bat();
    G.position.set(...BOOTH);   // geometry is built LOCAL to the place; the rig's lights / apertures are WORLD (W)
    this.ap = { c: W(D.port[0], D.port[1], BZ - 0.08), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: D.portR * 0.92, hh: D.portR * 0.92, bays: 1, pier: 0, arch: "oval", cols: 0, rows: 0, bar: 0 };
    // ---- materials ----
    const quilt = imat(S, { map: T.quiltTex("cream", "#f4d8b0"), rep: [2.2, 2.2], self: [0.06, 0.05, 0.04], rim: 0.04 });
    const quiltC = imat(S, { map: T.quiltTex("ceil", "#f0d0a8"), rep: [2, 2], self: [0.16, 0.13, 0.1], rim: 0.02 });
    const boards = imat(S, { map: T.boardsTex("booth", "#c8844a", "#6a3a1a"), rep: [1.4, 1.4], spec: 40, specK: 0.25 });
    const wain = imat(S, { map: T.boardsTex("wain", "#b8743a", "#6a3a1a"), spec: 40, specK: 0.2, rim: 0.05 });
    const brass = imat(S, { col: "#ffffff", spec: 70, specK: 1.0, rim: 0.35 });
    const wood = imat(S, { col: "#ffffff", spec: 40, specK: 0.3, rim: 0.08 });
    const paint = imat(S, { col: "#ffffff", rim: 0.06 });
    const navy = imat(S, { col: "#ffffff", spec: 50, specK: 0.4, rim: 0.12 });
    const em = (e: C3, o: MOpt = {}) => { const m = imat(S, { em: e, ...o }); this.ems.push([m, e]); return m; };
    // ================================================== THE SHELL
    b.add(flat(X0, BZ, X1, FZ, 0), boards);
    b.add(flat(X0, BZ, X1, FZ, CEIL), quiltC);
    // the back wall: padding with the two round holes (the eye-window + the porthole)
    const eye = D.eye, port = D.port;
    b.add(shapeWall(rectPts(X0, X1, WAIN, CEIL), [ellPts(eye[0], eye[1], D.eyeR, D.eyeR, 64), ellPts(port[0], port[1], D.portR, D.portR, 40)], (u, v) => v3(u, v, BZ)), quilt);
    b.add(wallZ(X0, X1, 0, WAIN, BZ), wain);
    b.add(wallX(X0, BZ, FZ, WAIN, CEIL), quilt); b.add(wallX(X0, BZ, FZ, 0, WAIN), wain);
    b.add(wallX(X1, BZ, FZ, WAIN, CEIL), quilt); b.add(wallX(X1, BZ, FZ, 0, WAIN), wain);
    b.add(wallZ(X0, X1, WAIN, CEIL, FZ), quilt); b.add(wallZ(X0, X1, 0, WAIN, FZ), wain);
    // brass chair rail, a dark wood skirting, a wood cornice (every wall)
    const brassC = "#d8a83a", skirt = "#5a3018", corn = "#e0a868";   // a light honey cornice: no dark band through the watermark in the glides
    const eyeGap: [number, number] = [eye[0] - D.eyeR - 0.13, eye[0] + D.eyeR + 0.13];
    for (const [a, bb] of [[X0, eyeGap[0]], [eyeGap[1], X1]] as [number, number][]) c.box(brass, a, WAIN - 0.02, BZ, bb, WAIN + 0.03, BZ + 0.035, brassC);
    c.box(wood, X0, 0, BZ, X1, 0.1, BZ + 0.025, skirt); c.box(wood, X0, CEIL - 0.08, BZ, X1, CEIL, BZ + 0.06, corn);
    c.box(brass, X0, WAIN - 0.02, FZ - 0.035, X1, WAIN + 0.03, FZ, brassC); c.box(wood, X0, 0, FZ - 0.025, X1, 0.1, FZ, skirt); c.box(wood, X0, CEIL - 0.08, FZ - 0.06, X1, CEIL, FZ, corn);
    for (const [x, s] of [[X0, 1], [X1, -1]] as [number, number][]) {
      c.box(brass, x, WAIN - 0.02, BZ, x + s * 0.035, WAIN + 0.03, FZ, brassC);
      c.box(wood, x, 0, BZ, x + s * 0.025, 0.1, FZ, skirt); c.box(wood, x, CEIL - 0.08, BZ, x + s * 0.06, CEIL, FZ, corn);
    }
    // (no ceiling beams: their dark bands swept through the watermark corner in the glides; the tufted ceiling + cornice read as a ceiling)
    // the round rug in the middle of the floor
    const rug = new THREE.CircleGeometry(1.25, 64); rug.rotateX(-Math.PI / 2);
    c.add(rug, imat(S, { map: T.rugTex(), rim: 0.02 }), TRS(0.05, 0.004, -0.2));
    // ================================================== THE EYE-WINDOW bezel (riveted brass) + tunnel + backstop
    {
      const [ex, ey] = eye, r = D.eyeR;
      c.torus(brass, r + 0.02, 0.05, TRS(ex, ey, BZ + 0.025), brassC, TAU, 14);
      const ring = new THREE.RingGeometry(r + 0.05, r + 0.14, 64, 1);
      c.add(ring, brass, TRS(ex, ey, BZ + 0.012), "#c8983a");
      for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU; c.sph(brass, TRS(ex + Math.cos(a) * (r + 0.1), ey + Math.sin(a) * (r + 0.1), BZ + 0.02, 0, 0, 0, 0.014), 8, "#f0d070"); }
      const tun = new THREE.CylinderGeometry(r + 0.01, r + 0.01, 0.3, 48, 1, true); tun.rotateX(Math.PI / 2);
      c.add(tun, paint, TRS(ex, ey, BZ - 0.15), "#2a2440");
      c.add(new THREE.CircleGeometry(r + 0.02, 48), paint, TRS(ex, ey, BZ - 0.3), "#1a1830");
    }
    // ================================================== THE PORTHOLE (riveted brass, the low-sun sky behind)
    {
      const [px, py] = port, r = D.portR;
      c.torus(brass, r + 0.015, 0.04, TRS(px, py, BZ + 0.02), brassC, TAU, 12);
      c.add(new THREE.RingGeometry(r + 0.04, r + 0.1, 48, 1), brass, TRS(px, py, BZ + 0.01), "#c8983a");
      for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU; c.sph(brass, TRS(px + Math.cos(a) * (r + 0.07), py + Math.sin(a) * (r + 0.07), BZ + 0.016, 0, 0, 0, 0.011), 8, "#f0d070"); }
      const tun = new THREE.CylinderGeometry(r, r, 0.16, 40, 1, true); tun.rotateX(Math.PI / 2);
      c.add(tun, paint, TRS(px, py, BZ - 0.08), "#c8a888");
      b.add(new THREE.CircleGeometry(r, 40), em([1.1, 1.02, 0.95], { map: T.portSkyTex(), emap: true }), TRS(px, py, PORT_SKY.z));
    }
    // ================================================== CONSOLES (navy desks: a sloped dial face, a brass edge, lamp domes)
    const lampCols = ["#ffb040", "#5ae8c8", "#ff5a4a", "#ffd870"];
    const desk = (x0: number, x1: number, z0: number, z1: number, along: "x" | "z", face: number, seed: number) => {
      // body + a sloped top facing the room (face: +1 = toward +z / +x)
      c.box(navy, x0, 0, z0, x1, 0.72, z1, "#3a4a7a");
      const L = along === "x" ? x1 - x0 : z1 - z0, dep = along === "x" ? z1 - z0 : x1 - x0, n = Math.max(2, Math.round(L / 0.4));
      const top = new THREE.PlaneGeometry(L, dep * 1.08);
      const mat = imat(S, { map: T.dialsTex("d" + seed, n), self: [0.08, 0.08, 0.1], spec: 40, specK: 0.3, rim: 0.05 });
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, tilt = 0.42;
      if (along === "x") c.add(top, mat, TRS(cx, 0.8, cz, 0, -Math.PI / 2 + tilt * face, 0));
      else c.add(top, mat, TRS(cx, 0.8, cz, face > 0 ? Math.PI / 2 : -Math.PI / 2, -Math.PI / 2 + tilt, 0));
      // the back riser (behind the slope) + brass edge
      if (along === "x") { const zb = face > 0 ? z0 : z1; c.box(navy, x0, 0.72, Math.min(zb, zb - face * 0.06), x1, 0.94, Math.max(zb, zb - face * 0.06) + 0.0, "#2e3c66"); }
      else { const xb = face > 0 ? x0 : x1; c.box(navy, Math.min(xb, xb + face * 0.06), 0.72, z0, Math.max(xb, xb + face * 0.06), 0.94, z1, "#2e3c66"); }
      if (along === "x") c.box(brass, x0, 0.7, face > 0 ? z1 - 0.01 : z0, x1, 0.73, face > 0 ? z1 + 0.01 : z0 + 0.02, brassC);
      else c.box(brass, face > 0 ? x1 - 0.01 : x0 - 0.01, 0.7, z0, face > 0 ? x1 + 0.01 : x0 + 0.01, 0.73, z1, brassC);
      // lamp domes along the riser
      for (let k = 0; k < n; k++) {
        const u = (k + 0.5) / n, col = lampCols[(k + seed) % lampCols.length];
        const p = along === "x" ? v3(x0 + u * L, 0.97, face > 0 ? z0 + 0.03 : z1 - 0.03) : v3(face > 0 ? x0 + 0.03 : x1 - 0.03, 0.97, z0 + u * L);
        c.cyl(brass, 0.035, 0.04, 0.03, 14, TRS(p.x, p.y - 0.02, p.z), brassC);
        const e = new THREE.Color(col);
        c.add(new THREE.SphereGeometry(0.03, 14, 8, 0, TAU, 0, Math.PI / 2), em([e.r * 1.2, e.g * 1.2, e.b * 1.2]), TRS(p.x, p.y - 0.005, p.z), "#ffffff");
        CONSOLE_LAMPS.push({ p: v3(p.x, p.y + 0.01, p.z), c: col });
      }
    };
    desk(X0, -1.15, BZ, BZ + 0.48, "x", 1, 1);        // back-left, under the porthole
    desk(X0, X0 + 0.48, BZ + 0.48, -0.55, "z", 1, 2);  // left wall
    desk(X1 - 0.48, X1, 0.25, 1.65, "z", -1, 3);       // right wall
    // ================================================== TWO PENDANT LAMPS (cord, green enamel shade, visible bulb)
    for (const [x, z, by] of [[0.95, -0.55, 2.05], [1.6, 1.0, 2.2], [1.15, 1.6, 2.2]] as [number, number, number][]) {
      const bulb = v3(x, by, z);
      if (inWatermarkOf([3], W(x, by + 0.08, z), 0.22, true)) continue;
      if (PENDANTS.length >= 2) break;
      PENDANTS.push(bulb);
      c.rod(paint, v3(x, CEIL, z), v3(x, by + 0.16, z), 0.006, 6, "#241726");
      c.cyl(brass, 0.025, 0.03, 0.05, 12, TRS(x, by + 0.15, z), brassC);
      c.lathe(paint, [[0.03, 0.14], [0.06, 0.1], [0.15, 0.0], [0.16, -0.01], [0.155, -0.02]], TRS(x, by + 0.02, z), 28, "#2a8a6a");
      c.torus(brass, 0.158, 0.008, TRS(x, by + 0.0, z, 0, Math.PI / 2), brassC);
      c.sph(em([1.3, 1.15, 0.85], { col: "#000000" }), TRS(x, by + 0.02, z, 0, 0, 0, 0.045), 14, "#ffffff");
    }
    b.build(G, false); c.build(G, false);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.booth) as Rig, sun = worldSun(id), P = projectorAt(id, t);
    const on = Math.min(1, P.on);
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.1; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, this.ap); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...BOOTH);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, FZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.55;
    for (const v of S.u.uSp2C.value as THREE.Vector3[]) v.set(0, 0, 0);
    (S.u.uBand.value as THREE.Vector4).set(0, 1, 0, 0);
    // THE TURN: a soft warm SPOT from the projector's lens onto the eye-window wall (cone ~ 0.42 rad, a wide soft edge)
    const lens = v3(...P.lens), tgt = W(D.eye[0], D.eye[1], BZ), dir = tgt.clone().sub(lens).normalize();
    (S.u.uSpP.value as THREE.Vector4).set(lens.x, lens.y, lens.z, Math.cos(0.4));
    (S.u.uSpD.value as THREE.Vector3).copy(dir);
    (S.u.uSpC.value as THREE.Vector3).set(rg.beam[0] * on, rg.beam[1] * on, rg.beam[2] * on);
    const lp = (i: number) => PENDANTS[i] ?? v3(0, -99, 0);
    const L: LDef[] = [
      { p: W(D.port[0] + 0.1, D.port[1] - 0.1, BZ + 0.35), c: rg.port, r: 0.85 },                 // the porthole's warm glow
      { p: W(-1.7, 1.15, -1.3), c: rg.lamps, r: 0.8 }, { p: W(1.9, 1.15, 0.95), c: rg.lamps, r: 0.8 },   // the console lamps
      { p: W(lp(0).x, lp(0).y - 0.15, lp(0).z), c: rg.pend, r: 1.15 }, { p: W(lp(1).x, lp(1).y - 0.15, lp(1).z), c: rg.pend, r: 1.15 },
      { p: W(0, 2.0, 1.8), c: rg.cool, r: 3.4 },                                                    // the cool shade fill
      { p: W(D.eye[0], D.eye[1], BZ + 0.45), c: rg.eye, r: 0.8 },                                  // the eye-window's screen glow
      { p: lens.clone().add(dir.clone().multiplyScalar(0.12)), c: [rg.lens[0] * on, rg.lens[1] * on, rg.lens[2] * on], r: 0.9 },   // the lamp at the lens
      { p: W(0, 1.6, -0.6), c: [rg.flood[0] * on, rg.flood[1] * on, rg.flood[2] * on], r: 2.6 },   // the warm flood
      { p: W(0, 1.5, 4.0), c: [rg.cool[0] * 0.8, rg.cool[1] * 0.8, rg.cool[2] * 0.8], r: 2.2 },     // the front of the booth
    ];
    setLights(S, L, rg.au, rg.ad);
    for (const [m, e] of this.ems) (m.uniforms.uEm.value as THREE.Vector3).set(...e);
  }
}
