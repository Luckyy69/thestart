// OWNER: agent b (interior / props). THE NOSE HQ gag machines of "Home Smell" (shot 2; local to NOSE; body.ts holds the contracts):
//   NostrilSky  ONE painted sky canvas behind BOTH nostril windows: day -> dusk -> night (stars) -> dawn, three quick time-lapse days
//               318-392: the sun + moon ride one big wheel (the sun sets screen-right behind the hills, the moon rises), clouds race
//   NewsDesk    a chunky CURVED retro purple desk (dark top slab, a glowing pink trim strip, a recessed kick base) with THE NOSE EMBLEM
//   Mic         a retro chrome desk mic (heavy base, stem, yoke, a ribbed pill capsule) whose capsule centre = micAt.head
//   SmellBell   a BIG brass counter bell (walnut plinth, post, flared dome, plunger knob) that shakes + rings on every DING (the plunger
//               jumps), and THE SOCK: a big red-and-cream striped sock that drops from above on "mutes" (419-425, gravity + a squash)
//               and swallows the bell (it hangs there, still)
//   MuteButton  THE BIG RED BUTTON: a yellow box, the cream "MUTE" plate on its front (>= 6 % in C2mute), a fat red mushroom cap on a
//               collar (cap top = muteAt.C), a flipped-open clear safety cover behind it; the cap SQUASHES on the slam + LIGHTS red after
import * as THREE from "three";
import { SM_PAL, NOSE, NOSTRIL_C, HQ_BACK_Z, DESK_L, DESK_W, DESK_D, DESK_H, MIC_L, MIC_HEAD_DY, BELL_L, BELL_DY, BELL_R, MUTE_L, MUTE_W, MUTE_CAP_DY, MUTE_TEXT_H, V3 } from "./story";
import { Batch, cylY, sph } from "./body_mat";
import { rbox } from "./body_kit";
import { twoTone } from "../bridge/shade";
import { Dyn } from "./props_tex";
import { SKY_PX, drawSky, mutePlateTex, stripeTex } from "./body_smart";
import { crv, tubeUV, lathe, mk, paint, tex, basic, glowSpr, capR } from "./body_smgeo";

const TAU = Math.PI * 2;
const deg = (d: number) => (d * Math.PI) / 180;

// ======================================================================================================================
export const SKY = { y: NOSTRIL_C[0][1], z: HQ_BACK_Z - 0.5, w: 2.6, h: 1.95, sun0: deg(52) };
export class NostrilSky {
  root = new THREE.Group(); private dyn = new Dyn(SKY_PX.w, SKY_PX.h);
  constructor() {
    const m = mk(new THREE.PlaneGeometry(SKY.w, SKY.h), basic(this.dyn.tex), this.root, 0, SKY.y, SKY.z);
    m.castShadow = false; m.receiveShadow = false;
    this.update(253);
  }
  /** f = the frame: the time-lapse wheel phase c (0..3 over 318-392), night + dusk from c */
  update(f: number) {
    const c = f >= 318 && f < 392 ? ((f - 318) / 74) * 3 : f >= 392 ? 3 : 0;
    const d = 0.5 - 0.5 * Math.cos(c * TAU);                  // = hqAt.day
    const night = smooth01((d - 0.42) / 0.5), dusk = Math.max(0, 1 - Math.abs(d - 0.45) / 0.35) * 0.9;
    const sunA = SKY.sun0 - c * TAU, drift = f * 1.4 + (f >= 318 ? Math.min(74, f - 318) * 16 : 0);
    const key = [Math.round(sunA * 200), Math.round(drift)].join("|");
    this.dyn.set(key, (g) => drawSky(g, night, dusk, sunA, sunA + Math.PI, drift));
  }
}
const smooth01 = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

