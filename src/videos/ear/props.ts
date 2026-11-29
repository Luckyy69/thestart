// OWNER: props/fx agent. 3D props that MOVE or carry text: (shot 2) the "YOU ARE HERE" head MAP on the ear-room back wall
// (a mall-directory board: ONE canvas, redrawn when the traced step changes, 30 steps) whose dotted route traces ear ->
// THROAT, the cabin ALTIMETER (black dial, a white needle spinning 8 turns, a rolling "FT" counter redrawn per 10 ft
// step, brass bezel, glass glint) that winds up on the climb, the porthole SIGN over the tunnel mouth (an OPEN / CLOSED
// board on an axle sticking out of the wall: it flips about its horizontal axis with a damped swing, both sides read
// upright); (shot 4) the SPIRIT LEVEL hanging on two cords under the front of the drum hoop (its green bubble drifts to
// the centre marks, a "BALANCED" plate springs out under it); (shot 5) the carved DATE STONE "MDCCIV" with laurels above
// the oculus + the paper NOTE "= 1704" that flutters down and gets pinned under it, the open BOOK (a big folio, flat on
// the reading stand: leather cover, page block, two curved pages) + the green SPLAT decal on its right page (the portal
// 2 face, centred EXACTLY on SPLAT_AT, conforming to the page; spreads in with a squash + jiggle); (shot 6) BEAN's
// armrest TRAY + the clear PUDDING cup (bright green pistachio pudding, swirl top = the splat's twin, foil lid peeled
// back) sliding on puddingAt, the drinks TROLLEY in the aisle (with a basket of more green puddings: gag).
// fx.ts holds the effect CARDS. Everything is a pure function of (id, t); canvases redraw only when their content changes.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { SHOTS, PLANE, EAR, BOLOGNA, V3, SPLAT_L, PUDDING_L, FPS, BEAT, W, smooth, earAt, balAt, bolAt, endAt } from "./story";
import { STAND_AT } from "./sets";
import { DRUM_AT, DRUM_R } from "./ear";
import * as X from "./props_tex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const T = (f: number) => f / FPS;
// ---------------- CONTRACTS (world metres) ----------------
/** ear room: the YOU ARE HERE map (face centre, w x h, facing +z on the back wall); mapRoute 0..1 = how far the dotted
 *  route has traced from the EAR ("YOU ARE HERE" dot) down to the THROAT */
export const MAP_AT: V3 = at(EAR, -1.05, 1.35, -1.76);
export const MAP_SIZE: [number, number] = [0.75, 1.0];
export const mapRoute = (id: number, t: number) => earAt(id, t).map;
/** ear room: the altimeter (face centre, radius, facing +z on the back wall); altFeet = the counter (0 -> 8000 ft,
 *  rounded to 10s), altNeedle = needle angle (rad, 0 = up, clockwise positive: 1000 ft per turn x 8 turns) */
export const ALT_AT: V3 = at(EAR, 0.05, 1.72, -1.76);
export const ALT_R = 0.26;
export const altFeet = (id: number, t: number) => Math.round((8000 * earAt(id, t).alt) / 10) * 10;
export const altNeedle = (id: number, t: number) => (earAt(id, t).alt * 8) * Math.PI * 2;
/** ear room: the porthole sign over the tunnel mouth (board centre = its flip axle, w x h, facing +z; the axle sits
 *  0.12 m off the back wall so the board clears it mid-flip); signFlip 0 = "OPEN" side, 1 = "CLOSED" (flips about its
 *  horizontal axis on earAt.shut; shot 2 opens it again on earAt.open) */
export const SIGN_AT: V3 = at(EAR, 1.05, 1.24, -1.66);
export const SIGN_SIZE: [number, number] = [0.52, 0.17];
export const signFlip = (id: number, t: number) => { const e = earAt(id, t); return id === 2 ? Math.max(0, e.shut - e.open) : 0; };
/** ear room (shot 4): the spirit level hanging on two cords under the front of the drum hoop, right of centre (centre,
 *  length 0.5, facing +z); levelBubble = the bubble's offset (-1 .. +1 of half the vial; 0 = centred = BALANCED) */
