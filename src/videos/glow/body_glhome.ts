// OWNER: agent b (interior). The BEDROOM gag machines of "Face Glow" (body.ts holds the contracts + the Body class; every update() takes the
// contract state, so nothing here reads the story clock itself):
//   Blind       THE BLACKOUT BLIND (the six FINAL roller blind, re-dressed): exposed roller + spoked end cap (spins on the snap), the navy
//               star-print fabric, the weighted bottom bar + hem, the cord, the brass PULL RING (its centre = blindAt.ring, always)
//   WallSwitch  THE WALL SWITCH: a big cream plate, a chunky red toggle (up = on), a little green locator dot that glows when OFF (it reads
//               in the dark)
//   WallClock   THE WALL CLOCK: red rim, cream face (12 / 3 / 6 / 9 + a bold red 4), ink hour + minute hands, a red ticking second hand,
//               a soft translucent BLUR FAN behind a hand that turns too fast to see (never streak lines), the small "4 PM" window (blank
//               dark glass -> lit), and THE "4 PM" FLAG that springs up out of the clock's top on the DING (a sign on a little brass pole)
//   Mirror      THE CHEVAL MIRROR: an oval wooden frame on a swing stand (two posts, brass pivots, finials, feet), the silver-blue glass
//               (NOINK, semi-transparent over the cast's reflection card; feathered sheen bands)
//   Gauge       THE GLOW-O-METER on its pole: the cream board (glow column, EYE line + icon, face icon), the red needle (twitching), the
//               yellow ARROW that grows from the needle to the EYE line, THE "×1000" plate (pops on "thousand")
//   SuperCam    THE SUPER CAMERA on its tripod: a chunky slate box, a square black lens hood + black glass + teal ring, cooling fins, a carry
//               handle, a red REC lamp, a cable socket; THE FLIP-OUT MONITOR (swung out from the back-left corner toward the viewer) =
//               THE FALSE-COLOUR SCREEN; a dark gunmetal tripod (square legs, silver clamps, rubber feet). Boxy + mechanical + dark.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { V3, GL_PAL, WIN_C, WIN_W, BLIND_TOP, BLIND_X, SWITCH_L, CLOCK_C, MIRROR_L, MIRROR_C, MIRROR_W, MIRROR_H, MIRROR_YAW, GAUGE_L, GAUGE_C,
  GAUGE_W, GAUGE_H, RIG_L, RIG_LENS, SCREEN_C, SCREEN_W, SCREEN_H, SCREEN_YAW, BEAN_L, BEAN_HEAD_Y, clamp01 } from "./story";
import { Batch, cylY, cylZ, cylX, sph, boxG, torusZ, rod3 } from "./body_mat";
import { rbox, at as place } from "./body_kit";
import { Dyn } from "./props_tex";
import { clockFaceTex, pmTex, pmWinTex, timesTex, gaugeFaceTex, blindFabricTex, rollCapTex, glassTex, drawScreen, SCR_PX, GAUGE_EYE_V, GAUGE_NEEDLE_V } from "./body_glart";

const INK = GL_PAL.ink;
const mk = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
/** a painted textured material: two-tone, a self-glow so the print reads in every look */
const texMat = (map: THREE.Texture, glow = 0.22, o: THREE.MeshPhongMaterialParameters = {}) =>
  twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map, specular: new THREE.Color(0.06, 0.06, 0.06), shininess: 14, emissive: new THREE.Color(glow, glow, glow), emissiveMap: map, ...o }), 0);
const ellipseShape = (rx: number, ry: number, n = 72) => { const s = new THREE.Shape(); for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; const p: [number, number] = [Math.cos(a) * rx, Math.sin(a) * ry]; if (i) s.lineTo(...p); else s.moveTo(...p); } return s; };
/** planar uv for a shape geometry spanning w x h centred on 0 */
const uvRemap = (g: THREE.BufferGeometry, w: number, h: number) => { const p = g.getAttribute("position"), uv = g.getAttribute("uv"); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); uv.needsUpdate = true; return g; };

// ======================================================================= placement (body-local; see body.ts for the proposed contract)
/** THE WALL CLOCK's face centre + radius as BUILT. Lower + a touch smaller than story CLOCK_C / CLOCK_R so its rim clears the hook text
 *  ("GLOWING") in C1hook 0-70 AND BEAN's raised right palm (the architect's frame-0 note). body.ts clockAt.C reports it. */
export const CLK_C: V3 = [CLOCK_C[0], 1.6, CLOCK_C[2]], CLK_R = 0.25;