// ======================================================================================================================
/** the desk's annular sector: centre behind it, the front arc bulging toward the lens */
export const DESKG = { Rc: 1.6, cz: DESK_L[2] - 1.6 };
const sector = (ri: number, ro: number, a: number) => {
  const s = new THREE.Shape(), n = 32;
  // shape coords (x, s) with s = -z (relative to the arc centre)
  for (let i = 0; i <= n; i++) { const t = -a + (2 * a * i) / n; if (i) s.lineTo(Math.sin(t) * ro, -Math.cos(t) * ro); else s.moveTo(Math.sin(t) * ro, -Math.cos(t) * ro); }
  for (let i = n; i >= 0; i--) { const t = -a + (2 * a * i) / n; s.lineTo(Math.sin(t) * ri, -Math.cos(t) * ri); }
  s.closePath(); return s;
};
const extrudeUp = (shape: THREE.Shape, y0: number, h: number, bevel = 0.008) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth: h - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 32 });
  g.rotateX(-Math.PI / 2);   // rotateX(-90): (x, y, z) -> (x, z, -y): the extrusion goes UP, world z = -shape y
  g.translate(0, y0 + bevel, 0);
  return g;
};
export class NewsDesk {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.22), Rc = DESKG.Rc, ro = Rc + DESK_D / 2, ri = Rc - DESK_D / 2, a = Math.asin(DESK_W / 2 / ro);
    const g0 = new THREE.Group(); g0.position.set(0, 0, DESKG.cz); R.add(g0);
    const sh = (ri2: number, ro2: number, a2: number) => sector(ri2, ro2, a2);
    B.add(extrudeUp(sh(ri + 0.03, ro - 0.035, a - 0.012), 0, 0.075, 0.01), SM_PAL.deskTop);                      // the recessed kick base
    B.add(extrudeUp(sh(ri, ro, a), 0.075, DESK_H - 0.05 - 0.075, 0.012), SM_PAL.desk);                            // the body
    B.add(extrudeUp(sh(ro - 0.005, ro + 0.012, a - 0.004), 0.6, 0.04, 0.006), "#ff8ab0");                          // the trim strip
    B.add(extrudeUp(sh(ri - 0.025, ro + 0.035, a + 0.02), DESK_H - 0.05, 0.05, 0.012), SM_PAL.deskTop);          // the top slab
    B.build(g0);
    // the trim strip glows softly (a second pass: emissive pink)
    // (QA fix B#13) no emblem on the desk front: under the captions it read as a TV-channel ident; the plain desk + its glowing trim
    R.traverse((o) => { o.frustumCulled = false; });
  }
}
/** the desk's front surface z at a given x (local to NOSE): for placing things on the desk front edge */
export const deskFrontZ = (x: number) => DESKG.cz + Math.sqrt(Math.max(0, (DESKG.Rc + DESK_D / 2) ** 2 - x * x));

