// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Stomach Eats Itself", pure functions of (id, t) keyed off story
// acidAt / acidBubble / gaugeAt / hatchAt / burgerAt / tileAt / slimeAt / splashAt / bigPlateAt / warnAt / calendarAt / monAt.
// BUILT (agent b). The spec (THE STOMACH, shots 2-4, all local to STOMACH):
//   THE ACID POOL SURFACE (acidAt + acidBubble): a glowing LIME rounded-rect surface (POOL_W x POOL_D, corner r ACID_CORNER) with soft
//     painterly ripples (a shader on acidAt.ph), pale-lime highlights, a darker green rim line; ROUND glossy lime bubble domes rising +
//     popping into tiny round rings (acidBubble), more + bigger with acidAt.churn; a few 4-point sparkles. NO goo, no drips, no tubes.
//   THE HATCH + THE DROPPED BURGER (hatchAt, burgerAt): a round hazard-striped ceiling door hinged at its back edge swings down 56-60 /
//     closes 74-80 (a dark round opening behind it); the BURGER (glyph drawBurger card, camera-facing, no bites) drops 60-68, SPLASH ON 68
//     (a crown of 8 ROUND droplets arcing out + back), FIZZES 72-84 (drawBurger fizz + round bubbles rising round it), GONE ON 84 (a ring of
//     round bubbles + one sparkle).
//   THE TILE BAND (tileAt / slimeAt; 9 x 6): one card per tile (a painted face + a darker offset back = a chunky tile), a backing of white
//     grout with dark brick-showing slots; the slime coat creeps in left -> right, the GLEAM sweeps, THE BOING ripple ring, bites (grow-in
//     SETTLED on their frames), cracks, crumbles (tip, drop to the walkway, one bounce, shrink away), the fresh tiles bouncing in, the last
//     tile handed over at its slot ON 562 (nothing drawn while held).
//   THE SPLASH (splashAt): a round lime blob arcs to the coat, squashes ON 296, bounces back as 4 round droplets into the pool.
//   THE ACID GAUGE + "ACID" (gaugeAt), "STOMACH" (rim), THE MONITOR + cart (monBodyAt), THE BIG LAMP (warnAt.lamp), THE "!" GAUGE
//     (warnAt.spin / bang), THE BIG PLATE (bigPlateAt: "SLIME|SHIELD" / "EVERY|3–5 DAYS", flips on its horizontal hinge), THE CALENDAR.
// LAYOUT CHANGES vs story (body-local; TELL THE LEAD): every label is sized so its CAP HEIGHT is >= 6 % of the frame height in the first-pass
// cameras, which needs bigger plates than the placeholders:
//   - the ACID GAUGE moved to x G_X -0.98 (was -1.1: "ACID" was cut by the C2pool frame edge), dial centre y G_Y 1.5, the plate below it.
//   - "ACID" plate GP_W x GP_H (0.9 x 0.46, caps 0.30 m); "STOMACH" plate RP_W x RP_H (1.72 x 0.5, caps 0.33 m) at x RP_X -0.12 on the rim
//     front (clear of the gauge pedestal and of Tummy).
//   - THE BIG PLATE BP_C (0.3, 3.42, back + 0.62) BP_W x BP_H (2.0 x 1.12, caps 0.35 m, two lines), hinged on two wall brackets (0.62 m out
//     so it can flip); bottom 2.86 (above the band frame), top under the lamp. C3tiles must not show a SLICE of it (frame top <= 2.85 at the
//     wall or the whole plate in).
import * as THREE from "three";
import {
  SHOTS, PARK, STOMACH, V3, Place, SM_PAL, FPS, TILE_COLS, TILE_ROWS, TILE_S, TILE_X0, TILE_Y0, TILE_Z, TILE_W, POOL_C, POOL_W, POOL_D, ACID_Y,
  RIM_PLATE_C, MON_C, MON_W, MON_H, MON_YAW, LAMP_C, HATCH_C, HATCH_D, WARN_C, WARN_R, CAL_C, CAL_W, CAL_H, SM_CEIL, SM_BACK_Z, GAUGE_YAW,
  CRUMBLES, AGAIN_TILE, SPLASH_FROM, CAL_FLIPS, ACID_BUBBLES,
  tileAt, gaugeAt, burgerAt, warnAt, bigPlateAt, calendarAt, acidAt, hatchAt, slimeAt, splashAt, acidBubble, clamp01, smooth, hash2,
} from "./story";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { Batch, tmat, cylY, cylZ, cylX, sph, torusZ, flatMat, srgb } from "./body_mat";
import { rbox } from "./body_kit";
import { DynTex, drawTile, tileKey, TileDraw, bandBackTex, plateTex, hatchTex, screenTex, glareTex } from "./body_smtex";
import { drawBurger, drawDial, drawCalPage, drawSparkle } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- local layout (metres, local to STOMACH; see the header) ----------------
export const G_X = -0.98, G_Y = 1.5, G_Z = 0.6, G_R = 0.34;
export const GP_C: V3 = [G_X, 0.9, G_Z + 0.07], GP_W = 0.9, GP_H = 0.46;
export const RP_X = -0.12, RP_W = 1.72, RP_H = 0.5, RP_Y = 0.3;
export const BP_C: V3 = [0.3, 3.42, SM_BACK_Z + 0.62], BP_W = 2.0, BP_H = 1.12;
export const ACID_CORNER = 0.32;
const BULB_Y = LAMP_C[1] - 0.12;

