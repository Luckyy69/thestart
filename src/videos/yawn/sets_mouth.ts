// OWNER: agent a (sets). THE MOUTH GARAGE SHELL + THE SKULL BAND (local to HEAD, sets_layout MOUTHD; shot 2): an open
// dollhouse cut through BEAN's head, seen from the throat side.
//   MOUTH GARAGE (y 0..4.6): glossy pink bumpy CHEEK walls with painted contours, a gum-pink floor pit (body's lower jaw +
//     tongue swing above it), chunky white MOLAR kerbs along both floor edges (the left row = the JAW CREW's walkway, top
//     y 1.0 at story CREW_L), the ribbed PALATE ceiling (rugae; body hangs its radiator under it), the TEETH WALL (z -4.2)
//     with the jaw opening (x +-2.05, y 0.42..4.15) framed by a fat gum lip, a header sign "MOUTH GARAGE - NO PARKING
//     (EVER)", the crew's wall-mounted WINCH housing ("JAW CREW ONLY"), the dark THROAT drop at the front-bottom ("TO LUNGS"),
//     and beyond the teeth THE OUTSIDE: a bright, sharp painted view of the golden bus through BEAN's open mouth (Mom
//     peering in). The low sun pours in through the jaw opening (an analytic aperture sized by body.jawGap every frame).
//   SKULL BAND (y 4.6..7.6): a bright bone cave the RIDEs pass: layered bone cut faces at the front (no murky slab: dizzy QA
//     A #9), sinus caves, little stalactites, a lift-shaft floor indicator "BRAIN HQ ^ / MOUTH v" by the pipe riser, a
//     ladder, warm cage lamps. Keep CLEAR: the pipe riser (story PIPE_X +-0.3, PIPE_Z +-0.3) + the RIDE corridor (x 1.2..2.4,
//     z 3.6..4.4: nothing lives at z > 0.62).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { HEAD, HQ_FLOOR, JAW_W, CREW_L, PIPE_X, PIPE_Z, coolAt } from "./story";
import { MOUTHD } from "./sets_layout";
import { V3 as v3, C3, Bat, TRS, lset, imat, shapeWall, rectPts, lump, LDef, Aperture, G as Ctx, rrect } from "./sets_kit";
import { bumpGrid, bumpFn, dzPal, signMat } from "./sets_dzkit";
import * as DT from "./sets_dztex";
import { trigAt, feedRig, TRig } from "./sets_trig";
import { jawGap } from "./body";

const M = MOUTHD, X0 = M.x0, X1 = M.x1, BZ = M.backZ, FZ = M.frontZ, CEIL = M.ceilY, FLOOR_Y = 0.35;
/** the jaw opening in the teeth wall (local) */
export const JAW_HOLE = { x: JAW_W / 2 + 0.05, y0: 0.42, y1: 4.15 };
const SK0 = CEIL + 0.3, SK1 = HQ_FLOOR - 0.06, SKBACK = -2.4, SKFRONT = 0.6;
const W = (x: number, y: number, z: number): [number, number, number] => [HEAD[0] + x, HEAD[1] + y, HEAD[2] + z];

