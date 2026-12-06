// OWNER: agent b (interior / props). The PROPS of "Blind Spot" (pure functions of (id, t); world coordinates; frustumCulled = false):
//   STREET (1-4, 10): street dressing the set does not own (a bench, a bicycle against a wall, flower tubs, a sandwich board WITHOUT
//     words, a lamp post or two, a paint can + brush left on the pavement in 10 = a background gag: the painter was here) + THE FLOATING
//     PATCH (shot 10 only: patchSt): a neat square of painted "street" (the awning stripes + sky + a bit of house continued, slightly too
//     neat, with a faint 1 px seam + tape-like corners) hanging in the air exactly over HOLE_L facing +z (bigger than the hole: half-size
//     0.2 m): from 866 it is just THERE (a gag for sharp eyes); its top-right corner LIFTS 936-940 and it peels off + FLUTTERS down (a
//     paper-like fall with a rocking swing, 940-952) out of the frame bottom, revealing THE HOLE (body) = THE LOOP's setup.
//   EYE (5): THE "BLIND SPOT" SIGN at BSSIGN_L (BSSIGN_W x BSSIGN_H, 1-2 cm off its two little posts on the patch: a cream enamel sign,
//     a ring of round marquee BULBS that light up on eyeAt.sign (368-372), chunky inked letters "BLIND SPOT" >= 6 % of the frame height
//     in C5spot), a little red-and-white hazard rope on stanchions round the patch's lower rim (like a cordoned-off area), a tool bag +
//     a spanner on the service ledge beside the fixer.
//   CINEMA (6-9): THE PAINTER's ROLLING SCAFFOLD (scaffoldAt: a little wooden tower on 4 castor wheels with a rail + a ladder, the deck at
//     PAINT_DECK_Y, rolling with painterSoles: the wheels TURN as it rolls; paint pots (red, cream, blue) + a rag + a jar of brushes on its
//     deck, a drop cloth); popcorn tubs (striped, NO logos) for the crew (held = cast; a spare one on the floor), a tiny reel-to-reel tin
//     stack in the booth, a "QUIET"-free red booth lamp. The painter's palette, eyedropper and brush are HELD = cast draws them.
// Signs: cream boards, ink letters, spelled right, >= 6 % of the frame height when on screen with their word; 1-2 cm off their boards.
// BUILT (agent b): everything above; the held NO SENSORS sign stays cast's (props_draw.drawNoSensorsSign is a ready helper for it).
import * as THREE from "three";
import {
  SHOTS, STREET, EYE, CINEMA, V3, Place, FPS, HOLE_L, BSSIGN_L, BSSIGN_W, BSSIGN_H, PAINT_DECK_Y, PAINT_Z, LEDGE_Y, RET_Z, ROW1_Z, endAt, eyeAt,
  painterSoles, clamp01,
} from "./story";
import { Batch, cylY, cylX, cylZ, boxG, sph, torusZ, tmat } from "./body_mat";
import { rbox, rodGeo } from "./body_kit";
import { blindSpotSignTex, patchTex, tubTex } from "./props_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** THE FLOATING PATCH (street, shot 10): its centre (world), half-size (m), peel (0..1 the corner lifts), fall (0..1 gone down out of the
 *  frame), on (drawn) at (id, t). Exactly over HOLE_L, facing +z. */
