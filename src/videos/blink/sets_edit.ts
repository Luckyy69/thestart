// OWNER: agent a (sets). THE EDITING ROOM (local to EDIT; shot 3: looks "editdark" -> "projector" 407-415) + the view out of his eye windows.
// An OLD CINEMA-STYLE CUTTING ROOM inside his skull (cosy, cute, never anatomical): world-lit (two-tone) so the cast + props agree.
//   SHELL: walnut panelling all round (panelTex: raised 1 m panels), a brass chair rail + picture rail + skirting, a COFFERED ceiling with
//     little brass rosettes, a deep red patterned carpet, a front wall behind every camera (a closed room: NO floating box set).
//   THE BACK WALL: two small ROUND EYE WINDOWS high in the corners (EYE_WIN_C, EYE_WIN_D): thick brass rims, a deep reveal, a brass hood +
//     three cute lashes each; outside (EYE_VIEW): the golden sky, THE LOW SUN through the RIGHT window (a visible source), a far sea line and
//     hazy promenade roofs over the sills. Deep red VELVET CURTAINS swagged either side of THE CINEMA SCREEN (body's; +0.12 round it kept
//     clear) with gold tie-backs, a velvet pelmet with a gold fringe above the "EDITING ROOM" plate's spot.
//   SIDE WALLS: FILM-CAN shelves (round flat tins, screen-left), wordless poster frames, a wall clock without numbers, four art-deco fan
//     SCONCES (ED_SCONCES: lightfx glows them).
//   Keep clear: THE PROJECTOR + stand + the beam path, THE DESK + THE EDITOR, THE BIN, the stamp corner; the watermark corner (inWatermarkEdit:
//     dressing there is dropped). Nothing in the shell moves.
import * as THREE from "three";
import { EDIT, SHOTS, camAt } from "./story";
import { EDITD, inWatermarkEdit } from "./sets_layout";
import { Bat, TRS, ellPts, rectPts, shapeWall, funnel, curtain } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { carpetTex, velvetTex } from "./sets_btex";
import { NOINK } from "../bridge/ink";
import { rng } from "../bridge/paint";
import * as T from "./sets_bltex";

const H = EDITD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil;
const C = (h: string) => new THREE.Color(h);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const W = (x: number, y: number, z: number) => new THREE.Vector3(EDIT[0] + x, EDIT[1] + y, EDIT[2] + z);
/** the back wall's thickness (the eye-window reveals) */
const TH = 0.22;
/** the picture rail height (panelling below, a plain upper band + cornice above) */
const RAIL_Y = 3.16;
/** the four fan SCONCES (local; lightfx glows them) */
export const ED_SCONCES: [number, number, number][] = [[X0 + 0.07, 2.15, -1.3], [X0 + 0.07, 2.15, 1.9], [X1 - 0.07, 2.15, -1.3], [X1 - 0.07, 2.15, 2.4]];
/** the room cameras' mean eye (local) */
const EYE0 = (() => {
  const v = new THREE.Vector3(); let n = 0;
  const s = SHOTS[2];
  for (let f = s.a; f < s.b; f += 4) { const c = camAt(3, f); v.add(V(c.pos[0] - EDIT[0], c.pos[1] - EDIT[1], c.pos[2] - EDIT[2])); n++; }
  return n ? v.multiplyScalar(1 / n) : V(0.1, 1.7, 3.2);
})();
/** THE VIEW board (local): 6 x 3 m just behind the back wall */
const VIEW_Z = BZ - TH - 0.7, VIEW_X0 = -3.2, VIEW_X1 = 3.2, VIEW_Y0 = 1.4, VIEW_Y1 = 4.6;
const onView = (p: THREE.Vector3) => { const k = (VIEW_Z - EYE0.z) / (p.z - EYE0.z); return p.clone().sub(EYE0).multiplyScalar(k).add(EYE0); };
/** THE PAINTED SUN (local) as seen through the RIGHT eye window from the room's mean eye (lightfx halos it) */
export const ED_EYE_SUN = onView(V(H.eyeWin[1][0] + 0.03, H.eyeWin[1][1] + 0.03, BZ));

