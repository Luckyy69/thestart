// OWNER: agent b (interior / props + overlays). The GAG MACHINE of "Planefood", a pure function of (id, t). The spec (lead):
//   THE FLAVOUR METER (THE FLAVOUR CLUB, shots 2 + 4; local to TRAY; METER_C its base on the tray top, its round DIAL face centre at METER_Y,
//   radius METER_R, tilted back ~12 deg to the lens): a chunky friendly kitchen-scale-style meter: a soft rounded base block (meterRim) on two
//   round feet with a cream front band, a neck up to the dial, a fat rounded bezel ring round a cream face (meterFace) with THREE soft colour
//   zones round the top arc (meterLow grey-blue "meh" left, meterMid yellow centre, meterHi orange-red right), soft tick dots, a tiny "meh"
//   face icon in the low zone and a tiny happy face in the high zone (drawn icons: no text, no numbers), and a fat painted NEEDLE (meterNeedle:
//   a flat rounded wedge on a round hub, lying ON the face: never a stick poking out, no knob, no lever). meterAt(t): show (2 + 4), needle
//   (-1..1 of the half arc: 0 = straight up; -0.3 with "thirty percent weaker" 161-190, -0.5 with the noise 453-482, then SWINGS up to +0.8
//   with "SAVORY STRONGER" 524-548), quiver (a needle shiver + a tiny hop of the whole meter). Shot 4 rides ringsAt.hit (a soft shake).
// Rules: nothing pops; no words; nothing tube-, stick- or pipe-shaped.
import * as THREE from "three";
import { TRAY, PF_PAL, METER_C, METER_Y, METER_R, meterAt, ringsAt } from "./story";
import { Batch, T, rbox, sph, ringZ, mesh, canvasTex, extrude, pmat, tint } from "./body_pf_kit";

const P = PF_PAL;
const faceTex = () => canvasTex("pf_meterFace2", 512, 512, (g) => {
  const c = 256, R = 250;
  g.fillStyle = P.meterFace; g.beginPath(); g.arc(c, c, R, 0, Math.PI * 2); g.fill();
  // a soft inner shade toward the rim
  const sh = g.createRadialGradient(c, c - 30, R * 0.55, c, c, R); sh.addColorStop(0, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(120,96,70,0.16)");
  g.fillStyle = sh; g.beginPath(); g.arc(c, c, R, 0, Math.PI * 2); g.fill();
  // the zones (round caps, a hair apart)
  const zone = (a0: number, a1: number, col: string) => { g.strokeStyle = col; g.lineWidth = 58; g.lineCap = "round"; g.beginPath(); g.arc(c, c, 176, a0, a1); g.stroke(); };
  const PI = Math.PI;
  zone(PI * 1.03, PI * 1.36, P.meterLow); zone(PI * 1.43, PI * 1.57, P.meterMid); zone(PI * 1.64, PI * 1.97, P.meterHi);
  // tick dots
  g.fillStyle = "#3a2a3a";
  for (let i = 0; i <= 12; i++) { const a = PI + (i / 12) * PI, r = i % 3 === 0 ? 9 : 5; g.beginPath(); g.arc(c + Math.cos(a) * 118, c + Math.sin(a) * 118, r, 0, PI * 2); g.fill(); }
  // the tiny faces: "meh" (low) + happy (high)
  const face = (a: number, happy: boolean, col: string) => {
    const x = c + Math.cos(a) * 176, y = c + Math.sin(a) * 176 + 70, r = 30;
    g.fillStyle = col; g.strokeStyle = "#241726"; g.lineWidth = 7; g.beginPath(); g.arc(x, y + 60, r, 0, PI * 2); g.fill(); g.stroke();
    g.fillStyle = "#241726"; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * 10, y + 54, 4.5, 0, PI * 2); g.fill(); }
    g.lineWidth = 6; g.lineCap = "round"; g.beginPath();
    if (happy) g.arc(x, y + 63, 11, 0.15 * PI, 0.85 * PI); else { g.moveTo(x - 10, y + 72); g.lineTo(x + 10, y + 70); }
    g.stroke();
  };
  face(PI * 1.12, false, P.meterLow); face(PI * 1.88, true, P.meterHi);
});

