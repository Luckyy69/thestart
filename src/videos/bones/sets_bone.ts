// OWNER: agent a (sets). THE BONE SITE (local to BONE; shot 2 look "site", shot 3 looks "dim" -> "flood" 367-375). World-lit (bridge two-tone:
// the look's lit / shade colours + the world "sun" = the site's work light SITE_KEY / the floodlight FLOOD_KEY), so cast, body, props + set
// agree. The shell never casts a sun shadow (a closed room: the vault would shade everything); it only receives.
//   A COSY CARTOON BUILDING SITE INSIDE A BONE (a CLOSED vaulted room, warm + cute, NEVER anatomical: no marrow, no red, no vessels, no wet
//     look, no microscopy):
//   - WALLS of HONEYCOMB BONE BRICKS (boneBrickTex: rounded cream blocks in running bond, round honey pores, chunky ink grout = the same brick
//     as body's living / new bricks) up to the spring line SPRING, a chunky rounded cream CORNICE course along it, a rounded PLINTH course at
//     the floor.
//   - THE VAULT: a half-elliptic BARREL VAULT (front to back) of the same bricks, a touch warmer (the "vault" brick), lifted by a warm emissive
//     so the room never reads dark; three chunky rounded honeycomb ARCH RIBS across it (wide flat bands, never thin sticks or tubes) springing
//     from rounded CORBELS above the cornice (well above THE PLAN CORNER's board / counter / poster).
//   - THE BACK WALL is the vault's end: the lunette above the spring line holds THE ROUND SUN WINDOW (a real opening + a short cream reveal;
//     the sky disc + sun / moon inside are body's) framed by a chunky ring of 14 rounded VOUSSOIR bricks + a keystone, and big round pore
//     niches on the right wall.
//   - THE WORK LAMPS (WORK_LAMPS): warm cage lamps on short wall brackets (a back plate, a stubby bracket, a sunny-yellow cap, a glowing bulb,
//     two cage rings: no cables); their blooms are lightfx's.
//   - A warm sandy PLANK floor (plankTex) with a few soft CHALK X marks (no text).
//   - THE PLAN CORNER (shot 3) on the LEFT side wall: a calm smooth plaster PANEL (calmTex: a soft cream panel, a rounded honey border, no
//     pores) behind the board / counter / poster (body's).
//   Keep clear: the walls of bricks, the pallet, the crew, the chiefs, the floodlight, every camera, the watermark corner (inWatermarkBone:
//   the small dressing (pores, chalk marks) is dropped there).
import * as THREE from "three";
import { BONE, BN_PAL, floodAt } from "./story";
import { BONED, inWatermarkBone, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, flat, wallX } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { boneBrickTex, plankTex, chalkXTex, calmTex, poreTex, repT } from "./sets_bntex";

const H = BONED;
/** the spring line: the walls go straight up to here, the vault rises from it to H.ceil */
export const SPRING = 2.35;
const W = (x: number, y: number, z: number) => new THREE.Vector3(BONE[0] + x, BONE[1] + y, BONE[2] + z);
/** the vault's half-ellipse profile: angle th (0 = the right wall, PI = the left wall) -> (x, y) + the inward normal */
const vaultPt = (th: number, inset = 0) => {
  const a = (H.x1 - H.x0) / 2, b = H.ceil - SPRING, xc = (H.x0 + H.x1) / 2;
  const nx = -Math.cos(th) / a, ny = -Math.sin(th) / b, nl = Math.hypot(nx, ny);
  return { x: xc + a * Math.cos(th) + (nx / nl) * inset, y: SPRING + b * Math.sin(th) + (ny / nl) * inset, nx: nx / nl, ny: ny / nl };
};
/** the barrel vault surface (front to back), uv in metres (arc length, z) */
const vaultGeo = (z0: number, z1: number, n = 48) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  let s = 0, prev = vaultPt(0);
  for (let i = 0; i <= n; i++) {
    const p = vaultPt((i / n) * Math.PI);
    if (i) s += Math.hypot(p.x - prev.x, p.y - prev.y);
    prev = p;
    for (const z of [z0, z1]) { pos.push(p.x, p.y, z); uv.push(s, z); }
  }
  for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