// ======================================================================= THE BLACKOUT BLIND
export type BlindState = { down: number; bar: number; ring: V3; spin: number; cord: V3; swing: number };
export class Blind {
  root = new THREE.Group();
  private roller: THREE.Mesh; private cap: THREE.Mesh; private fabric: THREE.Mesh; private fabMap: THREE.Texture; private bar = new THREE.Group();
  private cord: THREE.Mesh; private ring = new THREE.Group();
  private rollY = BLIND_TOP - 0.035; private z0 = WIN_C[2]; private zf = WIN_C[2] + WIN_W / 2;
  constructor() {
    const r = this.root, B = new Batch(0.1);
    for (const z of [WIN_C[2] - WIN_W / 2 - 0.005, this.zf + 0.005]) B.add(place(rbox(0.07, 0.1, 0.03, 0.01), BLIND_X + 0.012, this.rollY, z), GL_PAL.skirting);   // the brackets
    B.add(place(rbox(0.03, 0.02, WIN_W + 0.06, 0.008), BLIND_X + 0.04, this.rollY + 0.055, this.z0), GL_PAL.skirting);                                      // the head rail
    B.build(r);
    this.roller = mk(cylZ(1, WIN_W * 0.98, 0, 0, 0, 24), twoTone(new THREE.MeshLambertMaterial({ color: GL_PAL.blackoutDk })));
    this.roller.position.set(BLIND_X, this.rollY, this.z0); r.add(this.roller);
    const ct = rollCapTex();
    this.cap = mk(new THREE.CircleGeometry(1, 32), new THREE.MeshLambertMaterial({ map: ct, emissive: "#ffffff", emissiveIntensity: 0.25, emissiveMap: ct }), false);
    this.cap.position.set(BLIND_X, this.rollY, this.zf + 0.024); r.add(this.cap);
    this.fabMap = blindFabricTex().clone(); this.fabMap.needsUpdate = true; this.fabMap.wrapS = this.fabMap.wrapT = THREE.RepeatWrapping;
    const fm = twoTone(new THREE.MeshLambertMaterial({ map: this.fabMap, emissive: new THREE.Color(GL_PAL.blackout).multiplyScalar(0.35), emissiveMap: this.fabMap, side: THREE.DoubleSide }));
    const pg = new THREE.PlaneGeometry(WIN_W * 0.95, 1); pg.rotateY(-Math.PI / 2); pg.translate(0, -0.5, 0);
    this.fabric = mk(pg, fm); this.fabric.position.set(BLIND_X - 0.004, this.rollY, this.z0); r.add(this.fabric);
    const Bb = new Batch(0.12);
    Bb.add(cylZ(0.017, WIN_W * 0.98, 0, 0, 0, 16), "#6a4428");                                         // the weighted bottom bar
    Bb.add(boxG(0.008, 0.05, WIN_W * 0.95, -0.003, 0.03, 0), GL_PAL.blackoutDk, "matte");                // the hem band
    for (const z of [-WIN_W * 0.49, WIN_W * 0.49]) Bb.add(sph(0.02, 0, 0, z, 1, 1, 1, 12), GL_PAL.ring, "brass");
    Bb.build(this.bar); r.add(this.bar);
    this.cord = mk(cylY(0.0035, 1, 0, 0.5, 0, 6), twoTone(new THREE.MeshLambertMaterial({ color: "#f4ead8" })));
    r.add(this.cord);
    const Br = new Batch(0.2);
    Br.add(torusZ(0.042, 0.0095, 0, 0, 0, 40, 12), GL_PAL.ring, "brass");                               // THE PULL RING (~0.1 m across)
    Br.add(cylY(0.011, 0.03, 0, 0.055, 0, 10), GL_PAL.ring, "brass");                                   // its little crimp
    Br.build(this.ring); r.add(this.ring);
    r.traverse((m) => { m.frustumCulled = false; if ((m as THREE.Mesh).isMesh) (m as THREE.Mesh).castShadow = true; });
  }
  update(S: BlindState) {
    const roll = clamp01(1 - S.down / 0.56), rr = 0.026 + 0.02 * roll;
    this.roller.scale.set(rr, rr, 1); this.roller.rotation.z = S.spin; this.cap.scale.setScalar(rr + 0.004); this.cap.rotation.z = S.spin;
    const top = this.rollY - rr * 0.5, hgt = Math.max(0.01, top - S.bar);
    this.fabric.position.y = top; this.fabric.scale.y = hgt; this.fabMap.repeat.set(1, hgt / 0.55);
    this.bar.position.set(BLIND_X, S.bar, this.z0);
    const c = S.cord, rt: V3 = [S.ring[0], S.ring[1] + 0.05 * Math.cos(S.swing), S.ring[2] - 0.05 * Math.sin(S.swing)];
    const L = Math.hypot(rt[1] - c[1], rt[2] - c[2]);
    this.cord.position.set(...rt); this.cord.scale.set(1, Math.max(0.001, L), 1); this.cord.rotation.set(-S.swing, 0, 0);
    this.ring.position.set(...S.ring); this.ring.rotation.set(-S.swing, -Math.PI / 2 + 0.35, 0);
  }
}

