// OWNER: agent b (interior / props + overlays). The FURNITURE + THINGS of "Fearsmell", pure functions of (id, t). The spec (lead):
//   THE LAB (every shot, local to LAB; loop-safe):
//     THE STOOLS: fat round DRUM stools (STOOL_R, a plump cushion top at SEAT_Y, a solid drum body down to the floor: never legs, poles or
//       knobs at hip height): BEAN's at his station (BEAN_X), PAL's + PIP's in THE MINI CINEMA (CIN_PAL / CIN_PIP), PAL's + PIP's on THE
//       DOMINO ROW (ROW_PAL / ROW_PIP: shot 4 only). The seated cards sit on them (card plane = the seat z).
//     THE STAND (STAND_C, top STAND_Y, radius STAND_R): a FAT SOLID round plinth (a wide foot, a thick round body, a round cream top: never a
//       thin column), in front of BEAN screen-right; hidden in shot 4. THE ROW STAND (ROW_STAND_C, top ROW_STAND_Y): the same, shot 4 only.
//     THE SNIFF JAR (jarAt; on THE STAND / THE ROW STAND at jarPt): a round glass jar (JAR_R, JAR_H; a pale glassy body, a soft highlight, a
//       round lid (jarLid) that lifts off ON 212 (jarAt.lidPop) and rests tipped on the stand beside it while open), a CREAM LABEL on its
//       front with "FEAR" (red, chunky) or a big "?" (jarAt.label: shot 2), a faint green-grey glow inside while a puff leaves it (glow).
//       Readable at phone size in C1hook / C2calm / C3close / C4domino.
//     THE SIDE TABLE (SIDE_C, top SIDE_Y, radius SIDE_R: a round cafe table on a FAT solid drum base) in THE MINI CINEMA with THE FEAR JAR
//       (JAR_FEAR_C: open, "FEAR" label, the pads visible at its mouth once padsAt.inJar) + THE CALM JAR (JAR_CALM_C: lidded, a green "CALM"
//       label, its own two pads).
//     THE SCREEN (SCREEN_C, SCREEN_W x SCREEN_H, turned SCREEN_YAW): a big rounded dark frame on a solid low cabinet (no cables) showing THE
//       GHOST MOVIE (movieAt): a soft night-blue backdrop + tiny stars + a CUTE round friendly-spooky GHOST (round body, wavy hem, two dot
//       eyes, rosy cheeks, a small "o" mouth, little round arms) bobbing (bob), floating in (peek), going "BOO" (boo: it swells + wiggles its
//       arms); NO text, NO real film, NO gore. Self-lit.
//     THE BUTTON CONSOLE (BUTTON_C): a solid round pedestal (a wide foot, a thick round body: never a pole) with THE BIG ROUND RED BUTTON on
//       top (BUTTON_Y, BUTTON_R): pushed down by buttonAt.press, glowing by buttonAt.lit.
// Rules: nothing pops on one frame; no words except "FEAR", "CALM", "?" on the jar labels; nothing in the watermark corner; nothing tube-,
// hose-, stick-, straw- or pipe-shaped anywhere; nothing at belly height that reads as a stick or knob.
// LEAD PLACEHOLDER: agent b BUILDS + tunes every prop (shapes, paint, the jar's glass + labels, the ghost movie).
import * as THREE from "three";
import {
  SHOTS, LAB, FS_PAL, SEAT_Y, STOOL_R, BEAN_X, STATION_Z, CIN_PAL, CIN_PIP, ROW_PAL, ROW_PIP, STAND_C, STAND_Y, STAND_R, ROW_STAND_C,
  ROW_STAND_Y, JAR_R, JAR_H, SIDE_C, SIDE_Y, SIDE_R, JAR_FEAR_C, JAR_CALM_C, SCREEN_C, SCREEN_W, SCREEN_H, SCREEN_YAW, BUTTON_C, BUTTON_Y,
  BUTTON_R, jarAt, jarPt, padsAt, movieAt, buttonAt,
} from "./story";
import { Batch, T, rbox, lathe, sph, ringY, canvasTex, mesh, tmat, pmat, Dyn } from "./props_kit";