export const PATCH_HS = 0.2;
const PATCH_REST_PEEL = 0.3;
export const patchSt = (id: number, t: number): { c: V3; hs: number; peel: number; fall: number; on: boolean } => {
  const E = endAt(id, t), u = E.patchFall, bob = 0.006 * Math.sin((Math.PI * 2 * t * FPS) / 120);
  // it flutters down (a swinging drift) and lands flat on the pavement at fall 1 (it stays there, out of the POV's view: THE LOOP)
  const y = (HOLE_L[1] + bob) * (1 - u) + 0.012 * u - 0.12 * Math.sin(Math.PI * u) * u;
  // (QA-B fix 16) its top-right corner rests CURLED a little (a sticker: the black of the hole shows under it) and lifts fully 936-940
  const peel = PATCH_REST_PEEL + (1 - PATCH_REST_PEEL) * E.patchPeel + 0.03 * Math.sin((Math.PI * 2 * t * FPS) / 60);
  return { c: at(STREET, HOLE_L[0] + 0.16 * Math.sin(Math.PI * 1.5 * u), y, HOLE_L[2] + 0.012 + 0.2 * u), hs: PATCH_HS, peel, fall: u, on: id === 10 };
};
/** THE "BLIND SPOT" sign's face centre (world) + its bulbs (0..1) */
export const BSSIGN_AT: V3 = at(EYE, ...BSSIGN_L);
export const bsSignAt = (id: number, t: number) => ({ c: BSSIGN_AT, bulbs: eyeAt(id, t).sign });
/** THE PAINTER's SCAFFOLD: the centre of its deck top (world) at (id, t): it carries the painter (painterSoles sits on it) */
export const scaffoldAt = (id: number, t: number): V3 => { const S = painterSoles(id, t); return [S[0], S[1], S[2]]; };

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const WOOD = "#b8844a", WOOD_DK = "#8a5a2a", IRON = "#3a3440", INKC = "#241726";

