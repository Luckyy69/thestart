// OWNER: agent a (sets). THE BRAIN STUDIO (local to STUDIO; shot 2 look "studio", shot 3 looks "dim" -> "onair" 301-309). World-lit (bridge
// two-tone: the look's lit / shade colours + the world "sun" = the studio's work key STUDIO_KEY / the on-air key ONAIR_KEY), so cast, body,
// props + set agree. The SHELL (walls, ceiling, floor) never casts a sun shadow (a closed room would shade everything); it only receives.
//   A COSY CARTOON TV CONTROL ROOM (a CLOSED room with a ceiling, warm + cute, NEVER anatomical: no folds, no pink tissue, no vessels, no wet
//   look; NO cables, pipes, hoses or wires anywhere):
//   - WALLS: a cream panelled WAINSCOT (wainTex) to 1 m, a warm wood CHAIR RAIL, rose-plum striped WALLPAPER above (wallTex), a chunky cream
//     CORNICE, a plum skirting, warm wood corner posts.
//   - A cream tiled CEILING (ceilTex) with chunky wood BEAMS + soft warm LIGHT PANELS (self-lit pillows: the visible sources).
//   - A warm honey PLANK floor (plankTex) + two round RUGS (rugTex): under THE PICTURE TABLE + the crew, and in THE CONTROL CORNER.
//   - Padded tufted ACOUSTIC PANELS (quiltTex: lavender quilting, cream buttons) on every wall; wall SHELVES of FILM REELS (reelTex: tinted
//     platters) + chunky TAPE BOXES (no text); a few wordless ART PRINTS (artTex) in wood frames; brass DOME SCONCES on short brackets (warm
//     bulbs; their blooms are lightfx's: STUDIO_SCONCES).
//   - THE PICTURE BAY (shot 2, back wall): a calm indigo padded SURROUND (a cream piping mat) round THE WALL MONITOR (body's, +0.17 m clear all round), two dome
//     sconces flanking it, quilted panels + reel shelves either side.
//   - THE CONTROL CORNER (shot 3, LEFT wall): a calm indigo padded PANEL (a cream piping mat) behind THE EDIT MONITOR + THE ON AIR LAMP (body's), quilted panels
//     either side, reel shelves further along; THE HATCH FRAME (a chunky rounded square frame + bolts, a dark recess: body's flap + belt sit
//     in it) in the wall BELT_A faces (the front wall when the belt runs along z).
//   Keep clear: the monitors, the table + picture, the cart, the crew, the editor + desk, the clock, the dome, the belt + cans, every camera
//   (story CAMS), the watermark corner (inWatermarkStudio: small dressing there is dropped). Nothing in the shell moves.
import * as THREE from "three";
import { STUDIO, PS_PAL } from "./story";
import { STUDIOD, inWatermarkStudio } from "./sets_layout";
import { Bat, TRS } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { rng } from "../bridge/paint";
import { wallTex, wainTex, quiltTex, plankTex, rugTex, ceilTex, reelTex, artTex, lightPanelTex, repT } from "./sets_pstex";