const P = FS_PAL;
type G = CanvasRenderingContext2D;
/** a fat round drum (a stool / a plinth / the console): a wide foot, a thick body, a rounded top lip (no stick anywhere) */
const drumProf = (r: number, h: number, foot = 1.12): [number, number][] => [
  [0, 0], [r * foot, 0], [r * foot, 0.03], [r * 0.96, 0.08], [r * 0.92, h * 0.5], [r * 0.96, h - 0.05], [r, h - 0.02], [r * 0.9, h], [0, h],
];
/** a pedestal's lathe profile (body height h, body radius rb, bell foot rf) */
const pedProf = (h: number, rb: number, rf: number): [number, number][] => [
  [0, 0], [rf, 0], [rf, 0.03], [rf * 0.97, 0.07], [(rf + rb) / 2, 0.15], [rb * 1.03, 0.28], [rb, h * 0.6], [rb * 0.98, h - 0.04], [rb * 1.04, h], [0, h],
];
/** the glass jar's lathe profile (base at y0) */
const jarProf = (y0: number): [number, number][] => [
  [0, y0], [JAR_R * 0.9, y0], [JAR_R, y0 + 0.03], [JAR_R * 1.02, y0 + JAR_H * 0.5], [JAR_R, y0 + JAR_H - 0.03], [JAR_R * 0.8, y0 + JAR_H], [JAR_R * 0.8, y0 + JAR_H + 0.01],
];
/** a jar label (cream, an ink edge, the word / "?" centred) */
const labelTex = (txt: string, ink: string) => canvasTex("fsJarLabel_" + txt, 256, 160, (g) => {
  g.fillStyle = P.jarLabel; g.strokeStyle = P.jarInk; g.lineWidth = 10;
  g.beginPath(); g.roundRect(8, 8, 240, 144, 26); g.fill(); g.stroke();
  g.font = `900 ${txt === "?" ? 120 : 82}px 'Inter Display', 'Inter', 'Arial Black', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = ink; g.fillText(txt, 128, 86);
});
const labelMesh = (txt: string, ink: string, w: number) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.62), new THREE.MeshBasicMaterial({ map: labelTex(txt, ink), transparent: true, toneMapped: true }));
  m.frustumCulled = false; return m;
};
const flat = (key: string, hex: string, glow = 0.25) => tmat(canvasTex(key, 8, 8, (g) => { g.fillStyle = hex; g.fillRect(0, 0, 8, 8); }), glow);
/** THE GHOST MOVIE frame (canvas 512 x 320) */
const drawMovie = (g: G, bob: number, peek: number, boo: number) => {
  const W = 512, H = 320;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#1e2a60"); bg.addColorStop(1, P.screenNight);
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = P.screenStar;
  for (let i = 0; i < 22; i++) { const x = (i * 97) % W, y = (i * 53) % (H * 0.6); g.beginPath(); g.arc(x, y + 10, 2 + (i % 3), 0, 7); g.fill(); }
  g.fillStyle = "#3a4a8a"; g.beginPath(); g.ellipse(W / 2, H + 40, W * 0.7, 110, 0, Math.PI, 0); g.fill();
  // THE GHOST: a round body + a wavy hem, dot eyes, rosy cheeks, a small "o" mouth, little round arms (wiggling on the boo)
  const s = 1 + 0.35 * boo, cx = W / 2 + (1 - peek) * 260, cy = H * 0.52 + 10 * bob;
  g.save(); g.translate(cx, cy); g.scale(s, s);
  g.fillStyle = P.ghost; g.strokeStyle = "#241726"; g.lineWidth = 7;
  g.beginPath(); g.moveTo(-70, 40); g.arc(0, -10, 70, Math.PI, 0);
  g.lineTo(70, 50); for (let i = 0; i < 4; i++) g.quadraticCurveTo(52 - i * 35, 80, 35 - i * 35, 50); g.closePath(); g.fill(); g.stroke();
  const wig = boo * Math.sin(bob * 6) * 10;
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 78, 10 - wig * sd, 18, 13, sd * 0.5, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = "#241726"; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 24, -14, 9 + 4 * boo, 12 + 5 * boo, 0, 0, 7); g.fill(); }
  g.fillStyle = P.ghostCheek; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 42, 6, 12, 7, 0, 0, 7); g.fill(); }
  g.fillStyle = "#4a1a2a"; g.beginPath(); g.ellipse(0, 14, 7 + 5 * boo, 9 + 6 * boo, 0, 0, 7); g.fill();
  g.restore();
};

type Jar = { root: THREE.Group; lid: THREE.Mesh; fear: THREE.Mesh; q: THREE.Mesh };
export class Props {
  root = new THREE.Group();
  private lab = new THREE.Group();
  private station = new THREE.Group(); private row = new THREE.Group();
  private glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color("#a8c8a0"), transparent: true, opacity: 0, depthWrite: false });
  private glow!: THREE.Mesh;
  private jar: Jar; private fearPads = new THREE.Group();
  private movie = new Dyn(512, 320); private button: THREE.Mesh; private btnMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.button) });
  constructor() {
    this.root.add(this.lab); this.lab.position.set(...LAB);
    const L = this.lab; L.add(this.station, this.row);
    const B = new Batch(0.25), Bs = new Batch(0.25), Br = new Batch(0.25);
    // ---- THE STOOLS ----
    const stool = (b: Batch, x: number, z: number) => {
      b.add(T(lathe(drumProf(STOOL_R, SEAT_Y - 0.06), 40), x, 0, z), P.stool, "paint");
      b.add(sph(STOOL_R * 1.02, x, SEAT_Y - 0.05, z, 1, 0.3, 1, 28), P.stoolTop, "soft");
      b.add(ringY(STOOL_R * 0.98, 0.014, x, SEAT_Y - 0.06, z, 40, 8), P.stoolDk, "soft");
    };
    stool(B, BEAN_X, STATION_Z - 0.06);
    stool(B, CIN_PAL[0], CIN_PAL[2] - 0.06); stool(B, CIN_PIP[0], CIN_PIP[2] - 0.06);
    stool(Br, ROW_PAL[0], ROW_PAL[2] - 0.06); stool(Br, ROW_PIP[0], ROW_PIP[2] - 0.06);
    /** a fat flared pedestal: foot rf, body rb, an overhanging round top rt at height top */
    const plinth = (b: Batch, c: number[], top: number, rt: number, rb: number, rf: number, body: string, dk: string, cap: string, squat = false) => {
      // (squat: a low WIDE drum (wider than tall) for the chest-height console + the low row stand)
      b.add(T(lathe(squat ? drumProf(rb, top - 0.04, rf / rb) : pedProf(top - 0.05, rb, rf), 40), c[0], 0, c[2]), body, "paint");
      b.add(ringY(rf * 0.985, 0.02, c[0], 0.04, c[2], 44, 8), dk, "soft");
      b.add(ringY(rb * 1.02, 0.016, c[0], top * 0.62, c[2], 44, 8), dk, "soft");
      b.add(T(new THREE.CylinderGeometry(rt, rt * 0.97, 0.05, 44), c[0], top - 0.03, c[2]), cap, "paint");
      b.add(ringY(rt * 0.985, 0.018, c[0], top - 0.03, c[2], 48, 8), dk, "soft");
    };
    // ---- THE STANDS (fat solid plinths: a flared bell foot, a thick body with trim bands, a wide overhanging round top: never a thin column) ----
    plinth(Bs, STAND_C, STAND_Y, 0.26, 0.19, 0.27, P.stand, P.standDk, P.standTop);
    plinth(Br, ROW_STAND_C, ROW_STAND_Y, 0.22, 0.19, 0.23, P.stand, P.standDk, P.standTop, true);
    // ---- THE SIDE TABLE (a round cafe top on a FAT flared base) + THE FEAR / CALM jars ----
    plinth(B, SIDE_C, SIDE_Y, SIDE_R, 0.19, 0.27, P.sideDk, P.side, P.side);
    for (const [c, lid] of [[JAR_FEAR_C, false], [JAR_CALM_C, true]] as [number[], boolean][]) {
      B.add(T(lathe(jarProf(0), 32), c[0], c[1], c[2]), P.jarGlass, "gloss");
      if (lid) {
        B.add(T(new THREE.CylinderGeometry(JAR_R * 0.88, JAR_R * 0.88, 0.035, 28), c[0], c[1] + JAR_H + 0.025, c[2]), P.jarLid, "paint");
        B.add(sph(0.022, c[0], c[1] + JAR_H + 0.045, c[2], 1, 0.7, 1, 14), P.jarLidDk, "paint");
        // THE CALM jar's own two pads (resting inside, at the bottom)
        for (const dx of [-0.035, 0.035]) B.add(sph(0.04, c[0] + dx, c[1] + 0.035, c[2], 1, 0.5, 1, 14), P.pad, "soft");
      }
    }
    const lf = labelMesh("FEAR", P.fearInk, JAR_R * 1.55); lf.position.set(JAR_FEAR_C[0], JAR_FEAR_C[1] + JAR_H * 0.5, JAR_FEAR_C[2] + JAR_R + 0.006); L.add(lf);
    const lc = labelMesh("CALM", P.calmInk, JAR_R * 1.55); lc.position.set(JAR_CALM_C[0], JAR_CALM_C[1] + JAR_H * 0.5, JAR_CALM_C[2] + JAR_R + 0.006); L.add(lc);
    for (let i = 0; i < 3; i++) this.fearPads.add(mesh(sph(0.045, (i - 1) * 0.045, 0, (i % 2) * 0.02, 1, 0.45, 1, 16), flat("fsPad", P.pad, 0.3)));
    this.fearPads.position.set(JAR_FEAR_C[0], JAR_FEAR_C[1] + JAR_H + 0.01, JAR_FEAR_C[2]); L.add(this.fearPads);
    // ---- THE SCREEN on a solid low cabinet (no cables) ----
    const scr = new THREE.Group(); scr.position.set(SCREEN_C[0], 0, SCREEN_C[2]); scr.rotation.y = SCREEN_YAW; L.add(scr);
    const yb = SCREEN_C[1] - SCREEN_H / 2 - 0.06;
    const Bc = new Batch(0.25);
    Bc.add(T(rbox(SCREEN_W * 0.9, yb, 0.45, 0.06), 0, yb / 2, -0.1), P.side, "paint");
    Bc.add(T(rbox(SCREEN_W + 0.12, SCREEN_H + 0.12, 0.08, 0.04), 0, SCREEN_C[1], -0.05), P.screenFrame, "paint");
    Bc.build(scr);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN_W, SCREEN_H), new THREE.MeshBasicMaterial({ map: this.movie.tex, toneMapped: true }));
    pic.position.set(0, SCREEN_C[1], 0.0); pic.frustumCulled = false; scr.add(pic);
    // ---- THE BUTTON CONSOLE ----
    plinth(B, BUTTON_C, BUTTON_Y, 0.3, 0.28, 0.32, P.console, P.consoleDk, P.consoleDk, true);
    B.add(ringY(BUTTON_R * 1.35, 0.022, BUTTON_C[0], BUTTON_Y + 0.002, BUTTON_C[2], 36, 8), P.buttonDk, "paint");
    // three tiny round status lights on the console's front (no text)
    for (let i = 0; i < 3; i++) { const a = (i - 1) * 0.42; B.add(sph(0.026, BUTTON_C[0] + Math.sin(a) * 0.255, BUTTON_Y * 0.62, BUTTON_C[2] + Math.cos(a) * 0.255, 1, 1, 0.6, 12), ["#5ad88a", "#ffd23a", "#ff6a5a"][i], "gloss"); }
    this.button = new THREE.Mesh(new THREE.SphereGeometry(BUTTON_R, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), this.btnMat);
    this.button.scale.set(1, 0.6, 1); this.button.position.set(BUTTON_C[0], BUTTON_Y, BUTTON_C[2]); this.button.frustumCulled = false; L.add(this.button);
    B.build(L); Bs.build(this.station); Br.build(this.row);
    // ---- THE SNIFF JAR (its own group: moved to jarPt per shot) ----
    const jr = new THREE.Group(); L.add(jr);
    jr.add(mesh(lathe(jarProf(-JAR_H / 2), 32), flat("fsJarGlass", P.jarGlass, 0.3)));
    // a soft white glass highlight stripe (screen-left) + the green-grey glow inside (jarAt.glow)
    const hi = mesh(T(new THREE.PlaneGeometry(0.022, JAR_H * 0.7), -JAR_R * 0.55, 0, JAR_R * 0.84), new THREE.MeshBasicMaterial({ color: P.jarGlassHi, transparent: true, opacity: 0.7 }), false);
    jr.add(hi);
    this.glow = new THREE.Mesh(new THREE.SphereGeometry(JAR_R * 0.8, 20, 12), this.glowMat); this.glow.scale.set(1, 1.05, 1); this.glow.frustumCulled = false; jr.add(this.glow);
    const lid = mesh(new THREE.CylinderGeometry(JAR_R * 0.86, JAR_R * 0.86, 0.035, 28), flat("fsJarLid", P.jarLid));
    jr.add(lid);
    const fear = labelMesh("FEAR", P.fearInk, JAR_R * 1.5), q = labelMesh("?", P.jarInk, JAR_R * 1.5);
    for (const m of [fear, q]) { m.position.set(0, 0, JAR_R + 0.004); jr.add(m); }
    this.jar = { root: jr, lid, fear, q };
    void pmat; void STAND_R;
  }
  update(id: number, t: number, _f: number, _cam?: THREE.Camera) {
    this.lab.visible = SHOTS[id - 1].place === "lab";
    this.station.visible = id !== 4; this.row.visible = id === 4;
    // THE SNIFF JAR: on its stand; the lid on top (closed) or tipped on the stand beside it (open), hopping on lidPop
    const J = jarAt(t), c = jarPt(id);
    this.jar.root.position.set(c[0] - LAB[0], c[1] - LAB[1], c[2] - LAB[2]);
    this.glowMat.opacity = 0.45 * Math.max(0, Math.min(1, J.glow)); this.glow.visible = this.glowMat.opacity > 0.01;
    this.jar.fear.visible = J.label === "FEAR"; this.jar.q.visible = J.label === "?";
    // the lid: closed on top -> hops off in an arc (a little tumble) -> lies FLAT on the stand top front-right of the jar (never on edge:
    // an edge-on lid reads as a stick)
    const o = J.open, arc = Math.sin(Math.PI * Math.min(1, o));
    const yC = JAR_H / 2 + 0.0275, yR = -JAR_H / 2 + 0.018;
    this.jar.lid.position.set(o * 0.135, yC + (yR - yC) * o + 0.13 * arc + 0.03 * J.lidPop, o * 0.1);
    this.jar.lid.rotation.set(0.25 * arc, 0, -0.55 * arc);
    // the FEAR jar's pads (shot 2 from 172; shots 3 + 4)
    this.fearPads.visible = padsAt(t).inJar > 0.5;
    // THE GHOST MOVIE (redrawn when its quantised state changes)
    const M = movieAt(t), qz = (v: number) => Math.round(v * 40) / 40;
    this.movie.set(`${qz(M.bob)}|${qz(M.peek)}|${qz(M.boo)}`, (g) => drawMovie(g, qz(M.bob), qz(M.peek), qz(M.boo)));
    // THE BIG RED BUTTON: pushed down + glowing
    const Bt = buttonAt(t);
    this.button.position.y = BUTTON_Y - 0.03 * Bt.press;
    this.btnMat.color.set(P.button).multiplyScalar(0.8 + 0.6 * Bt.lit);
  }
}
