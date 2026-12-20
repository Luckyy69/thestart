// OWNER: agent a (sets). THE CROWD (local to BEACH; every shot): 18 generic cartoon beach-goers standing + chatting on the deck (CROWD:
// [x, z, height scale, colour 0..5, sun hat 0/1, facing]). Same channel style as BEAN: round bean heads with a thick ink line, small round
// ears, dot eyes with a white shine, rosy cheeks, a little round nose, a small CLOSED smile (never an open mouth, no tongue), varied hair
// (tufts, curls, bobs, buns, a ponytail) or a round straw SUN HAT; tees with sleeves to the elbow (plain / stripes / dots), knee shorts or a
// knee skirt, short chunky legs, round shoes; arms SHORT, gently bent, hanging relaxed at the sides with smooth round fists a little OUT from
// the body (no gestures: no raised hands, no pointing, nothing held, nothing at the belly / hips). Varied skin tones.
// Each member = a BODY card + a HEAD card (camera-facing about the vertical, like the cast), lit with the cast's card shader (bridge cardShade:
// the same golden / dusk tint as BEAN + PAL), casting their silhouettes into the low sun. Idle (loop-safe cycSin, own phases): a gentle
// chatter BOB + a slow head TILT toward the neighbour they face; THE HUSH (crowdPuffsAt.hush 247-266) stills them and turns every head a
// touch toward PAL (screen-right). Their HEADS sit at crowdHeadPt(i) (fx hangs the blank grey speech puffs there).
import * as THREE from "three";
import { BEACH, CN_PAL, CROWD, CROWD_HEAD_Y, cycSin, crowdPuffsAt } from "./story";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { cardShade, CARD_K, blobMaterial } from "../bridge/cardshade";

const P = CN_PAL, TAU = Math.PI * 2;
const SHIRTS = [P.crowdA, P.crowdB, P.crowdC, P.crowdD, P.crowdE, P.crowdF];
const SKINS = ["#ffd8bc", "#eab48c", "#c88c5c", "#9a6440", "#ffcaa8", "#7a4c2e"];
const HAIRS = ["#3a2418", "#1e1612", "#7a4a24", "#c88a3a", "#5a3420", "#2a1a14"];
const SHORTS = ["#4a5a8a", "#f4ecd8", "#2a8aa8", "#c8a870", "#6a4a8a", "#ff8a6a"];
const HATBANDS = ["#3a8ad8", "#ff5a7a", "#2ab8a0", "#ffb02a"];
const INK = P.ink;
/** pixels per metre on every crowd canvas */
const PPM = 400;
/** body card: 1.0 m wide x 1.14 m tall (feet at the bottom edge); head card 0.72 m square, centred on the head */
const BW = 1.0, BH = 1.14, HS = 0.72;
/** a member's look (deterministic from its index) */
type Look = { skin: string; shirt: string; shorts: string; skirt: boolean; pat: 0 | 1 | 2; hair: number; hairC: string; hat: boolean; band: string; face: number; smile: number };
const lookOf = (i: number): Look => {
  const c = CROWD[i], h = (k: number) => { const v = Math.sin(i * 91.7 + k * 37.3) * 43758.5453; return v - Math.floor(v); };
  return {
    skin: SKINS[(i * 5 + 1) % 6], shirt: SHIRTS[c[3]], shorts: SHORTS[(i * 7 + 2) % 6], skirt: i % 5 === 2, pat: (i % 3 === 1 ? 1 : i % 4 === 2 ? 2 : 0) as 0 | 1 | 2,
    hair: (i * 3 + 1) % 6, hairC: HAIRS[(i * 2 + 1) % 6], hat: !!c[4], band: HATBANDS[i % 4], face: c[5] < 0 ? -1 : 1, smile: h(1) < 0.5 ? 0 : 1,
  };
};
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string, lw = 7, rot = 0) => {
  g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fill(); if (lw > 0) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
};
const shade = (hex: string, k: number) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return "#" + c.getHexString(); };