const H = STUDIOD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, T = H.wallT;
const W = (x: number, y: number, z: number) => new THREE.Vector3(STUDIO[0] + x, STUDIO[1] + y, STUDIO[2] + z);
/** the wainscot top / chair rail */
const WAIN = 1.0;
/** a wall: its inner face + frame (u = along the wall, v = up, d = off the face into the room) */
type Wall = { key: string; at: (u: number, v: number, d: number) => THREE.Vector3; ry: number; u0: number; u1: number };
const WALLS: Wall[] = [
  { key: "back", at: (u, v, d) => new THREE.Vector3(u, v, BZ + d), ry: 0, u0: X0, u1: X1 },
  { key: "front", at: (u, v, d) => new THREE.Vector3(-u, v, FZ - d), ry: Math.PI, u0: -X1, u1: -X0 },
  { key: "left", at: (u, v, d) => new THREE.Vector3(X0 + d, v, -u), ry: Math.PI / 2, u0: -FZ, u1: -BZ },
  { key: "right", at: (u, v, d) => new THREE.Vector3(X1 - d, v, u), ry: -Math.PI / 2, u0: BZ, u1: FZ },
];
const wallOf = (k: string) => WALLS.find((w) => w.key === k)!;
/** a transform on a wall: centre (u, v), d off the face, facing into the room */
const onWall = (w: Wall, u: number, v: number, d: number, s: number | [number, number, number] = 1) => { const p = w.at(u, v, d); return TRS(p.x, p.y, p.z, w.ry, 0, 0, s); };
/** the wall coordinate (u) of a local point on a given wall */
const uOf = (w: Wall, p: readonly number[]) => (w.key === "back" ? p[0] : w.key === "front" ? -p[0] : w.key === "left" ? -p[2] : p[2]);
/** the brass dome sconces' bulbs (local; lightfx blooms them) */
export const STUDIO_SCONCES: [number, number, number][] = [];
/** the ceiling light panels' centres (local; lightfx glows them) */
export const STUDIO_PANELS: [number, number, number][] = [];

