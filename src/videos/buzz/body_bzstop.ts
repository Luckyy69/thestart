// OWNER: agent b (interior / props). THE BUS STOP's gag machines (local to STOP; shots 1, 3, 4):
//   Board9      THE "9/10" ARRIVAL BOARD face on the pole's housing (sets): a dark LED face, an amber bus glyph (dark board idle) that shrinks
//               away as "9" + "/10" POP in (countAt.on 126-132, overshoot), "9" punches + flares on "nine" 128, "/10" on "ten" 142.
//   Gauge       THE SCREEN-TIME GAUGE in the shelter's near-end AD PANEL: a teal light-box frame, the cream poster ("SCREEN" / "TIME" + the
//               dial), back-lit at dusk; the chunky ink NEEDLE (gaugeAt.angle; trembles once it slams into the red), the hub cap (a tiny
//               phone icon), the red zone's glow (gaugeAt.red).
//   StreetLamp  THE STREETLAMP HEAD on the sets' arm end: a dark green lantern shade, a glass bowl, THE BULB (dead grey -> hot warm on
//               lampAt.on: the flicker 393-402, off 668-676) + a soft glow (lightfx adds the pool).
import * as THREE from "three";
import { BZ_PAL, BOARD9_W, BOARD9_H, AD_W, AD_H, V3 } from "./story";
import { Batch, glassMesh, cylY, sph } from "./body_mat";
import { mk, texMat, colMat, hotMat, rrShape, extrude, lathe, fxCard, glowDot, cl01, mixHex } from "./body_bzkit";
import { board9FaceTex, board9BusTex, board9PartTex, board9PartCentre, gaugePosterTex, gaugeRedGlowTex, hubTex, GAUGE_LAY } from "./body_bzart";

// ---------------------------------------------------------------- THE "9/10" BOARD
export class Board9 {
  root = new THREE.Group();
  private bus: THREE.Mesh; private nine: THREE.Mesh; private ten: THREE.Mesh;
  constructor(face: V3) {
    this.root.position.set(...face);
    const W = BOARD9_W, H = BOARD9_H;
    const f = mk(new THREE.PlaneGeometry(W, H), texMat(board9FaceTex(), 0.32, { shininess: 70, specular: new THREE.Color(0.3, 0.3, 0.3) }), false);
    this.root.add(f);
    this.bus = fxCard(W, H, board9BusTex(), { hot: 1.5, order: 5 }); this.bus.position.z = 0.004; this.root.add(this.bus);
    const part = (p: "9" | "/10") => {
      const [u, v] = board9PartCentre(p), cx = (u - 0.5) * W, cy = (0.5 - v) * H;
      const m = fxCard(W, H, board9PartTex(p), { hot: 1.6, order: 6 }); m.geometry.translate(-cx, -cy, 0); m.position.set(cx, cy, 0.006); this.root.add(m); return m;
    };
    this.nine = part("9"); this.ten = part("/10");
  }
  /** on (0..1.12), nine / ten (punch envelopes) */
  /** glyph (0..1 the idle bus glyph's light: dark under the hook text 0-98 + over THE LOOP, so no bright sign sits beside the letters) */
  update(on: number, nine: number, ten: number, glyph = 1) {
    const k = cl01(on / 0.25);           // the bus glyph shrinks away over the first quarter of the pop
    this.bus.visible = k < 0.999 && glyph > 0.01; this.bus.scale.setScalar(Math.max(0.001, 1 - k));
    const bm = this.bus.material as THREE.MeshBasicMaterial; bm.opacity = glyph; bm.color.setScalar(1.5 * glyph);
    const set = (m: THREE.Mesh, bump: number) => {
      m.visible = on > 0.005; m.scale.setScalar(Math.max(0.001, on * (1 + 0.2 * bump)));
      (m.material as THREE.MeshBasicMaterial).color.setScalar(1.6 + 1.4 * bump);
    };
    set(this.nine, nine); set(this.ten, ten);
  }
}