// ---------------------------------------------------------------- the BODY card (y from the top: px; feet on the bottom edge)
const bodyTex = (i: number) => ctex("cnCrowdBody" + i, BW * PPM, BH * PPM, (g) => {
  const L = lookOf(i), W = BW * PPM, Hh = BH * PPM, cx = W / 2, Y = (m: number) => Hh - m * PPM;
  g.clearRect(0, 0, W, Hh); g.lineJoin = "round"; g.lineCap = "round";
  // legs (short, chunky) + round shoes
  for (const s of [-1, 1]) {
    g.fillStyle = L.skin; g.lineWidth = 7; g.strokeStyle = INK;
    g.beginPath(); g.roundRect(cx + s * 34 - 17, Y(0.42), 34, Y(0.08) - Y(0.42), 14); g.fill(); g.stroke();
    ell(g, cx + s * 40, Y(0.055), 34, 20, s < 0 ? "#ffffff" : "#ffffff");
    g.fillStyle = shade(SHORTS[(i + 3) % 6], 1.0); g.beginPath(); g.ellipse(cx + s * 40, Y(0.03), 30, 7, 0, 0, Math.PI); g.fill();
    g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.ellipse(cx + s * 40 - 10, Y(0.075), 9, 5, 0, 0, TAU); g.fill();
  }
  // shorts (knee) or a knee skirt
  g.fillStyle = L.shorts; g.lineWidth = 7; g.strokeStyle = INK;
  if (L.skirt) { g.beginPath(); g.moveTo(cx - 62, Y(0.62)); g.lineTo(cx + 62, Y(0.62)); g.quadraticCurveTo(cx + 92, Y(0.42), cx + 84, Y(0.38)); g.quadraticCurveTo(cx, Y(0.34), cx - 84, Y(0.38)); g.quadraticCurveTo(cx - 92, Y(0.42), cx - 62, Y(0.62)); g.closePath(); g.fill(); g.stroke(); }
  else {
    g.beginPath(); g.moveTo(cx - 66, Y(0.63)); g.lineTo(cx + 66, Y(0.63)); g.lineTo(cx + 74, Y(0.4)); g.quadraticCurveTo(cx + 40, Y(0.37), cx + 6, Y(0.4)); g.lineTo(cx, Y(0.5)); g.lineTo(cx - 6, Y(0.4)); g.quadraticCurveTo(cx - 40, Y(0.37), cx - 74, Y(0.4)); g.closePath(); g.fill(); g.stroke();
  }
  // arms: SHORT, gently bent, hanging at the sides (sleeve to the elbow, a skin forearm, a smooth round fist a little OUT from the body)
  for (const s of [-1, 1]) {
    g.lineWidth = 7; g.strokeStyle = INK;
    // forearm
    g.fillStyle = L.skin; g.beginPath();
    g.moveTo(cx + s * 76, Y(0.86)); g.quadraticCurveTo(cx + s * 104, Y(0.76), cx + s * 104, Y(0.66)); g.lineTo(cx + s * 80, Y(0.66)); g.quadraticCurveTo(cx + s * 82, Y(0.76), cx + s * 64, Y(0.84)); g.closePath(); g.fill(); g.stroke();
    ell(g, cx + s * 94, Y(0.635), 21, 24, L.skin);
  }
  // torso: a soft bean tee (sleeves to the elbow)
  g.fillStyle = L.shirt; g.lineWidth = 7; g.strokeStyle = INK;
  const torso = () => { g.beginPath(); g.moveTo(cx - 52, Y(1.04)); g.quadraticCurveTo(cx, Y(1.1), cx + 52, Y(1.04)); g.quadraticCurveTo(cx + 84, Y(0.86), cx + 74, Y(0.6)); g.quadraticCurveTo(cx, Y(0.56), cx - 74, Y(0.6)); g.quadraticCurveTo(cx - 84, Y(0.86), cx - 52, Y(1.04)); g.closePath(); };
  const sleeve = (s: number) => { g.beginPath(); g.moveTo(cx + s * 48, Y(1.04)); g.quadraticCurveTo(cx + s * 96, Y(1.0), cx + s * 108, Y(0.84)); g.quadraticCurveTo(cx + s * 88, Y(0.79), cx + s * 66, Y(0.82)); g.closePath(); };
  for (const s of [-1, 1]) { sleeve(s); g.fill(); g.stroke(); }
  torso(); g.fill();
  // pattern (clipped to the torso): stripes or dots
  if (L.pat) {
    g.save(); torso(); g.clip();
    g.fillStyle = "rgba(255,255,255,0.75)";
    if (L.pat === 1) for (let y = Y(1.06); y < Y(0.56); y += 30) g.fillRect(cx - 100, y, 200, 12);
    else for (let y = Y(1.02), r = 0; y < Y(0.58); y += 34, r++) for (let x = cx - 90 + (r % 2) * 18; x < cx + 100; x += 36) { g.beginPath(); g.arc(x, y, 6.5, 0, TAU); g.fill(); }
    g.restore();
  }
  // a soft form shade on the lower torso + a collar
  g.save(); torso(); g.clip(); const sg = g.createLinearGradient(0, Y(0.8), 0, Y(0.56)); sg.addColorStop(0, "rgba(60,20,40,0)"); sg.addColorStop(1, "rgba(60,20,40,0.16)"); g.fillStyle = sg; g.fillRect(0, 0, W, Hh); g.restore();
  torso(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = L.skin; g.beginPath(); g.ellipse(cx, Y(1.06), 26, 11, 0, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, Y(1.055), 28, 12, 0, 0.15, Math.PI - 0.15); g.stroke();
});

// ---------------------------------------------------------------- the HEAD card (centred on the head centre)
const headTex = (i: number) => ctex("cnCrowdHead" + i, HS * PPM, HS * PPM, (g) => {
  const L = lookOf(i), S = HS * PPM, cx = S / 2, cy = S / 2, rx = 80, ry = 74, fx = L.face * 10;
  g.clearRect(0, 0, S, S); g.lineJoin = "round"; g.lineCap = "round";
  const hairBack = () => {
    g.fillStyle = L.hairC; g.strokeStyle = INK; g.lineWidth = 7;
    if (L.hair === 2) { g.beginPath(); g.ellipse(cx, cy + 4, rx + 12, ry + 10, 0, Math.PI * 0.95, Math.PI * 2.05); g.lineTo(cx + rx + 10, cy + 40); g.quadraticCurveTo(cx + rx + 4, cy + 58, cx + rx - 14, cy + 50); g.lineTo(cx - rx + 14, cy + 50); g.quadraticCurveTo(cx - rx - 4, cy + 58, cx - rx - 10, cy + 40); g.closePath(); g.fill(); g.stroke(); }
    if (L.hair === 5) { ell(g, cx - L.face * (rx + 6), cy + 6, 22, 34, L.hairC, 7, L.face * 0.3); }
    if (L.hair === 3 && !L.hat) ell(g, cx, cy - ry - 14, 30, 26, L.hairC);
  };
  if (!L.hat) hairBack();
  // ears + head
  for (const s of [-1, 1]) { ell(g, cx + s * (rx - 2), cy + 6, 17, 20, L.skin); g.fillStyle = shade(L.skin, 0.82); g.beginPath(); g.ellipse(cx + s * (rx - 2), cy + 7, 7, 10, 0, 0, TAU); g.fill(); }
  ell(g, cx, cy, rx, ry, L.skin);
  // hair on top (behind the hat when there is one)
  g.fillStyle = L.hairC; g.strokeStyle = INK; g.lineWidth = 7;
  if (!L.hat) {
    if (L.hair === 0 || L.hair === 2 || L.hair === 3 || L.hair === 5) {
      g.beginPath(); g.ellipse(cx, cy - 4, rx + 3, ry + 3, 0, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(cx + 30, cy - 34, cx + L.face * 10, cy - 40); g.quadraticCurveTo(cx - 40, cy - 30, cx - rx - 2, cy - 8); g.closePath(); g.fill(); g.stroke();
    } else if (L.hair === 1) {
      for (let k = 0; k < 9; k++) { const a = Math.PI * (1.05 + 0.9 * (k / 8)); ell(g, cx + Math.cos(a) * (rx - 6), cy - 6 + Math.sin(a) * (ry - 4), 22, 20, L.hairC, 6); }
      g.beginPath(); g.ellipse(cx, cy - 8, rx - 12, ry - 16, 0, Math.PI * 1.08, Math.PI * 1.92); g.fill();
    } else if (L.hair === 4) {
      g.beginPath(); g.moveTo(cx - 14, cy - ry + 4); g.quadraticCurveTo(cx - 4, cy - ry - 30, cx + 14, cy - ry - 18); g.quadraticCurveTo(cx + 6, cy - ry - 4, cx + 12, cy - ry + 6); g.closePath(); g.fill(); g.stroke();
    }
  }
  // face: dot eyes + shine, rosy cheeks, a round nose, a small CLOSED smile (offset toward the neighbour faced)
  for (const s of [-1, 1]) {
    ell(g, cx + fx + s * 28, cy + 2, 9, 12, INK, 0);
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx + fx + s * 28 - 3, cy - 3, 3.6, 0, TAU); g.fill();
    g.fillStyle = "rgba(255,120,130,0.42)"; g.beginPath(); g.ellipse(cx + fx * 0.6 + s * 46, cy + 26, 15, 9, 0, 0, TAU); g.fill();
  }
  g.fillStyle = shade(L.skin, 0.88); g.beginPath(); g.ellipse(cx + fx * 1.3, cy + 20, 9, 7, 0, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6;
  if (L.smile) { g.beginPath(); g.arc(cx + fx * 1.1, cy + 32, 16, 0.25, Math.PI - 0.25); g.stroke(); }
  else { g.beginPath(); g.moveTo(cx + fx * 1.1 - 14, cy + 40); g.quadraticCurveTo(cx + fx * 1.1, cy + 50, cx + fx * 1.1 + 14, cy + 40); g.stroke(); }
  // the round straw sun hat (a wide brim ellipse + a round crown + a coloured band)
  if (L.hat) {
    ell(g, cx, cy - 46, 128, 26, P.crowdHat);
    g.fillStyle = "rgba(160,110,50,0.25)"; g.beginPath(); g.ellipse(cx, cy - 42, 110, 16, 0, 0, Math.PI); g.fill();
    g.fillStyle = P.crowdHat; g.strokeStyle = INK; g.lineWidth = 7;
    g.beginPath(); g.moveTo(cx - 62, cy - 50); g.quadraticCurveTo(cx - 64, cy - 122, cx, cy - 124); g.quadraticCurveTo(cx + 64, cy - 122, cx + 62, cy - 50); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = L.band; g.beginPath(); g.moveTo(cx - 62, cy - 52); g.lineTo(cx + 62, cy - 52); g.lineTo(cx + 63, cy - 72); g.quadraticCurveTo(cx, cy - 78, cx - 63, cy - 72); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,250,220,0.55)"; g.beginPath(); g.ellipse(cx - 24, cy - 100, 16, 9, -0.3, 0, TAU); g.fill();
  }
});

/** the contact shadow: a soft warm-brown radial blob (multiplied onto the planks) */
const blobTex = () => ctex("cnCrowdBlob2", 128, 128, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 62); gr.addColorStop(0, "rgba(170,110,80,1)"); gr.addColorStop(0.5, "rgba(210,160,130,0.75)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});
type Member = { g: THREE.Group; head: THREE.Mesh; i: number; s: number };
const mk = (map: THREE.Texture) => {
  const m = cardShade(new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide }));
  m.alphaToCoverage = false;
  return m;
};
export class CrowdShell {
  root = new THREE.Group();
  private ms: Member[] = [];
  private e = new THREE.Euler();
  private q = new THREE.Quaternion();
  constructor() {
    this.root.position.set(BEACH[0], BEACH[1], BEACH[2]);
    CROWD.forEach((c, i) => {
      const s = c[2] * (CROWD_HEAD_Y / 1.25), g = new THREE.Group();
      const rpx = (mesh: THREE.Mesh, map: THREE.Texture) => {
        mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5, side: THREE.DoubleSide });
        mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; };
        mesh.castShadow = false; mesh.receiveShadow = true; mesh.layers.set(NOINK); mesh.renderOrder = 1; mesh.frustumCulled = false;
      };
      const bt = bodyTex(i), bg = new THREE.PlaneGeometry(BW, BH); bg.translate(0, BH / 2, 0);
      const body = new THREE.Mesh(bg, mk(bt)); rpx(body, bt); g.add(body);
      const ht = headTex(i), head = new THREE.Mesh(new THREE.PlaneGeometry(HS, HS), mk(ht)); rpx(head, ht);
      head.position.set(0, 1.25, 0.004); g.add(head);
      g.scale.setScalar(s); g.position.set(c[0], 0, c[1]);
      // a soft round contact shadow under the feet (a touch toward the lens: the low sun is behind them)
      const blob = new THREE.Mesh(new THREE.PlaneGeometry(0.62 * s, 0.34 * s), blobMaterial(blobTex())); blob.rotation.x = -Math.PI / 2;
      blob.position.set(c[0], 0.004, c[1] + 0.06); blob.renderOrder = 0.5; blob.layers.set(NOINK); this.root.add(blob);
      this.root.add(g); this.ms.push({ g, head, i, s });
    });
  }
  update(_id: number, t: number, f: number, cam?: THREE.Camera) {
    let yaw = 0;
    if (cam) { cam.getWorldQuaternion(this.q); this.e.setFromQuaternion(this.q, "YXZ"); yaw = this.e.y; }
    const hush = crowdPuffsAt(t).hush, live = 1 - 0.85 * hush;
    for (const M of this.ms) {
      const c = CROWD[M.i], ph = M.i * 0.137;
      M.g.rotation.set(0, yaw, 0);
      // the chatter bob (a soft up-and-down, never a hop) + a slow head tilt toward the neighbour faced; THE HUSH: still + heads toward PAL
      M.g.position.y = 0.01 * live * Math.max(0, cycSin(f, 4, ph));
      const tilt = live * (0.05 * cycSin(f, 1, ph * 3) + 0.03 * cycSin(f, 2, ph)) * (c[5] < 0 ? 1 : -1) - 0.08 * hush;
      M.head.rotation.set(0, 0, tilt);
      M.head.position.set(0.012 * live * cycSin(f, 2, ph + 0.25), 1.25 + 0.006 * live * cycSin(f, 4, ph + 0.4), 0.004);
    }
  }
}