export class MouthShell {
  root = new THREE.Group();
  private S = lset();
  private ap: Aperture = { c: new THREE.Vector3(), n: new THREE.Vector3(0, 0, 1), u: new THREE.Vector3(1, 0, 0), v: new THREE.Vector3(0, 1, 0), hw: JAW_HOLE.x, hh: 0.1, bays: 1, pier: 0, arch: false, cols: 0, rows: 0, bar: 0 };
  private lampEm!: THREE.ShaderMaterial;
  private frostG = new THREE.Group();
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...HEAD);
    const gum = imat(S, { map: gumTex(), rep: [1 / 1.6, 1 / 1.6], spec: 60, specK: 0.7, rim: 0.22 });
    const cheek = imat(S, { map: gumTex(), rep: [1 / 2.2, 1 / 2.2], spec: 50, specK: 0.6, rim: 0.25 });
    const tooth = imat(S, { spec: 110, specK: 1.3, rim: 0.4 });
    const pink = "#ffffff";
    // ---------------- the MOUTH GARAGE ----------------
    // floor pit (gum) + the front throat drop (a dark well across the front-bottom)
    b.add(bumpGrid(X0, X1, 0.25, -BZ, (x, z) => 0.04 * (1 + bumpFn(3)(x * 1.4, z * 1.4)), 0.25), gum, TRS(0, FLOOR_Y, 0, 0, -Math.PI / 2), "#e88a98");
    b.box(P.paint, -1.6, FLOOR_Y - 0.6, -0.25, 1.6, FLOOR_Y - 0.58, FZ, "#2a0e18");                                          // the throat well floor (deep)
    for (const s of [-1, 1]) b.box(gum, s * 1.6, FLOOR_Y - 0.6, -0.25, s * X1, FLOOR_Y + 0.04, FZ, "#e07a8a");
    b.add(new THREE.PlaneGeometry(3.2, 0.62), P.paint, TRS(0, FLOOR_Y - 0.29, -0.25), "#5a1a2a");
    // cheek walls (bumpy, glossy) facing inward
    const ch = (s: number) => bumpGrid(s < 0 ? -FZ : BZ, s < 0 ? -BZ : FZ, FLOOR_Y - 0.6, CEIL, (z, y) => 0.12 * (1 + bumpFn(11 + s)(z * 0.9, y * 0.9)) + 0.25 * Math.pow(Math.max(0, (y - 2.6) / 2.0), 2), 0.22);
    b.add(ch(-1), cheek, TRS(X0, 0, 0, Math.PI / 2), "#f0a0ae");
    b.add(ch(1), cheek, TRS(X1, 0, 0, -Math.PI / 2), "#f0a0ae");
    // the PALATE: transverse ridges (rugae) facing down
    b.add(bumpGrid(X0, X1, BZ, FZ, (x, z) => 0.05 * Math.max(0, Math.sin(z * 4.2 + 0.3 * Math.sin(x * 1.7))) + 0.03 * bumpFn(21)(x, z), 0.12), gum, TRS(0, CEIL, 0, 0, Math.PI / 2), "#f4b2bc");
    // the TEETH WALL with the jaw opening, a fat gum lip round it, the header sign
    const H = JAW_HOLE, hole = rectPts(-H.x, H.x, H.y0, H.y1);
    b.add(shapeWall(rectPts(X0, X1, FLOOR_Y - 0.6, CEIL + 0.05), [hole], (u, v) => v3(u, v, BZ)), cheek, undefined, "#e88a98");
    {
      const r = 0.16, pts = [v3(-H.x - 0.02, H.y0 - 0.1, BZ + 0.05), v3(-H.x - 0.08, (H.y0 + H.y1) / 2, BZ + 0.08), v3(-H.x + 0.05, H.y1 + 0.06, BZ + 0.08), v3(0, H.y1 + 0.12, BZ + 0.09), v3(H.x - 0.05, H.y1 + 0.06, BZ + 0.08), v3(H.x + 0.08, (H.y0 + H.y1) / 2, BZ + 0.08), v3(H.x + 0.02, H.y0 - 0.1, BZ + 0.05)];
      c.tube(gum, pts, r, 80, "#e06a80", 12);
      c.add(new THREE.PlaneGeometry(2.7, 0.3), signMat(S, "ywMouthSign", "MOUTH GARAGE", { kind: "warn", fg: "#2a1626", sub: "NO PARKING (EVER)", fontPx: 92 }, 1280, 260, 0.25), TRS(0, H.y1 + 0.33, BZ + 0.44));   // (cam) hung IN FRONT of body_jaw's door drum (DRUM z -4.0 +-0.16, y 4.27..4.59): it was buried inside it
      for (const x of [-1.25, 1.25]) c.rod(P.metal, v3(x, H.y1 + 0.48, BZ + 0.43), v3(x, CEIL, BZ + 0.43), 0.012, 6, "#6a6a72");
    }
    // MOLAR kerbs along both floor edges (the left row's top = the crew walkway at y 1.0)
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
      const z = BZ + 0.55 + i * 0.98, x = s * (X1 - 0.6);
      c.rbox(tooth, 1.12, 0.66, 0.92, 0.2, TRS(x, FLOOR_Y + 0.31, z), "#fbf8f0", 4);
      for (const [dx, dz] of [[-0.25, -0.22], [0.25, -0.22], [-0.25, 0.22], [0.25, 0.22]]) c.sph(tooth, TRS(x + dx, FLOOR_Y + 0.62, z + dz, 0, 0, 0, [0.24, 0.08, 0.2]), 12, "#fffdf6");
      c.box(P.paint, x - 0.57, FLOOR_Y + 0.02, z - 0.47, x - 0.5, FLOOR_Y + 0.12, z + 0.47, i % 2 ? "#ffd23a" : "#2a1626");    // hazard kerb paint
    }
    // the crew's WINCH housing on the left cheek (behind CREW_L): a drum, a crank, a chain to the jaw, "JAW CREW ONLY"
    {
      const [cx, , cz] = CREW_L, hx = cx - 0.45, hz = cz - 0.55, y0 = 1.0;
      c.rbox(P.metal, 0.6, 0.95, 0.5, 0.06, TRS(hx, y0 + 0.48, hz), "#e8b23a", 3);
      c.cyl(P.metal, 0.22, 0.22, 0.6, 20, TRS(hx + 0.05, y0 + 1.12, hz, 0, 0, Math.PI / 2), "#6a6a72");
      for (const dx of [-0.3, 0.3]) c.cyl(P.metal, 0.28, 0.28, 0.04, 20, TRS(hx + 0.05 + dx, y0 + 1.12, hz, 0, 0, Math.PI / 2), "#3a3a44");
      c.rod(P.metal, v3(hx + 0.38, y0 + 1.12, hz), v3(hx + 0.38, y0 + 1.32, hz + 0.18), 0.025, 6, "#c8ccd4");
      c.rod(P.rubber, v3(hx + 0.38, y0 + 1.32, hz + 0.18), v3(hx + 0.52, y0 + 1.32, hz + 0.18), 0.04, 8, "#d8302a");
      c.tube(P.metal, [v3(hx + 0.1, y0 + 1.3, hz), v3(-1.2, y0 + 1.6, BZ + 0.6), v3(-H.x + 0.1, 2.0, BZ + 0.15)], 0.025, 30, "#4a4a52", 6);
      c.add(new THREE.PlaneGeometry(0.5, 0.2), signMat(S, "ywJawCrew", "JAW CREW ONLY", { kind: "warn", fontPx: 120 }, 1024, 400, 0.25), TRS(hx, y0 + 0.5, hz + 0.255));
    }
    // the THROAT sign post: "TO LUNGS v"
    c.rod(P.metal, v3(-1.9, FLOOR_Y, 0.1), v3(-1.9, FLOOR_Y + 1.05, 0.1), 0.025, 8, "#3a3a44");
    c.add(new THREE.PlaneGeometry(0.62, 0.26), signMat(S, "ywLungs", "TO LUNGS ↓", { kind: "board", bg: "#cfe8ff", fg: "#1e3a8a", fontPx: 110 }, 1024, 420, 0.3), TRS(-1.9, FLOOR_Y + 1.05, 0.13));
    // work lamps (cage lamps) on both cheeks
    this.lampEm = imat(S, { em: [2.0, 1.6, 1.0] });
    for (const [x, y, z] of [[X0 + 0.25, 3.5, -1.2], [X1 - 0.25, 3.5, -1.2], [X0 + 0.25, 3.5, -3.3], [X1 - 0.25, 3.5, -3.3]] as C3[]) {
      c.box(P.metal, x - Math.sign(x) * 0.08, y - 0.05, z - 0.06, x + Math.sign(x) * 0.02, y + 0.05, z + 0.06, "#3a3a44");
      c.sph(this.lampEm, TRS(x - Math.sign(x) * 0.18, y - 0.04, z, 0, 0, 0, 0.07), 12);
      c.torus(P.metal, 0.085, 0.006, TRS(x - Math.sign(x) * 0.18, y - 0.04, z, 0, 0, 0), "#2a2a32");
    }
    // FRONT cut faces (the dollhouse section): flesh/bone rinds on the cheek walls, the floor slab, the palate slab
    {
      const cut = P.cut;
      for (const s of [-1, 1]) b.box(cut, s * X1, -0.3, FZ - 0.06, s * (X1 + 0.45), SK1, FZ + 0.02, "#ffd8dc");
      b.box(cut, X0 - 0.45, -0.6, FZ - 0.06, X1 + 0.45, FLOOR_Y - 0.6, FZ + 0.02, "#ffd8dc");
      b.box(cut, X0 - 0.45, CEIL, -4.4, X1 + 0.45, SK0, FZ + 0.02, "#ffe0e4");
    }
    // the OUTSIDE through the open mouth: the golden bus, Mom peering in (emissive, sharp)
    {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(10, 7.5), new THREE.MeshBasicMaterial({ map: outsideTex(), fog: false, color: new THREE.Color(1.05, 1.02, 0.98) }));
      m.position.set(0, 2.3, BZ - 2.4); m.layers.set(NOINK); G.add(m);
    }
    // ---------------- THE SKULL BAND (the bone cave the rides pass) ----------------
    {
      const bone = P.bone, boneC = P.boneC;
      b.add(bumpGrid(X0, X1, SK0, SK1, (x, y) => 0.1 * (1 + bumpFn(31)(x, y)), 0.2), bone, TRS(0, 0, SKBACK));       // back wall
      for (const s of [-1, 1]) b.add(bumpGrid(s < 0 ? -SKFRONT : SKBACK, s < 0 ? -SKBACK : SKFRONT, SK0, SK1, (z, y) => 0.08 * (1 + bumpFn(33 + s)(z, y)), 0.2), boneC, TRS(s * X1, 0, 0, -s * Math.PI / 2));
      b.add(bumpGrid(X0, X1, -SKFRONT, -SKBACK, (x, z) => 0.03 * bumpFn(35)(x, z), 0.25), boneC, TRS(0, SK0, 0, 0, -Math.PI / 2));          // floor
      b.add(bumpGrid(X0, X1, SKBACK, SKFRONT, (x, z) => 0.04 * (1 + bumpFn(37)(x, z)), 0.25), bone, TRS(0, SK1, 0, 0, Math.PI / 2));     // ceiling (under HQ)
      // the layered front rinds (bright: cream bone + a pink marrow line + a brass trim under HQ's floor)
      b.box(P.cut, X0 - 0.45, SK1 - 0.32, SKFRONT - 0.04, X1 + 0.45, SK1 + 0.06, SKFRONT + 0.03, "#fff0e6");
      c.box(P.brass, X0 - 0.45, SK1 - 0.36, SKFRONT + 0.03, X1 + 0.45, SK1 - 0.31, SKFRONT + 0.06, "#e8b84a");
      c.box(P.brass, X0 - 0.45, SK1 + 0.0, SKFRONT + 0.03, X1 + 0.45, SK1 + 0.05, SKFRONT + 0.06, "#e8b84a");
      for (let i = 0; i < 9; i++) c.cyl(P.brass, 0.035, 0.035, 0.02, 12, TRS(X0 + 0.2 + i * 0.85, SK1 - 0.15, SKFRONT + 0.045, 0, Math.PI / 2), "#c8923a");   // rivets
      // sinus caves (dark rounded pockets with a pearly rim) in the back wall
      for (const [x, y, rx, ry] of [[-2.1, 6.3, 0.55, 0.42], [-0.7, 5.7, 0.42, 0.3], [0.55, 6.6, 0.5, 0.36], [1.45, 5.15, 0.4, 0.28], [2.75, 6.75, 0.3, 0.24]] as [number, number, number, number][]) {   // (qa) + two caves on the ride side
        c.add(new THREE.CircleGeometry(1, 32), P.paint, TRS(x, y, SKBACK + 0.13, 0, 0, 0, [rx, ry, 1]), "#6a3040");
        c.add(new THREE.CircleGeometry(1, 32), P.paint, TRS(x, y - ry * 0.15, SKBACK + 0.135, 0, 0, 0, [rx * 0.8, ry * 0.7, 1]), "#3a1a28");
        c.torus(P.pearl, 1, 0.07, TRS(x, y, SKBACK + 0.15, 0, 0, 0, [rx, ry, 1]), "#fff4ea");
      }
      // (qa) bone STRATA across the back wall (a cream ridge + a pink marrow seam): the band reads as layered bone, never a bare slab
      for (const [y, r, col] of [[5.0, 0.05, "#fff4ea"], [5.08, 0.022, "#e88a9a"], [7.05, 0.05, "#fff4ea"], [6.97, 0.022, "#e88a9a"]] as [number, number, string][]) c.rod(P.pearl, v3(X0, y, SKBACK + 0.16), v3(X1, y + 0.04, SKBACK + 0.16), r, 8, col);
      for (let i = 0; i < 14; i++) { const x = X0 + 0.3 + i * 0.45, z = -1.9 + ((i * 7) % 5) * 0.4; if (Math.abs(x - PIPE_X) < 0.45 && Math.abs(z - PIPE_Z) < 0.45) continue; c.add(new THREE.ConeGeometry(0.06 + (i % 3) * 0.02, 0.22 + (i % 4) * 0.08, 8), P.boneF, TRS(x, SK1 - 0.12 - (i % 4) * 0.04, z, 0, Math.PI), "#f6ead8"); }
      // the lift-shaft FLOOR INDICATOR by the pipe riser + warm cage lamps up the riser + a ladder on the left
      c.rbox(P.metal, 0.86, 0.6, 0.06, 0.04, TRS(1.75, 6.25, -1.25), "#2a2a32", 2);
      c.add(new THREE.PlaneGeometry(0.78, 0.52), imat(S, { map: floorIndTex(), emap: true, em: [1.3, 1.3, 1.3] }), TRS(1.75, 6.25, -1.215));
      for (const y of [5.3, 6.9]) { c.sph(this.lampEm, TRS(PIPE_X - 0.42, y, PIPE_Z - 0.3, 0, 0, 0, 0.065), 12); c.torus(P.metal, 0.08, 0.006, TRS(PIPE_X - 0.42, y, PIPE_Z - 0.3), "#2a2a32"); c.box(P.metal, PIPE_X - 0.45, y + 0.05, SKBACK + 0.08, PIPE_X - 0.39, y + 0.09, PIPE_Z - 0.3, "#3a3a44"); }
      for (const x of [-2.75, -2.35]) c.rod(P.metal, v3(x, SK0, -1.9), v3(x, SK1, -1.9), 0.02, 6, "#c8ccd4");
      for (let y = SK0 + 0.25; y < SK1; y += 0.3) c.rod(P.metal, v3(-2.75, y, -1.9), v3(-2.35, y, -1.9), 0.014, 6, "#c8ccd4");
      c.add(new THREE.PlaneGeometry(0.9, 0.3), signMat(S, "ywSkull", "SKULL", { kind: "board", bg: "#fff4dc", sub: "MIND YOUR HEAD", fontPx: 96 }, 1024, 340, 0.25), TRS(-1.35, 6.95, SKBACK + 0.2));
    }
    // frost crystals on the cheek walls near the opening (scale in with coolAt.frost)
    {
      const fb = new Bat(), ice = imat(S, { spec: 120, specK: 1.4, rim: 0.7 });
      for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1, z = BZ + 0.3 + (i >> 1) * 0.35, y = 2.8 + ((i * 37) % 13) * 0.1; fb.add(new THREE.ConeGeometry(0.05, 0.28, 6), ice, TRS(s * (X1 - 0.2), y, z, 0, 0, s * (1.2 + (i % 3) * 0.2)), "#e8f8ff"); }
      fb.build(this.frostG, false); G.add(this.frostG);
    }
    b.build(G, false); c.build(G, true);
    void pink; void rrect;
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f), C = coolAt(id, t), J = jawGap(id, t);
    const open = Math.max(0, Math.min(1.06, C.jaw));
    this.frostG.visible = C.frost > 0.02; this.frostG.scale.setScalar(1); this.frostG.children.forEach((m) => { m.scale.set(1, Math.max(0.01, C.frost), 1); });
    // the sun pours in through the jaw opening (the aperture = the current gap; golden outside light, scaled by the opening)
    const top = J.top - HEAD[1], bot = Math.max(JAW_HOLE.y0, J.bot - HEAD[1]), hh = Math.max(0, (top - bot) / 2);
    this.ap.c.set(HEAD[0], HEAD[1] + (top + bot) / 2, HEAD[2] + BZ); this.ap.hh = Math.max(0.01, hh);
    const k = Math.min(1, open * 1.2);
    const sun: C3 = [2.6 * k, 1.85 * k, 1.0 * k];
    const R: TRig = { ...rg, sun };
    const L: LDef[] = [
      { p: v3(...W(X0 + 0.5, 3.4, -1.2)), c: [rg.lamp[0] * 0.7, rg.lamp[1] * 0.7, rg.lamp[2] * 0.7], r: 2.6 }, { p: v3(...W(X1 - 0.5, 3.4, -1.2)), c: [rg.lamp[0] * 0.7, rg.lamp[1] * 0.7, rg.lamp[2] * 0.7], r: 2.6 },
      { p: v3(...W(X0 + 0.5, 3.4, -3.3)), c: [rg.lamp[0] * 0.6, rg.lamp[1] * 0.6, rg.lamp[2] * 0.6], r: 2.4 }, { p: v3(...W(X1 - 0.5, 3.4, -3.3)), c: [rg.lamp[0] * 0.6, rg.lamp[1] * 0.6, rg.lamp[2] * 0.6], r: 2.4 },
      { p: v3(...W(0, 2.4, BZ + 0.6)), c: [1.3 * k, 0.95 * k, 0.55 * k], r: 4.2 },                                      // the golden outside light spilling in
      { p: v3(...W(0, 2.6, 2.8)), c: [rg.fill[0] * 1.6, rg.fill[1] * 1.6, rg.fill[2] * 1.6], r: 6 },                      // the front spill
      { p: v3(...W(0, 2.6, -2.0)), c: [0.5 * C.air, 0.75 * C.air, 0.95 * C.air], r: 3.5 },                                // the icy blast's cold light
      { p: v3(...W(PIPE_X - 0.42, 5.3, PIPE_Z)), c: [rg.lamp[0] * 0.9, rg.lamp[1] * 0.9, rg.lamp[2] * 0.9], r: 2.4 },   // skull band lamps
      { p: v3(...W(PIPE_X - 0.42, 6.9, PIPE_Z)), c: [rg.lamp[0] * 0.9, rg.lamp[1] * 0.9, rg.lamp[2] * 0.9], r: 2.4 },
      { p: v3(...W(-1.2, 6.2, -0.6)), c: [rg.lamp[0] * 0.8, rg.lamp[1] * 0.75, rg.lamp[2] * 0.7], r: 3.0 },
      { p: v3(...W(1.6, 6.0, 3.0)), c: [rg.fill[0] * 1.4, rg.fill[1] * 1.4, rg.fill[2] * 1.4], r: 5 },
    ];
    (this.lampEm.uniforms.uEm.value as THREE.Vector3).set(2.0 * rg.em, 1.6 * rg.em, 1.0 * rg.em);
    feedRig(this.S, id, R, t, HEAD, [X0, -0.6, BZ], [X1, SK1, FZ], L, 0.45, hh > 0.02 ? [this.ap] : []);
    if (hh <= 0.02) { this.S.u.uOpen.value = 0; (this.S.u.uSC.value as THREE.Vector3).set(0, 0, 0); }
  }
}