// ======================================================================= THE WALL SWITCH
export class WallSwitch {
  root = new THREE.Group();
  private toggle = new THREE.Group(); private dot: THREE.MeshBasicMaterial;
  constructor() {
    const r = this.root; r.position.set(...SWITCH_L); r.rotation.y = -Math.PI / 2;                     // local +z = into the room (-x)
    const B = new Batch(0.28);
    B.add(place(rbox(0.13, 0.19, 0.022, 0.012), 0, 0, 0.011), GL_PAL.switchPlate, "gloss");              // the big plate
    B.add(place(rbox(0.07, 0.1, 0.018, 0.01), 0, 0, 0.03), "#efe2cc", "paint");                          // the toggle housing
    for (const y of [-0.072, 0.072]) B.add(cylZ(0.008, 0.006, 0, y, 0.024, 12), "#c8b89a", "chrome");   // the screws
    B.build(r);
    const Bt = new Batch(0.3);
    Bt.add(place(rbox(0.036, 0.034, 0.075, 0.014), 0, 0, 0.035), GL_PAL.clockRim, "gloss");              // the chunky red toggle
    Bt.add(sph(0.022, 0, 0, 0.072, 1.05, 1, 0.7, 14), GL_PAL.clockRim, "gloss");
    Bt.build(this.toggle); this.toggle.position.set(0, 0, 0.034); r.add(this.toggle);
    this.dot = new THREE.MeshBasicMaterial({ color: "#2a3a2a", toneMapped: false });
    const d = mk(new THREE.CircleGeometry(0.008, 16), this.dot, false); d.position.set(0, -0.068, 0.0225); r.add(d);
    r.traverse((m) => { m.frustumCulled = false; });
  }
  /** on 1 .. 0, a tiny post-flip bounce (rad) */
  update(on: number, bounce: number) {
    this.toggle.rotation.x = -0.5 * (2 * on - 1) + bounce;
    this.dot.color.set("#2a3a2a").lerp(new THREE.Color(0.35, 1.6, 0.6), 1 - on);
  }
}

