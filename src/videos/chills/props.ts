// OWNER: agent b (interior / props + overlays). The PROPS of "Song Chills", pure functions of (id, t).
//   THE ROOFTOP (1, 5; all still = loop-safe): a striped deck chair (screen-left, low, in front of the parapet), a round terracotta drum side
//     table with a little potted succulent (screen-right), a round watering can + two small lavender pots at the parapet's foot. Nothing tall,
//     nothing between the lens and a face, nothing in the watermark corner / the hook band, clear of BEAN's zone + Brainy's spot on the coping.
//     (No bunting: it would sit in the hook band behind the letters.)
//   THE REWARD ROOM (2, 4): a gold trophy shelf (round cups + a star medal, no text) + a shelf of round sweet jars on the back wall (left),
//     two plush round poufs; shot 4: two clusters of round party balloons (no strings) high on the back wall beside the eye windows. Nothing
//     between the lens and Brainy, the screen, the machine, "BEFORE!" or the disco ball.
//   THE LAB (3): a wall chart (coloured bars, no words), a shelf of round-bottomed flasks with coloured water, a potted plant.
//   THE HELD PROPS (HELD_3D: drawn here as camera-facing painted cards AT cast's contract points, so they exist whatever the cast cards draw):
//     the BURGER + the MUSIC NOTE (shot 2, brainyAt.hold, cast_ch_chars foodAt; both GLOW gold, settled ON "food" 360: brainyAt.glow), the gold
//     star MEDAL on Brainy's chest (medalAt; scales in ON "reward" 193, worn in 4 + 5), the PARTY POPPER (shot 5, popperAt = its mouth; the paper
//     cap gone from "excited" 681), THE FOLLOW SIGN (shot 5, cast signAt = the board centre, the pole from his LEFT fist handAt(L) up to the
//     board; endAt.sign; the WHOLE sign + pole shrink uniformly about the grip on the POOF endAt.poof). The burger / note / medal / popper sit a
//     few cm IN FRONT of the character card along the camera ray (no shift on screen); the FOLLOW board + pole sit BEHIND it so his fist covers
//     the pole. Painters: body_chart paintBurger / paintNote / paintMedal / paintPopper / paintFollow (cast may draw the same in its cards and
//     the lead flips HELD_3D off).
//   OVERLAYS (ov_*.tsx): none needed (every label is in the world).
// Rules: nothing pops; the ONLY word here: "FOLLOW"; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, ROOF, BRAIN, LAB, Place, CH_PAL, FPS, V3, brainyAt, endAt, clamp01 } from "./story";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { Batch, cylY, sph, rod3, glassMesh } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, put, lathe, glowDot, clampT } from "./body_chkit";
import { burgerTex, noteTex, medalTex, popperTex, followTex, FOLLOW_PX, chartTex } from "./body_chart";
import { foodAt, medalAt, popperAt } from "./cast_ch_chars";
import { signAt, handAt } from "./cast";