// ======================================================================================================================
export class Mic {
  root = new THREE.Group();
  constructor() {
    const B = new Batch(0.2), [x, y, z] = MIC_L, hy = y + MIC_HEAD_DY;
    B.add(lathe([[0, 0], [0.06, 0], [0.064, 0.008], [0.058, 0.02], [0.03, 0.028], [0.012, 0.034], [0, 0.034]], 32).translate(x, y, z), "#3a3a4a", "chrome");
    B.add(cylY(0.0075, hy - y - 0.09, x, y + 0.034 + (hy - y - 0.09) / 2, z, 12), "#c8ccd4", "chrome");             // the stem
    B.build(this.root);
    // the yoke (a U around the capsule) + the ribbed pill capsule
    const yoke = new THREE.TorusGeometry(0.05, 0.0065, 8, 24, Math.PI); yoke.rotateZ(Math.PI); yoke.rotateY(Math.PI / 2); yoke.translate(x, hy - 0.002, z);
    const cm = paint("#c8ccd4", { spec: 1, shin: 120, glow: 0.2 }), dm = paint(SM_PAL.mic, { spec: 0.4, shin: 40 });
    mk(yoke, cm, this.root);
    mk(new THREE.CapsuleGeometry(0.036, 0.05, 6, 18), cm, this.root, x, hy + 0.012, z);
    for (let i = 0; i < 5; i++) { const r = mk(new THREE.TorusGeometry(0.0372, 0.0042, 6, 24), dm, this.root, x, hy - 0.016 + i * 0.014, z); r.rotation.x = Math.PI / 2; }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}

// ======================================================================================================================
const BELLG = { plinthR: 0.135, plinthH: 0.045 };
export class SmellBell {
  root = new THREE.Group(); private dome = new THREE.Group(); private plunger = new THREE.Group(); private sock = new THREE.Group();
  private sockMesh: THREE.Mesh;
  constructor() {
    const [x, y, z] = BELL_L, R = this.root; R.position.set(x, y, z);
    const B = new Batch(0.2);
    B.add(lathe([[0, 0], [BELLG.plinthR, 0], [BELLG.plinthR + 0.006, 0.01], [BELLG.plinthR + 0.006, BELLG.plinthH - 0.012], [BELLG.plinthR - 0.008, BELLG.plinthH], [0, BELLG.plinthH]], 40), "#7a4a2a");
    B.add(cylY(0.026, BELL_DY - BELLG.plinthH + 0.01, 0, BELLG.plinthH + (BELL_DY - BELLG.plinthH) / 2, 0, 16), SM_PAL.bellDk, "brass");
    B.add(lathe([[0, BELL_DY - 0.02], [0.05, BELL_DY - 0.012], [0.05, BELL_DY], [0, BELL_DY]], 24), SM_PAL.bellDk, "brass");
    B.build(R);
    // the dome (rim at the dome centre height, flared lip; the group's origin = the dome centre so it shakes about it)
    const r = BELL_R, prof: [number, number][] = [];
    prof.push([r * 1.08, -0.012], [r * 1.1, 0.0], [r * 1.0, 0.012]);
    for (let i = 1; i <= 14; i++) { const t = (i / 14) * (Math.PI / 2); prof.push([Math.cos(t) * r * 0.98, 0.012 + Math.sin(t) * r * 0.98]); }
    prof.push([0, 0.012 + r * 0.98]);
    const bm = paint(SM_PAL.bell, { spec: 1.0, shin: 110, glow: 0.26 });
    mk(lathe(prof, 48), bm, this.dome);
    mk(new THREE.TorusGeometry(r * 1.09, 0.01, 8, 48).rotateX(Math.PI / 2), paint(SM_PAL.bellDk, { spec: 0.9, shin: 90 }), this.dome, 0, -0.004, 0);
    // a bright highlight blob (cartoon shine)
    const hl = mk(sph(0.022, 0, 0, 0, 1.6, 1, 0.5, 12), paint("#fff8d8", { glow: 0.9 }), this.dome, -0.045, 0.085, 0.07); hl.rotation.set(-0.6, -0.5, 0.5); hl.castShadow = false;
    this.dome.position.set(0, BELL_DY, 0); R.add(this.dome);
    // the plunger (pops up out of the dome top)
    mk(cylY(0.009, 0.05, 0, 0.025, 0, 10), paint(SM_PAL.bellDk, { spec: 0.9, shin: 90 }), this.plunger);
    mk(sph(0.024, 0, 0.055, 0, 1, 0.7, 1, 16), paint("#2e2440", { spec: 0.6, shin: 60 }), this.plunger);
    this.plunger.position.set(0, BELL_DY + 0.012 + r * 0.98 - 0.02, 0); R.add(this.plunger);
    // THE SOCK (pulled over the bell: a wide leg round the dome, the foot flopping over to screen-right; open ribbed cuff at the bottom)
    const c = crv([[0, -0.13, 0], [0, -0.02, 0], [0, 0.1, 0.002], [0.035, 0.175, 0.006], [0.115, 0.18, 0.016], [0.185, 0.12, 0.03], [0.21, 0.035, 0.05]]);
    const sockR = (u: number): [number, number] => {
      const leg = 0.152, toe = 0.07, k = u < 0.42 ? leg : leg + (toe - leg) * smooth01((u - 0.42) / 0.5);
      const cuff = u < 0.08 ? 1 + 0.06 * (1 - u / 0.08) : 1;
      return [k * cuff * capR(u, 0.12), k * cuff * (u < 0.42 ? 1 : 0.8) * capR(u, 0.12)];
    };
    const st = stripeTex("bellsock", { base: SM_PAL.sockA, stripe: SM_PAL.stripeCream, toe: "#2e2440", cuff: "#fff4e4", n: 6, toeAt: 0.86 });
    this.sockMesh = mk(tubeUV(c, 64, 28, sockR, [0, 0, 1]), tex(st, 0.2, THREE.DoubleSide), this.sock);
    this.sock.position.set(0, BELL_DY, 0); this.sock.visible = false; R.add(this.sock);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  /** ring 0..1 (the shake), dings: frames of the dings, f, muffleDrop: frames since 419 (< 0 = not yet) */
  update(f: number, ring: number, dingF: number[], muffleT: number) {
    const s = ring * Math.sin(f * 2.4);
    this.dome.rotation.z = 0.2 * s; this.dome.rotation.x = 0.08 * ring * Math.sin(f * 1.9 + 1);
    this.dome.position.y = BELL_DY + 0.006 * Math.abs(s);
    // the plunger jumps DOWN on each ding then springs back
    let pd = 0;
    for (const d of dingF) if (f >= d - 2 && f < d + 8) pd = Math.max(pd, f < d ? (f - (d - 2)) / 2 : Math.exp(-(f - d) / 2.5));
    this.plunger.position.y = BELL_DY + 0.012 + BELL_R * 0.98 - 0.02 - 0.03 * pd + 0.006 * Math.abs(s);
    this.plunger.rotation.z = this.dome.rotation.z * 0.8;
    // THE SOCK: falls with gravity 419 -> 425 from well above the frame, lands with a squash + a jiggle, then hangs still
    if (muffleT < 0) { this.sock.visible = false; return; }
    this.sock.visible = true;
    // (QA-B A6 / C18) it enters INSIDE the frame (below the watermark band) with a quick scale-in, and is 0.82x (the bell's base peeks out)
    const D = 6, H0 = 0.72, SK = 0.82;
    if (muffleT < D) { const u = muffleT / D, gr = SK * (0.55 + 0.45 * Math.min(1, (muffleT + 1) / 3)); this.sock.position.y = BELL_DY + H0 * (1 - u * u); this.sock.scale.set(0.96 * gr, 1.06 * gr, 0.96 * gr); this.sock.rotation.z = 0.15 * (1 - u); }
    else {
      const k = muffleT - D, sq = Math.exp(-k / 3.2) * Math.cos(k * 1.1);
      this.sock.position.y = BELL_DY - 0.012 * Math.max(0, sq); this.sock.scale.set(SK * (1 + 0.12 * sq), SK * (1 - 0.18 * sq), SK * (1 + 0.12 * sq)); this.sock.rotation.z = 0.03 * sq;
    }
  }
}

// ======================================================================================================================
const MB = { h: 0.15, d: 0.25, collar: 0.016, capR: 0.105 };
export class MuteButton {
  root = new THREE.Group(); private cap = new THREE.Group(); private capMat: THREE.MeshPhongMaterial; private glow: THREE.Sprite; private led: THREE.MeshPhongMaterial;
  constructor() {
    const [x, y, z] = MUTE_L, R = this.root; R.position.set(x, y, z);
    const B = new Batch(0.24);
    { const g = rbox(MUTE_W, MB.h, MB.d, 0.02, 3); g.translate(0, MB.h / 2, 0); B.add(g, SM_PAL.muteBox); }
    { const g = rbox(MUTE_W + 0.016, 0.018, MB.d + 0.016, 0.008, 2); g.translate(0, 0.009, 0); B.add(g, "#e0a010"); }
    B.add(cylY(MB.capR + 0.012, MB.collar, 0, MB.h + MB.collar / 2, 0, 40), "#3a3a4a", "gloss");
    // the flip-open safety cover's hinge barrel at the back edge
    B.add(new THREE.CylinderGeometry(0.008, 0.008, MUTE_W * 0.8, 10).rotateZ(Math.PI / 2).translate(0, MB.h + 0.006, -MB.d / 2 + 0.01), "#c8ccd4", "chrome");
    B.build(R);
    // the plate (front face)
    const pl = mk(new THREE.PlaneGeometry(MUTE_W - 0.022, MUTE_TEXT_H), tex(mutePlateTex(), 0.42), R, 0, MUTE_TEXT_H / 2 + 0.004, MB.d / 2 + 0.0035); pl.castShadow = false;
    // the red mushroom cap (top = MUTE_CAP_DY), its own material so it can light up
    const capH = MUTE_CAP_DY - MB.h - MB.collar, rc = MB.capR, prof: [number, number][] = [[0, 0], [rc * 0.98, 0], [rc, capH * 0.25]];
    for (let i = 1; i <= 12; i++) { const t = (i / 12) * (Math.PI / 2); prof.push([rc * Math.cos(t), capH * 0.25 + capH * 0.75 * Math.sin(t)]); }
    this.capMat = twoTone(new THREE.MeshPhongMaterial({ color: SM_PAL.mute, specular: new THREE.Color(0.75, 0.75, 0.75), shininess: 80, emissive: new THREE.Color(0.25, 0.03, 0.03) }));
    mk(lathe(prof, 48), this.capMat, this.cap);
    const hl = mk(sph(0.03, 0, 0, 0, 1.5, 0.35, 0.8, 12), paint("#ffd0d0", { glow: 0.9 }), this.cap, -0.035, capH * 0.9, 0.03); hl.castShadow = false;
    this.cap.position.set(0, MB.h + MB.collar, 0); R.add(this.cap);
    // (QA fix A#3) the clear flipped-open safety cover is GONE: standing behind the cap, its pale glass pane read as a hard-edged rectangle
    // and made the reporter's arm look see-through
    // a little indicator LED on the box's top-right corner (off: dark red; lit with the cap)
    this.led = twoTone(new THREE.MeshPhongMaterial({ color: "#8a1818", specular: new THREE.Color(0.6, 0.6, 0.6), shininess: 60, emissive: new THREE.Color(0.1, 0.02, 0.02) }));
    mk(sph(0.012, MUTE_W / 2 - 0.03, MB.h + 0.002, MB.d / 2 - 0.03, 1, 0.6, 1, 10), this.led, R);
    this.glow = glowSpr("rgba(255,120,120,1)", "rgba(255,40,40,0.5)"); this.glow.position.set(0, MUTE_CAP_DY + 0.01, 0.01); this.glow.scale.setScalar(0.001); R.add(this.glow);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(press: number, lit: number) {
    this.cap.scale.set(1 + 0.22 * press, 1 - 0.55 * press, 1 + 0.22 * press);
    this.capMat.emissive.setRGB(0.25 + 0.95 * lit, 0.03 + 0.12 * lit, 0.03 + 0.1 * lit);
    this.led.emissive.setRGB(0.1 + 1.6 * lit, 0.02 + 0.3 * lit, 0.02 + 0.2 * lit);
    this.glow.scale.setScalar(0.001 + 0.42 * lit); (this.glow.material as THREE.SpriteMaterial).opacity = 0.55 * lit;
  }
}
export const muteLocal = (): V3 => [MUTE_L[0], MUTE_L[1] + MUTE_CAP_DY, MUTE_L[2]];
void NOSE;