// ======================================================================= THE WALL CLOCK
const fanMat = () => new THREE.ShaderMaterial({
  uniforms: { a: { value: 0 }, span: { value: 0 }, k: { value: 0 }, r0: { value: 0.1 }, col: { value: new THREE.Color("#5a4a6a") } },
  transparent: true, depthWrite: false, fog: false,
  vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform float a, span, k, r0; uniform vec3 col; varying vec2 vP;
    void main(){ float r = length(vP); float th = atan(vP.x, vP.y); float d = mod(a - th + 12.566370, 6.283185);
      float w = span >= 6.2 ? 0.75 + 0.25 * (1.0 - d / 6.283185) : (d <= span ? pow(1.0 - d / max(span, 1e-3), 1.3) : 0.0);
      float al = k * w * smoothstep(r0, r0 + 0.08, r) * (1.0 - smoothstep(0.9, 1.0, r));
      if (al < 0.003) discard; gl_FragColor = vec4(col, al); }`,
});
export type ClockState = { hourAng: number; minAng: number; secAng: number; hourW: number; minW: number; ding: number; dingT: number; pulse: number; pm: number; flag: number };
export class WallClock {
  root = new THREE.Group();
  private body = new THREE.Group(); private hHand = new THREE.Group(); private mHand = new THREE.Group(); private sHand = new THREE.Group();
  private fans: { m: THREE.Mesh; u: THREE.ShaderMaterial }[] = [];
  private winDark: THREE.Mesh; private winLit: THREE.MeshPhongMaterial; private flag = new THREE.Group(); private flagMat: THREE.MeshPhongMaterial;
  constructor() {
    const r = this.root, R = CLK_R; r.position.set(...CLK_C); r.add(this.body);
    const b = this.body, B = new Batch(0.22);
    B.add(cylZ(R * 1.02, 0.05, 0, 0, 0.0, 48), "#e8d8bc");                                             // the case
    const rim = new THREE.Shape(); rim.absarc(0, 0, R * 1.14, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absarc(0, 0, R * 0.985, 0, Math.PI * 2, true); rim.holes.push(hole);
    const rg = new THREE.ExtrudeGeometry(rim, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 64 }); rg.translate(0, 0, 0.012);
    B.add(rg, GL_PAL.clockRim, "gloss");
    B.add(cylZ(R * 0.07, 0.03, 0, 0, 0.062, 20), GL_PAL.brass, "brass");                                 // the centre cap
    B.add(sph(R * 0.05, 0, R * 1.2, 0.025, 1, 1, 0.8, 12), GL_PAL.brass, "brass");                        // the hanger knob
    B.build(b);
    const face = mk(new THREE.CircleGeometry(R * 0.99, 64), texMat(clockFaceTex(), 0.3), false); face.position.z = 0.036; b.add(face);
    // the "4 PM" window (blank dark glass fades out over the lit plate from the ding)
    const ww = R * 0.62, wh = ww * 200 / 512;
    this.winLit = texMat(pmWinTex(true), 0.3) as THREE.MeshPhongMaterial;
    const wl = mk(new THREE.PlaneGeometry(ww, wh), this.winLit, false); wl.position.set(0, -R * 0.42, 0.038); b.add(wl);
    this.winDark = mk(new THREE.PlaneGeometry(ww, wh), texMat(pmWinTex(false), 0.12, { transparent: true }), false); this.winDark.position.set(0, -R * 0.42, 0.0385); b.add(this.winDark);
    // the blur fans (behind the hands)
    for (const [rad, z] of [[R * 0.86, 0.04], [R * 0.6, 0.041]] as const) {
      const u = fanMat(), m = mk(new THREE.CircleGeometry(rad, 64), u, false); m.position.z = z; m.layers.set(NOINK); m.renderOrder = 3; b.add(m); this.fans.push({ m, u });
    }
    // the hands (built pointing +y; rotation.z = -angle = clockwise as seen from the front)
    const hand = (grp: THREE.Group, L: number, w: number, tail: number, col: string, z: number) => {
      const s = new THREE.Shape(); s.moveTo(-w * 0.35, -tail); s.lineTo(w * 0.35, -tail); s.lineTo(w * 0.5, L * 0.62); s.lineTo(0, L); s.lineTo(-w * 0.5, L * 0.62); s.closePath();
      const Bh = new Batch(0.15); Bh.add(new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false }), col, "gloss"); Bh.build(grp, false); grp.position.z = z; b.add(grp);
    };
    hand(this.hHand, R * 0.56, R * 0.13, R * 0.12, INK, 0.044); hand(this.mHand, R * 0.84, R * 0.09, R * 0.14, INK, 0.052);
    const Bs = new Batch(0.25); Bs.add(boxG(R * 0.025, R * 1.05, 0.004, 0, R * 0.38, 0), GL_PAL.clockRim, "gloss"); Bs.add(cylZ(R * 0.06, 0.006, 0, -R * 0.1, 0, 20), GL_PAL.clockRim, "gloss");
    Bs.build(this.sHand, false); this.sHand.position.z = 0.059; b.add(this.sHand);
    // THE "4 PM" FLAG: a brass pole + the glowing plate, springing up out of the clock's top (scale from its foot)
    this.flag.position.set(0, R * 1.14, 0.02); r.add(this.flag);
    const Bf = new Batch(0.3); Bf.add(cylY(0.012, 0.12, 0, 0.06, 0, 10), GL_PAL.brass, "brass"); Bf.add(sph(0.022, 0, 0.0, 0, 1, 0.6, 1, 12), GL_PAL.brass, "brass"); Bf.build(this.flag);
    const pw = 0.8, ph = pw * 410 / 1024;
    this.flagMat = texMat(pmTex(), 0.5) as THREE.MeshPhongMaterial;
    const plate = mk(new THREE.PlaneGeometry(pw, ph), this.flagMat, false); plate.position.set(0, 0.12 + ph / 2 - 0.01, 0.012); this.flag.add(plate);
    const back = mk(place(rbox(pw * 0.97, ph * 0.95, 0.02, 0.05), 0, 0.12 + ph / 2 - 0.01, 0), twoTone(new THREE.MeshLambertMaterial({ color: GL_PAL.clockRim })), false); this.flag.add(back);
    r.traverse((m) => { m.frustumCulled = false; });
  }
  update(S: ClockState) {
    this.hHand.rotation.z = -S.hourAng; this.mHand.rotation.z = -S.minAng; this.sHand.rotation.z = -S.secAng;
    // a hand turning faster than ~25 deg / frame blurs into a soft fan (it fades, the fan spans the frame's sweep)
    const blur = (w: number) => clamp01((Math.abs(w) - 0.25) / 0.6);
    const bh = blur(S.hourW), bm = blur(S.minW);
    (this.hHand.children[0] as THREE.Mesh).visible = true; (this.mHand.children[0] as THREE.Mesh).visible = true;
    for (const [i, ang, w, bb] of [[1, S.hourAng, S.hourW, bh], [0, S.minAng, S.minW, bm]] as const) {
      const F = this.fans[i]; F.u.uniforms.a.value = ang; F.u.uniforms.span.value = Math.min(6.3, Math.abs(w) * 1.0); F.u.uniforms.k.value = 0.32 * bb; F.m.visible = bb > 0.01;
    }
    this.hHand.scale.setScalar(1); this.mHand.scale.set(1 - 0.15 * bm, 1, 1);
    const wob = S.ding * Math.sin(S.dingT * 1.4);
    this.body.rotation.z = 0.07 * wob; this.body.scale.setScalar(1 + 0.07 * Math.abs(wob) + 0.06 * S.pulse);
    (this.winDark.material as THREE.MeshPhongMaterial).opacity = 1 - S.pm; this.winDark.visible = S.pm < 0.999;
    this.winLit.emissive.setScalar(0.3 + 0.5 * S.pm + 0.5 * S.pulse);
    this.flag.visible = S.flag > 0.002; this.flag.scale.setScalar(Math.max(0.001, S.flag * (1 + 0.14 * S.pulse)));
    this.flag.rotation.z = -0.06 * wob;
    this.flagMat.emissive.setScalar(0.5 + 0.6 * S.pulse);
  }
}

// ======================================================================= THE CHEVAL MIRROR
export class Mirror {
  root = new THREE.Group();
  constructor() {
    const r = this.root; r.position.set(MIRROR_L[0], 0, MIRROR_L[2]); r.rotation.y = MIRROR_YAW;
    const W = MIRROR_W, H = MIRROR_H, cy = MIRROR_C[1], B = new Batch(0.16), wood = GL_PAL.mirrorFrame, dk = "#8a5a32";
    const fr = ellipseShape(W / 2 + 0.055, H / 2 + 0.055); fr.holes.push(new THREE.Path(ellipseShape(W / 2, H / 2).getPoints(72).reverse()));
    const fg = new THREE.ExtrudeGeometry(fr, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.014, bevelSegments: 3, curveSegments: 72 }); fg.translate(0, cy, -0.022);
    B.add(fg, wood, "gloss");
    const bk = new THREE.ShapeGeometry(ellipseShape(W / 2 + 0.03, H / 2 + 0.03)); bk.rotateY(Math.PI); bk.translate(0, cy, -0.026); B.add(bk, dk, "matte");
    B.add(sph(0.035, 0, cy + H / 2 + 0.09, -0.005, 1, 1, 0.6, 14), GL_PAL.brass, "brass");                    // the crest knob
    const px = W / 2 + 0.1;
    for (const s of [-1, 1]) {
      const x = s * px;
      B.add(place(rbox(0.05, cy + 0.04, 0.05, 0.012), x, (cy + 0.04) / 2, 0), wood);                         // the posts
      B.add(sph(0.034, x, cy + 0.08, 0, 1, 1.2, 1, 14), dk);                                                  // the finials
      B.add(cylX(0.03, 0.05, x - s * 0.045, cy, 0, 16), GL_PAL.brass, "brass");                               // the brass pivots
      B.add(place(rbox(0.06, 0.05, 0.42, 0.016), x, 0.025, 0.0), dk);                                          // the feet
      for (const z of [-0.19, 0.19]) B.add(sph(0.022, x, 0.012, z, 1, 0.55, 1, 10), "#4a2a14");
    }
    B.add(place(rbox(2 * px, 0.04, 0.035, 0.01), 0, 0.2, 0), wood);                                           // the stretcher
    B.build(r);
    const gm = new THREE.MeshLambertMaterial({ map: glassTex(), transparent: true, depthWrite: false, emissive: new THREE.Color(0.1, 0.12, 0.16), side: THREE.FrontSide });
    const glass = mk(uvRemap(new THREE.ShapeGeometry(ellipseShape(W / 2 + 0.004, H / 2 + 0.004), 1), W, H), gm, false);
    glass.position.set(0, cy, 0.002); glass.layers.set(NOINK); glass.renderOrder = 6; r.add(glass);
    r.traverse((m) => { m.frustumCulled = false; });
  }
}

// ======================================================================= THE GLOW-O-METER
export const GAUGE_YAW = -0.2;
export class Gauge {
  root = new THREE.Group();
  private needle = new THREE.Group(); private shaft: THREE.Mesh; private head: THREE.Mesh; private label: THREE.Mesh;
  private yN = GAUGE_C[1] - GAUGE_H / 2 + GAUGE_H * GAUGE_NEEDLE_V; private yE = GAUGE_C[1] - GAUGE_H / 2 + GAUGE_H * GAUGE_EYE_V;
  constructor() {
    const r = this.root; r.position.set(GAUGE_L[0], 0, GAUGE_L[2]); r.rotation.y = GAUGE_YAW;
    const W = GAUGE_W, H = GAUGE_H, cy = GAUGE_C[1], yb = cy - H / 2, B = new Batch(0.2);
    B.add(cylY(0.17, 0.035, 0, 0.018, 0, 32, 0.15), "#3a3e48", "gloss");                                     // the weighted base
    B.add(place(rbox(0.045, yb + 0.02, 0.045, 0.008), 0, (yb + 0.02) / 2, -0.01), "#3a3e48", "gloss");      // THE POLE
    B.add(place(rbox(0.1, 0.06, 0.05, 0.01), 0, yb - 0.01, -0.015), "#c8ccd4", "chrome");                   // the clamp
    B.add(place(rbox(W + 0.03, H + 0.03, 0.035, 0.014), 0, cy, -0.012), GL_PAL.brass, "brass");            // the brass back frame
    B.build(r);
    const face = mk(new THREE.PlaneGeometry(W, H), texMat(gaugeFaceTex(), 0.32), false); face.position.set(0, cy, 0.0075); r.add(face);
    // the red needle (points left at the glow column)
    const ns = new THREE.Shape(); ns.moveTo(-0.025, 0); ns.lineTo(0.03, 0.028); ns.lineTo(0.03, 0.011); ns.lineTo(0.11, 0.011); ns.lineTo(0.11, -0.011); ns.lineTo(0.03, -0.011); ns.lineTo(0.03, -0.028); ns.closePath();
    const Bn = new Batch(0.3); Bn.add(new THREE.ExtrudeGeometry(ns, { depth: 0.01, bevelEnabled: false }), GL_PAL.needle, "gloss"); Bn.build(this.needle, false);
    this.needle.position.set(-W * 0.1 + 0.075, this.yN, 0.012); r.add(this.needle);
    // the ARROW (grows needle -> EYE line): the shaft scales, the head rides the tip
    const am = twoTone(new THREE.MeshPhongMaterial({ color: "#ffb02a", emissive: new THREE.Color("#ffb02a").multiplyScalar(0.35), specular: new THREE.Color(0.3, 0.3, 0.3), shininess: 40 }));
    const sg = rbox(0.055, 1, 0.014, 0.006, 2); sg.translate(0, 0.5, 0); this.shaft = mk(sg, am, false); this.shaft.position.set(0.035, this.yN + 0.03, 0.03); r.add(this.shaft);
    const hs = new THREE.Shape(); hs.moveTo(-0.075, 0); hs.lineTo(0.075, 0); hs.lineTo(0, 0.095); hs.closePath();
    this.head = mk(new THREE.ExtrudeGeometry(hs, { depth: 0.014, bevelEnabled: false }), am, false); this.head.position.set(0.035, 0, 0.023); r.add(this.head);
    // THE "×1000" LABEL plate
    // QA fix A3: 0.42 x 0.21 on a 2:1 plate (~8 % of the frame height in C3mirror), nudged right off BEAN's ear
    const lw = 0.42, lh = lw * 500 / 1000;
    this.label = mk(new THREE.PlaneGeometry(lw, lh), texMat(timesTex(), 0.5), false); this.label.position.set(0.02, cy + 0.02, 0.06); r.add(this.label);
    r.traverse((m) => { m.frustumCulled = false; });
  }
  /** pop (board scale from its foot), times (0..1 the arrow), lab (0..1.12 the label's pop scale), twitch (m, the needle) */
  update(pop: number, times: number, lab: number, twitch: number) {
    this.root.visible = pop > 0.004; this.root.scale.setScalar(Math.max(0.001, pop));
    this.needle.position.y = this.yN + twitch;
    const L = Math.max(0.001, (this.yE - 0.095 - (this.yN + 0.03)) * times);
    this.shaft.visible = this.head.visible = times > 0.004; this.shaft.scale.y = L; this.head.position.y = this.yN + 0.03 + L - 0.004;
    this.head.scale.setScalar(Math.min(1, times * 3));
    this.label.visible = lab > 0.004; this.label.scale.setScalar(Math.max(0.001, lab));
  }
}

// ======================================================================= THE SUPER CAMERA
/** the camera's frame (world): F = the lens axis (horizontal, lens -> BEAN's face), Lf = the camera's LEFT, the body centre, the monitor
 *  centre (pushed out of the body along its normal; SCREEN_C if it already clears), the cable socket, the tripod's column point */
export const rigFrame = (() => {
  const face: V3 = [BEAN_L[0], BEAN_HEAD_Y, BEAN_L[2]], L = RIG_LENS;
  let fx = face[0] - L[0], fz = face[2] - L[2]; const n = Math.hypot(fx, fz); fx /= n; fz /= n;
  const Lf: V3 = [fz, 0, -fx], HOOD = 0.1, D = 0.26, W = 0.32, H = 0.28;
  const bc: V3 = [L[0] - fx * (HOOD + D / 2), L[1], L[2] - fz * (HOOD + D / 2)];
  const N: V3 = [Math.sin(SCREEN_YAW), 0, Math.cos(SCREEN_YAW)];
  // a monitor whose bottom clears the body's top is TOP-MOUNTED on a post (no push); otherwise it flips out of the back-left corner
  const topMount = SCREEN_C[1] - SCREEN_H / 2 - 0.045 > L[1] + H / 2 + 0.03;
  let push = 0;
  if (!topMount) for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) {
    const p: V3 = [bc[0] + Lf[0] * a * W / 2 + fx * b * D / 2, bc[1] + c * H / 2, bc[2] + Lf[2] * a * W / 2 + fz * b * D / 2];
    push = Math.max(push, (p[0] - SCREEN_C[0]) * N[0] + (p[2] - SCREEN_C[2]) * N[2] + 0.05);
  }
  const sc: V3 = [SCREEN_C[0] + N[0] * push, SCREEN_C[1], SCREEN_C[2] + N[2] * push];
  const socket: V3 = [bc[0] - Lf[0] * (W / 2 + 0.02), bc[1] - 0.06, bc[2] - Lf[2] * (W / 2 + 0.02)];
  return { F: [fx, 0, fz] as V3, Lf, yaw: Math.atan2(fx, fz), bc, W, H, D, HOOD, N, sc, push, socket, topMount };
})();
export class SuperCam {
  root = new THREE.Group();
  private scr = new Dyn(SCR_PX.w, SCR_PX.h); private scrMat: THREE.MeshBasicMaterial; private rec: THREE.MeshBasicMaterial; private flash: THREE.Mesh; private flashMat: THREE.MeshBasicMaterial;
  constructor() {
    const r = this.root, Rf = rigFrame;
    // ---- the camera head (local: +z = the lens axis, +x = the camera's left, origin = THE LENS) ----
    const head = new THREE.Group(); head.position.set(...RIG_LENS); head.rotation.y = Rf.yaw; r.add(head);
    const B = new Batch(0.14), slate = GL_PAL.camBody, dk = GL_PAL.camDk, zc = -(Rf.HOOD + Rf.D / 2);
    B.add(place(rbox(Rf.W, Rf.H, Rf.D, 0.03), 0, 0, zc), slate);                                                 // the chunky box
    B.add(place(rbox(Rf.W + 0.012, 0.05, Rf.D * 0.7, 0.012), 0, -Rf.H / 2 + 0.02, zc), dk);                       // the base plate
    for (let i = 0; i < 6; i++) B.add(place(rbox(Rf.W * 0.7, 0.04, 0.012, 0.004), 0, Rf.H / 2 + 0.018, zc - Rf.D * 0.35 + i * Rf.D * 0.14), dk); // cooling fins
    B.add(place(rbox(0.05, 0.05, 0.03, 0.008), 0.09, Rf.H / 2 + 0.06, zc - 0.07), dk); B.add(place(rbox(0.05, 0.05, 0.03, 0.008), 0.09, Rf.H / 2 + 0.06, zc + 0.07), dk);
    B.add(place(rbox(0.04, 0.03, 0.2, 0.01), 0.09, Rf.H / 2 + 0.085, zc), dk);                                    // the carry handle (boxy)
    // the SQUARE lens hood + its frame ring
    const hs = 0.24, ht = 0.025, hz0 = -Rf.HOOD, hz1 = 0.035, hl = hz1 - hz0, hc = (hz0 + hz1) / 2;
    B.add(place(rbox(hs, ht, hl, 0.006), 0, hs / 2 - ht / 2, hc), "#18181e"); B.add(place(rbox(hs, ht, hl, 0.006), 0, -hs / 2 + ht / 2, hc), "#18181e");
    B.add(place(rbox(ht, hs, hl, 0.006), hs / 2 - ht / 2, 0, hc), "#18181e"); B.add(place(rbox(ht, hs, hl, 0.006), -hs / 2 + ht / 2, 0, hc), "#18181e");
    B.add(place(rbox(hs * 0.86, hs * 0.86, 0.02, 0.01), 0, 0, -0.03), "#202026");                                 // the hood's back wall
    B.add(torusZ(0.088, 0.012, 0, 0, -0.012, 48, 10), GL_PAL.lensRing, "gloss");                                  // the teal ring
    B.add(cylZ(0.082, 0.02, 0, 0, -0.02, 40), GL_PAL.lens, "gloss");                                              // the black glass
    // side dials (short + wide) + the cable socket (camera's right side)
    for (const [y, z] of [[0.05, zc - 0.05], [-0.04, zc + 0.04]]) { B.add(cylX(0.034, 0.02, Rf.W / 2 + 0.01, y, z, 20), dk); B.add(cylX(0.02, 0.012, Rf.W / 2 + 0.024, y, z, 16), "#c8ccd4", "chrome"); }
    B.add(place(rbox(0.03, 0.05, 0.05, 0.008), -Rf.W / 2 - 0.012, -0.06, zc), "#c8ccd4", "chrome");
    B.build(head);
    const gl = mk(new THREE.CircleGeometry(0.03, 20), new THREE.MeshBasicMaterial({ color: "#9ad8ff", transparent: true, opacity: 0.55, toneMapped: false }), false);
    gl.position.set(0.03, 0.03, -0.0085); gl.layers.set(NOINK); head.add(gl);                                    // a glint in the glass
    this.rec = new THREE.MeshBasicMaterial({ color: "#ff2a2a", toneMapped: false });
    const rec = mk(sph(0.016, 0, 0, 0, 1, 1, 0.6, 14), this.rec, false); rec.position.set(Rf.W / 2 - 0.04, Rf.H / 2 - 0.04, -Rf.HOOD + 0.004); head.add(rec);
    this.flashMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3), transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    this.flash = mk(new THREE.RingGeometry(0.07, 0.11, 40), this.flashMat, false); this.flash.position.z = 0.04; this.flash.layers.set(NOINK); head.add(this.flash);
    // ---- THE FLIP-OUT MONITOR (world: centre rigFrame.sc, facing SCREEN_YAW) ----
    const mon = new THREE.Group(); mon.position.set(...Rf.sc); mon.rotation.y = SCREEN_YAW; r.add(mon);
    const Bm = new Batch(0.12), bw = SCREEN_W + 0.06, bh = SCREEN_H + 0.06;
    Bm.add(place(rbox(bw, bh, 0.045, 0.016), 0, 0, -0.024), dk);                                                  // the bezel
    Bm.add(place(rbox(bw + 0.01, 0.014, 0.06, 0.006), 0, bh / 2 + 0.002, 0.012), "#18181e");                       // the sun visor (top)
    Bm.add(place(rbox(0.05, 0.08, 0.05, 0.01), 0, 0, -0.07), dk);                                                  // the swivel boss
    Bm.build(mon);
    this.scrMat = new THREE.MeshBasicMaterial({ map: this.scr.tex, toneMapped: false });
    const sm = mk(new THREE.PlaneGeometry(SCREEN_W, SCREEN_H), this.scrMat, false); sm.position.z = 0.0; mon.add(sm);
    // the mount: a boxy post from the body's top (top-mounted monitor) or a hinge arm from the body's back-left corner (flip-out)
    const Ba = new Batch(0.12);
    if (Rf.topMount) {
      const yb = RIG_LENS[1] + Rf.H / 2, yt = Rf.sc[1] - SCREEN_H / 2 - 0.03;
      Ba.add(place(rbox(0.05, Math.max(0.02, yt - yb + 0.02), 0.05, 0.01), Rf.sc[0], (yb + yt) / 2, Rf.sc[2]), dk, "gloss");
      Ba.add(place(rbox(0.1, 0.03, 0.08, 0.01), Rf.sc[0], yt, Rf.sc[2]), "#c8ccd4", "chrome");
    } else {
      const hp: V3 = [Rf.bc[0] + Rf.Lf[0] * Rf.W / 2 - Rf.F[0] * Rf.D * 0.38, Rf.bc[1] + 0.02, Rf.bc[2] + Rf.Lf[2] * Rf.W / 2 - Rf.F[2] * Rf.D * 0.38];
      const mb: V3 = [Rf.sc[0] - Rf.N[0] * 0.07, Rf.sc[1], Rf.sc[2] - Rf.N[2] * 0.07];
      Ba.add(rod3(hp, mb, 0.018, 6), dk, "gloss"); Ba.add(sph(0.03, ...hp, 1, 1, 1, 12), "#c8ccd4", "chrome");
    }
    Ba.build(r);
    // ---- THE TRIPOD (dark gunmetal, square legs, silver clamps, rubber feet), centred under the camera body ----
    const Bt = new Batch(0.12), gm = "#3a3e48", cx = Rf.bc[0], cz = Rf.bc[2], yTop = RIG_LENS[1] - Rf.H / 2 - 0.035, yHub = yTop - 0.26;
    Bt.add(place(rbox(0.15, 0.04, 0.15, 0.01), cx, yTop + 0.015, cz), dk);                                         // the pan head
    Bt.add(place(rbox(0.06, 0.06, 0.06, 0.012), cx, yTop - 0.02, cz), "#c8ccd4", "chrome");
    Bt.add(place(rbox(0.045, yTop - yHub, 0.045, 0.008), cx, (yTop + yHub) / 2, cz), gm, "gloss");                // the centre column
    Bt.add(place(rbox(0.11, 0.07, 0.11, 0.014), cx, yHub, cz), gm, "gloss");                                        // the hub
    const legA = Math.atan2(RIG_L[0] - cx, RIG_L[2] - cz) + Math.PI;                                                // one leg points away from the lens side
    for (let i = 0; i < 3; i++) {
      const a = legA + (i * Math.PI * 2) / 3, top: V3 = [cx + 0.05 * Math.sin(a), yHub - 0.01, cz + 0.05 * Math.cos(a)], foot: V3 = [cx + 0.36 * Math.sin(a), 0.03, cz + 0.36 * Math.cos(a)];
      const dx = foot[0] - top[0], dy = foot[1] - top[1], dz = foot[2] - top[2], Lg = Math.hypot(dx, dy, dz);
      const leg = rbox(0.034, Lg, 0.034, 0.006, 2); leg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz).normalize()));
      leg.translate((top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2, (top[2] + foot[2]) / 2); Bt.add(leg, gm, "gloss");
      const mid: V3 = [top[0] + dx * 0.5, top[1] + dy * 0.5, top[2] + dz * 0.5];
      Bt.add(place(rbox(0.05, 0.05, 0.05, 0.01), ...mid), "#c8ccd4", "chrome");                                     // the leg clamps
      Bt.add(place(rbox(0.06, 0.035, 0.06, 0.01), foot[0], 0.018, foot[2]), "#141418", "rubber");                    // the rubber feet
      Bt.add(rod3([cx, yHub - 0.2, cz], [top[0] + dx * 0.55, top[1] + dy * 0.55, top[2] + dz * 0.55], 0.008, 6), "#c8ccd4", "chrome"); // the spreaders
    }
    Bt.build(r);
    r.traverse((m) => { m.frustumCulled = false; });
    this.scr.set("dev0", (g) => drawScreen(g, 0));
  }
  /** on (0..1 the image's development), glow (its brightness), flash (envelope 374), rec (0..1 the REC lamp) */
  update(on: number, glow: number, flash: number, rec: number) {
    const step = on <= 0 ? 0 : on >= 1 ? 1 : Math.ceil(on * 9) / 9;
    this.scr.set(`dev${step.toFixed(3)}`, (g) => drawScreen(g, step));
    const k = on > 0 ? 0.95 + 0.45 * glow * on : 0.9;
    this.scrMat.color.setRGB(k, k, k);
    this.rec.color.set("#401010").lerp(new THREE.Color(2.4, 0.25, 0.2), rec);
    this.flashMat.opacity = Math.min(1, flash * 1.4); this.flash.visible = flash > 0.02; this.flash.scale.setScalar(1 + 1.4 * (1 - flash));
  }
}
