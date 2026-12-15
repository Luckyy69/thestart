// OWNER: agent a (sets). THE STOMACH (local to STOMACH; shots 2-4: looks "factory" -> "warning"). World-lit (bridge two-tone: the look's
// lit / shade colours + the world "sun" = THE BIG LAMP's key, STOMACH_KEY 95 / 52), so cast, body, props and set agree.
//   A COSY PINK FACTORY ROOM (closed, cute, never anatomical): soft pink plaster walls (plasterTex) over a deeper pink wainscot, a cream
//     dado rail with a row of BRASS RIVETS, a cream picture rail up top, a chunky rounded cream CORNICE along the ceiling, rounded
//     cream corner pilasters with brass caps, sunny-yellow + plum HAZARD-STRIPE skirting, a warm CHECKED floor (floorTex), rounded cream
//     ceiling BEAMS running front-to-back, round PORTHOLES on the side walls (a soft pink glow, brass rings + bolts), two WORDLESS brass
//     wall dials. Brass = short decorative fittings only (rings, rivets, bolts, caps, the lamp's ceiling rose): NO pipes, hoses, tubes or
//     cables anywhere (QA: tube shapes).
//   THE POOL BASIN (POOL_C, POOL_W x POOL_D): a raised ROUNDED-rect rim (RIM_H tall, RIM_T thick, bevelled) in cream-pink tiles (rimTex) with
//     a hazard band near its top; inside a dark-green liner + floor down below ACID_Y (the lime acid SURFACE + bubbles are body's).
//   THE WALKWAY (WALK_Z0..WALK_Z1): a thin lilac-steel tread plate (treadTex: diamonds + rivets) with low yellow kerbs beside the basin.
//   THE LINING WALL (the back wall): a dusty-rose BRICK BASE up to TILE_Y0, a chunky rounded cream FRAME round the tile band with brass
//     corner bolts (the band itself stays EMPTY + flat: body's tiles at TILE_Z), plain plaster above (body's plate / gauge / calendar).
//   THE CEILING: plaster with THE HATCH opening (a round hole over the pool + a short dark well + a cream ring with brass bolts: the door
//     is body's), a brass ceiling rose at THE LAMP (the fixture is body's).
//   THE REBUILD (shot 4 only, set on the cut 491 -> off on 595): the construction zone: the band frame's top + bottom bars WRAPPED in hazard stripes, hazard
//     tape lines on the walkway framing the band + two hazard-chevron boards on the wainscot either side of the brick base (flat, brass
//     screws). Cones, the tile stack,
//     the bucket + the toolbox are props'.
//   Keep clear: the gauge pedestal + the monitor cart + the lamp + the hatch door (body's), Tummy's spots + the crew's walkway line, the
//     watermark corner (inWatermarkStomach: dressing there is dropped).
import * as THREE from "three";
import { STOMACH, SM_PAL } from "./story";
import { STOMACHD, inWatermarkStomach } from "./sets_layout";
import { Bat, TRS, flat, wallZ, wallX } from "./sets_kit";
import { hm, hp, um } from "./sets_mat";
import { plasterTex, floorTex, rimTex, brickTex, treadTex, hazTex, portTex, dialTex, brassTex, repT } from "./sets_smtex";

const H = STOMACHD;
const W = (x: number, y: number, z: number) => new THREE.Vector3(STOMACH[0] + x, STOMACH[1] + y, STOMACH[2] + z);
/** a rounded rectangle path (centre 0, half sizes a / b, corner radius r) */
const rrShape = (a: number, b: number, r: number, path: THREE.Path = new THREE.Shape()) => {
  r = Math.min(r, a - 1e-3, b - 1e-3);
  path.moveTo(-a + r, -b); path.lineTo(a - r, -b); path.absarc(a - r, -b + r, r, -Math.PI / 2, 0, false);
  path.lineTo(a, b - r); path.absarc(a - r, b - r, r, 0, Math.PI / 2, false);
  path.lineTo(-a + r, b); path.absarc(-a + r, b - r, r, Math.PI / 2, Math.PI, false);
  path.lineTo(-a, -b + r); path.absarc(-a + r, -b + r, r, Math.PI, Math.PI * 1.5, false);
  return path;
};
/** a horizontal rounded-rect RING (outer a0 x b0 r0, hole a1 x b1 r1), y0..y1, optional bevel; local to the pool centre */
const ringGeo = (a0: number, b0: number, r0: number, a1: number, b1: number, r1: number, y0: number, y1: number, bevel = 0) => {
  const s = rrShape(a0 - bevel, b0 - bevel, Math.max(0.02, r0 - bevel)) as THREE.Shape;
  const hole = new THREE.Path(); rrShape(a1 + bevel, b1 + bevel, r1 + bevel, hole); s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0 - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 12 });
  g.rotateX(-Math.PI / 2); g.translate(0, y0 + bevel, 0);
  return g;
};