/** the floating patch: a subdivided square that can CURL its top-right corner (a cylinder curl along the diagonal) */
class PatchMesh {
  root = new THREE.Group(); private geo: THREE.PlaneGeometry; private base: Float32Array;
  constructor() {
    this.geo = new THREE.PlaneGeometry(2 * PATCH_HS, 2 * PATCH_HS, 16, 16);
    this.base = (this.geo.attributes.position.array as Float32Array).slice();
    const front = new THREE.Mesh(this.geo, tmat(patchTex(), "paint", 0.3));
    const back = new THREE.Mesh(this.geo, new THREE.MeshLambertMaterial({ color: "#f4ecd8", side: THREE.BackSide, emissive: new THREE.Color("#3a3428") }));
    for (const m of [front, back]) { m.castShadow = true; m.frustumCulled = false; this.root.add(m); }
    // (QA-B fix 16) the hole's black under the curling corner (a triangle behind the flat patch: only the lifted corner uncovers it)
    const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute([PATCH_HS, PATCH_HS, 0, -PATCH_HS, PATCH_HS, 0, PATCH_HS, -PATCH_HS, 0], 3));
    this.under = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: "#0a0810", transparent: true, side: THREE.DoubleSide }));
    this.under.position.z = -0.003; this.under.frustumCulled = false; this.root.add(this.under);
  }
  under: THREE.Mesh;
  curl(peel: number, rc = 0.035) {
    const p = this.geo.attributes.position.array as Float32Array, B = this.base, s2 = Math.SQRT1_2;
    const fold = Math.SQRT2 * PATCH_HS - peel * 0.95 * PATCH_HS, thMax = 2.4;
    for (let i = 0; i < p.length; i += 3) {
      const x = B[i], y = B[i + 1], d = (x + y) * s2 - fold;
      if (peel <= 0 || d <= 0) { p[i] = x; p[i + 1] = y; p[i + 2] = 0; continue; }
      const th = Math.min(d / rc, thMax), rest = Math.max(0, d - thMax * rc);
      const along = rc * Math.sin(th) + rest * Math.cos(thMax), z = rc * (1 - Math.cos(th)) + rest * Math.sin(thMax);
      const dd = along - d; // the shift along the diagonal
      p[i] = x + dd * s2; p[i + 1] = y + dd * s2; p[i + 2] = z;
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.computeVertexNormals();
  }
}

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), eye: new THREE.Group(), cinema: new THREE.Group() };
  private patch = new PatchMesh(); private paintCan = new THREE.Group();
  private bulbs: THREE.InstancedMesh; private bulbN = 0; private signFace: THREE.MeshBasicMaterial;
  private scaf = new THREE.Group(); private wheels: THREE.Object3D[] = [];
  private q = new THREE.Quaternion(); private q2 = new THREE.Quaternion(); private m4 = new THREE.Matrix4(); private col = new THREE.Color();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    // ================= THE STREET: dressing + the floating patch (10) =================
    G.street.add(this.patch.root);
    const S = new Batch(0.22);
    // a bench against the left houses (well behind BEAN's calm wall), facing the street (+x)
    const bx = STREET[0] - 3.45, bz = STREET[2] - 3.8;
    for (const dz of [-0.6, 0.6]) { S.add(boxG(0.06, 0.45, 0.06, bx + 0.18, 0.225, bz + dz), IRON, "paint"); S.add(boxG(0.06, 0.85, 0.06, bx - 0.12, 0.425, bz + dz), IRON, "paint"); }
    for (let i = 0; i < 3; i++) S.add(rbox(0.12, 0.04, 1.5, 0.015).translate(bx + 0.18 - i * 0.13, 0.47, bz), i % 2 ? WOOD_DK : WOOD, "paint");
    for (let i = 0; i < 2; i++) S.add(rbox(0.04, 0.11, 1.5, 0.015).translate(bx - 0.12, 0.62 + i * 0.15, bz), WOOD, "paint");
    // a bicycle leaning on the right houses (wheels, frame, bars, a basket)
    const kx = STREET[0] + 3.6, kz = STREET[2] - 2.7;
    for (const dz of [-0.42, 0.42]) { S.add(new THREE.TorusGeometry(0.3, 0.025, 8, 32).rotateY(Math.PI / 2).translate(kx, 0.31, kz + dz), IRON, "rubber"); S.add(cylX(0.03, 0.08, kx, 0.31, kz + dz, 10), "#c8c8d0", "chrome"); }
    for (const [a, b] of [[[kx, 0.31, kz - 0.42], [kx, 0.62, kz - 0.05]], [[kx, 0.62, kz - 0.05], [kx, 0.31, kz + 0.42]], [[kx, 0.31, kz - 0.42], [kx, 0.31, kz + 0.02]], [[kx, 0.31, kz + 0.02], [kx, 0.62, kz - 0.05]], [[kx, 0.62, kz - 0.05], [kx, 0.66, kz + 0.36]], [[kx, 0.66, kz + 0.36], [kx, 0.31, kz + 0.42]]] as [V3, V3][]) S.add(rodGeo(V(...a), V(...b), 0.022, 8), "#3a8ae8", "gloss");
    S.add(cylX(0.02, 0.4, kx, 0.84, kz + 0.38, 8), IRON, "paint"); S.add(rodGeo(V(kx, 0.66, kz + 0.36), V(kx, 0.84, kz + 0.38), 0.02, 8), "#3a8ae8", "gloss");
    S.add(boxG(0.16, 0.04, 0.24, kx, 0.72, kz - 0.06), "#3a2a30", "rubber");
    S.add(rbox(0.3, 0.2, 0.24, 0.03).translate(kx, 0.86, kz + 0.52), "#d8a868", "paint");
    // flower tubs (one by the shop, one on the left)
    for (const [x, z] of [[3.45, -4.1], [-3.45, -5.6]] as [number, number][]) {
      S.add(cylY(0.3, 0.42, STREET[0] + x, 0.21, STREET[2] + z, 20, 0.24), "#c86a4a", "paint");
      for (let i = 0; i < 7; i++) { const a = i * 2.4; S.add(sph(0.1, STREET[0] + x + 0.15 * Math.cos(a), 0.47 + 0.05 * (i % 2), STREET[2] + z + 0.15 * Math.sin(a), 1, 1, 1, 10), ["#ff5a7a", "#ffd23a", "#ffffff", "#ff8a3a"][i % 4], "paint"); }
      S.add(sph(0.24, STREET[0] + x, 0.44, STREET[2] + z, 1, 0.45, 1, 14), "#3aa85a", "paint");
    }
    S.build(G.street);
    // shot 10 only: the painter's paint can + brush left on the pavement (the painter was here)
    const Pc = new Batch(0.25);
    Pc.add(cylY(0.09, 0.16, 0, 0.08, 0, 22), "#c8ccd8", "chrome"); Pc.add(cylY(0.092, 0.02, 0, 0.12, 0, 22), "#e0303a", "paint");
    Pc.add(cylY(0.085, 0.005, 0, 0.163, 0, 22), "#e0303a", "gloss"); Pc.add(torusZ(0.08, 0.006, 0, 0.17, 0, 20, 6).rotateY(0.6), "#8a8a90", "chrome");
    Pc.add(sph(0.05, 0.12, 0.004, 0.06, 1.4, 0.08, 1, 12), "#e0303a", "gloss");                   // a splat
    Pc.add(boxG(0.3, 0.018, 0.035, 0.22, 0.012, -0.12).rotateY(0.4), WOOD, "paint"); Pc.add(boxG(0.06, 0.03, 0.045, 0.34, 0.015, -0.17), "#e0303a", "paint");
    Pc.build(this.paintCan); this.paintCan.position.set(STREET[0] - 0.62, 0, STREET[2] - 1.05); G.street.add(this.paintCan);
    // ================= THE EYE: the BLIND SPOT sign + the fixer's tool bag =================
    const e = G.eye, sx = EYE[0] + BSSIGN_L[0], sy = EYE[1] + BSSIGN_L[1], sz = EYE[2] + BSSIGN_L[2];
    // (QA fix B14) UNLIT enamel: the eye's shade lift + haze washed the red letters to salmon and the ink rim to brown
    this.signFace = new THREE.MeshBasicMaterial({ map: blindSpotSignTex(), color: new THREE.Color(0.86, 0.86, 0.86) });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(BSSIGN_W, BSSIGN_H), this.signFace); face.position.set(sx, sy, sz + 0.012); e.add(face);
    const Sg = new Batch(0.25);
    Sg.add(rbox(BSSIGN_W + 0.02, BSSIGN_H + 0.02, 0.04, 0.03).translate(sx, sy, sz - 0.01), "#8a1424", "paint");
    const zWall = EYE[2] + BSSIGN_L[2] - 0.18;                                                     // (cam pass) INTO the domed patch disc (its surface ~ -5.94 here): no floating posts
    for (const dx of [-0.5, 0.5]) Sg.add(cylZ(0.025, sz - 0.03 - zWall + 0.02, sx + dx, sy, (sz - 0.03 + zWall) / 2, 12), "#e8b84a", "brass");
    // the fixer's tool bag + a spanner on the service ledge (left of him)
    const tx = EYE[0] + 0.5, tz = EYE[2] - 5.6, ty = EYE[1] + LEDGE_Y;
    Sg.add(rbox(0.34, 0.2, 0.18, 0.05).translate(tx, ty + 0.1, tz), "#8a5a3a", "paint");
    Sg.add(new THREE.TorusGeometry(0.1, 0.018, 8, 20, Math.PI).translate(tx, ty + 0.2, tz), "#3a2a30", "rubber");
    Sg.add(boxG(0.3, 0.022, 0.05, tx + 0.06, ty + 0.012, tz + 0.15).rotateY(0), "#c8ccd8", "chrome");
    Sg.add(new THREE.TorusGeometry(0.035, 0.014, 6, 14).rotateX(Math.PI / 2).translate(tx + 0.23, ty + 0.012, tz + 0.15), "#c8ccd8", "chrome");
    Sg.build(e);
    // the marquee bulbs round the sign (instanced, unlit: off = dull glass, on = HDR warm white -> bloom)
    const pts: [number, number][] = [], bw = BSSIGN_W / 2 + 0.035, bh = BSSIGN_H / 2 + 0.035;
    for (let i = 0; i < 13; i++) pts.push([-bw + (2 * bw * i) / 12, bh]);
    for (let i = 1; i < 4; i++) pts.push([bw, bh - (2 * bh * i) / 4]);
    for (let i = 0; i < 13; i++) pts.push([bw - (2 * bw * i) / 12, -bh]);
    for (let i = 1; i < 4; i++) pts.push([-bw, -bh + (2 * bh * i) / 4]);
    this.bulbN = pts.length;
    this.bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: true }), pts.length);
    pts.forEach(([x, y], i) => { this.m4.makeTranslation(sx + x, sy + y, sz + 0.03); this.bulbs.setMatrixAt(i, this.m4); this.bulbs.setColorAt(i, this.col.setRGB(0.3, 0.28, 0.27)); });
    e.add(this.bulbs);
    // ================= THE CINEMA: the painter's rolling SCAFFOLD + a spare popcorn tub =================
    const Sc = new Batch(0.25), H = PAINT_DECK_Y, wr = 0.09, hw = 0.5, hd = 0.34;
    Sc.add(rbox(2 * hw + 0.06, 0.07, 2 * hd + 0.06, 0.02).translate(0, -0.035, 0), WOOD, "paint");
    for (let i = 0; i < 5; i++) Sc.add(boxG(0.006, 0.072, 2 * hd + 0.04, -hw + 0.1 + i * 0.2, -0.035, 0), WOOD_DK, "paint");
    for (const [x, z] of [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd]] as [number, number][]) Sc.add(boxG(0.06, H - 2 * wr - 0.05, 0.06, x, -(H + 2 * wr) / 2 - 0.02, z), WOOD, "paint");
    // cross braces (sides) + a low rail (right + front) + a ladder (right)
    for (const z of [-hd, hd]) Sc.add(rodGeo(V(-hw, -H + 2 * wr + 0.1, z), V(hw, -0.12, z), 0.022, 8), WOOD_DK, "paint");
    for (const z of [-hd, hd]) Sc.add(rodGeo(V(-hw, -0.12, z), V(hw, -H + 2 * wr + 0.1, z), 0.022, 8), WOOD_DK, "paint");
    Sc.add(boxG(0.05, 0.05, 2 * hd, hw, 0.5, 0), WOOD, "paint"); for (const z of [-hd, hd]) Sc.add(boxG(0.04, 0.5, 0.04, hw, 0.25, z), WOOD, "paint");
    Sc.add(boxG(2 * hw, 0.04, 0.04, 0, 0.4, hd), WOOD, "paint"); Sc.add(boxG(0.04, 0.4, 0.04, -hw, 0.2, hd), WOOD, "paint");
    for (let i = 0; i < 6; i++) Sc.add(cylZ(0.016, 0.4, hw + 0.04, -H + 0.35 + i * 0.32, 0, 8), WOOD_DK, "paint");
    for (const z of [-0.2, 0.2]) Sc.add(boxG(0.035, H - 0.2, 0.035, hw + 0.04, -H / 2 + 0.05, z), WOOD, "paint");
    // the paint pots (red, cream, blue) + a jar of brushes + a rag (right side of the deck: he works on the left)
    for (const [x, z, c] of [[0.34, 0.22, "#e0303a"], [0.36, -0.06, "#fff4dc"], [0.2, 0.24, "#6aaee8"]] as [number, number, string][]) {
      Sc.add(cylY(0.07, 0.13, x, 0.065, z, 18), "#c8ccd8", "chrome"); Sc.add(cylY(0.066, 0.01, x, 0.132, z, 18), c, "gloss");
    }
    Sc.add(cylY(0.05, 0.14, 0.38, 0.07, -0.24, 14), "#bfe8ff", "gloss");
    for (let i = 0; i < 3; i++) Sc.add(rodGeo(V(0.38 + (i - 1) * 0.02, 0.1, -0.24), V(0.38 + (i - 1) * 0.06, 0.32, -0.24 + (i - 1) * 0.02), 0.009, 6), WOOD, "paint");
    Sc.add(sph(0.08, 0.15, 0.02, -0.2, 1, 0.3, 0.8, 10), "#e8d0f0", "paint");
    Sc.build(this.scaf);
    for (const [x, z] of [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd]] as [number, number][]) {
      const w = new THREE.Group(), Wb = new Batch(0.2);
      Wb.add(cylZ(wr, 0.05, 0, 0, 0, 20), "#2a2430", "rubber"); Wb.add(cylZ(0.03, 0.06, 0, 0, 0, 10), "#c8ccd8", "chrome");
      Wb.add(boxG(0.03, 0.02, 0.07, 0, wr * 0.55, 0), "#c8ccd8", "chrome");
      Wb.build(w); w.position.set(x, -H + wr, z); this.scaf.add(w); this.wheels.push(w);
      Sc.add(boxG(0.05, 0.06, 0.09, x, -H + 2 * wr + 0.01, z), "#c8ccd8", "chrome");
    }
    Sc.build(this.scaf);
    G.cinema.add(this.scaf);
    const Pt = new Batch(0.25), px = CINEMA[0] + 1.2, pz = CINEMA[2] + ROW1_Z + 0.55;
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.085, 0.26, 20, 1, true).translate(px, 0.13, pz), tmat(tubTex(), "paint", 0.25, { side: THREE.DoubleSide })); tub.castShadow = true; G.cinema.add(tub);
    for (let i = 0; i < 9; i++) { const a = i * 2.3, r = 0.07 * ((i % 3) / 2); Pt.add(sph(0.04, px + r * Math.cos(a), 0.27 + 0.02 * (i % 2), pz + r * Math.sin(a), 1, 0.85, 1, 8), "#fff4c8", "paint"); }
    Pt.add(sph(0.035, px + 0.2, 0.02, pz + 0.1, 1, 0.8, 1, 8), "#fff4c8", "paint");
    Pt.build(G.cinema);
    this.root.traverse((o) => { o.frustumCulled = false; });
    void PAINT_Z; void INKC;
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "street") {
      const P = patchSt(id, t), f = t * FPS;
      this.patch.root.visible = P.on; this.paintCan.visible = id === 10;
      if (P.on) {
        this.patch.root.position.set(...P.c);
        // face the camera (like the hole behind it), rocking as it flutters, landing flat on the pavement
        this.patch.root.lookAt(cam.position);
        const u = P.fall, rock = u * (1 - u) * 4;
        this.q.setFromEuler(new THREE.Euler(0.45 * rock * Math.sin(f * 0.55), 0.4 * rock * Math.cos(f * 0.4), 0.6 * rock * Math.sin(f * 0.5 + 1)));
        this.patch.root.quaternion.multiply(this.q);
        const land = clamp01((u - 0.82) / 0.18), ls = land * land * (3 - 2 * land);
        if (ls > 0) { this.q2.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.5)); this.patch.root.quaternion.slerp(this.q2, ls); }
        // (QA-B fix 16) a TIGHT curl at rest (the corner folds right back: its cream back + the black under it read head-on), the full
        // peel's softer curl from 936
        this.patch.curl(P.peel * (1 - land), 0.011 + 0.024 * clamp01((P.peel - PATCH_REST_PEEL - 0.03) / 0.6));
        (this.patch.under.material as THREE.MeshBasicMaterial).opacity = 1 - clamp01(u * 6); this.patch.under.visible = u < 0.17;
      }
    }
    if (place === "eye") {
      const k = bsSignAt(id, t).bulbs, f = t * FPS;
      for (let i = 0; i < this.bulbN; i++) {
        // (QA fix B14) dull grey glass -> a clear chase round the frame (368.5-373) to HDR warm white
        const on = clamp01(f - 368.5 - (4 * i) / this.bulbN) * k ** 0.25;
        this.bulbs.setColorAt(i, this.col.setRGB(0.3 + 3.2 * on, 0.28 + 2.5 * on, 0.27 + 1.2 * on));
      }
      if (this.bulbs.instanceColor) this.bulbs.instanceColor.needsUpdate = true;
      this.signFace.color.setScalar(0.86 + 0.08 * k);
    }
    if (place === "cinema") {
      const p = scaffoldAt(id, t);
      this.scaf.position.set(...p);
      const roll = -(p[0] - (CINEMA[0] + 0.95)) / 0.09;
      for (const w of this.wheels) w.rotation.z = roll;
    }
  }
}
