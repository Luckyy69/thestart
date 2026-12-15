// OWNER: agent a (sets). THE BRAIN HOUSE (local to BRAIN; shot 2, looks "dark" -> "watch" 252-262).
// A cosy cartoon CUT-AWAY two-room DOLLHOUSE standing on a grassy KNOLL under a starry night sky (never a box floating in a void; never
// anatomical: no folds, no pink tissue, no tubes, no pipes):
//   THE HOUSE: a chunky raised wooden BASE (rounded fat plank edges; the plank floor at BH_FLOOR_Y), cream plaster END walls, the BACK walls
//     papered per room, NO front wall (the cut edge at BH_FRONT_Z framed by a chunky cream TRIM round each room's opening: a dollhouse
//     cut-away), a MIDDLE WALL at BH_MID_X with a little ARCHED doorway, the CEILINGS at BH_CEIL_Y with a honey wood beam each; above them a
//     cream FRIEZE band (the gable fronts: THE GABLE PLATES "LEFT" / "RIGHT" hang on it: body's, clear of the roof edge) under a TWIN-GABLED
//     THATCH roof (one gable per room, eaves EAVE_Y, apex APEX_Y: soft rounded slabs in brown thatch tufts like BEAN's messy hair, a scallop
//     of round tufts along every rake edge + three cute curved flyaway tufts on the ridges: cute, never strand-realistic).
//   THE LEFT ROOM (the night-watch office): golden polka-dot wallpaper, a round warm rug, a framed star picture, THE ROUND WINDOW (SOUNDWIN_C,
//     a porthole with a cream ring frame + a slim cross bar, the starry sky outside; the sound icons drift in through it: fx).
//   THE RIGHT ROOM (a bedroom): moon + star wallpaper, a round cool rug; baked a little cooler + dimmer (the split must read: its lamp is off).
//   OUTSIDE: the KNOLL (a soft rounded grassy mound under the base, falling away to a dark meadow; little round flowers + two round bushes),
//     far rolling HILLS in night blue with a moonlit rim, a STARRY sky card (cream dots + a few twinkle crosses; faded in the watermark corner)
//     + a small MOON high screen-right (never behind a plate or a face).
//   Keep clear: the plates, the desk + chair + beds + lamps (props' / body's), Lefty + Righty (cast), every camera, the watermark corner
//   (inWatermarkBrain: plain night sky).
import * as THREE from "three";
import { BRAIN } from "./story";
import { BRAIND } from "./sets_layout";
import { Bat, TRS, V3, ellPts } from "./sets_kit";
import { hm, hp, heightGrid, spread, vn } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { cornerGuard } from "./sets_dmkit";
import { moonTex } from "./sets_dmtex";
import * as T from "./sets_httex";

const H = BRAIND;
const X0 = H.x0, X1 = H.x1, MX = H.midX, BZ = H.backZ, FZ = H.frontZ, FY = H.floorY, CY = H.ceilY;
/** the frieze top / thatch eaves (the gable plates sit on the frieze below it) + the gables' apex (drawn above BH_RIDGE_Y: a cuter pitch) */
export const EAVE_Y = 3.0, APEX_Y = H.ridgeY + 0.55;
const WT = 0.12;                               // wall thickness
const OVER = 0.16;                             // the roof's overhang (front, back, sides)
const C = (h: string) => new THREE.Color(h);
/** the knoll's height (local; 0 under the house, falling away to the meadow at -1.6) */
const knollY = (x: number, z: number) => {
  const r = Math.hypot(x / 1.25, (z + 0.3) / 1.0);
  const k = r < 2.7 ? 0 : -1.6 * (1 - Math.exp(-(((r - 2.7) / 3.2) ** 2)) * 1);
  return k - 0.004 + 0.06 * (vn(x * 0.7, z * 0.7) - 0.5) * Math.min(1, Math.max(0, r - 2.6));
};
/** an extruded wall from a 2D shape (u, v in metres) + holes, depth d; placed by mx */
const wallGeo = (u0: number, u1: number, v0: number, v1: number, holes: THREE.Vector2[][], d: number) => {
  const sh = new THREE.Shape([new THREE.Vector2(u0, v0), new THREE.Vector2(u1, v0), new THREE.Vector2(u1, v1), new THREE.Vector2(u0, v1)]);
  for (const h of holes) sh.holes.push(new THREE.Path(h));
  return new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 24 });
};
/** the arched doorway outline (u = z across the middle wall, v = y) */
const archPts = (cu: number, w: number, v0: number, h: number) => {
  const pts: THREE.Vector2[] = [new THREE.Vector2(cu - w / 2, v0), new THREE.Vector2(cu + w / 2, v0)];
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI; pts.push(new THREE.Vector2(cu + (w / 2) * Math.cos(a), v0 + h - w / 2 + (w / 2) * Math.sin(a))); }
  return pts;
};