export const HELD_3D = true;
const TAU = Math.PI * 2;
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const stripeTex = () => ctex("chp_stripe", 256, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff4dc" : "#e0405a"; g.fillRect(i * 32, 0, 32, 256); } });
/** a camera-facing painted card (NOINK, alpha-tested, unlit so it reads in every look) */
const heldCard = (w: number, h: number, map: THREE.Texture) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, toneMapped: false, color: new THREE.Color(0.96, 0.96, 0.96) }));
  m.layers.set(NOINK); m.frustumCulled = false; m.visible = false; m.renderOrder = 3; return m;
};
const V = (p: V3) => new THREE.Vector3(p[0], p[1], p[2]);

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { roof: new THREE.Group(), brain: new THREE.Group(), lab: new THREE.Group() };
  private balloons!: THREE.Group; private balloonSets: THREE.Group[] = [];
  private held = new THREE.Group();
  private burger!: THREE.Mesh; private note!: THREE.Mesh; private medal!: THREE.Mesh; private popper!: THREE.Mesh; private follow!: THREE.Mesh; private pole!: THREE.Mesh;
  private glowB!: THREE.Sprite; private glowN!: THREE.Sprite;
  constructor() {
    const r = this.groups.roof, b = this.groups.brain, l = this.groups.lab;
    this.root.add(r, b, l, this.held); r.position.set(...ROOF); b.position.set(...BRAIN); l.position.set(...LAB);
    this.buildRoof(r); this.buildRoom(b); this.buildLab(l); this.buildHeld();
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================================================== THE ROOFTOP
  private buildRoof(r: THREE.Group) {
    const B = new Batch(0.22);
    // THE DECK CHAIR (screen-left, low): a wooden A-frame + a striped canvas sling
    const ch = new THREE.Group(); ch.position.set(-1.5, 0, -0.3); ch.rotation.y = 0.45; r.add(ch);
    const CB = new Batch(0.22), wood = "#b8834e";
    for (const s of [-1, 1]) {
      CB.add(rod3([s * 0.27, 0.0, 0.34], [s * 0.27, 0.8, -0.3], 0.018, 8), wood, "paint");      // the long frame
      CB.add(rod3([s * 0.29, 0.0, -0.36], [s * 0.29, 0.46, 0.06], 0.017, 8), wood, "paint");    // the back legs
      CB.add(rod3([s * 0.27, 0.32, 0.3], [s * 0.29, 0.34, -0.06], 0.014, 8), wood, "paint");    // the arm rail
    }
    CB.add(rod3([-0.27, 0.8, -0.3], [0.27, 0.8, -0.3], 0.016, 8), wood, "paint");
    CB.add(rod3([-0.27, 0.05, 0.3], [0.27, 0.05, 0.3], 0.016, 8), wood, "paint");
    CB.build(ch);
    const sl = new THREE.PlaneGeometry(0.5, 1, 1, 12), sp = sl.getAttribute("position");
    for (let i = 0; i < sp.count; i++) { const u = sp.getY(i) + 0.5, y = 0.22 + 0.56 * u + 0.04 * Math.sin(u * Math.PI), z = 0.26 - 0.52 * u + 0.1 * Math.sin(u * Math.PI); sp.setY(i, y); sp.setZ(i, z); }
    sl.computeVertexNormals();
    ch.add(mk(sl, texMat(stripeTex(), 0.2, { side: THREE.DoubleSide }), true));
    // THE DRUM SIDE TABLE (screen-right) + a potted succulent
    B.add(lathe([[0.001, 0], [0.19, 0], [0.21, 0.04], [0.2, 0.22], [0.21, 0.42], [0.23, 0.45], [0.23, 0.48], [0.001, 0.48]], 32).translate(1.3, 0, -0.5), CH_PAL.planter, "paint");
    B.add(cylY(0.235, 0.02, 1.3, 0.49, -0.5, 32), "#e8c89a", "paint");
    B.add(lathe([[0.001, 0], [0.05, 0], [0.065, 0.08], [0.07, 0.09], [0.001, 0.09]], 20).translate(1.28, 0.5, -0.5), "#5a7ad8", "gloss");
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; B.add(sph(0.032, 1.28 + Math.cos(a) * 0.03, 0.61, -0.5 + Math.sin(a) * 0.03, 0.8, 1.3, 0.8, 10), CH_PAL.grass, "paint"); }
    // THE WATERING CAN (round, at the parapet's foot): a round body, a short fat spout, a loop handle on top
    const wx = -0.62, wz = -0.6;
    B.add(sph(0.13, wx, 0.12, wz, 1, 0.9, 1, 22), "#5aa8c8", "gloss");
    B.add(rod3([wx + 0.1, 0.13, wz], [wx + 0.21, 0.2, wz], 0.03, 10, 0.045), "#5aa8c8", "gloss");
    B.add(put(new THREE.TorusGeometry(0.07, 0.016, 8, 16, Math.PI), wx - 0.02, 0.22, wz), "#3a88a8", "gloss");
    // two small lavender pots at the parapet's foot
    for (const [x, z] of [[0.62, -0.63], [-1.55, -0.62]] as const) {
      B.add(lathe([[0.001, 0], [0.11, 0], [0.14, 0.2], [0.15, 0.22], [0.001, 0.22]], 22).translate(x, 0, z), CH_PAL.planter, "paint");
      for (let i = 0; i < 9; i++) { const a = hs(i, x) * TAU, d = 0.08 * hs(i, 3 + x); B.add(sph(0.03, x + Math.cos(a) * d, 0.3 + 0.08 * hs(i, 5), z + Math.sin(a) * d, 0.7, 1.8, 0.7, 8), CH_PAL.lavender, "paint"); B.add(sph(0.035, x + Math.cos(a) * d * 0.6, 0.24, z + Math.sin(a) * d * 0.6, 0.8, 1.2, 0.8, 8), CH_PAL.grass, "paint"); }
    }
    B.build(r);
  }

  // ======================================================== THE REWARD ROOM
  private buildRoom(b: THREE.Group) {
    const B = new Batch(0.24), wz = -1.92, gold = CH_PAL.roomTrim;
    // the trophy shelf + the sweets shelf (back wall, screen-left), gold brackets
    for (const [y, w] of [[0.92, 0.6], [0.56, 0.6]] as const) {
      B.add(put(rbox(w, 0.035, 0.16, 0.012), -1.3, y, wz + 0.08), gold, "brass");
      for (const s of [-1, 1]) B.add(put(rbox(0.025, 0.09, 0.12, 0.008), -1.3 + s * (w / 2 - 0.06), y - 0.06, wz + 0.06), gold, "brass");
    }
    // round trophies (a cup on a short foot, two loop handles) + a star medal on a little stand
    for (const [x, s] of [[-1.48, 1], [-1.3, 1.25], [-1.12, 0.9]] as const) {
      B.add(lathe([[0.001, 0], [0.05, 0], [0.05, 0.02], [0.018, 0.03], [0.016, 0.07], [0.03, 0.08], [0.06, 0.12], [0.07, 0.17], [0.065, 0.19], [0.001, 0.15]].map(([q, y]) => [q * s, y * s] as [number, number]), 28).translate(x, 0.94, wz + 0.08), "#ffd23a", "brass");
      for (const k of [-1, 1]) B.add(put(new THREE.TorusGeometry(0.03 * s, 0.008, 6, 14, Math.PI * 1.3), x + k * 0.07 * s, 0.94 + 0.14 * s, wz + 0.08, 0, 0, k > 0 ? -1.2 : Math.PI + 1.2 - Math.PI * 0.3), "#ffd23a", "brass");
    }
    // round sweet jars (glass) with round coloured sweets
    for (let j = 0; j < 3; j++) {
      const x = -1.5 + j * 0.2, y = 0.58;
      for (let i = 0; i < 9; i++) B.add(sph(0.022, x + (hs(i, j) - 0.5) * 0.08, y + 0.03 + 0.07 * hs(i, j + 4), wz + 0.08 + (hs(i, j + 7) - 0.5) * 0.06, 1, 1, 1, 8), [CH_PAL.confettiA, CH_PAL.confettiB, CH_PAL.confettiC, CH_PAL.confettiD][(i + j) % 4], "gloss");
      B.add(cylY(0.045, 0.025, x, y + 0.165, wz + 0.08, 16), gold, "brass");
    }
    // two plush round poufs
    for (const [x, z, c] of [[1.62, -1.3, "#2aa8a0"], [-1.85, -1.5, "#e8b23a"]] as const) {
      B.add(lathe([[0.001, 0], [0.2, 0], [0.24, 0.06], [0.25, 0.18], [0.22, 0.28], [0.12, 0.31], [0.001, 0.31]], 28).translate(x, 0, z), c, "paint");
      B.add(sph(0.025, x, 0.31, z, 1, 0.6, 1, 10), "#ffffff", "gloss");
    }
    B.build(b);
    for (let j = 0; j < 3; j++) { const jar = glassMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.15, 20).translate(-1.5 + j * 0.2, 0.58 + 0.075, wz + 0.08), "#e8f4ff", 0.2, 0.6); b.add(jar); }
    // shot 4: two clusters of round balloons high on the back wall (no strings), a gold bow each
    this.balloons = new THREE.Group(); this.balloons.visible = false; b.add(this.balloons);
    const cols = [CH_PAL.spotA, CH_PAL.spotB, CH_PAL.coin, CH_PAL.spotD, CH_PAL.confettiD];
    for (const [cx, cy] of [[-1.82, 1.82], [1.4, 1.92]] as const) {
      const g = new THREE.Group(); g.position.set(cx, cy, wz + 0.2); this.balloons.add(g); this.balloonSets.push(g);
      const BB = new Batch(0.35);
      for (let i = 0; i < 3; i++) {
        const a = -0.6 + i * 0.6, x = Math.sin(a) * 0.17, y = 0.12 + Math.cos(a) * 0.1 - (i === 1 ? -0.06 : 0);
        BB.add(sph(0.12, x, y, (i - 1) * 0.04, 1, 1.18, 1, 24), cols[(i + (cx > 0 ? 2 : 0)) % 5], "gloss");
        BB.add(sph(0.018, x * 0.78, y - 0.14, (i - 1) * 0.04, 1, 1, 1, 8), cols[(i + (cx > 0 ? 2 : 0)) % 5], "gloss");
      }
      BB.add(sph(0.035, 0, -0.06, 0.02, 1.6, 0.8, 0.8, 12), CH_PAL.coin, "brass");
      BB.build(g);
    }
  }

  // ======================================================== THE LAB
  private buildLab(l: THREE.Group) {
    const B = new Batch(0.22), wz = -2.38;
    // the wall chart (a white board, coloured bars) + a little shelf of flasks
    const chart = mk(new THREE.PlaneGeometry(0.46, 0.58), texMat(chartTex(), 0.3), false); chart.position.set(-0.3, 1.95, wz + 0.03); l.add(chart);
    B.add(put(rbox(0.5, 0.62, 0.02, 0.008), -0.3, 1.95, wz + 0.01), "#2a8a80", "paint");
    B.add(put(rbox(0.62, 0.03, 0.15, 0.01), 0.5, 1.48, wz + 0.08), "#f4f6f4", "gloss");
    for (const s of [-1, 1]) B.add(put(rbox(0.02, 0.08, 0.12, 0.006), 0.5 + s * 0.24, 1.43, wz + 0.07), "#c8d4d0", "gloss");
    const water = [CH_PAL.spotA, CH_PAL.graph, CH_PAL.coin];
    for (let i = 0; i < 3; i++) {
      const x = 0.32 + i * 0.18, R = 0.055 + 0.01 * (i % 2);
      B.add(sph(R * 0.82, x, 1.5 + R, wz + 0.08, 1, 0.75, 1, 16), water[i], "gloss");               // the coloured water (lower half)
      l.add(glassMesh(sph(R, x, 1.5 + R, wz + 0.08, 1, 1, 1, 20), "#e8f8ff", 0.18, 0.6));            // the round flask
      l.add(glassMesh(cylY(0.018, 0.08, x, 1.5 + R * 2 + 0.03, wz + 0.08, 12), "#e8f8ff", 0.18, 0.6));  // its neck
    }
    // a potted plant (round leaves) in the back-right corner
    B.add(lathe([[0.001, 0], [0.15, 0], [0.19, 0.34], [0.2, 0.36], [0.001, 0.36]], 24).translate(2.05, 0, -2.0), "#f4f6f4", "gloss");
    for (let i = 0; i < 12; i++) { const a = hs(i, 9) * TAU, d = 0.05 + 0.16 * hs(i, 10); B.add(sph(0.08, 2.05 + Math.cos(a) * d, 0.5 + 0.35 * hs(i, 11), -2.0 + Math.sin(a) * d, 1, 0.55, 1, 12), i % 2 ? CH_PAL.grass : "#5a9a3a", "paint"); }
    B.build(l);
  }

  // ======================================================== THE HELD PROPS (camera-facing cards at the cast contracts)
  private buildHeld() {
    const h = this.held;
    this.burger = heldCard(0.27, 0.27, burgerTex(false)); this.note = heldCard(0.3, 0.3, noteTex(false));
    this.medal = heldCard(0.13, 0.26, medalTex()); this.popper = heldCard(0.14, 0.28, popperTex(false));
    this.follow = heldCard(0.62, (0.62 * FOLLOW_PX.h) / FOLLOW_PX.w, followTex());
    this.pole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 10).translate(0, 0.5, 0), colMat("#f4ecd8", { shininess: 30 }, 0.3));
    this.pole.frustumCulled = false; this.pole.visible = false; this.pole.castShadow = true;
    this.glowB = glowDot("burger", "rgba(255,230,150,0.9)", "rgba(255,190,60,0.35)"); this.glowN = glowDot("note", "rgba(255,230,150,0.9)", "rgba(255,190,60,0.35)");
    for (const s of [this.glowB, this.glowN]) { s.visible = false; s.renderOrder = 2; }
    h.add(this.burger, this.note, this.medal, this.popper, this.follow, this.pole, this.glowB, this.glowN);
  }

  private updateHeld(id: number, t: number, cam: THREE.PerspectiveCamera) {
    const f = t * FPS, cp = cam.position, up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    /** a point slid along its camera ray by d metres (+ = away from the lens): no shift on screen */
    const ray = (P: THREE.Vector3, d: number) => P.clone().add(P.clone().sub(cp).normalize().multiplyScalar(d));
    const show = (m: THREE.Mesh, P: THREE.Vector3 | null, k: number, dy = 0, d = -0.05) => {
      m.visible = !!P && k > 0.01;
      if (!m.visible || !P) return;
      m.quaternion.copy(cam.quaternion); m.scale.setScalar(Math.max(0.01, k));
      m.position.copy(ray(P.clone().addScaledVector(up, dy * k * (m.geometry as THREE.PlaneGeometry).parameters.height), d));
    };
    const Br = brainyAt(id, t), gone = Br.gone;
    // the burger + the note (shot 2, held)
    const hold = id === 2 ? clamp01(Br.hold) : 0, glow = clamp01(Br.glow);
    if (hold > 0.01) {
      const F = foodAt(id, t), lit = glow > 0.5, mb = this.burger.material as THREE.MeshBasicMaterial, mn = this.note.material as THREE.MeshBasicMaterial;
      if (mb.map !== burgerTex(lit)) { mb.map = burgerTex(lit); mb.needsUpdate = true; }
      if (mn.map !== noteTex(lit)) { mn.map = noteTex(lit); mn.needsUpdate = true; }
      mb.color.setScalar(0.96 + 0.2 * glow); mn.color.setScalar(0.96 + 0.2 * glow);
      show(this.burger, V(F.burger), hold); show(this.note, V(F.note), hold);
      for (const [s, P] of [[this.glowB, F.burger], [this.glowN, F.note]] as const) {
        s.visible = glow > 0.02; if (!s.visible) continue;
        s.position.copy(ray(V(P), 0.02)); s.scale.setScalar(0.42 * (0.8 + 0.2 * glow)); (s.material as THREE.SpriteMaterial).color.setScalar(0.9 * glow * (0.9 + 0.1 * Math.sin(f / 4)));
      }
    } else { this.burger.visible = this.note.visible = this.glowB.visible = this.glowN.visible = false; }
    // the medal (pinned ON "reward" 193; worn in 4 + 5)
    const mk2 = (id === 2 || id === 4 || id === 5) && gone < 0.999 ? Math.max(0, Br.medal) : 0;
    show(this.medal, mk2 > 0.01 ? V(medalAt(id, t)) : null, mk2, 0.242, -0.035);
    // the party popper (shot 5: up to the dance's end; the paper cap gone from the pop)
    const pk = id === 5 && gone < 0.999 ? clamp01((742 - f) / 6) : 0, popped = f >= 681;
    const mp = this.popper.material as THREE.MeshBasicMaterial;
    if (mp.map !== popperTex(popped)) { mp.map = popperTex(popped); mp.needsUpdate = true; }
    show(this.popper, pk > 0.01 ? V(popperAt(id, t)) : null, 0.72 * pk, -0.383, -0.04);   // (cam pass) 0.72: Brainy is 0.55 scale on the roof
    // THE FOLLOW SIGN (shot 5): the board at signAt, the pole from his LEFT fist up to it; the POOF shrinks it all about the grip
    const E = endAt(id, t), S = id === 5 ? signAt(id, t) : null, k = id === 5 ? Math.max(0, E.sign) * (1 - clamp01(E.poof)) : 0;
    if (S && k > 0.01) {
      const Gp = V(handAt(id, t, "L")), Bp = V(S), gb = Bp.clone().sub(Gp);
      const bc = Gp.clone().addScaledVector(gb, k);
      this.follow.visible = true; this.follow.quaternion.copy(cam.quaternion); this.follow.scale.setScalar(k); this.follow.position.copy(ray(bc, 0.04));
      const fh = (this.follow.geometry as THREE.PlaneGeometry).parameters.height;
      const a = ray(Gp.clone().addScaledVector(gb.clone().normalize(), -0.07 * k), 0.05), b2 = ray(bc.clone().addScaledVector(up, -0.3 * fh * k), 0.05), d = b2.clone().sub(a);
      this.pole.visible = d.length() > 0.01; this.pole.position.copy(a); this.pole.scale.set(Math.max(0.05, k), d.length(), Math.max(0.05, k));
      this.pole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    } else { this.follow.visible = this.pole.visible = false; }
  }

  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    this.balloons.visible = id === 4;
    if (id === 4) this.balloonSets.forEach((g, i) => { g.rotation.z = 0.04 * Math.sin(f / 23 + i * 2); g.position.y = (i ? 1.92 : 1.82) + 0.012 * Math.sin(f / 17 + i); });
    this.held.visible = HELD_3D;
    if (HELD_3D) this.updateHeld(id, t, cam);
  }
}
