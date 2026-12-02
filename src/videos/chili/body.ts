// OWNER: agent b (interior). THE HEAT ALARMS (shot 2, local to MOUTH; shell = sets MOUTHD) + Brain HQ's ALARM SCREEN (shot 3,
// local to HQ; shell = sets HQD):
//   THE HERO ALARM BOX (ALARM_BOX_L, ALARM_BOX_H tall, facing +z; body_alarm.ts): a chunky, cute cream-enamel heat-alarm box
//     (rounded corners, red trim bands, rivets, a hazard band, a round speaker grille, a little dial window whose needle swings
//     into the red on the CLICK, a raised door panel + a chrome hasp), on stubby feet sunk in the tongue; on top its round
//     BEACON LAMP (ALARMP_L, ALARMP_D: the glass dome faces +z with planar UV = exactly fx_port drawAlarmLamp, on a crisp 2048 Dyn
//     that redraws only on a state change: smoky OFF -> green ARMED (104-108) -> RED + a rotating reflector (tongueAt.red / spin);
//     its chrome rim ring painted with the same drawing's rim: PORTAL 2's out face); on its front the big brass PADLOCK (LOCK_L)
//     engraved "43°C" (digits ~0.1 m tall) + a keyhole: on tongueAt.click the chrome shackle POPS up + swings open (a damped
//     spring from 187: overshoot + bounce, no pop-in).
//   THE ALARM FIELD (alarmPoint(i), i < ALARM_N): the same box at 0.6 x, a little yaw each; lamps blink on in a wave
//     (tongueAt.alarmOn(i)) and go RED + spin in a wave (ringOn(i)); lamp pictures come from a shared quantised state cache.
//   HQ: THE ALARM SCREEN (ALARM_L, ALARM_D, glass 8 cm off the wall): a dark drum housing, a brass trim + rivets, a bulging
//     rim ring painted with drawAlarmLamp's rim (the same ring as the hero lamp's, at the same relative size), the picture
//     (body_scr: through the dissolve the SAME red spinning lamp picture as the tongue's lamp (tongueAt(2, t).spin), then the
//     alarm feed cross-fades in 221-229: the box + open padlock + red lamp + a BIG flame pictogram; a red border throb on
//     hqAt.sign), a glass glint (NOINK).
import * as THREE from "three";
import { SHOTS, MOUTH, HQ, V3, ALARM_BOX_L, LOCK_L, ALARMP_L, ALARM_N, alarmPoint, ALARM_L, ALARM_D, tongueAt, hqAt, FPS } from "./story";
import { applyDbg, TAU, spr, sm } from "./body_kit";
import { Batch, tmat, sph } from "./body_mat";
import { Dyn } from "./props_tex";
import { buildAlarmBox, AlarmBox, HeroLamp, fieldLampTex, lampRimTex, rimGeo, posePadlock, RIM_K } from "./body_alarm";
import { drawScreen } from "./body_scr";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the hero alarm box base centre, its padlock centre, its lamp dome centre (world): cast's burglar + fx's CLICK burst meet them */
export const BOX_AT: V3 = at(MOUTH, ...ALARM_BOX_L);
export const LOCK_AT: V3 = at(MOUTH, ...LOCK_L);
export const LAMP_AT: V3 = at(MOUTH, ...ALARMP_L);
/** the HQ ALARM screen's glass centre (world) */
export const SCREEN_AT: V3 = at(HQ, ...ALARM_L);

const FIELD_SC = 0.6;
const FIELD_YAW = [0.12, -0.08, -0.22, 0.2, 0.05, -0.16, 0.24, -0.04, -0.2];
const glintTex = () => ctex("ch_scrglint", 512, 512, (g) => {
  g.save(); g.translate(256, 256); g.rotate(-0.7);
  const gr = g.createLinearGradient(0, -200, 0, -60); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,255,0.13)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(-300, -200, 600, 140);
  g.restore();
  g.lineCap = "round";
  g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 7; g.beginPath(); g.arc(256, 256, 228, Math.PI * 1.08, Math.PI * 1.36); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.2)"; g.lineWidth = 4; g.beginPath(); g.arc(256, 256, 228, Math.PI * 1.42, Math.PI * 1.5); g.stroke();
});