export class EditShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root, r = rng(4421);
    R.position.set(...EDIT);
    const B = new Bat(), D = new Bat();
    const drop = (x: number, y: number, z: number, rad: number) => inWatermarkEdit(W(x, y, z), rad);
    const panelM = hm("blPanelM", { map: rep2(T.panelTex(), 1, 1), color: C("#f0d2b8") });
    const upperM = hm("blUpperM", { map: rep2(velvetTex(), 1.6, 1.6), color: C("#ffb0a0") });
    const brassM = hp("blBrassM", { color: C("#e0b048"), shininess: 60, specular: "#ffe8b0" });
    // ================================================== FLOOR (deep red patterned carpet)
    B.box(hm("blCarpetM", { map: rep2(carpetTex(), 1, 1 / 2.4), color: C("#ff9a9a") }), X0 - 0.2, -0.1, BZ - 0.1, X1 + 0.2, 0, FZ + 0.2);
    // ================================================== WALLS: panelling to the picture rail, a velvet band above, brass rails
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: THREE.Vector2[][] = []) => {
      const toW = (u: number, v: number) => o.clone().addScaledVector(U, u).add(V(0, v, 0));
      B.add(shapeWall(rectPts(u0, u1, 0, RAIL_Y), holes.filter((h) => h[0].y < RAIL_Y), toW), panelM);
      B.add(shapeWall(rectPts(u0, u1, RAIL_Y, CEIL), [], toW), upperM);
    };
    const pr = H.eyeWinD / 2, [PA, PB] = H.eyeWin;
    // the back wall: the window holes cut through the panelling (the windows sit below the picture rail)
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 64));
    wall(V(0, 0, BZ), V(1, 0, 0), X0, X1, holes);
    // the back wall's outer face (behind the view board: never seen except through the reveals)
    const flip = (g: THREE.BufferGeometry) => { const ix = g.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, fl: number[] = []; for (let i = 0; i < a.length; i += 3) fl.push(a[i], a[i + 2], a[i + 1]); g.setIndex(fl); } g.computeVertexNormals(); return g; };
    B.add(flip(shapeWall(rectPts(X0 - 0.3, X1 + 0.3, -0.2, CEIL + 0.2), holes, (u, v) => V(u, v, BZ - TH))), hm("blBackOut", { color: C("#4a2a2a") }));
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wall(V(X1, 0, 0), V(0, 0, 1), BZ, FZ);
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.045], [X0, X0 + 0.045, BZ, FZ], [X1 - 0.045, X1, BZ, FZ], [X0, X1, FZ - 0.045, FZ]]) {
      B.box(hm("blSkirt", { color: C("#5a3220") }), a0, 0, b0, a1, 0.14, b1);
      B.box(brassM, a0 - 0.005, 0.14, b0 - 0.005, a1 + 0.005, 0.165, b1 + 0.005);
      B.box(brassM, a0 - 0.008, 1.02, b0 - 0.008, a1 + 0.008, 1.07, b1 + 0.008);
      B.box(brassM, a0 - 0.008, RAIL_Y - 0.03, b0 - 0.008, a1 + 0.008, RAIL_Y + 0.02, b1 + 0.008);
      B.box(hm("blCornice", { color: C("#6a3a24") }), a0 - 0.03, CEIL - 0.12, b0 - 0.03, a1 + 0.03, CEIL, b1 + 0.03);
    }
    // ================================================== THE COFFERED CEILING
    B.box(hm("blCofferM", { map: rep2(T.cofferTex(), 1, 1), color: C("#ffe0c8") }), X0 - 0.2, CEIL, BZ - 0.2, X1 + 0.2, CEIL + 0.12, FZ + 0.2);
    // ================================================== THE EYE WINDOWS (reveals, brass rims, hoods + three cute lashes)
    {
      const revM = hm("blReveal", { color: C("#7a4a30"), side: THREE.DoubleSide });
      [PA, PB].forEach((c) => {
        const a = ellPts(c[0], c[1], pr, pr, 64);
        B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), revM);
        B.torus(brassM, pr + 0.035, 0.04, TRS(c[0], c[1], BZ + 0.02), undefined, Math.PI * 2, 12);
        B.torus(brassM, pr + 0.01, 0.015, TRS(c[0], c[1], BZ - TH + 0.02), undefined, Math.PI * 2, 8);
        for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(brassM, TRS(c[0] + Math.cos(an) * (pr + 0.035), c[1] + Math.sin(an) * (pr + 0.035), BZ + 0.065, 0, 0, 0, 0.016), 8); }
        // the hood: a thick brass arc over the top
        B.torus(brassM, pr + 0.11, 0.03, TRS(c[0], c[1], BZ + 0.05, 0, 0, Math.PI * 0.12), undefined, Math.PI * 0.76, 10);
        // three short, blunt cartoon lashes on the hood (cute, never spiky)
        for (const k of [-1, 0, 1]) {
          const an = Math.PI / 2 + k * 0.5, x = c[0] + Math.cos(an) * (pr + 0.14), y = c[1] + Math.sin(an) * (pr + 0.14);
          B.add(new THREE.CapsuleGeometry(0.014, 0.07, 4, 8), hm("blLash", { color: C("#2a1a1e") }), TRS(x, y + 0.03, BZ + 0.05, 0, 0, an - Math.PI / 2 + k * 0.15));
        }
      });
    }
    // ================================================== THE VIEW (outside the eye windows: self-lit board)
    {
      const toUV = (p: THREE.Vector3) => [(p.x - VIEW_X0) / (VIEW_X1 - VIEW_X0), (p.y - VIEW_Y0) / (VIEW_Y1 - VIEW_Y0)];
      const [su, sv] = toUV(ED_EYE_SUN);
      const sill = onView(V(PB[0], PB[1] - pr * 0.7, BZ)), [, rv] = toUV(sill);
      const tex = T.eyeViewTex(su, sv, sv - 0.045, rv);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(VIEW_X1 - VIEW_X0, VIEW_Y1 - VIEW_Y0), new THREE.MeshBasicMaterial({ map: tex, fog: false, color: C("#ffffff") }));
      m.position.set((VIEW_X0 + VIEW_X1) / 2, (VIEW_Y0 + VIEW_Y1) / 2, VIEW_Z); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = -0.6; R.add(m);
    }
    // ================================================== THE CURTAINS (velvet, swagged + tied back) + the pelmet with a gold fringe
    {
      const vel = hm("blVelvetM", { color: C("#c02838"), vertexColors: true });
      const sx = H.screenW / 2 + 0.14, cz = BZ + 0.2;
      for (const s of [-1, 1]) {
        const a = s < 0 ? -1.42 : sx, b = s < 0 ? -sx : 1.42;
        const g = curtain(a, b, 0.02, RAIL_Y - 0.02, cz, 0.035, 22, s < 0 ? 1.3 : 4.1);
        // the swag: pinch the curtain toward its outer edge round the tie-back height
        const p = g.getAttribute("position") as THREE.BufferAttribute, outer = s < 0 ? a : b, inner = s < 0 ? b : a;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), w = Math.abs(inner - outer);
          const pinch = Math.exp(-Math.pow((y - 1.05) / 0.75, 2)) * 0.5 * (y < 2.6 ? 1 : 1 - (y - 2.6) / 0.4);
          const u = (x - outer) / (inner - outer);
          p.setX(i, outer + (inner - outer) * u * (1 - pinch * Math.min(1, w / 0.8)));
        }
        g.computeVertexNormals();
        B.add(g, vel);
        // the gold tie-back + its tassel
        const tx = outer + (inner - outer) * 0.45 * (1 - 0.5);
        B.torus(brassM, 0.09, 0.018, TRS(tx, 1.05, cz + 0.03, 0, Math.PI / 2 - 0.15), undefined, Math.PI * 2, 8);
        B.sph(brassM, TRS(tx, 0.9, cz + 0.06, 0, 0, 0, [0.035, 0.06, 0.035]), 10);
      }
      // the pelmet (above the EDITING ROOM plate's spot) + a gold fringe band
      B.rbox(hm("blPelmet", { map: rep2(velvetTex(), 1.4, 1.4), color: C("#ff9aa0") }), 3.0, 0.2, 0.22, 0.04, TRS(0, CEIL - 0.14, BZ + 0.2));
      B.box(brassM, -1.5, CEIL - 0.255, BZ + 0.3, 1.5, CEIL - 0.24, BZ + 0.33);
      for (let x = -1.47; x <= 1.47 + 1e-6; x += 0.06) B.cyl(brassM, 0.008, 0.012, 0.04, 6, TRS(x, CEIL - 0.275, BZ + 0.315));
      // a dark masking border round the screen's spot (behind the screen, never in front of it)
      B.box(hm("blMask", { color: C("#2a1a22") }), -H.screenW / 2 - 0.12, H.screen[1] - H.screenH / 2 - 0.12, BZ + 0.01, H.screenW / 2 + 0.12, H.screen[1] + H.screenH / 2 + 0.12, BZ + 0.03);
    }
    // ================================================== FILM-CAN SHELVES (screen-left wall)
    {
      const shM = hm("blShelf", { map: rep2(T.panelTex(), 0.3, 0.3), color: C("#c08a60") });
      const canM = hp("blCan", { vertexColors: true, shininess: 50, specular: "#ffffff" });
      const z0 = -1.9, z1 = -0.3, cols = ["#d8dce4", "#e0403a", "#d8dce4", "#3a6ac8", "#e8b23a", "#d8dce4"];
      for (const y of [1.25, 1.7, 2.15]) {
        if (drop(X0 + 0.15, y + 0.12, (z0 + z1) / 2, 0.5)) continue;
        D.box(shM, X0 + 0.01, y - 0.03, z0, X0 + 0.32, y, z1);
        for (const z of [z0 + 0.06, z1 - 0.06]) D.box(brassM, X0 + 0.02, y - 0.14, z - 0.015, X0 + 0.05, y - 0.03, z + 0.015);
        let z = z0 + 0.18;
        while (z < z1 - 0.15) {
          const n = 2 + Math.floor(r() * 4);
          for (let k = 0; k < n; k++) {
            const c = cols[Math.floor(r() * cols.length)];
            D.cyl(canM, 0.13, 0.13, 0.04, 20, TRS(X0 + 0.17 + (r() - 0.5) * 0.02, y + 0.022 + k * 0.042, z), c);
            D.cyl(canM, 0.05, 0.05, 0.043, 12, TRS(X0 + 0.17, y + 0.022 + k * 0.042, z), "#a8acb4");
          }
          z += 0.3;
        }
      }
    }
    // ================================================== POSTER FRAMES (wordless) + THE WALL CLOCK (no numbers)
    {
      const frameM = hp("blFrame", { color: C("#e0b048"), shininess: 50 });
      const posters: [number, number, number, number][] = [[1, -1.25, 1.95, 0], [1, 2.6, 1.95, 1], [-1, 2.4, 1.95, 2]];
      for (const [side, z, y, k] of posters) {
        const x = side > 0 ? X1 - 0.03 : X0 + 0.03;
        if (drop(x, y, z, 0.6)) continue;
        D.box(frameM, x - 0.025, y - 0.5, z - 0.34, x + 0.025, y + 0.5, z + 0.34);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.9), hm("blPosterM" + k, { map: T.posterTex(k) }));
        m.position.set(x - side * 0.03, y, z); m.rotation.y = -side * Math.PI / 2; m.receiveShadow = true; R.add(m);
      }
      const cz = 0.6, cy = 2.45, cx = X0 + 0.04;
      if (!drop(cx, cy, cz, 0.35)) {
        D.cyl(frameM, 0.24, 0.24, 0.05, 32, TRS(cx + 0.02, cy, cz, 0, 0, Math.PI / 2));
        D.cyl(hm("blClockFace", { color: C("#fff4dc") }), 0.205, 0.205, 0.056, 32, TRS(cx + 0.022, cy, cz, 0, 0, Math.PI / 2));
        for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; D.sph(hm("blClockDot", { color: C("#241726") }), TRS(cx + 0.055, cy + Math.cos(an) * 0.16, cz + Math.sin(an) * 0.16, 0, 0, 0, k % 3 ? 0.01 : 0.018), 8); }
        D.box(hm("blClockHand", { color: C("#241726") }), cx + 0.05, cy - 0.012, cz - 0.012, cx + 0.06, cy + 0.12, cz + 0.012);
        D.box(hm("blClockHand", { color: C("#241726") }), cx + 0.05, cy - 0.01, cz - 0.01, cx + 0.06, cy + 0.01, cz + 0.15);
      }
    }
    // ================================================== THE FAN SCONCES (art deco: a brass back plate + a cream glass fan)
    {
      const glassM = hm("blSconceGlass", { color: C("#fff0c8"), emissive: C("#a06a20") });
      for (const [x, y, z] of ED_SCONCES) {
        if (drop(x, y, z, 0.3)) continue;
        const s = x < 0 ? 1 : -1;
        D.box(brassM, x - 0.03 * s, y - 0.16, z - 0.07, x - 0.01 * s, y + 0.06, z + 0.07);
        D.add(new THREE.CylinderGeometry(0.13, 0.04, 0.16, 16, 1, false, 0, Math.PI), glassM, TRS(x, y + 0.02, z, s > 0 ? -Math.PI / 2 : Math.PI / 2));
      }
    }
    B.build(R, true); D.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
