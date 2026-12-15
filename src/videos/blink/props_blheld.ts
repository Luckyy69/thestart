// OWNER: agent b (interior / props). BEAN's HELD PROPS on the promenade, drawn in the 3D world at cast's hand contract (handAt "L") + headAt,
// a few cm BEHIND his card plane (away from the lens) so his gripping hand (cast's card) draws IN FRONT of the grip:
//   THE CLICKER (shot 1; story clickerAt): a big round chrome tally counter, a round red push button on top (dips with each click: tick /
//     press), a navy window with chunky white digits "0" -> "15" (rolled by clickerAt.n, "15" settled ON 50; digits CLICKER_DIGIT_M tall =
//     6 % of C1hook's frame height). Held up in his LEFT fist (the fist on its lower rim); it eases to 72 % size over the 60-80 glide so it
//     fits C1face; it pops in 18-24 + shrinks away 96-104 (show).
//   THE BLACKOUT SIGN (shot 1; blackoutAt) + THE FOLLOW SIGN (shot 4; endAt): a board on a short white pole; the pole in his LEFT fist (chest
//     / shoulder height), the board above-right of his head (SCREEN-RIGHT, never across his face); pop-in + POOF scale the WHOLE sign + pole
//     uniformly about the grip. Board letters ~6 % of C1face / C4follow.
// CONTRACTS for cast / fx (cast's clickerPt / signAt should return these so the click ticks, poofs and guards match the drawing):
//   heldClickerC(id, t)  the clicker's centre (world) or null;  heldSignC(id, t)  the sign board's centre (world) or null.
import * as THREE from "three";
import { V3, FPS, BL_PAL, clickerAt, blackoutAt, endAt, smooth, clamp01 } from "./story";
import { handAt, headAt } from "./cast";
import { NOINK } from "../bridge/ink";
import { Batch, tmat, cylY, cylZ, torusZ } from "./body_mat";
import { DynTex, plateTex, plainMat } from "./body_bltex";

/** the clicker's radius + its digit height (metres) */
export const CLICKER_R = 0.22, CLICKER_DIGIT_M = 0.175;
/** the clicker's centre above the fist */
const CLK_UP = 0.2;
/** the boards (w x h, metres) + their centre relative to the head (above-right: screen-right of his head, clear of the hair) */
const SIGN = {
  // (QA B1/B5) boards ~20 % bigger (letters >= 6 %) + a touch higher; the pole near-vertical over the fist (clear of his head), the board inside the right edge
  BLACKOUT: { w: 0.66, h: 0.2, off: [0.2, 0.44, 0] as V3, bg: BL_PAL.board, fg: BL_PAL.boardInk },
  FOLLOW: { w: 0.57, h: 0.21, off: [0.2, 0.44, 0] as V3, bg: BL_PAL.follow, fg: BL_PAL.followText },
};
/** (SAFETY) the sign pole's lower end stays at chest height or above (world y, metres) */
const POLE_MIN_Y = 0.9;
/** a held prop sits this far BEHIND the hand (away from the lens) */
const BEHIND = 0.06;

const clickerScale = (id: number, t: number) => {
  const f = t * FPS, C = clickerAt(id, t);
  return C.show * (1 - 0.28 * smooth((f - 60) / 20));
};
/** (contract) the clicker's centre (world), null when not shown */
export const heldClickerC = (id: number, t: number): V3 | null => {
  if (id !== 1 || clickerAt(id, t).show < 0.01) return null;
  const H = handAt(id, t, "L"), s = clickerScale(id, t);
  return [H[0], H[1] + CLK_UP * s, H[2]];
};
const signOf = (id: number) => (id === 1 ? SIGN.BLACKOUT : SIGN.FOLLOW);
const signK = (id: number, t: number) => (id === 1 ? blackoutAt(id, t).sign : id === 4 ? endAt(id, t).sign : 0);
/** (contract) the sign board's centre (world): BLACKOUT (shot 1) / FOLLOW (shot 4), null when not held */
export const heldSignC = (id: number, t: number): V3 | null => {
  const k = signK(id, t);
  if (k < 0.001) return null;
  const H = handAt(id, t, "L"), Hd = headAt(id, t), S = signOf(id), B: V3 = [Hd[0] + S.off[0], Hd[1] + S.off[1], Hd[2] + S.off[2]];
  return [H[0] + (B[0] - H[0]) * k, H[1] + (B[1] - H[1]) * k, H[2] + (B[2] - H[2]) * k];
};