export class Body {
  root = new THREE.Group();
  private mouth = new THREE.Group(); private hq = new THREE.Group();
  private hero: AlarmBox; private heroLamp = new HeroLamp();
  private field: AlarmBox[] = [];
  private scr = new Dyn(2048, 2048); private glint: THREE.Mesh;
  constructor() {
    this.root.add(this.mouth, this.hq);
    // ---- the hero box + the field ----
    this.hero = buildAlarmBox(true);
    this.hero.root.position.set(...BOX_AT); this.hero.lampMat.map = this.heroLamp.dyn.tex; this.mouth.add(this.hero.root);
    for (let i = 0; i < ALARM_N; i++) {
      const b = buildAlarmBox(false), p = alarmPoint(i);
      b.root.position.set(...p); b.root.scale.setScalar(FIELD_SC); b.root.rotation.y = FIELD_YAW[i % FIELD_YAW.length];
      b.lampMat.map = fieldLampTex(0, 0, 0); this.mouth.add(b.root); this.field.push(b);
    }
    // ---- the HQ alarm screen ----
    const grp = new THREE.Group(); grp.position.set(...SCREEN_AT); this.hq.add(grp);
    const r = ALARM_D / 2, r1 = r * RIM_K, B = new Batch(0.3);
    B.add(new THREE.CylinderGeometry(r1 + 0.05, r1 + 0.07, 0.07, 96).rotateX(Math.PI / 2).translate(0, 0, -0.045), "#2a2230", "gloss");
    B.add(new THREE.TorusGeometry(r1 + 0.03, 0.024, 12, 128).translate(0, 0, 0.006), "#e2b04a", "brass");
    for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU + 0.1; B.add(sph(0.014, Math.cos(a) * (r1 + 0.03), Math.sin(a) * (r1 + 0.03), 0.026, 1, 1, 0.7, 10), "#f2d27a", "brass"); }
    B.build(grp);
    const ring = new THREE.Mesh(rimGeo(r * 0.995, r1, 0.05, r * (RIM_K + 0.04), 160, 8), tmat(lampRimTex(), "gloss", 0.45)); ring.receiveShadow = true; grp.add(ring);
    const pic = new THREE.Mesh(new THREE.CircleGeometry(r, 128), new THREE.MeshBasicMaterial({ map: this.scr.tex, toneMapped: false, fog: false })); pic.position.z = 0.004; grp.add(pic);
    this.glint = new THREE.Mesh(new THREE.CircleGeometry(r, 96), new THREE.MeshBasicMaterial({ map: glintTex(), transparent: true, depthWrite: false, toneMapped: false, fog: false }));
    this.glint.position.z = 0.01; this.glint.layers.set(NOINK); this.glint.renderOrder = 3; grp.add(this.glint);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    this.mouth.visible = place === "mouth"; this.hq.visible = place === "hq";
    if (place === "mouth") {
      const Tg = tongueAt(id, t);
      this.heroLamp.set(sm((f - 104) / 4), Tg.red, Tg.spin);
      posePadlock(this.hero, id === 2 ? (f - 187) / FPS : -1, spr);
      this.field.forEach((b, i) => {
        const ring = Tg.ringOn(i), sp = ((f - (192 + 2.2 * i)) / 18) * TAU;
        b.lampMat.map = fieldLampTex(Tg.alarmOn(i), ring, Math.max(0, sp));
        posePadlock(b, -1, spr);
        b.needle.rotation.z = -(-1.95 + 3.9 * ring);
      });
    }
    if (place === "hq") {
      const T2 = tongueAt(2, t), H = hqAt(id, t), q = (v: number, n: number) => Math.round(v * n) / n;
      const st = { mix: q(sm((f - 221) / 8), 16), spin: q(T2.spin, 200), throb: q(H.sign * (0.55 + 0.45 * Math.sin(((f - 240) / 12) * TAU)), 20), v: Math.floor(f / 2) % 2 };
      this.scr.set(JSON.stringify(st), (g) => drawScreen(g, 2048, st));
      (this.glint.material as THREE.MeshBasicMaterial).opacity = 0.4 + 0.6 * sm((f - 220) / 8);
    }
  }
}