// ---------------- textures ----------------
const TAU = Math.PI * 2;
const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
/** glossy gum flesh with painted ink contours (seamless) */
const gumTex = () => ctex("ywGum", 512, 512, (g, r) => {
  g.fillStyle = "#f2a2ae"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) { const x = r() * 512, y = r() * 512, s = 40 + r() * 90; for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, s); const c = r() < 0.5 ? "255,206,214" : "214,110,132"; gr.addColorStop(0, `rgba(${c},0.35)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x + ox - s, y + oy - s, 2 * s, 2 * s); } }
  for (let k = 0; k < 16; k++) { g.strokeStyle = `rgba(150,50,80,${0.18 + r() * 0.12})`; g.lineWidth = 2 + r() * 2.5; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let j = 0; j < 6; j++) { x += r() * 60 - 30; y += r() * 60 - 30; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.arc(r() * 512, r() * 512, 1.5 + r() * 3, 0, TAU); g.fill(); }
});
/** the lift-shaft floor indicator: "BRAIN HQ ^" lit amber, "MOUTH v" */
const floorIndTex = () => ctex("ywFloorInd", 512, 340, (g) => {
  g.fillStyle = "#120c10"; g.fillRect(0, 0, 512, 340);
  g.font = `900 64px ${SANS}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#ffb02a"; g.fillText("BRAIN HQ ▲", 256, 100);
  g.fillStyle = "#ff6a8a"; g.fillText("MOUTH ▼", 256, 240);
  g.strokeStyle = "#3a2a30"; g.lineWidth = 6; g.beginPath(); g.moveTo(40, 170); g.lineTo(472, 170); g.stroke();
});
/** THE OUTSIDE through BEAN's open mouth: the golden bus (a window + the low sun on the left, seats, a ceiling rail) and
 *  MOM peering in from the right (curly bun, round glasses, mustard cardigan), painted with ink lines */