/** a chunky flat ARCH RIB across the vault at z (width w along z, depth d inward): the inner face + the two side faces; uv (arc, across) */
const ribGeo = (z: number, w: number, d: number, n = 40) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  let s = 0, prev = vaultPt(0, d);
  const quad = (a: number[], b: number[], c: number[], e: number[], ua: number[], ub: number[], uc: number[], ue: number[]) => {
    const o = pos.length / 3; pos.push(...a, ...b, ...c, ...e); uv.push(...ua, ...ub, ...uc, ...ue); idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  };
  for (let i = 0; i < n; i++) {
    const A = vaultPt((i / n) * Math.PI, d), Bp = vaultPt(((i + 1) / n) * Math.PI, d), A0 = vaultPt((i / n) * Math.PI, -0.02), B0 = vaultPt(((i + 1) / n) * Math.PI, -0.02);
    const sa = s + (i ? Math.hypot(A.x - prev.x, A.y - prev.y) : 0), sb = sa + Math.hypot(Bp.x - A.x, Bp.y - A.y);
    prev = A; s = sa;
    quad([A.x, A.y, z - w / 2], [Bp.x, Bp.y, z - w / 2], [Bp.x, Bp.y, z + w / 2], [A.x, A.y, z + w / 2], [sa, 0], [sb, 0], [sb, w], [sa, w]);              // inner face
    for (const sz of [-1, 1]) quad([A0.x, A0.y, z + (sz * w) / 2], [Bp.x - (Bp.x - B0.x), B0.y, z + (sz * w) / 2], [Bp.x, Bp.y, z + (sz * w) / 2], [A.x, A.y, z + (sz * w) / 2],
      [sa, 0], [sb, 0], [sb, d], [sa, d]);                                                                                                         // side faces
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
/** which WORK LAMP fixtures are built: a lamp that a HELD bone-site camera would show inside the watermark corner is left out (QA: no lamp
 *  under the badge; the first-pass C2munch puts WORK_LAMPS[0] there). lightfx reads the same list for the bulbs' blooms. */
export const lampShown = H.workLamps.map(([x, y, z]) => !inWatermarkOf([2, 3], W(x, y, z), 0.2, true));
/** the end-wall outline (the rectangle up to SPRING + the vault arch), as a shape in (x, y) */
const endShape = () => {
  const s = new THREE.Shape();
  s.moveTo(H.x0, 0); s.lineTo(H.x1, 0); s.lineTo(H.x1, SPRING);
  for (let i = 1; i <= 48; i++) { const p = vaultPt((i / 48) * Math.PI); s.lineTo(p.x, p.y); }
  s.lineTo(H.x0, 0);
  return s;
};

export class BoneShell {
  root = new THREE.Group();
  /** the materials whose warm emissive "cosy lift" dims in THE PLAN CORNER's blue night (367) and comes back with the floodlight */
  private lifted: THREE.MeshLambertMaterial[] = [];
  constructor() {
    const g = new THREE.Group(); g.position.set(...BONE); this.root.add(g);
    const x0 = H.x0, x1 = H.x1, bz = H.backZ, fz = H.frontZ, Lz = fz - bz, zc = (bz + fz) / 2;
    const BT = 1 / 1.2;                                                     // the brick tile: 1.2 m
    // ---- materials (two-tone, world-lit; uv in metres) ----
    const wallM = hm("bnWall", { map: repT(boneBrickTex("wall"), BT, BT), side: THREE.DoubleSide, emissive: new THREE.Color("#3a2410") });
    const vaultM = hm("bnVault", { map: repT(boneBrickTex("vault"), BT, BT), side: THREE.DoubleSide, emissive: new THREE.Color("#6a4420") });
    const ribM = hm("bnRib", { map: repT(boneBrickTex("wall"), BT, BT), side: THREE.DoubleSide, emissive: new THREE.Color("#4a3018") });
    const trimM = hm("bnTrim", { color: "#f2dcb2", emissive: new THREE.Color("#3a2410") });
    const floorM = hm("bnFloor", { map: repT(plankTex(), 1 / 1.6, 1 / 1.6) });
    const revealM = hm("bnReveal", { color: "#f4dcae", side: THREE.DoubleSide, emissive: new THREE.Color("#5a3a1a") });
    const calmM = hm("bnCalm", { map: calmTex(), emissive: new THREE.Color("#2a1a0c"), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const chalkM = hm("bnChalk", { map: chalkXTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const poreM = hm("bnPore", { map: poreTex(), transparent: true, alphaTest: 0.05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const lampCapM = hm("bnLampCap", { color: BN_PAL.hardHat, emissive: new THREE.Color("#4a3008") });
    const lampDkM = hm("bnLampDk", { color: "#8a5a2a" });
    const bulbM = um("bnBulb", { color: new THREE.Color(1.5, 1.3, 0.95) });
    this.lifted = [wallM, vaultM, ribM, trimM, revealM, calmM, lampCapM] as THREE.MeshLambertMaterial[];
    const B = new Bat(), BS = new Bat();   // B = the shell (receives only); BS = small fittings (receive only too: no sun shadow in the room)

    // ---------------- floor, walls, vault ----------------
    B.add(flat(x0, bz, x1, fz, 0), floorM);
    for (const x of [x0, x1]) B.add(wallX(x, bz, fz, 0, SPRING), wallM);
    { const s = endShape(), hole = new THREE.Path(); hole.absarc(H.sunWin[0], H.sunWin[1], H.sunWinR, 0, Math.PI * 2, true); s.holes.push(hole);
      const bw = new THREE.ShapeGeometry(s, 24); bw.translate(0, 0, bz); B.add(bw, wallM); }                          // the back wall + THE SUN WINDOW's opening
    { const fw = new THREE.ShapeGeometry(endShape(), 12); fw.rotateY(Math.PI); fw.translate(0, 0, fz); B.add(fw, wallM); }   // the front wall (behind every camera)
    B.add(vaultGeo(bz, fz), vaultM);
    // THE SUN WINDOW: a short cream reveal behind the opening + a pale back cap (body's sky disc goes in the opening)
    { const rv = new THREE.CylinderGeometry(H.sunWinR, H.sunWinR, 0.36, 40, 1, true); rv.rotateX(Math.PI / 2); B.add(rv, revealM, TRS(H.sunWin[0], H.sunWin[1], bz - 0.18)); }
    B.add(new THREE.CircleGeometry(H.sunWinR + 0.01, 40), um("bnWinCap", { color: "#fde6bc" }), TRS(H.sunWin[0], H.sunWin[1], bz - 0.355));
    // the voussoir ring (14 rounded bricks) + a keystone
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + Math.PI / 2, rc = H.sunWinR + 0.11, key = i === 0;
      BS.rbox(ribM, key ? 0.3 : 0.27, key ? 0.3 : 0.24, key ? 0.2 : 0.16, 0.05, TRS(H.sunWin[0] + Math.cos(a) * (rc + (key ? 0.02 : 0)), H.sunWin[1] + Math.sin(a) * (rc + (key ? 0.02 : 0)), bz + 0.08, 0, 0, a - Math.PI / 2));
    }
    // ---------------- trims: the cornice at the spring line, the plinth course, the corbels + the arch ribs ----------------
    for (const x of [x0, x1]) {
      const s = x < 0 ? 1 : -1;
      B.rbox(trimM, 0.16, 0.16, Lz, 0.06, TRS(x + s * 0.06, SPRING - 0.06, zc));                                                   // side cornice
      B.rbox(trimM, 0.1, 0.18, Lz, 0.04, TRS(x + s * 0.04, 0.09, zc));                                                             // side plinth course
    }
    const wx = H.sunWinR + 0.35;
    for (const [a, b] of [[x0, -wx], [wx, x1]]) B.rbox(trimM, b - a, 0.16, 0.16, 0.06, TRS((a + b) / 2, SPRING - 0.06, bz + 0.06));   // back cornice (broken by the window ring)
    B.rbox(trimM, x1 - x0, 0.18, 0.1, 0.04, TRS(0, 0.09, bz + 0.04));                                                               // back plinth course
    for (const z of [-1.95, 0.0, 3.3]) {   // (none above THE PLAN CORNER's board / counter: C3plan + C3years see a calm wall top)
      B.add(ribGeo(z, 0.36, 0.15), ribM);
      for (const x of [x0, x1]) { const s = x < 0 ? 1 : -1; BS.rbox(trimM, 0.26, 0.3, 0.46, 0.08, TRS(x + s * 0.12, SPRING - 0.12, z)); }   // the corbels
    }
    // ---------------- THE PLAN CORNER's calm panel (left wall, faces +x) ----------------
    { const p = new THREE.PlaneGeometry(4.1, 1.95); B.add(p, calmM, TRS(x0 + 0.006, 1.3, 1.9, Math.PI / 2)); }
    // ---------------- big round pore niches (the back lunette + the right wall), chalk X marks on the floor ----------------
    const pores: [number, number, number, number, number][] = [[x1 - 0.006, 1.25, 0.35, 0.26, -Math.PI / 2], [x1 - 0.006, 1.7, 2.6, 0.2, -Math.PI / 2]];
    for (const [x, y, z, rad, ry] of pores) if (!inWatermarkBone(W(x, y, z), rad)) B.add(new THREE.PlaneGeometry(rad * 2, rad * 2), poreM, TRS(x, y, z, ry));
    const chalk: [number, number, number][] = [[-2.45, 0.35, 0.4], [0.02, -0.3, 0.32], [2.55, 0.55, 0.36], [-1.55, 1.9, 0.34], [1.3, 2.4, 0.4]];
    chalk.forEach(([x, z, s], i) => { const p = new THREE.PlaneGeometry(s, s); p.rotateX(-Math.PI / 2); B.add(p, chalkM, TRS(x, 0.004, z, 0.3 * (i % 2 ? 1 : -1))); });
    // ---------------- THE WORK LAMPS (cage lamps on short brackets: no cables) ----------------
    H.workLamps.forEach((p, li) => {
      if (!lampShown[li]) return;
      const [x, y, z] = p, zb = bz;
      BS.rbox(lampDkM, 0.18, 0.24, 0.04, 0.015, TRS(x, y + 0.05, zb + 0.02));                    // back plate
      BS.rbox(lampDkM, 0.08, 0.08, z - zb + 0.04, 0.03, TRS(x, y + 0.1, (zb + z) / 2 + 0.02));    // the stubby bracket
      BS.add(new THREE.SphereGeometry(0.11, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), lampCapM, TRS(x, y + 0.08, z + 0.04));   // the sunny cap
      BS.cyl(lampCapM, 0.115, 0.115, 0.03, 18, TRS(x, y + 0.08, z + 0.04));
      BS.sph(bulbM, TRS(x, y - 0.01, z + 0.04, 0, 0, 0, [0.075, 0.09, 0.075]), 16);               // the warm bulb
      for (const ry of [0, Math.PI / 2]) BS.torus(lampCapM, 0.095, 0.012, TRS(x, y - 0.0, z + 0.04, ry), undefined, Math.PI * 2, 8);   // the cage rings
      BS.torus(lampCapM, 0.1, 0.014, TRS(x, y - 0.08, z + 0.04, 0, Math.PI / 2), undefined, Math.PI * 2, 8);
    });
    B.build(g, false);
    BS.build(g, false);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    // nothing moves; the warm lift follows the light: full in the site (2), a low cool night in THE PLAN CORNER until THE FLOODLIGHT clunks
    // on (floodAt.on: 0.4 on the cut 367, settled 373 == the LOOK ramp dim -> flood)
    const e = id === 3 ? 0.06 + 0.94 * Math.min(1, floodAt(id, t).on) : 1;
    for (const m of this.lifted) m.emissiveIntensity = e;
  }
}