/** the clicker face: chrome disc, ink rim, a navy window with white digits */
const drawClickerFace = (g: CanvasRenderingContext2D, n: number) => {
  const W = 512, c = W / 2, R = c - 8;
  const gr = g.createRadialGradient(c - 70, c - 90, 20, c, c, R); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.5, BL_PAL.clicker); gr.addColorStop(1, BL_PAL.clickerDk);
  g.beginPath(); g.arc(c, c, R, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); g.lineWidth = 16; g.strokeStyle = BL_PAL.ink; g.stroke();
  g.beginPath(); g.arc(c, c, R - 26, 0, Math.PI * 2); g.lineWidth = 5; g.strokeStyle = "rgba(255,255,255,0.7)"; g.stroke();
  // the window (digit px: CLICKER_DIGIT_M of the 2R disc)
  const pxM = W / (2 * CLICKER_R), cap = CLICKER_DIGIT_M * pxM, em = cap / 0.72;
  const ww = 380, wh = cap + 70, x = c - ww / 2, y = c - wh / 2 + 6;
  g.beginPath(); const r = 30; g.moveTo(x + r, y); g.arcTo(x + ww, y, x + ww, y + wh, r); g.arcTo(x + ww, y + wh, x, y + wh, r); g.arcTo(x, y + wh, x, y, r); g.arcTo(x, y, x + ww, y, r); g.closePath();
  g.fillStyle = BL_PAL.display; g.fill(); g.lineWidth = 12; g.strokeStyle = BL_PAL.ink; g.stroke();
  g.font = `900 ${em.toFixed(0)}px 'Inter Display', 'Inter', Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  let s = em; const tw = g.measureText(String(n)).width; if (tw > ww * 0.9) { s = (em * ww * 0.9) / tw; g.font = `900 ${s.toFixed(0)}px 'Inter Display', 'Inter', Arial, sans-serif`; }
  g.fillStyle = BL_PAL.digit; g.fillText(String(n), c, y + wh / 2 + s * 0.04);
  // a little glint on the glass
  g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(x + 16, y + 10, ww - 32, wh * 0.22);
};

export class HeldProps {
  root = new THREE.Group();
  private clk = new THREE.Group(); private btn = new THREE.Group(); private face = new DynTex(512, 512);
  private sign = new THREE.Group(); private board: Record<string, THREE.Mesh> = {}; private pole: THREE.Mesh;
  private v = new THREE.Vector3(); private q = new THREE.Quaternion();
  constructor() {
    // ---- THE CLICKER (local: +z toward the lens, the disc in the xy plane) ----
    const B = new Batch(0.25);
    B.add(cylZ(CLICKER_R, 0.08, 0, 0, -0.045, 48), BL_PAL.clickerDk, "chrome");
    B.add(torusZ(CLICKER_R, 0.016, 0, 0, -0.004, 48, 8), BL_PAL.clicker, "chrome");
    B.add(cylY(0.035, 0.05, 0, CLICKER_R + 0.015, -0.04, 16), BL_PAL.clickerDk, "chrome");          // the button's neck
    B.build(this.clk);
    this.face.draw("0", (g) => drawClickerFace(g, 0));
    const fm = new THREE.Mesh(new THREE.CircleGeometry(CLICKER_R * 0.995, 48), tmat(this.face.tex, "paint", 0.4)); fm.position.z = 0.0; this.clk.add(fm);
    const Bb = new Batch(0.3);
    Bb.add(cylY(0.055, 0.045, 0, 0, 0, 24), BL_PAL.btn, "gloss");
    Bb.add(cylY(0.05, 0.02, 0, 0.03, 0, 24, 0.035), BL_PAL.btn, "gloss");
    Bb.build(this.btn);
    this.btn.position.set(0, CLICKER_R + 0.05, -0.04); this.clk.add(this.btn);
    this.root.add(this.clk);
    // ---- THE SIGNS (the pole is a unit cylinder stretched per frame; the boards face the lens) ----
    this.pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 12), plainMat(BL_PAL.pole));
    this.pole.castShadow = true; this.sign.add(this.pole);
    for (const [k, S] of Object.entries(SIGN)) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(S.w, S.h), tmat(plateTex(`held_${k}`, k, 1024, Math.round((1024 * S.h) / S.w), S.bg, S.fg), "paint", 0.4, { alphaTest: 0.5, side: THREE.DoubleSide }));
      m.castShadow = true; this.board[k] = m; this.sign.add(m);
    }
    this.root.add(this.sign);
    // inverted-hull ink outlines for the pole + the button (everything held is NOINK: it sits behind BEAN's card, and world ink would draw
    // its silhouette OVER the card; the face + board textures carry their own ink rims)
    const hull = new THREE.MeshBasicMaterial({ color: BL_PAL.ink, side: THREE.BackSide, fog: false });
    const ph = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1, 12), hull); this.pole.add(ph);
    const bh = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.06, 24), hull); bh.position.y = 0.005; this.btn.add(bh);
    const rh = new THREE.Mesh(new THREE.CylinderGeometry(CLICKER_R + 0.012, CLICKER_R + 0.012, 0.07, 48).rotateX(Math.PI / 2), hull); rh.position.z = -0.05; this.clk.add(rh);
    this.root.traverse((o) => { o.frustumCulled = false; o.layers.set(NOINK); });
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera) {
    const f = t * FPS;
    this.clk.visible = false; this.sign.visible = false;
    if (id !== 1 && id !== 4) return;
    cam.getWorldQuaternion(this.q);
    const back = (p: V3): V3 => { this.v.set(p[0] - cam.position.x, p[1] - cam.position.y, p[2] - cam.position.z).normalize(); return [p[0] + this.v.x * BEHIND, p[1] + this.v.y * BEHIND, p[2] + this.v.z * BEHIND]; };
    // ---- THE CLICKER ----
    const Cc = heldClickerC(id, t);
    if (Cc) {
      const C = clickerAt(id, t), s = Math.max(0.01, clickerScale(id, t)), P = back(Cc);
      this.clk.visible = true; this.clk.position.set(...P); this.clk.quaternion.copy(this.q); this.clk.scale.setScalar(s);
      this.face.draw(String(C.n), (g) => drawClickerFace(g, C.n));
      // the button dips on each click (tick) while the thumb presses
      this.btn.position.y = CLICKER_R + 0.05 - 0.028 * Math.max(C.tick * (f < 51 ? 1 : 0), 0.35 * C.press);
    }
    // ---- THE SIGN ----
    const k = signK(id, t);
    if (k > 0.001) {
      const S = signOf(id), name = id === 1 ? "BLACKOUT" : "FOLLOW";
      const Hd = headAt(id, t), H = back(handAt(id, t, "L")), Bc = back([Hd[0] + S.off[0], Hd[1] + S.off[1], Hd[2] + S.off[2]]);
      this.sign.visible = true; this.sign.position.set(...H); this.sign.scale.setScalar(Math.max(0.01, k));
      for (const n of Object.keys(this.board)) this.board[n].visible = n === name;
      const bd = this.board[name];
      bd.position.set(Bc[0] - H[0], Bc[1] - H[1], Bc[2] - H[2]); bd.quaternion.copy(this.q);
      // the pole: from just below the fist up into the board's lower edge
      // (SAFETY) the pole's lower end never drops below chest height (POLE_MIN_Y), whatever the hand does
      // (QA B1) the pole meets the board's lower edge right above the fist (near-vertical), within the board's width
      const rt = new THREE.Vector3(1, 0, 0).applyQuaternion(this.q), rel = new THREE.Vector3(H[0] - Bc[0], 0, H[2] - Bc[2]);
      const ox = Math.max(-0.4 * S.w, Math.min(0.4 * S.w, rel.dot(rt)));
      const top = new THREE.Vector3(Bc[0] - H[0] + rt.x * ox, Bc[1] - H[1] - S.h * 0.3, Bc[2] - H[2] + rt.z * ox), bot = new THREE.Vector3(0, Math.max(-0.07, (POLE_MIN_Y - H[1]) / Math.max(0.01, k)), 0);
      const d = top.clone().sub(bot), L = d.length();
      this.pole.position.copy(bot).addScaledVector(d, 0.5); this.pole.scale.set(1, L, 1);
      this.pole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    }
    void clamp01;
  }
}