const outsideTex = () => ctex("ywOutside", 2048, 1536, (g: Ctx, r) => {
  const Wd = 2048, Ht = 1536, INK = "#22182a";
  const sky = g.createLinearGradient(0, 0, 0, Ht); sky.addColorStop(0, "#f6d6a0"); sky.addColorStop(1, "#e8b47a"); g.fillStyle = sky; g.fillRect(0, 0, Wd, Ht);
  // the bus ceiling + a rail
  g.fillStyle = "#f6eedc"; g.fillRect(0, 0, Wd, 260); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 260); g.lineTo(Wd, 300); g.stroke();
  g.fillStyle = "#dfe4ea"; g.fillRect(0, 150, Wd, 22); g.strokeRect(0, 150, Wd, 22);
  // the window on the left: sunlit street + the low sun
  g.fillStyle = "#2a2630"; rrect(g, 60, 340, 760, 620, 60); g.fill();
  const win = g.createLinearGradient(0, 360, 0, 940); win.addColorStop(0, "#ffe6a8"); win.addColorStop(0.6, "#ffc27a"); win.addColorStop(1, "#e89a6a"); g.fillStyle = win; rrect(g, 90, 370, 700, 560, 44); g.fill();
  const sg = g.createRadialGradient(300, 600, 0, 300, 600, 260); sg.addColorStop(0, "rgba(255,255,230,1)"); sg.addColorStop(0.3, "rgba(255,240,180,0.8)"); sg.addColorStop(1, "rgba(255,220,150,0)"); g.fillStyle = sg; g.fillRect(40, 340, 600, 600);
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#6aa058" : "#5a9450"; g.beginPath(); g.arc(150 + i * 120, 860 - (i % 3) * 30, 90, 0, TAU); g.fill(); }
  g.fillStyle = "#c8a08a"; g.fillRect(90, 880, 700, 50);
  // light beams from the window across the bus
  g.fillStyle = "rgba(255,230,170,0.25)"; g.beginPath(); g.moveTo(790, 380); g.lineTo(1500, 700); g.lineTo(1500, 1300); g.lineTo(790, 930); g.closePath(); g.fill();
  // seat backs (teal moquette) along the bottom
  for (let i = 0; i < 3; i++) { const x = 80 + i * 520; g.fillStyle = "#1f5f6e"; g.strokeStyle = INK; g.lineWidth = 10; rrect(g, x, 1120, 460, 420, 60); g.fill(); g.stroke(); for (let k = 0; k < 30; k++) { g.fillStyle = ["#f2873a", "#f6c53e", "#ff8aa8"][k % 3]; g.beginPath(); g.arc(x + 40 + r() * 380, 1170 + r() * 340, 8, 0, TAU); g.fill(); } }
  // MOM peering in (right): bun, round glasses, a curious smile, the mustard cardigan
  const mx = 1540, my = 760;
  g.fillStyle = "#e8a83a"; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.ellipse(mx, my + 640, 470, 420, 0, Math.PI, TAU); g.fill(); g.stroke();
  g.fillStyle = "#3a2418"; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(mx - 260 + k * 65, my - 330 + Math.sin(k) * 20, 85, 0, TAU); g.fill(); }
  g.beginPath(); g.arc(mx, my - 470, 130, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#f6cfa8"; g.beginPath(); g.ellipse(mx, my, 330, 380, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#3a2418"; for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(mx - 230 + k * 76, my - 300 + Math.abs(k - 3) * 22, 70, 0, TAU); g.fill(); }
  g.fillStyle = "#ffb0a8"; g.beginPath(); g.arc(mx - 190, my + 90, 52, 0, TAU); g.arc(mx + 190, my + 90, 52, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 14; for (const ex of [-115, 115]) { g.beginPath(); g.arc(mx + ex, my - 40, 92, 0, TAU); g.stroke(); g.fillStyle = "rgba(255,255,255,0.35)"; g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(mx + ex + 8, my - 30, 26, 0, TAU); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(mx + ex + 18, my - 42, 9, 0, TAU); g.fill(); }
  g.beginPath(); g.moveTo(mx - 25, my - 40); g.quadraticCurveTo(mx, my - 62, mx + 25, my - 40); g.stroke();
  g.beginPath(); g.moveTo(mx - 120, my - 165); g.quadraticCurveTo(mx - 100, my - 200, mx - 50, my - 170); g.moveTo(mx + 50, my - 175); g.quadraticCurveTo(mx + 100, my - 205, mx + 130, my - 160); g.stroke();
  g.fillStyle = "#c84a4a"; g.beginPath(); g.ellipse(mx + 10, my + 170, 60, 44, 0, 0, TAU); g.fill(); g.stroke();
  // a golden rim on everything from the low sun (left)
  const rim = g.createLinearGradient(0, 0, Wd, 0); rim.addColorStop(0, "rgba(255,210,140,0.25)"); rim.addColorStop(0.6, "rgba(255,210,140,0)"); g.fillStyle = rim; g.fillRect(0, 0, Wd, Ht);
});
void SANS;