export class StudioShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...STUDIO); this.root.add(g);
    const shell = new Bat(), dress = new Bat();
    STUDIO_SCONCES.length = 0; STUDIO_PANELS.length = 0;
    const wallM = hm("psStWall", { map: repT(wallTex(), 1, 1) });
    const wainM = hm("psStWain", { map: repT(wainTex(), 0.5, 1) });
    const floorM = hm("psStFloor", { map: repT(plankTex(), 1 / 1.6, 1 / 1.6) });
    const ceilM = hm("psStCeil", { map: repT(ceilTex(), 1 / 1.2, 1 / 1.2) });
    const col = hm("psStCol", { vertexColors: true });
    const quilt = [hm("psStQuilt0", { map: quiltTex(0) }), hm("psStQuilt1", { map: quiltTex(1) })];
    const lightM = um("psStLight", { map: lightPanelTex(), color: new THREE.Color(1.05, 1.0, 0.94), fog: false });
    const bulbM = um("psStBulb", { color: new THREE.Color("#fff4d2"), fog: false });
    const WOOD = "#a8643a", WOOD_DK = "#7a4426", CREAM = "#f6e4c8", PLUM = "#5a2c48", BRASS = "#e0a040", CALM = "#4e4a8a";
    const r = rng(1000);

    // ---------------- THE FLOOR + THE CEILING ----------------
    shell.box(floorM, X0 - T, -0.12, BZ - T, X1 + T, 0, FZ + T);
    shell.box(ceilM, X0 - T, CEIL, BZ - T, X1 + T, CEIL + 0.12, FZ + T);
    // chunky wood beams across the ceiling (x) + the soft warm light panels between them
    for (const z of [BZ + 0.9, -0.2, 2.2, 4.3]) shell.box(col, X0, CEIL - 0.2, z - 0.11, X1, CEIL, z + 0.11, WOOD);
    for (const z of [BZ + 1.95, 1.0, 3.25]) for (const x of [-1.6, 0, 1.6]) {
      if (inWatermarkStudio(W(x, CEIL - 0.03, z), 0.55)) continue;
      shell.rbox(col, 1.0, 0.06, 0.78, 0.03, TRS(x, CEIL - 0.03, z), CREAM);
      dress.rbox(lightM, 0.84, 0.03, 0.62, 0.012, TRS(x, CEIL - 0.065, z));
      STUDIO_PANELS.push([x, CEIL - 0.09, z]);
    }

    // ---------------- THE WALLS: wainscot + chair rail + wallpaper + cornice + skirting, corner posts ----------------
    for (const w of WALLS) {
      const L = w.u1 - w.u0, uc = (w.u0 + w.u1) / 2, along = w.key === "back" || w.key === "front";
      const slab = (mat: THREE.Material, v0: number, v1: number, d0: number, d1: number, c?: string) => {
        const a = w.at(uc, (v0 + v1) / 2, (d0 + d1) / 2), dd = d1 - d0;
        if (along) shell.box(mat, a.x - L / 2, v0, a.z - dd / 2, a.x + L / 2, v1, a.z + dd / 2, c);
        else shell.box(mat, a.x - dd / 2, v0, a.z - L / 2, a.x + dd / 2, v1, a.z + L / 2, c);
      };
      slab(wainM, 0, WAIN, -T, 0.02);                           // the wainscot (its face 2 cm proud of the wallpaper)
      slab(wallM, WAIN, CEIL, -T, 0);                           // the wallpaper
      slab(col, WAIN - 0.03, WAIN + 0.06, 0, 0.055, WOOD);      // the chair rail
      slab(col, 0, 0.13, 0, 0.045, PLUM);                       // the skirting
      slab(col, CEIL - 0.16, CEIL, 0, 0.09, CREAM);             // the cornice (two steps)
      slab(col, CEIL - 0.24, CEIL - 0.16, 0, 0.045, CREAM);
    }
    for (const [x, z] of [[X0, BZ], [X1, BZ], [X0, FZ], [X1, FZ]]) shell.rbox(col, 0.22, CEIL, 0.22, 0.04, TRS(x, CEIL / 2, z), WOOD_DK);

    // ---------------- dressing helpers ----------------
    /** a padded tufted acoustic panel */
    const panel = (w: Wall, u: number, v: number, pw: number, ph: number, k = 0) => {
      const p = w.at(u, v, 0.04);
      if (inWatermarkStudio(W(p.x, p.y, p.z), Math.max(pw, ph) * 0.55)) return;
      dress.rbox(quilt[k], pw, ph, 0.08, 0.04, onWall(w, u, v, 0.04));
    };
    /** a brass DOME SCONCE on a short bracket (a back plate, a stub, a dome shade, a warm bulb under it) */
    const sconce = (w: Wall, u: number, v: number) => {
      const sp = w.at(u, v + 0.02, 0.2);
      if (inWatermarkStudio(W(sp.x, sp.y, sp.z), 0.3)) return;
      dress.rbox(col, 0.15, 0.2, 0.035, 0.015, onWall(w, u, v, 0.018), BRASS);
      dress.rbox(col, 0.06, 0.06, 0.16, 0.02, onWall(w, u, v + 0.02, 0.1), BRASS);
      dress.add(new THREE.SphereGeometry(0.13, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), col, TRS(sp.x, sp.y, sp.z, 0, 0, 0, [1, 0.8, 1]), BRASS);
      dress.add(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 18), col, TRS(sp.x, sp.y, sp.z), "#c88020");
      dress.add(new THREE.SphereGeometry(0.065, 14, 10), bulbM, TRS(sp.x, sp.y - 0.04, sp.z));
      STUDIO_SCONCES.push([sp.x, sp.y - 0.05, sp.z]);
    };
    /** a wordless art print in a wood frame */
    const art = (w: Wall, u: number, v: number, k: number, s = 1) => {
      const p = w.at(u, v, 0.03);
      if (inWatermarkStudio(W(p.x, p.y, p.z), 0.4 * s)) return;
      dress.rbox(col, 0.5 * s, 0.6 * s, 0.05, 0.015, onWall(w, u, v, 0.025), WOOD);
      dress.add(new THREE.PlaneGeometry(0.4 * s, 0.5 * s), hm("psStArt" + k, { map: artTex(k) }), onWall(w, u, v, 0.052));
    };
    /** a wall SHELF unit (width sw, boards at the heights ys) with standing FILM REELS + chunky TAPE BOXES (no text) */
    let reelK = 0;
    const BOXC = ["#3a78a8", "#e8b040", "#f08a6a", "#7ab860", "#8a70b8", "#f4e2c0", "#e8607a"];
    const shelves = (w: Wall, u: number, sw: number, ys: number[]) => {
      ys.forEach((y, j) => {
        const p = w.at(u, y, 0.15);
        if (inWatermarkStudio(W(p.x, p.y + 0.18, p.z), sw * 0.55)) return;
        dress.rbox(col, sw, 0.05, 0.3, 0.015, onWall(w, u, y, 0.15), WOOD);
        for (const s of [-1, 1]) dress.rbox(col, 0.05, 0.1, 0.24, 0.015, onWall(w, u + s * (sw / 2 - 0.12), y - 0.07, 0.12), WOOD_DK);   // little brackets
        const side = j % 2 ? 1 : -1, nR = Math.max(1, Math.floor((sw * 0.5) / 0.3));
        for (let i = 0; i < nR; i++) {                                                   // reels standing on edge: a rim + a tinted face
          const ru = u + side * (sw / 2 - 0.17 - i * 0.29), R = 0.12 + 0.02 * ((i + j) % 2), rp = w.at(ru, y + 0.025 + R, 0.16);
          const face = hm("psStReel" + (reelK % 5), { map: reelTex(reelK % 5), transparent: true, alphaTest: 0.5 }); reelK++;
          dress.add(new THREE.CylinderGeometry(R * 0.97, R * 0.97, 0.05, 28), col, TRS(rp.x, rp.y, rp.z, w.ry, Math.PI / 2, 0), "#8a8a9a");
          const fp = w.at(ru, y + 0.025 + R, 0.187);
          dress.add(new THREE.CircleGeometry(R, 32), face, TRS(fp.x, fp.y, fp.z, w.ry));
        }
        const a0 = side > 0 ? u - sw / 2 + 0.07 : u + 0.03, a1 = side > 0 ? u - 0.03 : u + sw / 2 - 0.07;   // tape boxes, standing like books
        for (let x = a0; ;) {
          const bw = 0.045 + r() * 0.03, bh = 0.17 + r() * 0.1;
          if (x + bw > a1) break;
          dress.rbox(col, bw, bh, 0.2, 0.01, onWall(w, x + bw / 2, y + 0.025 + bh / 2, 0.15), BOXC[Math.floor(r() * BOXC.length)]);
          x += bw + 0.006;
        }
      });
    };
    /** a local axis-aligned box from wall coords (u centre, width uw, v0..v1, depth d0..d1) */
    const boxTo = (w: Wall, u: number, uw: number, v0: number, v1: number, d0: number, d1: number): [number, number, number, number, number, number] => {
      const a = w.at(u - uw / 2, v0, d0), b = w.at(u + uw / 2, v1, d1);
      return [a.x, a.y, a.z, b.x, b.y, b.z];
    };

    // ---------------- THE PICTURE BAY (back wall) ----------------
    const back = wallOf("back");
    // the calm padded cream surround round THE WALL MONITOR (body's: it sits in front of it) on a lavender mat
    dress.rbox(col, H.wallMonW + 0.34, H.wallMonH + 0.34, 0.04, 0.06, onWall(back, H.wallMon[0], H.wallMon[1], 0.02), CALM);
    dress.rbox(col, H.wallMonW + 0.5, H.wallMonH + 0.5, 0.025, 0.08, onWall(back, H.wallMon[0], H.wallMon[1], 0.0125), CREAM);
    const monTop = H.wallMon[1] + H.wallMonH / 2 + 0.25;
    // two dome sconces flanking the surround's upper corners (outside C2bay's first-pass frame: never a half-cut lamp on the top edge)
    for (const s of [-1, 1]) sconce(back, H.wallMon[0] + s * (H.wallMonW / 2 + 0.36), Math.min(CEIL - 0.5, monTop - 0.15));
    for (const s of [-1, 1]) {
      panel(back, s * 1.98, 1.8, 0.6, 1.0, 0);
      shelves(back, s * 2.72, 0.8, [1.3, 1.82, 2.34]);
    }

    // ---------------- THE CONTROL CORNER (left wall) ----------------
    const left = wallOf("left");
    const eu = uOf(left, H.edMon), ou = uOf(left, H.onAir);
    const c0 = Math.min(eu - H.edMonW / 2, ou - H.onAirW / 2) - 0.28, c1 = Math.max(eu + H.edMonW / 2, ou + H.onAirW / 2) + 0.28;
    const v0 = H.edMon[1] - H.edMonH / 2 - 0.22, v1 = Math.min(CEIL - 0.32, H.onAir[1] + H.onAirH / 2 + 0.2);
    dress.rbox(col, c1 - c0, v1 - v0, 0.03, 0.06, onWall(left, (c0 + c1) / 2, (v0 + v1) / 2, 0.015), CALM);
    dress.rbox(col, c1 - c0 + 0.16, v1 - v0 + 0.16, 0.018, 0.08, onWall(left, (c0 + c1) / 2, (v0 + v1) / 2, 0.009), CREAM);
    panel(left, c0 - 0.55, 1.9, 0.72, 1.12, 1);
    panel(left, c1 + 0.55, 1.9, 0.72, 1.12, 1);
    sconce(left, c0 - 0.55, 2.72);
    shelves(left, c1 + 1.55, 1.1, [1.3, 1.82, 2.34]);
    shelves(left, c0 - 1.5, 1.0, [1.3, 1.82, 2.34]);
    art(left, c0 - 2.45, 1.85, 1);

    // ---------------- the right wall + the front wall ----------------
    const right = wallOf("right"), front = wallOf("front");
    [-1.9, 0.0, 1.9].forEach((u, i) => panel(right, u, 1.9, 0.72, 1.12, i % 2));
    art(right, -0.95, 1.95, 0); art(right, 0.95, 1.95, 3);
    shelves(right, 3.3, 1.2, [1.3, 1.82, 2.34]);
    sconce(right, -2.8, 2.72); sconce(right, 2.6, 2.72);
    for (const u of [-0.2, 1.4]) panel(front, u, 1.9, 0.72, 1.12, 0);
    art(front, 2.55, 1.9, 2);

    // ---------------- THE HATCH FRAME (the conveyor comes in here; body's belt + flap sit in it) ----------------
    {
      const a = H.beltA, b = H.beltB, alongZ = Math.abs(b[2] - a[2]) >= Math.abs(b[0] - a[0]);
      const w = alongZ ? (b[2] < a[2] ? front : back) : (b[0] > a[0] ? left : right);
      const u = uOf(w, a), hw = H.beltW / 2 + 0.16, y0 = H.beltY - 0.1, y1 = H.beltY + 0.5, d = 0.1, th = 0.11;
      dress.box(hm("psStHatchIn", { color: "#2a1830" }), ...boxTo(w, u, 2 * hw, y0, y1, 0.021, 0.026));
      const hc = PS_PAL.hatch;
      dress.rbox(col, 2 * hw + 2 * th, th, d, 0.03, onWall(w, u, y1 + th / 2, d / 2), hc);
      dress.rbox(col, 2 * hw + 2 * th, th, d, 0.03, onWall(w, u, y0 - th / 2, d / 2), hc);
      for (const s of [-1, 1]) dress.rbox(col, th, y1 - y0, d, 0.03, onWall(w, u + s * (hw + th / 2), (y0 + y1) / 2, d / 2), hc);
      for (const su of [-1, 1]) for (const sv of [y0 - th / 2, y1 + th / 2]) {
        const p = w.at(u + su * (hw + th / 2), sv, d + 0.005);
        dress.add(new THREE.SphereGeometry(0.022, 10, 6), col, TRS(p.x, p.y, p.z), BRASS);
      }
    }

    // ---------------- THE RUGS (the picture bay's round rug; a smaller one in the control corner) ----------------
    const rugM = hm("psStRug", { map: rugTex() });
    const rug = (x: number, z: number, rad: number) => { const c = new THREE.CircleGeometry(rad, 64); c.rotateX(-Math.PI / 2); dress.add(c, rugM, TRS(x, 0.006, z)); };
    rug(H.table[0], Math.max(BZ + 1.62, H.table[2] - 0.05), 1.55);
    rug(H.desk[0] + 0.6, H.desk[2] + 0.35, 1.0);

    shell.build(g, false);
    dress.build(g, true);
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