export class StomachShell {
  root = new THREE.Group();
  private zone = new THREE.Group();
  private hatchG = new THREE.Group();
  private patchG = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...STOMACH); this.root.add(g);
    const x0 = H.x0, x1 = H.x1, bz = H.backZ, fz = H.frontZ, ce = H.ceil, Lz = fz - bz, DADO = H.tileY0 - 0.04;
    // ---- materials (two-tone, world-lit; uv in metres) ----
    const wallM = hm("smWall", { map: repT(plasterTex(), 0.5, 0.5) });
    const wallDS = hm("smWallDS", { map: repT(plasterTex(), 0.5, 0.5), side: THREE.DoubleSide });
    const wainM = hm("smWain", { map: repT(plasterTex("wain", "#ee9cb0"), 0.5, 0.5) });
    const wainDS = hm("smWainDS", { map: repT(plasterTex("wain", "#ee9cb0"), 0.5, 0.5), side: THREE.DoubleSide });
    const ceilM = hm("smCeil", { map: repT(plasterTex("ceil", "#fbd2da"), 0.5, 0.5), side: THREE.DoubleSide, emissive: new THREE.Color("#5a2c3c") });   // lifted: the lamp lights it from below
    const floorM = hm("smFloor", { map: floorTex() });
    const rimM = hm("smRim", { map: repT(rimTex(), 1 / 0.6, 1 / 0.6) });
    const brickM = hm("smBrick", { map: repT(brickTex(), 1 / 1.2, 1 / 1.2) });
    const treadM = hm("smTread", { map: treadTex() });
    const trimM = hm("smTrim", { color: SM_PAL.trim });
    const brassM = hp("smBrass", { map: brassTex(), shininess: 60, specular: "#fff0c0" });
    const linerM = hm("smLiner", { color: "#2f7a3e" });
    const kerbM = hm("smKerb", { color: SM_PAL.hazard });
    const well = hm("smWell", { color: "#6a2e4e", side: THREE.DoubleSide });
    const B = new Bat(), BS = new Bat();   // B = no sun shadows (the shell); BS = casts (the rim, the frame, small fittings)

    // ---------------- floor, walls, ceiling ----------------
    B.add(flat(x0, bz, x1, fz, 0), floorM);
    B.add(wallZ(x0, x1, 0, DADO, bz), wainM); B.add(wallZ(x0, x1, DADO, ce, bz), wallM);
    { const fw = new THREE.PlaneGeometry(x1 - x0, ce); fw.rotateY(Math.PI); B.add(fw, wallM, TRS((x0 + x1) / 2, ce / 2, fz)); }
    for (const x of [x0, x1]) { B.add(wallX(x, bz, fz, 0, DADO), wainDS); B.add(wallX(x, bz, fz, DADO, ce), wallDS); }
    // the ceiling with THE HATCH hole (shape y = world z), a short dark well above it + a cap
    const hr = H.hatchD / 2 + 0.03;
    { const s = new THREE.Shape(); s.moveTo(x0, bz); s.lineTo(x1, bz); s.lineTo(x1, fz); s.lineTo(x0, fz); s.lineTo(x0, bz);
      const hole = new THREE.Path(); hole.absarc(H.hatch[0], H.hatch[2], hr, 0, Math.PI * 2, true); s.holes.push(hole);
      const cg = new THREE.ShapeGeometry(s, 32); cg.rotateX(Math.PI / 2); cg.translate(0, ce, 0); B.add(cg, ceilM); }
    // (cam pass) the hatch well + ring live in their own group, shown in shot 2 only; shots 3-4 see a plain ceiling patch (keeps C3wall /
    // C4crew's watermark corner clear)
    const HB = new Bat(), PB = new Bat();
    HB.add(new THREE.CylinderGeometry(hr, hr, 0.5, 32, 1, true), well, TRS(H.hatch[0], ce + 0.25, H.hatch[2]));
    HB.add(new THREE.CircleGeometry(hr, 32), well, TRS(H.hatch[0], ce + 0.5, H.hatch[2], 0, Math.PI / 2));
    HB.torus(trimM, hr + 0.05, 0.055, TRS(H.hatch[0], ce - 0.03, H.hatch[2], 0, Math.PI / 2), undefined, Math.PI * 2, 12);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; HB.sph(brassM, TRS(H.hatch[0] + Math.cos(a) * (hr + 0.05), ce - 0.085, H.hatch[2] + Math.sin(a) * (hr + 0.05), 0, 0, 0, 0.025), 8); }
    PB.add(new THREE.CircleGeometry(hr + 0.02, 32), ceilM, TRS(H.hatch[0], ce - 0.002, H.hatch[2], 0, Math.PI / 2));
    this.hatchG.position.set(...STOMACH); HB.build(this.hatchG, false); this.root.add(this.hatchG);
    this.patchG.position.set(...STOMACH); PB.build(this.patchG, false); this.root.add(this.patchG);
    // THE LAMP's brass ceiling rose (the stem + shade are body's)
    BS.cyl(brassM, 0.15, 0.18, 0.05, 24, TRS(H.lamp[0], ce - 0.025, H.lamp[2]));
    // ---------------- trims: cornice, dado + picture rails, pilasters, skirting, rivets ----------------
    B.rbox(trimM, x1 - x0, 0.22, 0.2, 0.08, TRS((x0 + x1) / 2, ce - 0.11, bz + 0.1));                                   // back cornice
    for (const x of [x0, x1]) B.rbox(trimM, 0.2, 0.22, Lz, 0.08, TRS(x + (x < 0 ? 0.1 : -0.1), ce - 0.11, (bz + fz) / 2));  // side cornices
    for (const x of [x0, x1]) { B.rbox(trimM, 0.3, ce, 0.3, 0.12, TRS(x + (x < 0 ? 0.1 : -0.1), ce / 2, bz + 0.1));
      BS.sph(brassM, TRS(x + (x < 0 ? 0.12 : -0.12), 1.35, bz + 0.26, 0, 0, 0, [0.07, 0.05, 0.07]), 12); }
    const fx0 = H.tileX0 - 0.12, fx1 = H.tileX0 + H.tileW + 0.12;                                                       // the band frame's outer x
    for (const [a, b] of [[x0 + 0.25, fx0], [fx1, x1 - 0.25]]) {
      BS.rbox(trimM, b - a, 0.08, 0.07, 0.03, TRS((a + b) / 2, DADO - 0.04 + 0.04, bz + 0.035));                         // dado rail
      for (let x = a + 0.15; x < b - 0.1; x += 0.3) if (!inWatermarkStomach(W(x, DADO + 0.11, bz), 0.04)) BS.sph(brassM, TRS(x, DADO + 0.11, bz + 0.012, 0, 0, 0, [0.022, 0.022, 0.012]), 8);
    }
    B.rbox(trimM, x1 - x0 - 0.5, 0.07, 0.06, 0.025, TRS(0, 3.62, bz + 0.03));                                             // picture rail
    for (const x of [x0, x1]) B.rbox(trimM, 0.07, 0.08, Lz - 0.4, 0.03, TRS(x + (x < 0 ? 0.035 : -0.035), DADO, (bz + fz) / 2 + 0.2));
    // hazard skirting (back + sides; the brick base sits in front of the back strip's middle)
    const haz = (key: string, len: number) => hm("smHaz" + key, { map: repT(hazTex(), len / 0.56, 1) });
    { const p = new THREE.PlaneGeometry(x1 - x0, 0.14); B.add(p, haz("B", x1 - x0), TRS((x0 + x1) / 2, 0.07, bz + 0.006)); }
    for (const x of [x0, x1]) { const p = new THREE.PlaneGeometry(Lz, 0.14); B.add(p, haz("S" + x, Lz), TRS(x + (x < 0 ? 0.006 : -0.006), 0.07, (bz + fz) / 2, x < 0 ? Math.PI / 2 : -Math.PI / 2)); }
    // ceiling beams (rounded, cream, front-to-back; clear of the lamp, the hatch + every camera's watermark corner)
    for (const x of [-3.7, -2.7, 2.7, 3.7]) B.rbox(trimM, 0.26, 0.2, Lz - 0.3, 0.08, TRS(x, ce - 0.1, (bz + fz) / 2 + 0.15));

    // ---------------- THE LINING WALL: brick base + the band frame ----------------
    BS.box(brickM, fx0, 0, bz, fx1, H.tileY0 - 0.12, bz + 0.06);
    BS.rbox(trimM, fx1 - fx0, 0.12, 0.11, 0.04, TRS(0 + (fx0 + fx1) / 2, H.tileY0 - 0.06, bz + 0.055));                   // bottom bar (a ledge)
    BS.rbox(trimM, fx1 - fx0, 0.12, 0.11, 0.04, TRS((fx0 + fx1) / 2, H.tileY0 + H.tileH + 0.06, bz + 0.055));             // top bar
    for (const x of [fx0 + 0.06, fx1 - 0.06]) BS.rbox(trimM, 0.12, H.tileH + 0.24, 0.11, 0.04, TRS(x, H.tileY0 + H.tileH / 2, bz + 0.055));
    for (const [x, y] of [[fx0 + 0.06, H.tileY0 - 0.06], [fx1 - 0.06, H.tileY0 - 0.06], [fx0 + 0.06, H.tileY0 + H.tileH + 0.06], [fx1 - 0.06, H.tileY0 + H.tileH + 0.06],
      [fx0 + 0.06, H.tileY0 + H.tileH / 2], [fx1 - 0.06, H.tileY0 + H.tileH / 2], [0, H.tileY0 + H.tileH + 0.06]])
      if (!inWatermarkStomach(W(x, y, bz + 0.11), 0.06)) BS.sph(brassM, TRS(x, y, bz + 0.112, 0, 0, 0, [0.03, 0.03, 0.018]), 10);

    // ---------------- THE POOL BASIN ----------------
    const P = H.pool, hw = H.poolW / 2, hd = H.poolD / 2, rt = H.rimT;
    const basin = new Bat();
    basin.add(ringGeo(hw + rt, hd + rt, 0.55, hw, hd, 0.34, 0, H.rimH, 0.045), rimM);
    basin.add(ringGeo(hw + rt + 0.006, hd + rt + 0.006, 0.556, hw + rt - 0.03, hd + rt - 0.03, 0.5, H.rimH - 0.17, H.rimH - 0.08), hm("smHazRim", { map: repT(hazTex(), 1 / 0.56, 1 / 0.09) }));
    basin.add(ringGeo(hw - 0.004, hd - 0.004, 0.336, hw - 0.05, hd - 0.05, 0.3, 0.03, H.acidY - 0.02), linerM);
    { const fl = new THREE.ShapeGeometry(rrShape(hw - 0.004, hd - 0.004, 0.336) as THREE.Shape, 12); fl.rotateX(-Math.PI / 2); fl.translate(0, 0.03, 0); basin.add(fl, linerM); }
    for (const m of basin.build(g, true)) m.position.set(P[0], P[1], P[2]), m.updateMatrix();
    // ---------------- THE WALKWAY ----------------
    B.box(treadM, x0, 0, bz, x1, 0.012, H.walkZ1 + 0.02);
    for (const [a, b] of [[x0 + 0.2, P[0] - hw - rt - 0.08], [P[0] + hw + rt + 0.08, x1 - 0.2]]) BS.rbox(kerbM, b - a, 0.08, 0.1, 0.035, TRS((a + b) / 2, 0.04, H.walkZ1 - 0.02));

    // ---------------- PORTHOLES (side walls) + WORDLESS WALL DIALS (back wall) ----------------
    const glassM = um("smPortGlass", { map: portTex(), color: new THREE.Color(1.05, 1.0, 1.0) });
    for (const x of [x0, x1]) for (const z of [-1.1, 2.2]) {
      const s = x < 0 ? 1 : -1, ry = s > 0 ? Math.PI / 2 : -Math.PI / 2;
      if (inWatermarkStomach(W(x, 2.15, z), 0.55)) continue;
      B.add(new THREE.CircleGeometry(0.4, 40), glassM, TRS(x + s * 0.012, 2.15, z, ry));
      BS.torus(brassM, 0.44, 0.06, TRS(x + s * 0.03, 2.15, z, ry), undefined, Math.PI * 2, 12);
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; BS.sph(brassM, TRS(x + s * 0.06, 2.15 + Math.sin(a) * 0.44, z + Math.cos(a) * 0.44, 0, 0, 0, 0.026), 8); }
    }
    const dials: [number, number, number, number][] = [[-2.35, 1.95, 0.27, 0], [2.6, 1.65, 0.22, 1]];
    for (const [x, y, rad, v] of dials) {
      if (inWatermarkStomach(W(x, y, bz), rad + 0.1)) continue;
      B.add(new THREE.CircleGeometry(rad, 36), hm("smDial" + v, { map: dialTex(v) }), TRS(x, y, bz + 0.03));
      BS.torus(brassM, rad + 0.02, 0.035, TRS(x, y, bz + 0.03), undefined, Math.PI * 2, 10);
    }
    B.build(g, false);
    BS.build(g, true);

    // ---------------- THE REBUILD's construction zone (shot 4 only) ----------------
    const Z = new Bat(), tapeM = hm("smTape", { map: repT(hazTex(), (fx1 - fx0 + 0.6) / 0.56, 1), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    for (const z of [bz + 0.12, H.walkZ1 - 0.1]) { const t = new THREE.PlaneGeometry(fx1 - fx0 + 0.6, 0.08); t.rotateX(-Math.PI / 2); Z.add(t, tapeM, TRS(0, 0.014, z)); }
    const boardM = hm("smChev", { map: repT(hazTex(), 0.6, 4.5) });
    for (const [a, b] of [[fx0 - 0.42, fx0 - 0.08], [fx1 + 0.08, fx1 + 0.42]]) {
      if (inWatermarkStomach(W((a + b) / 2, 0.45, bz), 0.4)) continue;
      Z.add(new THREE.BoxGeometry(b - a, 0.6, 0.025), boardM, TRS((a + b) / 2, 0.45, bz + 0.02));
      for (const [dx, dy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) Z.add(new THREE.SphereGeometry(1, 8, 6), brassM, TRS((a + b) / 2 + dx * ((b - a) / 2 - 0.04), 0.45 + dy * 0.26, bz + 0.035, 0, 0, 0, [0.018, 0.018, 0.01]));
    }
    // the band frame wrapped in hazard stripes (reads from every shot-4 camera: the construction zone round the wall being rebuilt)
    const fw = fx1 - fx0 + 0.024;
    const zH = hm("smZoneH", { map: repT(hazTex(), fw / 0.42, 1) });   // (only the horizontal bars: the side bars stay cream, calm beside Tummy's face)
    for (const y of [H.tileY0 - 0.06, H.tileY0 + H.tileH + 0.06]) Z.rbox(zH, fw, 0.135, 0.12, 0.045, TRS((fx0 + fx1) / 2, y, bz + 0.056));
    this.zone.position.set(...STOMACH);
    Z.build(this.zone, false);
    this.root.add(this.zone);
  }
  update(id: number, _t: number, _f: number) { this.zone.visible = id === 4; this.hatchG.visible = id === 2; this.patchG.visible = id !== 2; }
}