export const LEVEL_AT: V3 = at(EAR, 0.68, 2.18, 0.505); // (qa1) moved right along the hoop (was x 0.42, z 0.66): the portal-1 push (698-714) carried the level + its BALANCED plate under the top-left watermark
export const levelBubble = (id: number, t: number) => {
  if (id !== 4) return 0.75;
  const k = 1 - balAt(id, t).level;
  return 0.75 * k + 0.12 * k * Math.sin(t * 7);
};
/** Bologna: the date stone (face centre, w x h, facing +z, above the oculus) + the paper note under its right end
 *  (centre when pinned; noteAt = its centre as it flutters down on bolAt.date) */
export const DATE_AT: V3 = at(BOLOGNA, 0, 2.95, -2.93);
export const DATE_SIZE: [number, number] = [1.1, 0.3];
export const NOTE_AT: V3 = at(BOLOGNA, 0.62, 2.66, -2.905);
export const NOTE_SIZE: [number, number] = [0.34, 0.18];
export const noteAt = (id: number, t: number): V3 => {
  const d = bolAt(id, t).date;
  return [NOTE_AT[0] + 0.06 * Math.sin(d * 9) * (1 - d), NOTE_AT[1] + 0.55 * (1 - d) * (1 - d), NOTE_AT[2]];
};
/** Bologna: the open BOOK lying FLAT on the reading stand (BOOK_AT = the gutter's centre at ~page height; a 0.54 x
 *  0.36 folio, pages face up), the SPLAT decal centre on its right page (== BOLOGNA + story SPLAT_L exactly: the portal
 *  2 face) + radius; splatK 0..1 = the decal spreading in (squash, never a pop) */
export const SPLAT_AT: V3 = at(BOLOGNA, ...SPLAT_L);
export const SPLAT_R = 0.1;
const PAGE_W = 0.27, PAGE_D = 0.36, PAGE_TOP = SPLAT_AT[1] - 0.004;
export const BOOK_AT: V3 = [SPLAT_AT[0] - 0.15, STAND_AT[1] + 0.03, SPLAT_AT[2]];
export const splatK = (id: number, t: number) => bolAt(id, t).splat;
/** cabin (shot 6): the armrest TRAY (top centre, w x d), the green PUDDING cup (pudding top centre == PLANE + story
 *  PUDDING_L exactly at rest: the portal 2 landing) + radius; puddingAt = the cup's top centre as BEAN slides it away
 *  (endAt.slide). The trolley in the aisle behind the attendant. */
export const TRAY_AT: V3 = at(PLANE, -1.0, 0.66, 0.42);
export const TRAY_SIZE: [number, number] = [0.44, 0.3];
export const PUDDING_AT: V3 = at(PLANE, ...PUDDING_L);
export const PUDDING_R = 0.05;
export const puddingAt = (id: number, t: number): V3 => { const s = endAt(id, t).slide; return [PUDDING_AT[0] + 0.14 * s, PUDDING_AT[1], PUDDING_AT[2] + 0.02 * s]; };
export const TROLLEY_AT: V3 = at(PLANE, 0.0, 0, -1.1);

// ---------------- helpers ----------------
const lam = (c: string, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ color: c, ...o }));
const pho = (c: string, sh = 60, spec = "#ffffff", o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: c, specular: spec, shininess: sh, ...o }));
const tex = (t: THREE.Texture, o: THREE.MeshLambertMaterialParameters = {}) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return twoTone(new THREE.MeshLambertMaterial({ map: t, ...o })); };
const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const beam = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material) => {
  const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), m, false);
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o;
};
const glint = (r: number, op = 0.5) => {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ map: X.streakTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op }));
  m.layers.set(NOINK); m.frustumCulled = false; return m;
};
/** page height at a world x (both pages: a soft dip into the gutter, a slight curl at the outer edge) */
const pageY = (x: number) => {
  const u = Math.min(1, Math.abs(x - BOOK_AT[0]) / PAGE_W), dip = Math.max(0, 1 - u / 0.18);
  return PAGE_TOP - 0.016 * dip * dip - 0.004 * Math.pow(u, 8);
};
/** a flat-lying plane (w x d) centred at the origin, its vertices dropped onto pageY (x0 = its world centre x) */
const pageGeo = (w: number, d: number, nx: number, x0: number, y0: number) => {
  const g = new THREE.PlaneGeometry(w, d, nx, 1); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setY(i, pageY(x0 + p.getX(i)) - y0);
  g.computeVertexNormals(); return g;
};
/** underdamped spring 0 -> 1 (s seconds since the trigger) */
const spring = (s: number, w = 15, d = 7) => (s <= 0 ? 0 : 1 - Math.exp(-d * s) * Math.cos(w * s));

