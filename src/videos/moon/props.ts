// OWNER: lead (props). THE FRIENDLY BOX CAMERA (a wide coral box, cream band, ONE square lens window, a flat button; it lies firmly on the rock, no stand) and THE SQUARE PRINT: it slides up out of the camera's top,
// hops down in front of it and leans there: BEAN grinning with the fox, the little town and the PEA moon with its live sleepy face.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { landMat } from "./sets_ground";
import { Dyn, rbox, canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { BOX, BOX_S, PRINT, PRINT_S, PRINT_TILT, PEA, BEAT, MO_PAL as P, hookSide, k1, smooth, clamp01, ring, hash2, moonFace, flashAt, lidEnv, shotAt } from "./story";
import { Pen } from "../bridge/toon";
import { P2, fkey, rrect, UM, thru, local } from "./cast_mo_kit";
import { paintMoon } from "./moon";
import { sitState, drawFigure, FLAT, U } from "./cast_mo_body";
import { actAt } from "./cast_mo_act";
import { foxState, drawFox } from "./cast_mo_fox";
import { glowSprite } from "./props_kit";
/** where the print is at f: [x, y, z, tilt, on, in-camera clip] */
export const printAt = (f: number): { on: boolean; p: [number, number, number]; tilt: number; sq: number; rot: number } => {
  if (hookSide(f) || f < BEAT.printUp || f >= 239 && f < 303 && false) return { on: false, p: [0, 0, 0], tilt: 0, sq: 0, rot: 0 };
  const top = BOX[1] + BOX_S[1], y0 = top - PRINT_S * 0.92, up = k1(f, [[85, 0], [87, 0.32], [88, 0.3], [90, 0.72], [91, 0.7], [94, 1]]);
  if (f < 94) return { on: true, p: [BOX[0], y0 + PRINT_S * 0.92 * up, BOX[2] - 0.02], tilt: 0, sq: 0, rot: 0.03 * Math.sin(f * 2.2) * (1 - up) };
  const u = clamp01((f - 94) / 6), y1 = PRINT[1], arc = 0.2 * 4 * u * (1 - u); if (f < BEAT.printLand) return { on: true, p: [BOX[0] + (PRINT[0] - BOX[0]) * u, top + (y1 - top) * u * u + arc * (1 - u), BOX[2] - 0.02 + (PRINT[2] - BOX[2] + 0.02) * smooth(u)], tilt: PRINT_TILT * u, sq: 0.03 * Math.sin(u * 3.14), rot: 0.1 * Math.sin(u * 3.14) };
  return { on: true, p: PRINT, tilt: PRINT_TILT - ring(f, BEAT.printLand, 0.09, 3, 0.9), sq: ring(f, BEAT.printLand, -0.05, 2.6, 0.95), rot: ring(f, BEAT.printLand, 0.04, 4, 0.7) };
};
const PX = 1536, BO = 0.055, BB = 0.13;   // the paper's border (sides + top, bottom), fraction of the print
const paintPhoto = (g: CanvasRenderingContext2D) => {
  const w = PX, x0 = BO * w, x1 = w - x0, y0 = BO * w, y1 = w * (1 - BB), W = x1 - x0, H = y1 - y0, p = new Pen(g); g.fillStyle = P.paper; g.fillRect(0, 0, w, w); g.save(); g.beginPath(); rrect(x0, y0, x1, y1, 26, 6).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); g.translate(x0, y0); g.lineCap = "round"; g.lineJoin = "round";
  const sk = g.createLinearGradient(0, 0, 0, H * 0.72); [[0, "#4a3fae"], [0.3, "#9a56b8"], [0.6, "#ee7a90"], [0.82, "#ffa870"], [1, "#ffd488"]].forEach(([k, c]) => sk.addColorStop(k as number, c as string)); g.fillStyle = sk; g.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) p.dot(W * hash2(i, 1), H * 0.34 * hash2(i, 2), 2.5 + 4 * hash2(i, 3), "rgba(255,244,214,0.85)");
  const mesa = (y: number, c: string, c2: string, sd: number, h: number) => { const q: P2[] = [[0, H]]; for (let i = 0; i <= 60; i++) { const u = i / 60, k = Math.sin(u * 5.2 + sd) + 0.6 * Math.sin(u * 11 + sd * 2), s = k > 0.7 ? 1 : k > 0.1 ? 0.55 : k > -0.6 ? 0.22 : 0; q.push([u * W, y - h * s]); } q.push([W, H]); p.poly(q, c, 0); p.stroke(q.slice(1, -1), 5, c2); };
  mesa(H * 0.62, "#c9688a", "#ffb48a", 0.6, H * 0.12); mesa(H * 0.655, "#a84f78", "#ff9f80", 3.0, H * 0.07); const sd = g.createLinearGradient(0, H * 0.64, 0, H); sd.addColorStop(0, "#ffb875"); sd.addColorStop(1, "#d8754c"); g.fillStyle = sd; g.beginPath(); g.moveTo(0, H * 0.68); g.quadraticCurveTo(W * 0.3, H * 0.63, W * 0.62, H * 0.675); g.quadraticCurveTo(W * 0.85, H * 0.7, W, H * 0.665); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  // the little town
  const hs: [number, number, number, number][] = [[0.52, 0.1, 0.1, 2], [0.6, 0.12, 0.075, 0], [0.7, 0.095, 0.115, 1], [0.79, 0.12, 0.08, 3], [0.885, 0.1, 0.1, 0], [0.96, 0.1, 0.07, 1]]; for (const [x, a, h, c] of hs) { const X = x * W, A = a * W, Y = H * 0.69, Hh = h * H; p.poly(rrect(X - A / 2, Y - Hh, X + A / 2, Y, 6), P.walls[c], 5); p.poly(rrect(X + A * 0.1, Y - Hh, X + A / 2, Y, 4), "rgba(150,60,80,0.28)", 0); p.poly(rrect(X - A * 0.3, Y - Hh * 0.72, X - A * 0.06, Y - Hh * 0.4, 3), P.win, 3.4); p.poly(rrect(X + A * 0.1, Y - Hh * 0.5, X + A * 0.33, Y, 3), P.door[c], 3.4); }
  for (const [x, y, s] of [[0.93, 0.83, 60], [0.6, 0.94, 50]] as number[][]) { for (const [dx, dy, r] of [[-0.7, 0.1, 0.55], [0.7, 0.1, 0.55], [0, -0.2, 0.75]] as number[][]) p.ell(x * W + dx * s, y * H + dy * s, r * s, r * s * 0.8, P.bush, 5); for (let i = 0; i < 5; i++) p.dot(x * W + (hash2(i, 5) - 0.5) * 2 * s, y * H + (hash2(i, 6) - 0.6) * s, 8, P.petals[i % 3]); }
  // BEAN, full of pride (the same drawing as in the film, frozen at the flash); the fox beside him
  const pose = actAt("bean", 80 / 30), fig = sitState("bean", 2, 80, { ...pose, p: [0, 0, 0], turn: 0.05, look: [0.05, 0.03], tilt: -0.1, lean: -0.04, hl: 0, hy: 0, mouth: "grin", mk: 1, brow: 11, wide: 1, eyeK: 0.15, pupil: 1, lidL: 0, lidR: 0, happy: 0, hat: 0 }, FLAT, -2.3, "#ffb46a"), k = (W * 0.4) / (0.44 * UM), at = U(0, 1.28); g.save(); g.translate(W * 0.285, H * 0.5); g.scale(k, k); g.translate(-at[0], -at[1]); drawFigure(p, fig); g.restore();
  const fo = foxState({ ...actAt("fox", 80 / 30), p: [0, 0, 0], tail: 0, turn: -0.1, look: [-0.1, 0], tilt: 0.12, lean: 0.03, sq: 0, hop: 0, hl: 0, hy: 0, mouth: "grin", mk: 1, happy: 1, ear: 0, eyeK: 0, blush: 1 }, 0, -2.3), kf = (W * 0.27) / (0.34 * UM), a2 = U(0, 0.31); g.save(); g.translate(W * 0.655, H * 0.83); g.scale(kf, kf); g.translate(-a2[0], -a2[1]); drawFox(p, fo, "#ffb46a"); g.restore();
  g.restore(); p.stroke([...rrect(x0, y0, x1, y1, 26, 6), rrect(x0, y0, x1, y1, 26, 6)[0]], 5, "rgba(60,30,60,0.55)"); void thru; void local;
};
export class Props {
  root = new THREE.Group(); private box = new THREE.Group(); private pr = new THREE.Group(); private pea = new Dyn(384, 384); private pm: THREE.Mesh; private ph: THREE.Mesh; private photo = new Dyn(PX, PX); private lens: THREE.MeshBasicMaterial; private fl: THREE.Sprite; private bulb: THREE.MeshBasicMaterial; private btn: THREE.Mesh[];
  constructor() {
    const L = landMat(), b = new Bat(), [w, h, d] = BOX_S; this.root.add(this.box, this.pr); this.box.position.set(...BOX); this.box.rotation.y = 0.0;
    // the camera
    b.rbox(L, w, h, d, 0.055, TRS(0, h / 2, 0), P.box, 4); b.rbox(L, w + 0.02, 0.1, d + 0.02, 0.03, TRS(0, h * 0.24, 0), P.boxCream, 3); b.rbox(L, w * 0.9, 0.035, d * 0.8, 0.015, TRS(0, h + 0.008, 0), P.boxDk, 3); b.rbox(L, 0.235, 0.225, 0.07, 0.035, TRS(-0.035, h * 0.6, d / 2 + 0.02), P.boxCream, 4); b.rbox(L, 0.175, 0.165, 0.08, 0.025, TRS(-0.035, h * 0.6, d / 2 + 0.03), "#5a3040", 4); b.rbox(L, 0.095, 0.06, 0.04, 0.018, TRS(0.145, h * 0.82, d / 2 + 0.01), P.boxCream, 3); b.build(this.box, true);
    const tx = canvasTex("moLens", 256, 256, (g) => { const q = g.createLinearGradient(0, 0, 256, 256); q.addColorStop(0, "#5a7af0"); q.addColorStop(0.5, P.lens); q.addColorStop(1, "#141c4a"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); const p = new Pen(g); p.poly(rrect(56, 56, 200, 200, 26, 6), "#101840", 0); p.poly(rrect(40, 36, 120, 84, 18, 6), "rgba(255,255,255,0.8)", 0); p.poly(rrect(160, 180, 204, 206, 10, 6), "rgba(255,255,255,0.45)", 0); });
    this.lens = new THREE.MeshBasicMaterial({ map: tx, fog: false }); const lm = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.13), this.lens); lm.position.set(-0.035, h * 0.6, d / 2 + 0.0715); lm.layers.set(NOINK); this.box.add(lm); this.bulb = new THREE.MeshBasicMaterial({ color: "#fff4cc", fog: false }); const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.072, 0.04), this.bulb); fm.position.set(0.145, h * 0.82, d / 2 + 0.0312); fm.layers.set(NOINK); this.box.add(fm);
    const bb = new Bat(), bg = new THREE.Group(); bb.rbox(L, 0.09, 0.03, 0.08, 0.012, TRS(0.14, 0, 0.04), "#ffc637", 3); this.btn = bb.build(bg, true); bg.position.y = h + 0.034; this.box.add(bg); this.btn = [bg as unknown as THREE.Mesh];
    this.fl = glowSprite("flash", "rgba(255,255,255,1)", "rgba(255,240,200,0.5)"); this.box.add(this.fl); this.fl.position.set(0.1, h * 0.75, d / 2 + 0.1);
    // the print: a thick paper card + the photo + the live pea
    const pb = new Bat(); pb.rbox(L, PRINT_S, PRINT_S, 0.014, 0.006, TRS(0, PRINT_S / 2, 0), P.paper, 2); pb.build(this.pr, true); this.ph = new THREE.Mesh(new THREE.PlaneGeometry(PRINT_S * 0.985, PRINT_S * 0.985), new THREE.MeshBasicMaterial({ map: this.photo.tex, fog: false, color: new THREE.Color(1.02, 1.0, 0.98) })); this.ph.position.set(0, PRINT_S / 2, 0.0085); this.ph.layers.set(NOINK); this.pr.add(this.ph);
    this.pm = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.pea.tex, transparent: true, depthWrite: false, fog: false })); this.pm.layers.set(NOINK); this.pm.renderOrder = 4; const q = (PEA[2] * PRINT_S) / 0.88; this.pm.scale.set(q, q, 1); this.pm.position.set((PEA[0] - 0.5) * PRINT_S, (1 - PEA[1]) * PRINT_S, 0.012); this.pr.add(this.pm); void rbox;
  }
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const on = shotAt(f).place === "desert"; this.root.visible = on; if (!on) return; const q = printAt(f), fl = flashAt(f), hk = hookSide(f);
    // the camera works: it breathes in before the click, jumps a little, hums while the print climbs out
    const s = hk ? 0 : k1(f, [[70, 0], [74, -0.05], [76, 0.06], [79, -0.02], [82, 0]]) + (f >= 85 && f < 94 ? 0.012 * Math.sin(f * 2.4) : 0); this.box.scale.set(1 - 0.6 * s, 1 + s, 1 - 0.6 * s); (this.btn[0] as THREE.Object3D).position.y = BOX_S[1] + 0.034 - 0.018 * (hk ? 0 : k1(f, [[73, 0], [75, 1], [79, 1], [82, 0]]));
    this.fl.visible = fl > 0.01; this.fl.scale.setScalar(0.3 + 2.0 * fl); this.fl.material.opacity = Math.min(1, 0.9 * fl); this.bulb.color.setScalar(1 + 3 * fl);
    this.pr.visible = q.on; if (!q.on) return; this.photo.set("photo", paintPhoto); this.pr.position.set(...q.p); this.pr.rotation.set(-q.tilt, 0, q.rot); this.pr.scale.set(1 - 0.6 * q.sq, 1 + q.sq, 1); const fa = { ...moonFace(150), look: [f >= 109 && f < 140 ? k1(f, [[109, -0.5], [122, -0.5], [127, 0], [140, 0]]) : -0.4, 0.3] as [number, number], lid: Math.max(0.3, lidEnv(f, 131, 2, 1, 2)), brow: f >= 109 && f < 140 ? k1(f, [[119, 0], [123, 8]]) : 3, mouth: f >= 119 && f < 140 ? "half" as const : "smile" as const, blush: 0.9 }; if (fa.mouth === "half") (fa as { mouth: string }).mouth = "smile"; this.pea.set(fkey(fa), (g) => paintMoon(g, 384, fa));
  }
}