// ---------------------------------------------------------------- THE SCREEN-TIME GAUGE
/** the dial hub in panel-local metres (origin = the ad panel centre AD_C) */
export const GAUGE_HUB_LOCAL: V3 = [0, GAUGE_LAY.hubY, 0.045];
export class Gauge {
  root = new THREE.Group();
  private needle = new THREE.Group(); private glow: THREE.Mesh; private poster: THREE.MeshPhongMaterial;
  /** (QA B11) a plain poster over the gauge outside shot 3: no cropped "SCREEN TIME" letters at the frame edge in the hook / queue / loop */
  private blank: THREE.Mesh; private hub!: THREE.Group;
  constructor(adC: V3) {
    const r = this.root; r.position.set(...adC);
    const W = AD_W, H = AD_H, F = 0.07;
    // the teal light-box frame (a rounded ring, proud of the sets' end panel)
    const ring = rrShape(W + 2 * F, H + 2 * F, 0.06); ring.holes.push(rrShape(W, H, 0.025) as unknown as THREE.Path);
    const fr = mk(extrude(ring, 0.06, 0.012), colMat(BZ_PAL.shelterDk, { shininess: 60 }, 0.1)); fr.position.z = 0.03; r.add(fr);
    // the poster (back-lit: its emissive rises at dusk)
    this.poster = texMat(gaugePosterTex(), 0.28);
    const p = mk(new THREE.PlaneGeometry(W, H), this.poster, false); p.position.z = 0.012; r.add(p);
    // the red-zone glow (additive, over the poster, under the needle)
    const R = GAUGE_LAY.R;
    this.glow = fxCard(R * 2.3, R * 2.3, gaugeRedGlowTex(), { add: true, hot: 1.6, order: 5 }); this.glow.position.set(0, GAUGE_LAY.hubY, 0.016); r.add(this.glow);
    // THE NEEDLE (a chunky ink arrow, a red tip, a counterweight tail) + the hub cap
    this.needle.position.set(...GAUGE_HUB_LOCAL); r.add(this.needle);
    const s = new THREE.Shape(), L = R * 0.86, T = R * 0.22, w0 = 0.032;
    s.moveTo(-w0, -T); s.lineTo(w0, -T); s.lineTo(w0 * 0.75, 0); s.lineTo(0.009, L - 0.03); s.lineTo(0, L); s.lineTo(-0.009, L - 0.03); s.lineTo(-w0 * 0.75, 0); s.closePath();
    const B = new Batch(0.25);
    B.add(extrude(s, 0.016, 0.004), BZ_PAL.needle, "gloss");
    B.add(sph(0.04, 0, -T, 0, 1, 1, 0.5, 18), BZ_PAL.needle, "gloss");
    B.build(this.needle);
    const tip = new THREE.Shape(); tip.moveTo(0.02, L - 0.1); tip.lineTo(0.009, L - 0.03); tip.lineTo(0, L); tip.lineTo(-0.009, L - 0.03); tip.lineTo(-0.02, L - 0.1); tip.closePath();
    const tm = mk(extrude(tip, 0.02, 0.004), colMat(BZ_PAL.gaugeRed, {}, 0.3), false); this.needle.add(tm);
    const hub = new THREE.Group(); this.hub = hub; hub.position.set(0, GAUGE_LAY.hubY, 0.06); r.add(hub);
    const hb = mk(cylY(0.062, 0.03, 0, 0, 0, 32).rotateX(Math.PI / 2), colMat("#3a3448", { shininess: 80 }, 0.05)); hub.add(hb);
    const hf = mk(new THREE.CircleGeometry(0.058, 40), texMat(hubTex(), 0.35), false); hf.position.z = 0.0155; hub.add(hf);
    this.blank = mk(new THREE.PlaneGeometry(W, H), colMat(BZ_PAL.ad, {}, 0.3), false); this.blank.position.z = 0.02; r.add(this.blank);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  /** angle (rad, 0 = up, clockwise +), red (0..1), backlight (0..1 dusk), tremble (0..1), show (false: the plain poster) */
  update(angle: number, red: number, backlight: number, f: number, show = true) {
    this.blank.visible = !show; this.needle.visible = show; this.hub.visible = show;
    this.needle.rotation.z = -(angle + 0.03 * red * Math.sin(f * 2.3) * Math.sin(f * 0.71 + 1));
    const mat = this.glow.material as THREE.MeshBasicMaterial;
    this.glow.visible = show && red > 0.01; mat.opacity = red * (0.8 + 0.2 * Math.sin(f * 0.9)); mat.color.setScalar(1.6);
    const e = 0.28 + 0.42 * backlight; this.poster.emissive.setRGB(e, e * 0.97, e * 0.9);
  }
}

// ---------------------------------------------------------------- THE STREETLAMP HEAD + BULB
export class StreetLamp {
  root = new THREE.Group();
  private bulb: THREE.Mesh; private halo: THREE.Sprite; private bowl: THREE.Mesh;
  /** head = LAMP_HEAD (the arm end, local to STOP); bulb = where the bulb sits */
  constructor(head: V3, bulb: V3) {
    const r = this.root; r.position.set(...head);
    const by = bulb[1] - head[1];
    const B = new Batch(0.18);
    // the hanger + the knob + the dome shade (dark green, a cream inner skirt)
    B.add(cylY(0.022, 0.08, 0, 0.02, 0, 12), BZ_PAL.lampPost, "gloss");
    B.add(sph(0.035, 0, 0.07, 0, 1, 1, 1, 14), BZ_PAL.lampPost, "gloss");
    B.add(lathe([[0, 0.03], [0.05, 0.03], [0.09, 0.0], [0.17, -0.06], [0.23, -0.1], [0.24, -0.115], [0.0, -0.115]], 40), BZ_PAL.lampPost, "gloss");
    B.add(lathe([[0.235, -0.115], [0.235, -0.13], [0.2, -0.13], [0.2, -0.118]], 40), "#c8a040", "brass");
    B.build(r);
    // the glass bowl under the shade (NOINK glass; warm when lit)
    this.bowl = glassMesh(sph(0.15, 0, -0.13, 0, 1, 0.55, 1, 28), "#fff4d8", 0.35, 0.5); r.add(this.bowl);
    // THE BULB
    this.bulb = mk(sph(0.065, 0, by, 0, 1, 1.15, 1, 20), hotMat("#3c3a3a", 1), false); r.add(this.bulb);
    this.halo = glowDot("streetlamp", "rgba(255,240,190,1)", "rgba(255,190,90,0.35)"); this.halo.position.set(0, by, 0.02); this.halo.scale.setScalar(0.9); r.add(this.halo);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  update(on: number) {
    const c = mixHex("#3c3a3a", BZ_PAL.lampBulb, cl01(on * 1.4)).multiplyScalar(1 + 2.4 * on);
    (this.bulb.material as THREE.MeshBasicMaterial).color.copy(c);
    this.halo.visible = on > 0.01; (this.halo.material as THREE.SpriteMaterial).opacity = 0.85 * on; this.halo.scale.setScalar(0.6 + 0.5 * on);
    (this.bowl.material as THREE.MeshPhongMaterial).emissive.set("#fff4d8").multiplyScalar(0.28 + 0.9 * on);
  }
}