// ---------------- CONTRACTS (world metres) ----------------
/** THE MONITOR: screen (world: the screen centre, where cast draws BEAN), w, h, yaw (rad, the screen's facing turn about y) */
export const monBodyAt = (_id: number, _t: number) => ({ screen: at(STOMACH, ...MON_C), w: MON_W, h: MON_H, yaw: MON_YAW });
/** THE ACID GAUGE: C (world: the dial centre), r, plate (world: the "ACID" plate centre), + gaugeAt */
export const gaugeBodyAt = (id: number, t: number) => ({ ...gaugeAt(id, t), C: at(STOMACH, G_X, G_Y, G_Z), r: G_R, plate: at(STOMACH, ...GP_C) });
/** THE BIG PLATE: C (world), w, h, + bigPlateAt */
export const bigPlateBodyAt = (id: number, t: number) => ({ ...bigPlateAt(id, t), C: at(STOMACH, ...BP_C), w: BP_W, h: BP_H });
/** THE LAMP bulb (world) + warnAt (lightfx centres its bloom here) */
export const lampBodyAt = (id: number, t: number) => ({ ...warnAt(id, t), bulb: at(STOMACH, LAMP_C[0], BULB_Y, LAMP_C[2]) });
/** the acid surface height (world y) */
export const acidSurfaceY = () => STOMACH[1] + ACID_Y;

// ---------------- helpers ----------------
const basic = (map: THREE.Texture | null, c: number, o: { transparent?: boolean; alphaTest?: number; side?: THREE.Side } = {}) => new THREE.MeshBasicMaterial({
  map, color: new THREE.Color(c, c, c), fog: false, transparent: !!o.transparent, depthWrite: !o.transparent, alphaTest: o.alphaTest ?? 0, side: o.side ?? THREE.FrontSide,
});
const phong = (hex: string, o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: hex, ...o }));
/** the lamp dip: one soft brightness dip at 335 (shot 3) / 580 (shot 4) */
const lampDip = (id: number, f: number) => { const c = id === 3 ? 335 : id === 4 ? 580 : -99; return Math.max(0, 1 - Math.abs(f - c) / 1.6); };
const sparkleTex = () => ctex("sm_sparkle", 128, 128, (g) => drawSparkle(g, 64, 64, 54, 1));
const TILE_PX = 192, TS = TILE_S - 0.024;
const FALL_Z = 0.42, CAL_LIFT = 1.5;

/** the acid surface shader (lime, painterly ripples, a darker rim line) */
const acidMat = () => flatMat(/* glsl */ `
  uniform float uT, uChurn, uGlow, uR; uniform vec2 uHalf; uniform vec3 uA, uHi, uDk;
  void main() {
    vec2 p = vP.xz;
    float n = iFbm(p * 1.9 + vec2(uT * 0.025, -uT * 0.018));
    float w = sin(p.x * 6.0 + n * 5.0 + uT * 0.11) * sin(p.y * 8.0 - n * 4.0 - uT * 0.09);
    float w2 = sin((p.x + p.y) * 11.0 + n * 7.0 - uT * 0.16);
    vec3 c = mix(uA, uDk, 0.3 * smoothstep(0.35, 0.95, n));
    c = mix(c, uHi, smoothstep(0.5, 0.95, w) * (0.45 + 0.25 * uChurn));
    c = mix(c, uHi, smoothstep(0.82, 1.0, w2) * 0.3);
    vec2 q = max(abs(p) - (uHalf - uR), 0.0); float d = length(q) - uR;
    c = mix(c, uDk, smoothstep(-0.16, -0.02, d) * 0.75);
    gl_FragColor = vec4(s2l(c) * uGlow, 1.0);
    #include <colorspace_fragment>
  }`, { uT: { value: 0 }, uChurn: { value: 0.55 }, uGlow: { value: 1 }, uR: { value: ACID_CORNER }, uHalf: { value: new THREE.Vector2(POOL_W / 2 + 0.05, POOL_D / 2 + 0.05) },
  uA: { value: srgb(SM_PAL.acid) }, uHi: { value: srgb(SM_PAL.acidHi) }, uDk: { value: srgb(SM_PAL.acidDk) } });
const roundRect = (w: number, h: number, r: number) => {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
};