export class BrainShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...BRAIN);
    const B = new Bat();
    const cool = (h: string) => "#" + C(h).multiply(C("#c8ccec")).getHexString();      // the right room's baked cooler, dimmer tint
    const mPlaster = hm("htbPlaster", { map: T.repT(T.plasterTex(), 1, 1), vertexColors: true });
    const mDots = hm("htbDots", { map: T.repT(T.dotPaperTex(), 2, 2), vertexColors: true });
    const mMoons = hm("htbMoons", { map: T.repT(T.moonPaperTex(), 1 / 0.6, 1 / 0.6), vertexColors: true });
    const mPlank = hm("htbPlank", { map: T.repT(T.plankTex(), 1, 1), vertexColors: true });
    const mWood = hp("htbWood", { vertexColors: true, shininess: 24, specular: "#5a4030" });
    const mTrim = hm("htbTrim", { vertexColors: true });
    const mThatch = hm("htbThatch", { map: T.repT(T.thatchTex(), 1 / 0.6, 1 / 0.6), vertexColors: true, color: C("#ffe4c8") });
    const mTuft = hm("htbTuft", { vertexColors: true });
    const mGrass = hm("htbGrass", { map: T.repT(T.grassTex(), 1, 1), vertexColors: true, side: THREE.DoubleSide, color: C("#8aa49c") });
    const mPlain = hm("htbPlain", { vertexColors: true });
    // ================================================== THE KNOLL (a soft grassy mound falling away to the meadow)
    {
      const xs = spread(3.2, 0.2, 60, 1.14, 8), zs = spread(3.2, 0.2, 60, 1.14, 8).map((z) => z - 0.3);
      const g = heightGrid(xs, zs, knollY, (x, z, y, c) => {
        const n = vn(x * 0.9 + 3, z * 0.9);
        c.set("#ffffff").lerp(C("#9ab8a0"), Math.min(0.55, -y * 0.3)).multiplyScalar(0.92 + 0.16 * n);
      }, 2);
      const m = new THREE.Mesh(g, mGrass); m.receiveShadow = true; m.castShadow = false; R.add(m);
      // little round flowers + two round bushes (never in front of the house's rooms)
      const q = (i: number) => { const s = Math.sin(i * 91.7 + 13.1) * 43758.5; return s - Math.floor(s); };
      for (let i = 0; i < 46; i++) {
        const a = q(i) * Math.PI * 2, r = 2.3 + 2.6 * q(i + 50), x = Math.cos(a) * r * 1.25, z = Math.sin(a) * r - 0.3;
        if (z > FZ - 0.2 && Math.abs(x) < X1 + 0.6 && z < 3.4) continue;
        const y = knollY(x, z);
        B.sph(mPlain, TRS(x, y + 0.04, z, 0, 0, 0, [0.045, 0.03, 0.045]), 10, q(i + 7) < 0.5 ? "#fff4dc" : "#ffd23a");
        B.sph(mPlain, TRS(x, y + 0.07, z, 0, 0, 0, [0.018, 0.012, 0.018]), 8, "#ffa040");
      }
      for (const [x, z, s] of [[-2.75, -0.6, 0.42], [2.8, -0.75, 0.38], [-2.55, 0.3, 0.26]] as [number, number, number][]) {
        const y = knollY(x, z);
        for (const [dx, dy, dz, k] of [[0, 0.6, 0, 1], [0.32, 0.42, 0.1, 0.72], [-0.3, 0.4, 0.08, 0.7], [0.05, 0.95, -0.05, 0.62]]) {
          B.sph(mPlain, TRS(x + dx * s * 2, y + dy * s * 1.4, z + dz, 0, 0, 0, s * k), 16, k > 0.9 ? "#4a9a5a" : "#5aac66");
        }
      }
    }
    // ================================================== THE BASE (a chunky raised wooden plinth, fat rounded plank edges) + the plank floors
    B.rbox(mWood, X1 - X0 + 0.36, FY + 0.12, FZ - BZ + 0.36, 0.08, TRS((X0 + X1) / 2, (FY - 0.12) / 2, (BZ + FZ) / 2), "#b8824a", 3);
    B.rbox(mWood, X1 - X0 + 0.42, 0.1, FZ - BZ + 0.42, 0.05, TRS((X0 + X1) / 2, -0.03, (BZ + FZ) / 2), "#8a5a2a", 3);
    for (const [a, b, cool2] of [[X0, MX, false], [MX, X1, true]] as [number, number, boolean][]) {
      const g = new THREE.PlaneGeometry(b - a, FZ - BZ).rotateX(-Math.PI / 2);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (b - a), uv.getY(i) * (FZ - BZ));
      B.add(g, mPlank, TRS((a + b) / 2, FY + 0.002, (BZ + FZ) / 2), cool2 ? cool("#ffffff") : "#ffffff");
    }
    // ================================================== WALLS: the papered back walls (the round window in the left one), the plaster end walls,
    // the middle wall with its arched doorway
    {
      const win = ellPts(H.soundWin[0], H.soundWin[1], H.soundWinR, H.soundWinR, 40);
      B.add(wallGeo(X0, MX, FY, CY, [win], WT), mDots, TRS(0, 0, BZ - WT), "#ffffff");
      B.add(wallGeo(MX, X1, FY, CY, [], WT), mMoons, TRS(0, 0, BZ - WT), cool("#ffffff"));
      B.box(mPlaster, X0 - WT, FY, BZ - WT, X0, CY, FZ, "#fff0dc");
      B.box(mPlaster, X1, FY, BZ - WT, X1 + WT, CY, FZ, cool("#fff0dc"));
      // the middle wall (u = -z so the shape faces +x): an arched doorway near the back (dark beyond: the other room)
      const g = wallGeo(-FZ, -BZ, FY, CY, [archPts(0.75, 0.5, FY, 1.15)], WT);
      B.add(g, mPlaster, new THREE.Matrix4().makeRotationY(Math.PI / 2).premultiply(new THREE.Matrix4().makeTranslation(MX - WT / 2, 0, 0)), "#fff0dc");
      // skirting (cream)
      for (const [a, b, c2] of [[X0, MX - WT / 2, "#fff8ec"], [MX + WT / 2, X1, cool("#fff8ec")]] as [number, number, string][]) B.box(mTrim, a, FY, BZ, b, FY + 0.07, BZ + 0.025, c2);
    }
    // ================================================== THE CEILINGS (+ a honey beam each), the CUT-AWAY TRIM, the FRIEZE (gable fronts)
    {
      B.box(mPlaster, X0 - WT, CY, BZ - WT, X1 + WT, CY + 0.12, FZ, "#fff4e4");
      const tw = 0.15, tc = "#fff8ec";
      for (const x of [X0 - WT / 2, MX, X1 + WT / 2]) B.rbox(mTrim, tw, CY - FY + 0.16, 0.14, 0.04, TRS(x, (FY + CY) / 2 + 0.04, FZ), tc);
      B.rbox(mTrim, X1 - X0 + WT + tw, 0.14, 0.14, 0.04, TRS((X0 + X1) / 2, CY - 0.02, FZ), tc);
      B.rbox(mTrim, X1 - X0 + WT + tw, 0.08, 0.14, 0.03, TRS((X0 + X1) / 2, FY + 0.01, FZ), "#e8d4b8");
      // the FRIEZE (cream plaster gable fronts under the eaves: the plates hang on it, clear of the thatch) + its back + ends
      B.box(mPlaster, X0 - WT, CY + 0.09, BZ - WT, X1 + WT, EAVE_Y + 0.02, FZ + 0.01, "#fff0dc");
      B.box(mTrim, X0 - WT - 0.02, CY + 0.09, FZ - 0.02, X1 + WT + 0.02, CY + 0.13, FZ + 0.03, "#e8d4b8");
    }
    // ================================================== THE TWIN-GABLED THATCH ROOF (two gables, rounded slabs + scalloped tufts + flyaways)
    {
      const z0 = BZ - WT - OVER, z1 = FZ + OVER, depth = z1 - z0, zc = (z0 + z1) / 2, th = 0.2;
      const gables: [number, number][] = [[(X0 + MX) / 2, (MX - X0) / 2 + 0.05], [(MX + X1) / 2, (X1 - MX) / 2 + 0.05]];
      for (const [mx, hw0] of gables) {
        const hw = hw0 + OVER, rise = APEX_Y - EAVE_Y, L = Math.hypot(hw, rise) + 0.06, a = Math.atan2(rise, hw);
        for (const s of [-1, 1]) {
          const cx = mx + s * hw / 2, cy = EAVE_Y + rise / 2 + th * 0.3;
          B.rbox(mThatch, L, th, depth, 0.08, TRS(cx, cy, zc, 0, 0, -s * a), "#ffffff", 3);
          // the scallop of round tufts along the FRONT rake edge (+ the back, unseen) + the eave ends
          for (let i = 0; i <= 8; i++) {
            const u = i / 8, x = mx + s * hw * (1 - u), y = EAVE_Y + rise * u + th * 0.15;
            const k = 0.12 + 0.03 * Math.sin(i * 2.3 + s);
            B.sph(mTuft, TRS(x, y, z1 + 0.01, 0, 0, -s * a, [k * 1.25, k * 0.85, 0.1]), 14, i % 2 ? "#8a5430" : "#6e4024");
          }
          for (let j = 0; j <= 7; j++) {   // the eave's lower edge: soft tufts along z (the side view of the overhang)
            const z = z0 + (depth * j) / 7;
            B.sph(mTuft, TRS(mx + s * hw, EAVE_Y + 0.02, z, 0, 0, 0, [0.1, 0.09, 0.16]), 12, "#6e4024");
          }
        }
        // the ridge cap (a fat rounded tuft roll) + the gable's inner cream board (the triangle under the thatch at the front)
        B.rbox(mThatch, 0.34, 0.24, depth + 0.04, 0.1, TRS(mx, APEX_Y + th * 0.45, zc), "#d8c0a8", 3);
        const tri = new THREE.Shape([new THREE.Vector2(-hw0, 0), new THREE.Vector2(hw0, 0), new THREE.Vector2(0, rise * (hw0 / hw))]);
        B.add(new THREE.ExtrudeGeometry(tri, { depth: depth - 0.2, bevelEnabled: false }), mPlaster, TRS(mx, EAVE_Y, z0 + 0.1), "#f4e2c8");
        // a row of soft round tufts along the ridge (cute, like BEAN's messy hair: round lumps, never spikes or sticks)
        for (let k = 0; k < 6; k++) {
          const z = z0 + 0.2 + ((depth - 0.4) * k) / 5, sz = 0.13 + 0.03 * Math.sin(k * 1.7 + mx);
          B.sph(mTuft, TRS(mx + 0.04 * Math.sin(k * 2.1), APEX_Y + th * 0.55, z, 0, 0, 0.3 * Math.sin(k * 1.3), [sz * 1.3, sz, sz * 1.1]), 14, k % 2 ? "#9a6036" : "#7a4a2a");
        }
      }
      // the valley between the gables (a soft thatch roll)
      B.rbox(mThatch, 0.3, 0.2, depth, 0.09, TRS(MX, EAVE_Y + 0.12, zc), "#c8b098", 3);
    }
    // ================================================== THE LEFT ROOM: the round window (porthole ring + cross bar), the star picture, the rug
    {
      const [wx, wy] = [H.soundWin[0], H.soundWin[1]], r = H.soundWinR;
      B.torus(mTrim, r + 0.02, 0.045, TRS(wx, wy, BZ + 0.01), "#fff8ec", Math.PI * 2, 12);
      B.box(mTrim, wx - r, wy - 0.015, BZ - 0.07, wx + r, wy + 0.015, BZ - 0.04, "#fff8ec");
      B.box(mTrim, wx - 0.015, wy - r, BZ - 0.07, wx + 0.015, wy + r, BZ - 0.04, "#fff8ec");
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.36), hm("htbStarPic", { map: T.starPicTex() }));
      pic.position.set(-0.5, 1.72, BZ + 0.045); pic.receiveShadow = true; R.add(pic); // (fix B3) clear of the frame box's front face (no z-fight)
      { const pm = pic.material as THREE.Material; pm.polygonOffset = true; pm.polygonOffsetFactor = -2; pm.polygonOffsetUnits = -2; }
      B.rbox(mWood, 0.42, 0.42, 0.03, 0.01, TRS(-0.5, 1.72, BZ + 0.01), "#8a5a2a");
      for (const [x, z, rad, k] of [[-1.0, -0.42, 0.62, "l"], [1.0, 0.18, 0.45, "r"]] as [number, number, number, "l" | "r"][]) {
        const m = new THREE.Mesh(new THREE.CircleGeometry(rad, 40).rotateX(-Math.PI / 2), hm("htbRug" + k, { map: T.rugTex(k), transparent: true, alphaTest: 0.5, color: k === "r" ? C("#c8ccec") : C("#ffffff") }));
        m.position.set(x, FY + 0.006, z); m.receiveShadow = true; R.add(m);
      }
    }
    B.build(R, true);
    // ================================================== OUTSIDE: the starry sky card, the round window's view, the far hills, a small moon (NOINK)
    {
      const card = (tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, order: number, opaque = false) => {
        const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: tex, transparent: !opaque, depthWrite: opaque, fog: false }), 0.6, !opaque);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; R.add(m); return m;
      };
      const st = T.repT(T.starsTex(), 3, 1);
      card(st, 240, 80, 0, 30, -70, -2);
      const mn = card(moonTex(), 5, 5, 11, 26, -64, -1); (mn.material as THREE.MeshBasicMaterial).color = new THREE.Color(1.2, 1.2, 1.25);
      card(T.repT(T.hillsTex(), 2, 1), 180, 22, 0, 2.5, -45, 0);
      // the round window's view: a small starry night card just behind the porthole
      const vw = new THREE.Mesh(new THREE.CircleGeometry(H.soundWinR + 0.05, 32), new THREE.MeshBasicMaterial({ map: T.nightDomeTex(), fog: false }));
      vw.position.set(H.soundWin[0], H.soundWin[1], BZ - WT - 0.06); vw.layers.set(NOINK); R.add(vw);
    }
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* static: no idles needed (hard cuts both sides) */ }
}