export class Props {
  root = new THREE.Group();
  private ear = new THREE.Group(); private bol = new THREE.Group(); private cab = new THREE.Group();
  private map: { cv: HTMLCanvasElement; t: THREE.CanvasTexture; g: CanvasRenderingContext2D }; private mapStep = -1;
  private ctr: { cv: HTMLCanvasElement; t: THREE.CanvasTexture; g: CanvasRenderingContext2D }; private ctrFeet = -1;
  private needle = new THREE.Group(); private signPivot = new THREE.Group(); private signBoard = new THREE.Group();
  private level = new THREE.Group(); private levelBody = new THREE.Group(); private bubble: THREE.Mesh; private balanced: THREE.Mesh;
  private note = new THREE.Group(); private pin = new THREE.Group(); private splat: THREE.Mesh;
  private dateMat: THREE.MeshLambertMaterial | null = null;
  private shot6 = new THREE.Group(); private cup = new THREE.Group();

  constructor() {
    this.root.add(this.ear, this.bol, this.cab);
    const brass = pho("#d8a848", 70, "#fff0c0"), E = this.ear;
    // ================= the YOU ARE HERE map (shots 2 + 4) =================
    {
      const [w, h] = MAP_SIZE, G = new THREE.Group(), wallZ = -1.78 - MAP_AT[2];
      this.map = X.canvasTex(X.MAP_W, X.MAP_H);
      const back = mesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, -wallZ - 0.004), lam("#1f6a6a")); back.position.z = wallZ / 2 - 0.002; G.add(back);
      const face = mesh(new THREE.PlaneGeometry(w, h), tex(this.map.t), false); face.position.z = 0.002; G.add(face);
      const fr = lam("#174a4a");
      for (const [fx, fy, fw, fh] of [[0, h / 2 + 0.025, w + 0.1, 0.05], [0, -h / 2 - 0.025, w + 0.1, 0.05], [w / 2 + 0.025, 0, 0.05, h], [-w / 2 - 0.025, 0, 0.05, h]]) {
        const b = mesh(new THREE.BoxGeometry(fw, fh, 0.03), fr); b.position.set(fx, fy, 0.0); G.add(b);
      }
      G.position.set(...MAP_AT); E.add(G);
    }
    // ================= the ALTIMETER (shots 2 + 4) =================
    {
      const G = new THREE.Group(), r = ALT_R, wallZ = -1.78 - ALT_AT[2];
      const plate = mesh(new THREE.BoxGeometry(2 * r + 0.14, 2 * r + 0.14, 0.012), pho("#3a2a20", 30)); plate.position.z = wallZ + 0.006; G.add(plate);
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const s = mesh(new THREE.SphereGeometry(0.014, 10, 8), brass, false); s.scale.z = 0.5; s.position.set(sx * (r + 0.045), sy * (r + 0.045), wallZ + 0.013); G.add(s); }
      const caseM = mesh(new THREE.CylinderGeometry(r + 0.03, r + 0.035, -wallZ - 0.002, 40), pho("#1a1a22", 50)); caseM.rotation.x = Math.PI / 2; caseM.position.z = wallZ / 2 - 0.001; G.add(caseM);
      const face = mesh(new THREE.CircleGeometry(r, 64), tex(X.altFaceTex()), false); face.position.z = 0.0005; G.add(face);
      const bez = mesh(new THREE.TorusGeometry(r + 0.015, 0.022, 10, 48), brass); bez.position.z = 0.004; G.add(bez);
      // the counter (ONE canvas)
      this.ctr = X.canvasTex(512, 140);
      const W2 = X.ALT_WIN, cw = W2.w * r * 0.96, ch = W2.h * r * 0.9;
      const counter = mesh(new THREE.PlaneGeometry(cw, ch), new THREE.MeshBasicMaterial({ map: this.ctr.t }), false); counter.position.set(W2.x * r, -W2.y * r, 0.003); G.add(counter);
      // the needle: a long white lance + a short red counterweight tail, a brass hub
      const nm = pho("#f8f4e8", 40);
      const lance = mesh(new THREE.ConeGeometry(0.016, r * 0.86, 4), nm, false); lance.position.set(0, r * 0.43, 0); lance.scale.z = 0.3; this.needle.add(lance);
      const tail = mesh(new THREE.BoxGeometry(0.028, 0.07, 0.006), pho("#e8243a", 40), false); tail.position.set(0, -0.045, 0); this.needle.add(tail);
      this.needle.position.z = 0.009; G.add(this.needle);
      const hub = mesh(new THREE.SphereGeometry(0.022, 14, 10), brass, false); hub.position.z = 0.012; hub.scale.z = 0.5; G.add(hub);
      const gl = glint(r, 0.4); gl.position.z = 0.02; G.add(gl);
      G.position.set(...ALT_AT); E.add(G);
    }
    // ================= the OPEN / CLOSED flip board on its axle (shots 2 + 4) =================
    {
      const [w, h] = SIGN_SIZE, B = this.signBoard, th = 0.02;
      const core = mesh(new THREE.BoxGeometry(w, h, th), lam("#a8743e")); B.add(core);
      const front = mesh(new THREE.PlaneGeometry(w * 0.98, h * 0.96), tex(X.signTex(false)), false); front.position.z = th / 2 + 0.001; B.add(front);
      // the back face: rotated about X (not Y), so after the board's half turn about X it reads upright, unmirrored
      const back = mesh(new THREE.PlaneGeometry(w * 0.98, h * 0.96), tex(X.signTex(true)), false); back.rotation.x = Math.PI; back.position.z = -th / 2 - 0.001; B.add(back);
      // the axle + two brass arms back to the wall
      const ax = mesh(new THREE.CylinderGeometry(0.008, 0.008, w + 0.1, 8), brass, false); ax.rotation.z = Math.PI / 2; this.signPivot.add(ax);
      const wallZ = -1.78 - SIGN_AT[2];
      for (const sd of [-1, 1]) {
        this.signPivot.add(beam(new THREE.Vector3(sd * (w / 2 + 0.045), 0, 0), new THREE.Vector3(sd * (w / 2 + 0.045), 0, wallZ), 0.011, brass));
        const k = mesh(new THREE.SphereGeometry(0.016, 10, 8), brass, false); k.position.set(sd * (w / 2 + 0.045), 0, 0); this.signPivot.add(k);
        const foot = mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.01, 14), brass, false); foot.rotation.x = Math.PI / 2; foot.position.set(sd * (w / 2 + 0.045), 0, wallZ + 0.005); this.signPivot.add(foot);
      }
      this.signPivot.add(B); this.signPivot.position.set(...SIGN_AT); E.add(this.signPivot);
    }
    // ================= the SPIRIT LEVEL (shot 4): hangs on two cords from the front of the drum hoop =================
    {
      const L = this.level, Bd = this.levelBody, len = 0.5, hh = 0.07, dd = 0.05;
      const yel = lam("#e8b41a");
      const body = mesh(new THREE.BoxGeometry(len, hh, dd), [yel, yel, lam("#ffd84a"), lam("#c8960a"), tex(X.levelTex()), yel]); Bd.add(body);
      // the vial (clear, NOINK) + the green bubble inside, in front of the face window
      const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.24, 16), new THREE.MeshBasicMaterial({ color: "#eaffd0", transparent: true, opacity: 0.3, depthWrite: false }));
      vial.rotation.z = Math.PI / 2; vial.position.z = dd / 2 + 0.012; vial.layers.set(NOINK); vial.frustumCulled = false; vial.renderOrder = 3; Bd.add(vial);
      this.bubble = mesh(new THREE.SphereGeometry(0.016, 16, 10), pho("#5aff7a", 90, "#ffffff", { emissive: "#1a6a20" }), false); this.bubble.scale.set(1.6, 0.8, 0.8); this.bubble.position.z = dd / 2 + 0.012; Bd.add(this.bubble);
      for (const sd of [-1, 1]) { const cap = mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.012, 14), brass, false); cap.rotation.z = Math.PI / 2; cap.position.set(sd * 0.126, 0, dd / 2 + 0.012); Bd.add(cap); }
      // the BALANCED plate (springs out under the level once centred)
      const pg = new THREE.PlaneGeometry(0.26, 0.065); pg.translate(0, -0.0325, 0);
      this.balanced = mesh(pg, new THREE.MeshBasicMaterial({ map: X.balancedTex(), alphaTest: 0.5 }), false);
      this.balanced.position.set(0, -hh / 2 - 0.006, dd / 2 + 0.004); Bd.add(this.balanced);
      L.add(Bd);
      // the cords up to the hoop's underside
      const hoopZ = (x: number) => DRUM_AT[2] + Math.sqrt(Math.max(0, (DRUM_R + 0.03) ** 2 - (x - DRUM_AT[0]) ** 2));
      for (const sd of [-1, 1]) {
        const x = LEVEL_AT[0] + sd * 0.2, top = new THREE.Vector3(sd * 0.2, DRUM_AT[1] - 0.05 - LEVEL_AT[1], hoopZ(x) - LEVEL_AT[2]);
        L.add(beam(new THREE.Vector3(sd * 0.2, hh / 2, 0), top, 0.005, lam("#e8d8b0")));
        const hook = mesh(new THREE.TorusGeometry(0.014, 0.004, 6, 12), brass, false); hook.position.copy(top); L.add(hook);
      }
      L.position.set(...LEVEL_AT); E.add(L);
    }
    // ================= Bologna: DATE STONE + NOTE =================
    {
      const G = new THREE.Group(), [w, h] = DATE_SIZE, wallZ = -2.95 - DATE_AT[2];
      const slab = mesh(new THREE.BoxGeometry(w + 0.06, h + 0.06, -wallZ), lam("#bfb093")); slab.position.z = wallZ / 2 - 0.001; G.add(slab);
      const dt = X.dateTex(); dt.wrapS = dt.wrapT = THREE.ClampToEdgeWrapping; // (qa2) a little self-light: the carving read navy-on-navy in the dusk shade
      const face = mesh(new THREE.PlaneGeometry(w, h), (this.dateMat = twoTone(new THREE.MeshLambertMaterial({ map: dt, emissive: "#ffffff", emissiveMap: dt, emissiveIntensity: 0 }))), false); face.position.z = 0.0005; G.add(face);
      const corn = mesh(new THREE.BoxGeometry(w + 0.16, 0.05, -wallZ + 0.03), lam("#a89878")); corn.position.set(0, h / 2 + 0.055, wallZ / 2 + 0.014); G.add(corn);
      const sill = mesh(new THREE.BoxGeometry(w + 0.12, 0.035, -wallZ + 0.02), lam("#a89878")); sill.position.set(0, -h / 2 - 0.045, wallZ / 2 + 0.009); G.add(sill);
      G.position.set(...DATE_AT); this.bol.add(G);
      // the note: a paper scrap + a red pushpin (pressed in once it lands)
      const [nw, nh] = NOTE_SIZE, N = this.note;
      const nt = X.noteTex(); nt.wrapS = nt.wrapT = THREE.ClampToEdgeWrapping;
      const paper = mesh(new THREE.PlaneGeometry(nw, nh), lam("#ffffff", { map: nt, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: nt, emissiveIntensity: 0.4 }), false); N.add(paper);
      const head = mesh(new THREE.SphereGeometry(0.018, 12, 10), pho("#e8243a", 80), false); head.position.z = 0.02; this.pin.add(head);
      const neck = mesh(new THREE.CylinderGeometry(0.006, 0.01, 0.02, 8), pho("#e8243a", 80), false); neck.rotation.x = Math.PI / 2; neck.position.z = 0.008; this.pin.add(neck);
      this.pin.position.set(0, nh / 2 - 0.03, 0); N.add(this.pin);
      this.bol.add(N);
    }
    // ================= Bologna: the open BOOK + the SPLAT decal =================
    {
      const G = new THREE.Group(), y0 = BOOK_AT[1];
      const coverTop = STAND_AT[1] + 0.006, blockTop = PAGE_TOP - 0.004;
      const leather = pho("#6a2a1a", 30, "#ffccaa");
      const cover = mesh(new THREE.BoxGeometry(2 * PAGE_W + 0.03, 0.006, PAGE_D + 0.03), leather); cover.position.set(0, coverTop - 0.003 - y0, 0); G.add(cover);
      const edge = lam("#f2e2be");
      for (const sd of [-1, 1]) {
        const bw = PAGE_W * 0.86, block = mesh(new THREE.BoxGeometry(bw, blockTop - coverTop, PAGE_D - 0.006), edge); block.position.set(sd * (PAGE_W - bw / 2), (blockTop + coverTop) / 2 - y0, 0); G.add(block);
        const x0 = BOOK_AT[0] + sd * PAGE_W / 2;
        const page = mesh(pageGeo(PAGE_W, PAGE_D, 32, x0, y0), tex(X.pageTex(sd < 0)), false); page.position.set(sd * PAGE_W / 2, 0, 0); G.add(page);
      }
      // a red ribbon marker hanging off the front edge
      const rib = mesh(new THREE.PlaneGeometry(0.014, 0.1), lam("#d8202a", { side: THREE.DoubleSide }), false); rib.rotation.x = -1.25; rib.position.set(0.006, pageY(BOOK_AT[0]) - y0 - 0.02, PAGE_D / 2 + 0.03); G.add(rib);
      G.position.set(...BOOK_AT); this.bol.add(G);
      // the SPLAT decal: centre vertex EXACTLY at SPLAT_AT, conforming to the page 4 mm above it
      const S = SPLAT_R * 2 * X.SPLAT_TEX_K, sg = new THREE.PlaneGeometry(S, S, 24, 24); sg.rotateX(-Math.PI / 2);
      const p = sg.attributes.position as THREE.BufferAttribute, yc = pageY(SPLAT_AT[0]);
      for (let i = 0; i < p.count; i++) p.setY(i, pageY(SPLAT_AT[0] + p.getX(i)) - yc);
      sg.computeVertexNormals();
      const st = X.splatTex(); st.wrapS = st.wrapT = THREE.ClampToEdgeWrapping;
      this.splat = mesh(sg, twoTone(new THREE.MeshLambertMaterial({ map: st, alphaTest: 0.5, emissive: "#ffffff", emissiveMap: st, emissiveIntensity: 0.35 })), false);
      this.splat.position.set(...SPLAT_AT); this.splat.renderOrder = 1; this.bol.add(this.splat);
    }
    // ================= cabin (shot 6): TRAY + PUDDING + TROLLEY =================
    {
      const C = this.shot6, [tw, td] = TRAY_SIZE;
      const plastic = lam("#b8bcc8"), metal = pho("#8a8e9a", 60);
      const top = mesh(new THREE.BoxGeometry(tw, 0.022, td), [plastic, plastic, tex(X.trayTex()), plastic, plastic, plastic]); top.position.set(TRAY_AT[0], TRAY_AT[1] - 0.011, TRAY_AT[2]); C.add(top);
      const post = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.16, 8), metal); post.position.set(TRAY_AT[0] + tw / 2 - 0.03, TRAY_AT[1] - 0.1, TRAY_AT[2] - td / 2 + 0.04); C.add(post);
      const arm = mesh(new THREE.BoxGeometry(0.03, 0.018, td * 0.8), metal); arm.position.set(TRAY_AT[0] + tw / 2 - 0.03, TRAY_AT[1] - 0.031, TRAY_AT[2] - 0.02); C.add(arm);
      // the PUDDING cup (local: the pudding top centre at the origin)
      const U = this.cup, R = PUDDING_R, base = TRAY_AT[1] - PUDDING_AT[1];
      const body = mesh(new THREE.CylinderGeometry(R, R * 0.84, -base - 0.002, 32), lam("#5ac838")); body.position.y = base / 2 - 0.001; U.add(body);
      const pt = X.puddingTex(); pt.wrapS = pt.wrapT = THREE.ClampToEdgeWrapping;
      const topM = mesh(new THREE.CircleGeometry(R, 48), twoTone(new THREE.MeshLambertMaterial({ map: pt, emissive: "#ffffff", emissiveMap: pt, emissiveIntensity: 0.25 })), false);
      topM.rotation.x = -Math.PI / 2; U.add(topM);
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.006, R * 0.84 + 0.004, -base + 0.014, 32, 1, true), new THREE.MeshBasicMaterial({ color: "#e8f6ff", transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
      glass.position.y = base / 2 + 0.007; glass.layers.set(NOINK); glass.renderOrder = 3; glass.frustumCulled = false; U.add(glass);
      const rim = mesh(new THREE.TorusGeometry(R + 0.006, 0.0025, 6, 40), pho("#f4f8ff", 90), false); rim.rotation.x = Math.PI / 2; rim.position.y = 0.014; U.add(rim);
      // the foil lid, peeled back at the far rim (toward BEAN) and curling up
      const lid = new THREE.Group(), lg = new THREE.CircleGeometry(R + 0.004, 32); lg.rotateX(-Math.PI / 2); lg.translate(0, 0, -(R + 0.004));
      const ft = X.foilTex(); ft.wrapS = ft.wrapT = THREE.ClampToEdgeWrapping;
      lid.add(mesh(lg, pho("#dfe4ec", 90, "#ffffff", { map: ft, side: THREE.DoubleSide }), false));
      lid.position.set(0, 0.015, -(R + 0.004)); lid.rotation.x = -1.95; U.add(lid);
      C.add(U);
      // the TROLLEY: aluminium box, front texture, a red push bar, wheels, a coffee pot, cups + a basket of green puddings
      const Tg = new THREE.Group(), al = pho("#d4d8e2", 70), th = 0.95, tw2 = 0.3, td2 = 0.72;
      const box = mesh(new THREE.BoxGeometry(tw2, th, td2), [al, al, pho("#e8ecf2", 70), al, tex(X.trolleyTex()), al]); box.position.set(0, th / 2 + 0.06, 0); Tg.add(box);
      const bar = mesh(new THREE.CylinderGeometry(0.016, 0.016, tw2, 10), pho("#e8243a", 60)); bar.rotation.z = Math.PI / 2; bar.position.set(0, th - 0.05, td2 / 2 + 0.04); Tg.add(bar);
      for (const sd of [-1, 1]) { const b2 = mesh(new THREE.BoxGeometry(0.02, 0.02, 0.06), al, false); b2.position.set(sd * (tw2 / 2 - 0.02), th - 0.05, td2 / 2 + 0.015); Tg.add(b2); }
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const wh = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.025, 12), lam("#2a2a32")); wh.rotation.z = Math.PI / 2; wh.position.set(sx * 0.1, 0.03, sz * 0.28); Tg.add(wh); }
      const topY = th + 0.06;
      const pot = mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.16, 16), pho("#c8ccd8", 90)); pot.position.set(-0.06, topY + 0.08, -0.2); Tg.add(pot);
      const lidP = mesh(new THREE.ConeGeometry(0.058, 0.05, 16), pho("#2a2a32", 60)); lidP.position.set(-0.06, topY + 0.185, -0.2); Tg.add(lidP);
      for (let i = 0; i < 4; i++) { const c2 = mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.06, 12), lam("#fbfbf6")); c2.position.set(0.07, topY + 0.03 + i * 0.022, -0.2); Tg.add(c2); }
      const bask = mesh(new THREE.BoxGeometry(0.24, 0.06, 0.24), lam("#b88a4a")); bask.position.set(0, topY + 0.03, 0.12); Tg.add(bask);
      const pm = lam("#6ad83a");
      for (let i = 0; i < 4; i++) { const pc = mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.05, 14), pm); pc.position.set(-0.055 + 0.11 * (i % 2), topY + 0.075, 0.07 + 0.1 * Math.floor(i / 2)); Tg.add(pc); }
      Tg.position.set(...TROLLEY_AT); C.add(Tg);
      this.cab.add(C);
    }
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    this.ear.visible = place === "ear"; this.bol.visible = place === "bologna"; this.cab.visible = place === "plane";
    if (place === "ear") {
      // the map: redraw only when the traced step changes (30 steps)
      const step = Math.round(mapRoute(id, t) * 30);
      if (step !== this.mapStep) { this.mapStep = step; X.drawMap(this.map.g, step, 30); this.map.t.needsUpdate = true; }
      // the altimeter: counter per 10 ft step, needle per frame
      const ft = altFeet(id, t);
      if (ft !== this.ctrFeet) { this.ctrFeet = ft; X.drawCounter(this.ctr.g, ft); this.ctr.t.needsUpdate = true; }
      this.needle.rotation.z = -altNeedle(id, t);
      // the sign: a half turn about X + a damped swing after each flip
      const after = (tb: number) => { const s = t - tb; return s > 0 ? 0.35 * Math.exp(-5 * s) * Math.sin(14 * s) : 0; };
      const sw = id === 2 ? after(W.shut + 0.07) * (1 - earAt(id, t).open) - after(W.snaps + 0.05) : 0;
      this.signBoard.rotation.x = Math.PI * signFlip(id, t) + sw;
      // the level (shot 4 only): the bubble drifts to centre, the body tilts back to level, the plate springs out
      this.level.visible = id === 4;
      if (id === 4) {
        const b = balAt(id, t), off = levelBubble(id, t);
        this.bubble.position.x = 0.1 * off;
        this.levelBody.rotation.z = -0.06 * off;
        this.level.rotation.z = 0.02 * Math.sin(t * 3.1) * (1 - b.level);
        const ks = spring(t - (W.balanced + 0.25));
        this.balanced.visible = ks > 0.02; this.balanced.scale.set(Math.max(0.01, ks), Math.max(0.01, ks), 1);
      }
    }
    if (place === "bologna") {
      const b = bolAt(id, t);
      // (qa2) the stone's self-light comes up after the portal 1 dissolve (a bright stone ghosted over the "SECRET TUNNEL"
      // sign at 706-722), well before it matters ("named" 857, "1704" 907)
      if (this.dateMat) this.dateMat.emissiveIntensity = 0.3 * smooth((t * FPS - 765) / 45);
      // the note: flutters down (scales in, rocking), the pin presses in when it lands
      const d = b.date;
      this.note.visible = d > 0.005; this.note.position.set(...noteAt(id, t));
      this.note.rotation.z = -0.08 + 0.5 * Math.sin(d * 11) * (1 - d) * (1 - d);
      this.note.rotation.y = 0.6 * Math.sin(d * 7) * (1 - d);
      this.note.scale.setScalar(0.4 + 0.6 * smooth(d / 0.35));
      const pk = smooth((d - 0.85) / 0.15);
      this.pin.visible = pk > 0.02; this.pin.scale.setScalar(Math.max(0.01, pk)); this.pin.position.z = 0.012 * (1 - pk);
      // the splat: spreads in with a squash (x wide, z short), then a little jiggle
      const k = splatK(id, t), s = t - T(BEAT.splat);
      this.splat.visible = k > 0.01;
      const jig = s > 0 ? 0.12 * Math.exp(-6 * s) * Math.sin(20 * s) : 0, sq = 0.25 * Math.sin(Math.PI * k);
      this.splat.scale.set(Math.max(0.01, k * (1 + sq + jig)), 1, Math.max(0.01, k * (1 - 0.5 * sq - jig)));
    }
    if (place === "plane") {
      this.shot6.visible = id === 6;
      if (id === 6) { const p = puddingAt(id, t); this.cup.position.set(p[0], p[1], p[2]); this.cup.rotation.y = 0.4 * endAt(id, t).slide; }
    }
  }
}