type TileM = { g: THREE.Group; tex: DynTex; c: number; r: number; seed: number };
type Page = { m: THREE.Mesh; tex: DynTex };

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), stomach: new THREE.Group() };
  // acid
  private acidMat = acidMat(); private bubbles!: THREE.InstancedMesh; private rings!: THREE.InstancedMesh; private sparks: THREE.Sprite[] = [];
  private bubMat = phong(SM_PAL.acid, { emissive: new THREE.Color(SM_PAL.acid).multiplyScalar(0.55), specular: new THREE.Color(1, 1, 1), shininess: 90 });
  // burger + hatch
  private burgerTex = new DynTex(256, 224); private burger!: THREE.Mesh; private door = new THREE.Group();
  private drops: THREE.Mesh[] = []; private fizz: THREE.Mesh[] = []; private gone: THREE.Mesh[] = []; private goneSpark!: THREE.Sprite;
  // tiles
  private tiles: TileM[] = [];
  // splash
  private blob!: THREE.Mesh; private sDrops: THREE.Mesh[] = [];
  // gauges, plate, lamp, calendar
  private dialTex = new DynTex(512, 512); private warnTex = new DynTex(512, 512); private acidPlateMat!: THREE.MeshPhongMaterial;
  private warnBulb!: THREE.MeshBasicMaterial; private bulbMat!: THREE.MeshBasicMaterial; private shadeIn!: THREE.MeshBasicMaterial;
  private plateG = new THREE.Group(); private flipG = new THREE.Group(); private arms: THREE.Group[] = []; private plateMats: THREE.MeshPhongMaterial[] = [];
  private plateBulbs: THREE.MeshBasicMaterial[] = [];
  private calTop: Page; private calNext: Page; private calPivot = new THREE.Group(); private calFall: Page[] = [];
  constructor() {
    const p = this.groups.park, s = this.groups.stomach;
    this.root.add(p, s); p.position.set(...PARK); s.position.set(...STOMACH);
    this.buildAcid(s);
    this.buildHatchBurger(s);
    this.buildTiles(s);
    this.buildSplash(s);
    this.buildGauges(s);
    this.buildMonitor(s);
    this.buildLamp(s);
    this.buildPlate(s);
    const mk = (): Page => { const tex = new DynTex(256, 318); const m = new THREE.Mesh(new THREE.PlaneGeometry(CAL_W, CAL_H), tmat(tex.tex, "paint", 0.35, { alphaTest: 0.4, side: THREE.DoubleSide })); return { m, tex }; };
    this.calTop = mk(); this.calNext = mk(); for (let i = 0; i < 4; i++) this.calFall.push(mk());
    this.buildCalendar(s);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE ACID POOL =======================
  private buildAcid(s: THREE.Group) {
    const geo = new THREE.ShapeGeometry(roundRect(POOL_W + 0.1, POOL_D + 0.1, ACID_CORNER), 12); geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, this.acidMat); m.position.set(POOL_C[0], ACID_Y, POOL_C[2]); m.receiveShadow = false; s.add(m);
    const sg = new THREE.SphereGeometry(1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.62);
    this.bubbles = new THREE.InstancedMesh(sg, this.bubMat, ACID_BUBBLES); this.bubbles.castShadow = false; s.add(this.bubbles);
    const rg = new THREE.TorusGeometry(1, 0.16, 8, 24); rg.rotateX(Math.PI / 2);
    this.rings = new THREE.InstancedMesh(rg, new THREE.MeshBasicMaterial({ color: new THREE.Color(SM_PAL.acidHi), fog: false }), ACID_BUBBLES); this.rings.layers.set(NOINK); s.add(this.rings);
    const st = sparkleTex();
    for (let i = 0; i < 6; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, depthWrite: false, fog: false })); sp.layers.set(NOINK); sp.renderOrder = 5; s.add(sp); this.sparks.push(sp); }
  }
  private updateAcid(id: number, f: number) {
    const A = acidAt(id, f / FPS), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Sv = new THREE.Vector3(), P = new THREE.Vector3();
    const U = this.acidMat.uniforms; U.uT.value = A.ph; U.uChurn.value = A.churn; U.uGlow.value = 1.0 + 0.12 * A.glow;
    const nOn = Math.round(ACID_BUBBLES * (0.45 + 0.55 * A.churn));
    for (let i = 0; i < ACID_BUBBLES; i++) {
      const B = acidBubble(i, f), on = i < nOn ? 1 : 0, r = B.r * (0.75 + 0.45 * A.churn) * on;
      const grow = smooth(B.life / 0.2), pk = B.pop ? 0 : 1;
      Sv.setScalar(Math.max(1e-4, r * grow * pk)); P.set(B.x, ACID_Y - r * 0.25, B.z); M.compose(P, Q, Sv); this.bubbles.setMatrixAt(i, M);
      const rs = B.pop && on ? r * 1.3 : 1e-4; Sv.set(rs, rs, rs); P.set(B.x, ACID_Y + 0.004, B.z); M.compose(P, Q, Sv); this.rings.setMatrixAt(i, M);
    }
    this.bubbles.instanceMatrix.needsUpdate = true; this.rings.instanceMatrix.needsUpdate = true;
    this.sparks.forEach((sp, i) => {
      const P0 = 38 + 10 * hash2(i, 9), x = (f + hash2(i, 3) * P0) / P0, n = Math.floor(x), ph = x - n;
      const k = ph < 0.35 ? Math.sin(Math.PI * (ph / 0.35)) : 0;
      const a = hash2(i, n + 11) * Math.PI * 2, rr = 0.25 + 0.6 * hash2(i, n + 13);
      sp.position.set(POOL_C[0] + Math.cos(a) * rr * POOL_W / 2, ACID_Y + 0.06, POOL_C[2] + Math.sin(a) * rr * POOL_D / 2);
      sp.scale.setScalar(Math.max(1e-4, 0.13 * k));
    });
  }

  // ======================= THE HATCH + THE BURGER =======================
  private hatchG = new THREE.Group();   // (cam pass) the hole + rim + door: shot 2 only (keeps C3wall / C4crew's watermark corner clear)
  private buildHatchBurger(s0: THREE.Group) {
    const r = HATCH_D / 2, [hx, , hz] = HATCH_C, s = this.hatchG; s0.add(s);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(r, 40), basic(null, 1)); (hole.material as THREE.MeshBasicMaterial).color.set("#2a1024");
    hole.rotation.x = Math.PI / 2; hole.position.set(hx, SM_CEIL - 0.004, hz); s.add(hole);
    const B = new Batch(0.3);
    B.add(torusZ(r + 0.03, 0.04, 0, 0, 0, 48, 10).rotateX(Math.PI / 2).translate(hx, SM_CEIL - 0.02, hz), SM_PAL.hazard, "gloss");
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; B.add(sph(0.018, hx + Math.cos(a) * (r + 0.09), SM_CEIL - 0.01, hz + Math.sin(a) * (r + 0.09), 1, 0.6, 1, 8), SM_PAL.rivet, "gloss"); }
    B.add(cylX(0.035, 0.12, hx, SM_CEIL - 0.035, hz - r + 0.02, 10), SM_PAL.brass, "brass");   // the hinge barrel
    B.build(s, false);
    // the door: pivot at its back edge; the striped face looks DOWN into the room
    this.door.position.set(hx, SM_CEIL - 0.035, hz - r + 0.02); s.add(this.door);
    const dg = new THREE.CylinderGeometry(r - 0.01, r - 0.01, 0.04, 40); dg.translate(0, 0, r - 0.02);
    const hm = tmat(hatchTex(), "paint", 0.3), door = new THREE.Mesh(dg, [phong(SM_PAL.hazard, { shininess: 40 }), hm, hm]); door.castShadow = false; this.door.add(door);
    // the burger card (camera-facing) + splash droplets + fizz bubbles + the "gone" ring
    this.burger = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.35), basic(this.burgerTex.tex, 1, { alphaTest: 0.35, side: THREE.DoubleSide }));
    this.burger.layers.set(NOINK); this.burger.renderOrder = 4; s.add(this.burger);
    const dgeo = new THREE.SphereGeometry(1, 14, 10);
    for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(dgeo, this.bubMat); m.visible = false; s.add(m); this.drops.push(m); }
    for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(dgeo, this.bubMat); m.visible = false; s.add(m); this.fizz.push(m); }
    for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(dgeo, this.bubMat); m.visible = false; s.add(m); this.gone.push(m); }
    this.goneSpark = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkleTex(), transparent: true, depthWrite: false, fog: false })); this.goneSpark.layers.set(NOINK); this.goneSpark.renderOrder = 6; s.add(this.goneSpark);
  }
  private updateBurger(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const t = f / FPS, H = hatchAt(id, t), Bg = burgerAt(id, t);
    this.door.rotation.x = 1.45 * H.open; this.hatchG.visible = id === 2;   // (cam pass) the hatch exists in shot 2 only
    const bx = Bg.pos[0] - STOMACH[0], by = Bg.pos[1] - STOMACH[1], bz = Bg.pos[2] - STOMACH[2];
    const vis = id === 2 && Bg.on > 0 && Bg.scale > 0.01;
    this.burger.visible = vis;
    if (vis) {
      const fz = Math.round(clamp01((f - 72) / 12) * 10) / 10;
      this.burgerTex.draw(`${fz}`, (g) => drawBurger(g, 128, 120, 220, 0, fz));
      this.burger.quaternion.copy(cam.quaternion); this.burger.rotateZ(Bg.spin);
      this.burger.position.set(bx, by + 0.06 * Bg.scale, bz); this.burger.scale.setScalar(Bg.scale);
    }
    const sp = [HATCH_C[0], ACID_Y, HATCH_C[2]];
    // SPLASH crown ON 68: round droplets out + back into the pool (68-80)
    const u = (f - 68) / 12;
    this.drops.forEach((m, i) => {
      m.visible = id === 2 && u >= 0 && u < 1;
      if (!m.visible) return;
      const a = (i / 8) * Math.PI * 2 + 0.3, d = (0.22 + 0.12 * hash2(i, 1)) * u, h = 0.32 + 0.18 * hash2(i, 2);
      m.position.set(sp[0] + Math.cos(a) * d, sp[1] + 4 * h * u * (1 - u) + 0.02, sp[2] + Math.sin(a) * d * 0.7);
      m.scale.setScalar(0.04 * (1 - 0.45 * u) * (0.8 + 0.4 * hash2(i, 3)));
    });
    // FIZZ: round bubbles rising round the dissolving burger (70-90)
    this.fizz.forEach((m, i) => {
      const P0 = 9 + 4 * hash2(i, 4), x = (f + hash2(i, 5) * P0) / P0, ph = x - Math.floor(x), k = id === 2 ? Bg.fizz : 0;
      m.visible = k > 0.02;
      if (!m.visible) return;
      const a = hash2(i, 6) * Math.PI * 2, rr = 0.1 + 0.18 * hash2(i, 7);
      m.position.set(sp[0] + Math.cos(a) * rr, sp[1] + 0.02 + ph * 0.42, sp[2] + Math.sin(a) * rr * 0.6);
      m.scale.setScalar(Math.max(1e-4, 0.03 * k * Math.sin(Math.PI * ph) * (0.7 + 0.6 * hash2(i, 8))));
    });
    // GONE ON 84: a little ring of round bubbles + one sparkle
    const gk = id === 2 && f >= 84 ? Bg.gone : 0;
    this.gone.forEach((m, i) => {
      m.visible = gk > 0.04;
      if (!m.visible) return;
      const a = (i / 8) * Math.PI * 2, d = 0.08 + 0.3 * (1 - gk);
      m.position.set(sp[0] + Math.cos(a) * d, sp[1] + 0.14 + 0.1 * (1 - gk), sp[2] + Math.sin(a) * d * 0.6); m.scale.setScalar(0.035 * gk);
    });
    this.goneSpark.visible = gk > 0.04; this.goneSpark.position.set(sp[0], sp[1] + 0.32, sp[2]); this.goneSpark.scale.setScalar(Math.max(1e-4, 0.3 * Math.sin(Math.PI * Math.min(1, gk))));
  }

  // ======================= THE TILE BAND =======================
  private buildTiles(s: THREE.Group) {
    const back = new THREE.Mesh(new THREE.PlaneGeometry(TILE_W, TILE_S * TILE_ROWS), tmat(bandBackTex(TILE_COLS, TILE_ROWS, 128), "paint", 0.3));
    back.position.set(TILE_X0 + TILE_W / 2, TILE_Y0 + (TILE_S * TILE_ROWS) / 2, TILE_Z + 0.004); back.receiveShadow = false; s.add(back);   // (qa B1) NO shadow on the tile band (the lamp's cast shadow read as mould)
    const geo = new THREE.PlaneGeometry(TS, TS);
    for (let r = 0; r < TILE_ROWS; r++) for (let c = 0; c < TILE_COLS; c++) {
      const tex = new DynTex(TILE_PX, TILE_PX), g = new THREE.Group();
      const face = new THREE.Mesh(geo, tmat(tex.tex, "gloss", 0.38, { alphaTest: 0.5, side: THREE.DoubleSide })); face.position.z = 0.007; face.receiveShadow = false; face.castShadow = true;   // (qa B1)
      const side = new THREE.Mesh(geo, twoTone(new THREE.MeshPhongMaterial({ map: tex.tex, color: new THREE.Color(0.55, 0.42, 0.48), alphaTest: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color(0.12, 0.08, 0.1), emissiveMap: tex.tex })));
      side.position.set(0.004, -0.005, -0.002);
      g.add(side, face); s.add(g);
      this.tiles.push({ g, tex, c, r, seed: hash2(c + 3, r + 5) });
    }
  }
  private updateTiles(id: number, f: number) {
    const t = f / FPS, SL = slimeAt(id, t), hit = SL.hitPt, hx = hit[0] - STOMACH[0], hy = hit[1] - STOMACH[1];
    const gleamX = SL.gloss < 0 ? null : -0.45 + SL.gloss * (TILE_W + 0.9);
    for (const T of this.tiles) {
      const { c, r, g } = T, S = tileAt(id, t, c, r), x0 = TILE_X0 + c * TILE_S, cx = x0 + TILE_S / 2, cy = TILE_Y0 + (r + 0.5) * TILE_S, top = TILE_Y0 + (r + 1) * TILE_S;
      const fresh = S.fresh > 0, k = fresh ? S.fresh : S.on;
      g.visible = k > 0.01 && !S.held;
      if (!g.visible) continue;
      // the drawing
      const growing = id === 3 || (id === 4 && c === AGAIN_TILE[0] && r === AGAIN_TILE[1] && f >= 574);
      let gleam: number | null = null;
      if (gleamX !== null) { const u = (gleamX - x0) / TILE_S; if (u > -0.7 && u < 1.7) gleam = Math.round(u * 12) / 12; }
      let ring: [number, number, number, number] | null = null;
      if (SL.wobble > 0.03) {
        const R = 0.05 + 0.5 * (1 - SL.wobble), d = Math.hypot(hx - cx, hy - cy);
        if (Math.abs(d - R) < TILE_S * 0.95) ring = [(hx - x0) / TILE_S, (top - hy) / TILE_S, R / TILE_S, SL.wobble];
      }
      const D: TileDraw = { bites: S.bites, biteK: S.bites > 0 && growing ? S.biteK : -1, crack: S.crack, slime: S.slime, fresh, gleam, ring, seed: T.seed };
      T.tex.draw(tileKey(D), (gg) => drawTile(gg, TILE_PX, D));
      // the motion: slot (+ the fresh bounce toward the lens), or the crumble fall (tips its TOP toward the lens: +x rotation)
      let px = cx, py = cy, pz = TILE_Z + 0.008, rx = 0, rz = 0, sc = k;
      if (fresh) pz += (0.04 * Math.max(0, S.fresh - 1)) / 0.12;
      if (S.fall > 0) {
        const C = CRUMBLES.find(([cc, cr]) => cc === c && cr === r)!, tau = f - C[2], u = clamp01(tau / 12), yLand = 0.05;
        py = cy + (yLand - cy) * u * u; pz = TILE_Z + 0.008 + FALL_Z * u; rx = 1.45 * smooth(u); rz = (hash2(c, r) - 0.5) * 0.8 * u; px = cx + (hash2(r, c) - 0.5) * 0.18 * u;
        if (tau > 12) { const b = (tau - 12) / 5; py = yLand + (b < 1 ? 0.07 * Math.sin(Math.PI * b) : 0); rx = 1.45 - (b < 1 ? 0.25 * Math.sin(Math.PI * b) : 0); sc = 1 - smooth((tau - 13) / 5); }
      }
      g.position.set(px, py, pz); g.rotation.set(rx, 0, rz); g.scale.setScalar(Math.max(0.001, sc));
    }
  }

  // ======================= THE SPLASH (shot 3) =======================
  private buildSplash(s: THREE.Group) {
    const geo = new THREE.SphereGeometry(1, 18, 12);
    this.blob = new THREE.Mesh(geo, this.bubMat); this.blob.visible = false; s.add(this.blob);
    for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(geo, this.bubMat); m.visible = false; s.add(m); this.sDrops.push(m); }
  }
  private updateSplash(id: number, f: number) {
    const t = f / FPS, S = splashAt(id, t), hit = slimeAt(id, t).hitPt, H: V3 = [hit[0] - STOMACH[0], hit[1] - STOMACH[1], hit[2] - STOMACH[2] + 0.1];
    this.blob.visible = S.on > 0 && f < 298;
    if (this.blob.visible) {
      const u = S.u, A = SPLASH_FROM, p: V3 = [A[0] + (H[0] - A[0]) * u, A[1] + (H[1] - A[1]) * u + 0.55 * Math.sin(Math.PI * u), A[2] + (H[2] - A[2]) * u];
      const sq = f >= 296 ? 1 : 0, r = 0.1 * Math.min(1, 0.4 + u * 3);
      this.blob.position.set(p[0], p[1], p[2] + (sq ? 0.02 : 0));
      this.blob.scale.set(r * (1 + 0.5 * sq), r * (1 + 0.35 * sq), r * (1 - 0.6 * sq));
    }
    this.sDrops.forEach((m, i) => {
      m.visible = S.on > 0 && f >= 297 && S.bounce < 1;
      if (!m.visible) return;
      const u = S.bounce, ex = H[0] + (i - 1.5) * 0.28, ez = -1.6 + 0.2 * hash2(i, 2), h = 0.35 + 0.15 * hash2(i, 1);
      m.position.set(H[0] + (ex - H[0]) * u, H[1] + (ACID_Y - H[1]) * u + h * 4 * u * (1 - u), H[2] + (ez - H[2]) * u);
      m.scale.setScalar((i === 1 ? 0.07 : 0.045) * (1 - 0.3 * u));
    });
  }

  // ======================= THE GAUGES: ACID, STOMACH, "!" =======================
  private buildGauges(s: THREE.Group) {
    const B = new Batch(0.3);
    // the sturdy round pedestal (a wide foot, a fat tapered column, a collar under the dial)
    B.add(cylY(0.24, 0.06, G_X, 0.03, G_Z, 28, 0.2), SM_PAL.steelDk, "chrome");
    B.add(cylY(0.13, G_Y - G_R - 0.08, G_X, (G_Y - G_R - 0.08) / 2 + 0.06, G_Z - 0.04, 24, 0.1), SM_PAL.brass, "brass");
    B.add(cylY(0.13, 0.06, G_X, G_Y - G_R - 0.02, G_Z - 0.04, 24, 0.15), SM_PAL.brassDk, "brass");
    // the dial body (a fat brass drum, turned to the lens by GAUGE_YAW)
    B.add(cylZ(G_R * 1.06, 0.12, 0, 0, -0.04, 40).rotateY(GAUGE_YAW).translate(G_X, G_Y, G_Z), SM_PAL.brass, "brass");
    // THE "!" GAUGE body on the wall + its red bulb mount
    B.add(cylZ(WARN_R * 1.1, 0.07, WARN_C[0], WARN_C[1], WARN_C[2] - 0.01, 40), SM_PAL.steel, "chrome");
    B.add(cylY(0.03, 0.06, WARN_C[0], WARN_C[1] + WARN_R * 1.1 + 0.02, WARN_C[2] - 0.01, 12), SM_PAL.steelDk, "chrome");
    B.build(s);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(G_R, 48), tmat(this.dialTex.tex, "gloss", 0.4));
    dial.rotation.y = GAUGE_YAW; dial.position.set(G_X + Math.sin(GAUGE_YAW) * 0.025, G_Y, G_Z + Math.cos(GAUGE_YAW) * 0.025); s.add(dial);
    // "ACID" (glows with gaugeAt.lit)
    this.acidPlateMat = twoTone(new THREE.MeshPhongMaterial({ map: plateTex("acid", ["ACID"], 1024, Math.round((1024 * GP_H) / GP_W), 0.64), alphaTest: 0.5, specular: new THREE.Color(0.15, 0.15, 0.15), shininess: 30 }));
    this.acidPlateMat.emissiveMap = this.acidPlateMat.map; this.acidPlateMat.emissive.setScalar(0.3);
    const ap = new THREE.Mesh(new THREE.PlaneGeometry(GP_W, GP_H), this.acidPlateMat); ap.rotation.y = GAUGE_YAW; ap.position.set(...GP_C); s.add(ap);
    // "STOMACH" on the rim (still)
    const rp = new THREE.Mesh(new THREE.PlaneGeometry(RP_W, RP_H), tmat(plateTex("rim", ["STOMACH"], 1024, Math.round((1024 * RP_H) / RP_W), 0.66, { rimW: 22 }), "paint", 0.35, { alphaTest: 0.5 }));
    rp.position.set(RP_X, RP_Y, RIM_PLATE_C[2] + 0.004); s.add(rp);
    // THE "!" dial face + its red bulb
    const wd = new THREE.Mesh(new THREE.CircleGeometry(WARN_R, 48), tmat(this.warnTex.tex, "gloss", 0.4)); wd.position.set(WARN_C[0], WARN_C[1], WARN_C[2] + 0.03); s.add(wd);
    this.warnBulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 0.15, 0.12), fog: false });
    const wb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 10), this.warnBulb); wb.position.set(WARN_C[0], WARN_C[1] + WARN_R * 1.1 + 0.07, WARN_C[2] - 0.01); s.add(wb);
  }
  private updateGauges(id: number, f: number) {
    const t = f / FPS, G = gaugeAt(id, t), W = warnAt(id, t);
    // ACID dial: 0 = lower-left .. 1 = lower-right (clockwise over the top), the red zone 0.72-1
    const ang = (n: number) => Math.PI * 0.75 + n * Math.PI * 1.5;
    const nq = Math.round(G.needle * 300) / 300;
    this.dialTex.draw(`${nq}`, (g) => drawDial(g, 256, 256, 250, ang(nq), ang(0.72), ang(1.0)));
    this.acidPlateMat.emissive.setScalar(0.3 + 0.5 * G.lit);
    // "!" dial: rests calm (lower-left) -> THE TURN spins it into the red at the top
    let a = -Math.PI / 2 + W.spin;
    if (id === 3) a = Math.PI * 0.8 + W.spin + (-Math.PI / 2 - Math.PI * 0.8) * smooth((f - 332) / 14);
    if (id === 2) a = Math.PI * 0.8;
    const aq = Math.round(a * 60) / 60, bq = Math.round((1 + 0.45 * W.bang) * 20) / 20;
    this.warnTex.draw(`${aq}|${bq}`, (g) => drawDial(g, 256, 256, 250, aq, -Math.PI * 0.78, -Math.PI * 0.22, "!", bq));
    const red = W.lamp;
    this.warnBulb.color.setRGB(0.6 + 1.6 * red, 0.15 + 0.12 * red, 0.12 + 0.05 * red);
  }

  // ======================= THE MONITOR + cart =======================
  private buildMonitor(s: THREE.Group) {
    const g = new THREE.Group(); g.position.set(MON_C[0], 0, MON_C[2]); g.rotation.y = MON_YAW; s.add(g);
    const B = new Batch(0.3), y0 = MON_C[1] - MON_H / 2 - 0.14, cw = 0.9, cd = 0.6, top = y0 - 0.02;
    // the cart: a sturdy teal cabinet on round wheels, its top shelf at Tummy's chest height
    B.add(rbox(cw, top - 0.16, cd, 0.05).translate(0, (top - 0.16) / 2 + 0.13, -0.22), SM_PAL.cart, "gloss");
    B.add(rbox(cw + 0.06, 0.05, cd + 0.06, 0.02).translate(0, top - 0.005, -0.22), SM_PAL.cartDk, "gloss");
    for (const y of [top * 0.68, top * 0.3]) {
      B.add(rbox(cw * 0.78, (top - 0.3) * 0.36, 0.02, 0.02).translate(0, y, -0.22 + cd / 2 + 0.008), SM_PAL.cartDk, "paint");
      B.add(sph(0.025, 0, y, -0.22 + cd / 2 + 0.025, 1, 1, 0.6, 10), SM_PAL.brass, "brass");
    }
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.add(cylX(0.065, 0.05, x * (cw / 2 - 0.1), 0.065, -0.22 + z * (cd / 2 - 0.1), 16), SM_PAL.ink, "rubber");
    // the chunky retro monitor case (cream), its bezel + two round knobs + a vent
    const mz = -0.25;
    B.add(rbox(MON_W + 0.2, MON_H + 0.22, 0.52, 0.09).translate(0, MON_C[1], mz), SM_PAL.monitor, "gloss");
    B.add(rbox(MON_W * 0.8, MON_H * 0.7, 0.3, 0.12).translate(0, MON_C[1] + 0.02, mz - 0.3), SM_PAL.monitorDk, "gloss");
    B.add(rbox(MON_W + 0.06, MON_H + 0.07, 0.04, 0.015).translate(0, MON_C[1], -0.004), SM_PAL.monitorDk, "paint");
    for (const x of [0.22, 0.34]) B.add(cylZ(0.035, 0.04, x, MON_C[1] - MON_H / 2 - 0.075, 0.01, 16), x < 0.3 ? SM_PAL.tileDk : SM_PAL.cart, "gloss");
    for (let i = 0; i < 4; i++) B.add(rbox(0.14, 0.014, 0.01, 0.004).translate(-0.28, MON_C[1] - MON_H / 2 - 0.05 - i * 0.022, 0.02), SM_PAL.monitorDk, "paint");
    B.build(g);
    // the screen sits a hair BEHIND the screen plane (cast draws BEAN on it), the glass glare in front of BEAN
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(MON_W, MON_H), basic(screenTex(), 0.9)); scr.position.set(0, MON_C[1], -0.006); g.add(scr);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(MON_W, MON_H), basic(glareTex(), 1, { transparent: true })); gl.position.set(0, MON_C[1], 0.03);
    gl.layers.set(NOINK); gl.renderOrder = 20; g.add(gl);
  }

  // ======================= THE BIG CEILING LAMP =======================
  private buildLamp(s: THREE.Group) {
    const [lx, ly, lz] = LAMP_C, B = new Batch(0.25);
    B.add(cylY(0.035, SM_CEIL - ly - 0.18, lx, (SM_CEIL + ly + 0.18) / 2, lz, 12), SM_PAL.steelDk, "chrome");
    B.add(cylY(0.11, 0.04, lx, SM_CEIL - 0.02, lz, 24, 0.13), SM_PAL.steel, "chrome");
    B.add(cylY(0.07, 0.07, lx, ly + 0.2, lz, 16, 0.09), SM_PAL.lampShadeDk, "gloss");
    B.build(s, false);
    const prof = [new THREE.Vector2(0.07, 0.22), new THREE.Vector2(0.16, 0.2), new THREE.Vector2(0.3, 0.13), new THREE.Vector2(0.4, 0.03), new THREE.Vector2(0.44, -0.02), new THREE.Vector2(0.43, -0.04)];
    const shade = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), phong(SM_PAL.lampShade, { shininess: 70, specular: new THREE.Color(0.6, 0.6, 0.6), emissive: new THREE.Color(SM_PAL.lampShade).multiplyScalar(0.25) }));
    shade.position.set(lx, ly, lz); shade.castShadow = false; s.add(shade);
    this.shadeIn = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 1.0, 0.85), side: THREE.BackSide, fog: false });
    const inner = new THREE.Mesh(new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p.x * 0.97, p.y - 0.006)), 40), this.shadeIn); inner.position.set(lx, ly, lz); inner.layers.set(NOINK); inner.castShadow = false; s.add(inner);
    this.bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.45, 1.15), fog: false });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16), this.bulbMat); bulb.position.set(lx, BULB_Y, lz); bulb.layers.set(NOINK); bulb.castShadow = false; s.add(bulb);
  }
  private updateLamp(id: number, f: number) {
    const W = warnAt(id, f / FPS), a = W.lamp, dip = 1 - 0.4 * lampDip(id, f);
    const w = new THREE.Color(1.7, 1.52, 1.2), am = new THREE.Color(2.1, 0.82, 0.12);
    this.bulbMat.color.copy(w).lerp(am, a).multiplyScalar(dip);
    this.shadeIn.color.setRGB(1.15, 1.0 - 0.42 * a, 0.85 - 0.72 * a).multiplyScalar(dip);
  }

  // ======================= THE BIG PLATE =======================
  private buildPlate(s: THREE.Group) {
    const [px, py, pz] = BP_C, hw = BP_W / 2;
    s.add(this.plateG); this.plateG.position.set(px, py, pz); this.plateG.add(this.flipG);
    // the two wall brackets (out from the wall to the hinge pins at the plate's ends): they slide out of the wall before the plate pops
    for (const sx of [-1, 1]) {
      const a = new THREE.Group(); a.position.set(px + sx * (hw + 0.07), py, SM_BACK_Z); s.add(a); this.arms.push(a);
      const B = new Batch(0.3), L = pz - SM_BACK_Z;
      B.add(cylZ(0.025, L, 0, 0, L / 2, 12), SM_PAL.brass, "brass");
      B.add(cylZ(0.07, 0.03, 0, 0, 0.015, 20), SM_PAL.brassDk, "brass");
      B.add(cylX(0.04, 0.06, -sx * 0.03, 0, L, 16), SM_PAL.brassDk, "brass");
      B.build(a, false);
    }
    // the slab (sunny rim) + face A (front) + face B (back, pre-flipped)
    const B = new Batch(0.35);
    B.add(rbox(BP_W, BP_H, 0.06, 0.05), SM_PAL.plateRim, "gloss");
    B.build(this.flipG, false);
    const W = 1600, H = Math.round((W * BP_H) / BP_W);
    const tA = plateTex("slimeShield", ["SLIME", "SHIELD"], W, H, 0.31, { rimW: 40 }), tB = plateTex("every35", ["EVERY", "3–5 DAYS"], W, H, 0.31, { rimW: 40 });
    [tA, tB].forEach((tx, k) => {
      const m = twoTone(new THREE.MeshPhongMaterial({ map: tx, alphaTest: 0.5, specular: new THREE.Color(0.15, 0.15, 0.15), shininess: 30, emissiveMap: tx, emissive: new THREE.Color(0.3, 0.3, 0.3) }));
      this.plateMats.push(m);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(BP_W * 0.985, BP_H * 0.985), m);
      if (k === 0) pl.position.z = 0.032; else { pl.position.z = -0.032; pl.rotation.x = Math.PI; }
      this.flipG.add(pl);
    });
    // marquee bulbs round both faces (emissive)
    const geo = new THREE.SphereGeometry(0.022, 10, 8), n = 9;
    for (const zs of [1, -1]) for (let i = 0; i < n; i++) for (const ys of [1, -1]) {
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.1, 0.7), fog: false }); this.plateBulbs.push(m);
      const b = new THREE.Mesh(geo, m); b.position.set(-hw + 0.12 + (i / (n - 1)) * (BP_W - 0.24), ys * (BP_H / 2 - 0.025), zs * 0.04); b.layers.set(NOINK); this.flipG.add(b);
    }
  }
  private updatePlate(id: number, f: number) {
    const P = bigPlateAt(id, f / FPS);
    const armK = id === 4 ? 1 : id === 3 ? smooth((f - 261) / 6) : 0;
    this.arms.forEach((a) => { a.visible = armK > 0.01; a.scale.set(1, 1, Math.max(0.01, armK)); });
    this.plateG.visible = P.on > 0.005; this.plateG.scale.setScalar(Math.max(0.005, P.on));
    this.flipG.rotation.x = Math.PI * P.flip;
    this.plateMats.forEach((m) => m.emissive.setScalar(0.3 + 0.22 * P.glow));
    const ph = Math.floor(f / 5);
    this.plateBulbs.forEach((m, i) => { const on = ((i + ph) % 3 === 0 ? 1 : 0.62) * (0.35 + 0.65 * P.glow); m.color.setRGB(0.5 + 1.1 * on, 0.42 + 0.85 * on, 0.3 + 0.45 * on); });
  }

  // ======================= THE CALENDAR =======================
  private buildCalendar(s: THREE.Group) {
    const [cx, cy, cz] = CAL_C, B = new Batch(0.3);
    B.add(rbox(CAL_W + 0.1, CAL_H + 0.12, 0.025, 0.02).translate(cx, cy - 0.01, cz - 0.03), SM_PAL.basket, "paint");
    B.add(rbox(CAL_W * 0.96, CAL_H * 0.96, 0.03, 0.01).translate(cx, cy - 0.005, cz - 0.005), "#f4ece0", "matte");
    B.add(rbox(CAL_W + 0.04, 0.05, 0.05, 0.015).translate(cx, cy + CAL_H / 2 + 0.005, cz + 0.012), SM_PAL.calRed, "gloss");     // the binding strip
    B.add(sph(0.025, cx, cy + CAL_H / 2 + 0.085, cz, 1, 1, 0.8, 10), SM_PAL.steelDk, "chrome");                                     // the nail
    B.add(torusZ(0.06, 0.006, cx, cy + CAL_H / 2 + 0.055, cz - 0.01, 20, 6), SM_PAL.ink, "matte");                                // the hanging loop
    B.build(s);
    this.calNext.m.position.set(cx, cy, cz + 0.014); s.add(this.calNext.m);
    this.calPivot.position.set(cx, cy + CAL_H / 2, cz + 0.02); s.add(this.calPivot);
    this.calTop.m.position.set(0, -CAL_H / 2, 0); this.calPivot.add(this.calTop.m);
    for (const p of this.calFall) { p.m.visible = false; s.add(p.m); }
  }
  private updateCalendar(id: number, f: number) {
    const C = calendarAt(id, f / FPS);
    this.calTop.tex.draw(`${C.page}`, (g) => drawCalPage(g, 128, 159, 248, 310, C.page));
    this.calNext.tex.draw(`${C.next}`, (g) => drawCalPage(g, 128, 159, 248, 310, C.next));
    this.calPivot.rotation.set(-CAL_LIFT * C.flip, 0, 0.1 * Math.sin(Math.PI * C.flip));
    // the torn pages flutter down close to the wall, drifting screen-right (behind Tummy, never over a face), 20 frames
    const F = CAL_FLIPS[id] ?? [], base = id === 4 ? 9 : 1;
    this.calFall.forEach((p) => { p.m.visible = false; });
    F.forEach((x, idx) => {
      const tau = f - x;
      if (tau < 0 || tau >= 20) return;
      const p = this.calFall[idx % 4], n = base + idx;
      p.tex.draw(`${n}`, (g) => drawCalPage(g, 128, 159, 248, 310, n));
      const th = -CAL_LIFT, h2 = CAL_H / 2, u = tau / 20, e = smooth(u * 2.5);
      const x0 = CAL_C[0], y0 = CAL_C[1] + CAL_H / 2 - h2 * Math.cos(th), z0 = CAL_C[2] + 0.02 - h2 * Math.sin(th);
      p.m.visible = true;
      p.m.position.set(x0 + 0.42 * u + 0.06 * Math.sin(tau * 0.5), y0 - 0.02 * tau - 0.006 * tau * tau, z0 + (CAL_C[2] + 0.05 - z0) * e);
      p.m.rotation.set(th * (1 - e) + 0.3 * e * Math.sin(tau * 0.45), 0.35 * Math.sin(tau * 0.3), -0.25 * e + 0.3 * Math.sin(tau * 0.27));
    });
  }

  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place !== "stomach") return;
    const ff = t * FPS;
    this.updateAcid(id, ff);
    this.updateBurger(id, ff, cam);
    this.updateTiles(id, ff);
    this.updateSplash(id, ff);
    this.updateGauges(id, ff);
    this.updateLamp(id, ff);
    this.updatePlate(id, ff);
    this.updateCalendar(id, ff);
  }
}