/** the needle: a fat rounded wedge pointing +y from the hub (flat, extruded thin) */
const needleShape = (R: number) => {
  const s = new THREE.Shape(), w0 = R * 0.13, w1 = R * 0.045, L = R * 0.78;
  s.moveTo(-w0, 0); s.lineTo(-w1, L); s.quadraticCurveTo(0, L + w1 * 2.2, w1, L); s.lineTo(w0, 0);
  s.absarc(0, 0, w0, 0, Math.PI, true);
  return s;
};

export class Body {
  root = new THREE.Group();
  private meter = new THREE.Group();
  private dial = new THREE.Group();
  private needle = new THREE.Group();
  constructor() {
    this.root.position.set(...TRAY);
    this.root.add(this.meter);
    this.meter.position.set(METER_C[0], 0, METER_C[2]);
    const R = METER_R, baseH = METER_Y - R * 1.05, B = new Batch(0.24);
    // the base block on two round feet + a cream front band + the neck
    B.add(T(rbox(R * 2.3, baseH, R * 1.15, 0.12, 4), 0, 0.06 + baseH / 2, 0), P.meterRim, "paint");
    B.add(T(rbox(R * 2.0, baseH * 0.32, 0.04, 0.05), 0, 0.06 + baseH * 0.45, R * 0.58), P.meterFace, "paint");
    for (const s of [-1, 1]) B.add(sph(0.11, s * R * 0.8, 0.06, 0, 1.3, 0.6, 1.2), P.seatDk, "soft");
    B.add(T(rbox(R * 0.9, R * 0.5, R * 0.5, 0.1), 0, baseH + 0.06, -0.02), P.meterRim, "paint");
    B.build(this.meter);
    // the dial: the bezel ring + a back plate, tilted back to the lens
    this.dial.position.set(0, METER_Y, 0); this.dial.rotation.x = -0.21; this.meter.add(this.dial);
    const D = new Batch(0.24);
    D.add(T(new THREE.CylinderGeometry(R + 0.05, R + 0.05, 0.12, 64), 0, 0, -0.04, Math.PI / 2), P.meterRim, "paint");
    D.add(ringZ(R + 0.03, 0.055, 0, 0, 0.03, 72, 14), P.meterRim, "gloss");
    D.build(this.dial);
    const face = mesh(new THREE.CircleGeometry(R, 72), new THREE.MeshBasicMaterial({ map: faceTex(), toneMapped: true }), false);
    face.position.z = 0.025; this.dial.add(face);
    // the needle (flat wedge) + its hub, ON the face
    this.needle.position.z = 0.03; this.dial.add(this.needle);
    const ng = tint(extrude(needleShape(R), 0.018, 0.006), P.meterNeedle);
    const n = mesh(ng, pmat("paint", 0.15), false); this.needle.add(n);
    const hub = mesh(tint(sph(R * 0.15, 0, 0, 0.012, 1, 1, 0.45), P.meterNeedle), pmat("gloss", 0.15), false); this.needle.add(hub);
    const hubHi = mesh(tint(sph(R * 0.05, -R * 0.04, R * 0.04, 0.03, 1, 1, 0.4), "#ffffff"), pmat("gloss", 0.5), false); this.needle.add(hubHi);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const M = meterAt(t);
    this.root.visible = M.show > 0 && (id === 2 || id === 4);
    if (!this.root.visible) return;
    const hit = id === 4 ? ringsAt(t).hit : 0;
    const v = M.needle + 0.05 * M.quiver * Math.sin(t * 50) + 0.03 * hit * Math.sin(t * 37);
    this.needle.rotation.z = -Math.max(-1, Math.min(1, v)) * (Math.PI / 2) * 0.9;
    this.meter.position.y = 0.035 * M.quiver * Math.abs(Math.sin(t * 25));
    this.meter.rotation.z = 0.02 * hit * Math.sin(t * 31);
  }
}
