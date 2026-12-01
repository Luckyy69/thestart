// OWNER: agent b (interior). THE MOUTH GARAGE's moving anatomy (LOCAL to HEAD; body.ts places it):
//   THE UPPER TEETH: a roll-up garage door (ribbed gum-pink slats, a gum strip with SIX huge glossy incisors along its bottom
//     edge, a "MIND THE GAP" hazard slat) rolling UP behind a chunky drum housing (brass gear wheels on its ends turn with it).
//   THE LOWER JAW: a heavy drawbridge hinged at story JAWHINGE_L (a floor plate + the gum wall at the far end + SIX lower teeth,
//     a chrome hinge pin + brackets, two hydraulic pistons at the sides) carrying THE TONGUE (a big glossy pink waterbed /
//     runway: a centre groove + two rows of runway lights that chase while the jaw is open; it ripples in the icy blast).
//   THE UVULA: a red punching bag on a short chain from the palate near the front (above the opening in C2jaw: never in front
//     of it), swinging toward the camera in the blast, a wobble on the CLANG.
import * as THREE from "three";
import { JAW_L, JAW_W, JAWHINGE_L, JAW_LIFT, PALATE_Y, coolAt, FPS, BEAT } from "./story";
import { Batch, pmat, cylX, cylZ, sph, rod3, boxG } from "./body_mat";
import { rbox, TAU, sm, cl01, wig, hash } from "./body_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const HY = JAWHINGE_L[1], HZ = JAWHINGE_L[2];
/** the lower teeth's top edge (bite line), LOCAL to the hinge (y up, z toward the throat = +z) */
export const LOWER_TIP: [number, number] = [JAW_L[1] - HY, JAW_L[2] + 0.1 - HZ];
/** the upper door's tooth plane z (local to HEAD) */
const UZ = JAW_L[2] - 0.07;
const TW = JAW_W / 6;
/** the drum housing (roll-up door) */
export const DRUM = { y: 4.43, z: -4.0, r: 0.16 };
const N_SLAT = 7, SLAT0 = 0.75, SLAT_H = (2.0 - SLAT0) / N_SLAT;

const hazardTex = () => ctex("yw_jaw_hazard", 2048, 128, (g) => {
  g.fillStyle = "#ffd23a"; g.fillRect(0, 0, 2048, 128);
  g.fillStyle = "#241726";
  for (let x = -128; x < 2048 + 128; x += 96) { g.beginPath(); g.moveTo(x, 128); g.lineTo(x + 48, 128); g.lineTo(x + 48 + 64, 0); g.lineTo(x + 64, 0); g.closePath(); g.fill(); }
  g.fillStyle = "#ffd23a"; g.beginPath(); g.roundRect(640, 14, 768, 100, 26); g.fill(); g.lineWidth = 8; g.strokeStyle = "#241726"; g.stroke();
  g.fillStyle = "#241726"; g.font = "900 70px 'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MIND THE GAP", 1024, 68, 720);
});
const drumTex = () => ctex("yw_jaw_drumplate", 1024, 192, (g) => {
  g.fillStyle = "#2f3a52"; g.beginPath(); g.roundRect(8, 8, 1008, 176, 40); g.fill(); g.lineWidth = 12; g.strokeStyle = "#e8c56a"; g.stroke();
  g.fillStyle = "#ffffff"; g.font = "900 76px 'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("UPPER JAW  ↑  AUTO DOOR", 512, 100, 940);
});


/** a chunky cartoon incisor (extruded, bevelled): the biting edge at y 0 (slightly convex, rounded corners), the root at
 *  y h (a little narrower), centred in x and z (depth d) */
const toothGeo = (w: number, h: number, d: number) => {
  const r = 0.1, hw = w / 2, top = hw * 0.9, S = new THREE.Shape();
  S.moveTo(0, 0); S.lineTo(hw - r, 0); S.quadraticCurveTo(hw, 0, hw, r);
  S.lineTo(top, h); S.lineTo(-top, h); S.lineTo(-hw, r); S.quadraticCurveTo(-hw, 0, -hw + r, 0);
  const bv = 0.035, g = new THREE.ExtrudeGeometry(S, { depth: d - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv * 0.9, bevelSegments: 4, curveSegments: 10 });
  g.translate(0, bv * 0.9, -(d - 2 * bv) / 2); g.computeVertexNormals(); return g;
};
/** the lower gum: a ramp from the tongue tip up to a rounded ridge under the lower teeth (profile in (z, y) local to the
 *  hinge, extruded across x) */
const gumGeo = (w: number, ty: number, tz: number) => {
  const S = new THREE.Shape();
  S.moveTo(tz + 1.5, -0.34); S.lineTo(tz + 1.5, -0.12); S.quadraticCurveTo(tz + 0.45, -0.12, tz + 0.2, ty - 0.62);
  S.quadraticCurveTo(tz + 0.14, ty - 0.4, tz + 0.04, ty - 0.4); S.lineTo(tz - 0.12, ty - 0.42); S.lineTo(tz - 0.16, -0.34);
  const bv = 0.04, g = new THREE.ExtrudeGeometry(S, { depth: w - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 12 });
  g.rotateY(-Math.PI / 2); g.translate((w - 2 * bv) / 2, 0, 0); g.computeVertexNormals(); return g;
};

const uvulaTex = () => ctex("yw_uvula_band", 1024, 64, (g) => {
  g.fillStyle = "#c8283e"; g.fillRect(0, 0, 1024, 64); g.fillStyle = "#fff2c8"; g.font = "900 44px 'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  for (let k = 0; k < 4; k++) g.fillText("UVULA \u2605", 128 + k * 256, 34, 230);
});

export class Jaw {
  root = new THREE.Group();
  private upper = new THREE.Group(); private lower = new THREE.Group(); private slats: THREE.Mesh[] = [];
  private gears: THREE.Group[] = []; private uvula = new THREE.Group(); private bag = new THREE.Group();
  private tongue: THREE.Mesh; private tBase: Float32Array; private lights: THREE.InstancedMesh; private lightP: [number, number][] = [];
  private pistons: { body: THREE.Group; rod: THREE.Group; a: THREE.Vector3; side: number }[] = [];
  private m4 = new THREE.Matrix4(); private col = new THREE.Color();

  constructor() {
    const R = this.root, hw = JAW_W / 2;
    // ================= THE UPPER TEETH: roll-up door (origin = the bite line centre on the far wall) =================
    const Bu = new Batch(0.32), Bt0 = new Batch(0.62);
    Bu.add(rbox(JAW_W - 0.04, 0.34, 0.24, 0.1).translate(0, 0.6, UZ - JAW_L[2] - 0.15), "#ec7590", "gloss");          // the gum strip
    for (let i = 0; i < 6; i++) {
      const x = -hw + (i + 0.5) * TW, h = i === 2 || i === 3 ? 0.62 : 0.56;                                              // the two front incisors a bit longer
      Bt0.add(toothGeo(TW - 0.07, h + 0.14, 0.18).translate(x, 0, UZ - JAW_L[2]), "#fffdf6", "gloss");
    }
    Bu.add(rbox(JAW_W - 0.06, 0.56, 0.06, 0.02).translate(0, 0.28, UZ - JAW_L[2] - 0.13), "#5a1424", "matte");                 // dark backing (no see-through between the teeth)
    Bu.build(this.upper); Bt0.build(this.upper);
    const slatM = pmat("gloss", THREE.FrontSide, 0.3);
    for (let k = 0; k < N_SLAT; k++) {
      const g = rbox(JAW_W - 0.04, SLAT_H - 0.025, 0.07, 0.03, 2); g.translate(0, SLAT0 + (k + 0.5) * SLAT_H, -0.035 - 0.005);
      const c = new THREE.Color(k % 2 ? "#f492a8" : "#e87a94"), n = g.getAttribute("position").count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
      g.setAttribute("color", new THREE.BufferAttribute(a, 3));
      const m = new THREE.Mesh(g, slatM); m.castShadow = m.receiveShadow = true; this.upper.add(m); this.slats.push(m);
    }
    const hzg = new THREE.PlaneGeometry(JAW_W - 0.2, (SLAT_H - 0.04) * 0.92); hzg.translate(0, SLAT0 + 0.5 * SLAT_H, 0.0008);
    this.slats[0].add(new THREE.Mesh(hzg, new THREE.MeshPhongMaterial({ map: hazardTex(), emissive: new THREE.Color(0.3, 0.3, 0.3), emissiveMap: hazardTex(), shininess: 40 })));
    this.upper.position.set(...JAW_L); R.add(this.upper);
    // the drum housing + plate + the gear wheels on its ends
    const Bd = new Batch(0.3);
    Bd.add(cylX(DRUM.r, JAW_W - 0.5, 0, DRUM.y, DRUM.z, 40), "#d8607a", "gloss");
    for (const x of [-1.2, -0.4, 0.4, 1.2]) Bd.add(cylX(DRUM.r + 0.018, 0.05, x, DRUM.y, DRUM.z, 40), "#e8c56a", "brass");
    for (const s of [-1, 1]) {
      Bd.add(cylX(DRUM.r * 0.5, 0.36, s * (hw - 0.12), DRUM.y, DRUM.z, 20), "#9aa0ac", "chrome");                       // axle stubs
      Bd.add(rbox(0.16, 0.34, 0.26, 0.05).translate(s * (hw - 0.05), DRUM.y + 0.0, DRUM.z - 0.03), "#5a5f6e", "paint");    // end brackets
    }
    Bd.build(R);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.16), new THREE.MeshPhongMaterial({ map: drumTex(), emissive: new THREE.Color(0.35, 0.35, 0.35), emissiveMap: drumTex(), shininess: 50 }));
    plate.position.set(0, DRUM.y, DRUM.z + DRUM.r + 0.004); plate.visible = false; R.add(plate);   // (cam) sets' "MOUTH GARAGE" sign now hangs in front of the drum: no stacked plates
    for (const s of [-1, 1]) {
      const g = new THREE.Group(), Bg = new Batch(0.32), rg = 0.12;
      Bg.add(cylZ(rg, 0.06, 0, 0, 0, 36), "#e8b84a", "brass"); Bg.add(cylZ(rg * 0.38, 0.1, 0, 0, 0.01, 20), "#c9922e", "brass");
      for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; Bg.add(boxG(0.075, 0.07, 0.06).rotateZ(a).translate(Math.sin(a) * -(rg + 0.025), Math.cos(a) * (rg + 0.025), 0), "#e8b84a", "brass"); }
      for (let k = 0; k < 3; k++) Bg.add(boxG(0.045, rg * 1.7, 0.07).rotateZ((k / 3) * Math.PI).translate(0, 0, 0.005), "#b07a22", "brass");
      Bg.build(g); g.position.set(s * 1.5, DRUM.y, DRUM.z + DRUM.r + 0.05); R.add(g); this.gears.push(g);
    }

    // ================= THE LOWER JAW: drawbridge (origin = the hinge) =================
    const [ty, tz] = LOWER_TIP, Bl = new Batch(0.3), PW = JAW_W - 0.1;
    const plateEnd = tz + 0.35;                                                                                          // the floor plate ends under the gum wall
    Bl.add(rbox(PW, 0.24, -plateEnd + 0.12, 0.08).translate(0, -0.22, plateEnd / 2 + 0.02), "#c85872", "gloss");          // the floor plate (top at -0.1)
    Bl.add(rbox(PW, 0.07, -plateEnd - 0.1, 0.03).translate(0, -0.1, plateEnd / 2 + 0.02), "#e06a86", "gloss");             // its gum lining
    {                                                                                                                    // the lower gum: a curved ramp up to the teeth (lighter toward the ridge)
      const g = gumGeo(PW, ty, tz), P = g.getAttribute("position"), n = P.count, a = new Float32Array(n * 3), lo = new THREE.Color("#d8607e"), hi = new THREE.Color("#ffa2b8"), c = new THREE.Color();
      for (let i = 0; i < n; i++) { const k = sm((P.getY(i) + 0.1) / (ty - 0.3)); c.copy(lo).lerp(hi, k); const st = 0.04 * Math.sin(P.getX(i) * 9.0 + P.getZ(i) * 7.0); a[i * 3] = c.r + st; a[i * 3 + 1] = c.g + st; a[i * 3 + 2] = c.b + st; }
      g.setAttribute("color", new THREE.BufferAttribute(a, 3));
      const m = new THREE.Mesh(g, pmat("gloss", THREE.FrontSide, 0.32)); m.castShadow = m.receiveShadow = true; this.lower.add(m);
    }
    Bl.add(rbox(JAW_W - 0.06, 0.56, 0.06, 0.02).translate(0, ty - 0.28, tz - 0.12), "#5a1424", "matte");                    // dark backing behind the lower teeth
    for (const s of [-1, 1]) Bl.add(rbox(0.12, 0.2, 0.34, 0.04).translate(s * (PW / 2 + 0.06), -0.22, -1.8), "#9aa0ac", "chrome"); // piston lugs
    for (const x of [-1.5, -0.5, 0.5, 1.5]) Bl.add(cylX(0.13, 0.32, x, 0, 0, 20), "#cfd4de", "chrome");                  // hinge knuckles
    Bl.build(this.lower);
    const Bt = new Batch(0.62);
    for (let i = 0; i < 6; i++) {
      const x = -hw + (i + 0.5) * TW;
      Bt.add(toothGeo(TW - 0.08, 0.62, 0.17).rotateZ(Math.PI).translate(x, ty, tz), "#fffdf6", "gloss");
    }
    Bt.build(this.lower);
    // THE TONGUE (an ellipsoid pillow: top at story TONGUE_L y; the groove + ripple are vertex work in update)
    const tg = new THREE.SphereGeometry(1, 72, 36); tg.scale(1.32, 0.17, 1.42); tg.translate(0, -0.12, -1.78);
    const n = tg.getAttribute("position").count, cols = new Float32Array(n * 3), P = tg.getAttribute("position");
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), y = P.getY(i), top = y > -0.12, gr = top ? Math.exp(-((x / 0.07) ** 2)) : 0;
      const c = new THREE.Color("#ff7d98").lerp(new THREE.Color("#ffa0b6"), top ? 0.35 * Math.max(0, 1 - Math.abs(x) / 1.2) : 0).lerp(new THREE.Color("#c8406a"), gr * 0.85);
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    }
    tg.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    this.tBase = new Float32Array(P.array as Float32Array);
    this.tongue = new THREE.Mesh(tg, pmat("gloss", THREE.FrontSide, 0.3)); this.tongue.castShadow = this.tongue.receiveShadow = true; this.lower.add(this.tongue);
    // runway lights: two rows along the groove
    for (const sx of [-1, 1]) for (let k = 0; k < 7; k++) this.lightP.push([sx * 0.3, -0.55 - k * 0.42]);
    this.lights = new THREE.InstancedMesh(new THREE.SphereGeometry(0.038, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), this.lightP.length);
    this.lights.frustumCulled = false; this.lower.add(this.lights);
    this.lower.position.set(...JAWHINGE_L); R.add(this.lower);
    // the static hinge pin + floor brackets, the two hydraulic pistons
    const Bh = new Batch(0.3);
    Bh.add(cylX(0.07, JAW_W + 0.3, 0, HY, HZ, 20), "#9aa0ac", "chrome");
    for (const x of [-2.0, -1.0, 0, 1.0, 2.0]) Bh.add(rbox(0.22, 0.5, 0.3, 0.05).translate(x, HY - 0.3, HZ), "#5a5f6e", "paint");
    Bh.build(R);
    for (const s of [-1, 1]) {
      const body = new THREE.Group(), rod = new THREE.Group(), Bp = new Batch(0.3), Br = new Batch(0.3);
      Bp.add(new THREE.CylinderGeometry(0.075, 0.075, 0.8, 18).translate(0, 0.4, 0), "#ffd23a", "gloss"); Bp.add(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 18).translate(0, 0.8, 0), "#3a3a44", "paint");
      Bp.add(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 18).translate(0, 0.0, 0), "#3a3a44", "paint"); Bp.build(body);
      Br.add(new THREE.CylinderGeometry(0.035, 0.035, 1, 12).translate(0, 0.5, 0), "#dfe4ee", "chrome"); Br.build(rod);
      R.add(body, rod); this.pistons.push({ body, rod, a: new THREE.Vector3(s * (PW / 2 + 0.06), 0.62, -1.15), side: s });
    }

    // ================= THE UVULA: a punching bag on a chain =================
    const Bv = new Batch(0.34);
    Bv.add(new THREE.CylinderGeometry(0.12, 0.14, 0.04, 20).translate(0, -0.02, 0), "#e8c56a", "brass");
    for (let k = 0; k < 2; k++) { const t = new THREE.TorusGeometry(0.035, 0.011, 8, 14); if (k % 2) t.rotateY(Math.PI / 2); t.scale(1, 1.5, 1).translate(0, -0.08 - k * 0.075, 0); Bv.add(t, "#cfd4de", "chrome"); }
    Bv.build(this.uvula);
    const prof: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24, y = -u * 0.46, r = 0.035 + 0.15 * Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.5) ** 0.7 * (u > 0.82 ? Math.max(0, Math.cos(Math.min(1, (u - 0.82) / 0.18) * Math.PI * 0.5)) ** 0.6 : 1); prof.push(new THREE.Vector2(Math.max(0.001, r), y)); }
    const Bb = new Batch(0.36);
    Bb.add(new THREE.LatheGeometry(prof, 32), "#ff4a66", "paint");
    Bb.add(new THREE.CylinderGeometry(0.162, 0.162, 0.06, 32).translate(0, -0.15, 0), "#c8283e", "paint");                 // the strap band
    Bb.add(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 14).translate(0, 0.0, 0), "#3a3a44", "paint");                  // the top swivel
    Bb.add(sph(0.03, 0.0, -0.15, 0.165, 1, 1, 0.5, 10), "#e8c56a", "brass");                                              // a buckle
    Bb.build(this.bag);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.166, 0.166, 0.062, 40, 1, true), new THREE.MeshPhongMaterial({ map: uvulaTex(), emissive: new THREE.Color(0.35, 0.35, 0.35), emissiveMap: uvulaTex(), shininess: 30 }));
    band.position.y = -0.15; band.rotation.y = -Math.PI / 2; this.bag.add(band);
    this.bag.position.y = -0.2; this.uvula.add(this.bag);
    this.uvula.position.set(0, PALATE_Y + 0.25, -0.3); R.add(this.uvula);
    R.traverse((o) => { o.frustumCulled = false; });
    void cl01; void rod3; void NOINK;
  }

  /** the tongue's top-surface height offset at local (x, z) (the ripple), t seconds, a = air */
  private ripple(x: number, z: number, t: number, a: number, w: number) {
    return a * 0.045 * Math.sin(z * 5.2 + t * 21) * (0.6 + 0.4 * Math.cos(x * 2.2)) + w * 0.05 * Math.sin(z * 3 - x * 1.5);
  }

  update(id: number, t: number, f: number) {
    const C = coolAt(id, t), j = C.jaw, a = C.air, lift = JAW_LIFT * j;
    // ---- the upper door: lift, slats roll into the drum (hidden once wholly behind it), gears turn ----
    this.upper.position.y = JAW_L[1] + lift;
    this.slats.forEach((m, k) => { const y0 = JAW_L[1] + lift + SLAT0 + k * SLAT_H; m.visible = y0 < DRUM.y + 0.08; });
    this.gears.forEach((g, i) => { g.rotation.z = (i ? -1 : 1) * lift / 0.12; });
    // ---- the lower jaw: the drop (+ a tiny clang shudder after "wide") ----
    const kw = (f - BEAT.wide) / FPS, shud = kw > 0 ? 0.012 * wig(kw, 40, 0.12) : 0;
    this.lower.rotation.x = -(0.42 * j) - shud;
    // ---- tongue: groove dent + ripple in the blast + a wobble on the clang ----
    const P = this.tongue.geometry.getAttribute("position") as THREE.BufferAttribute, B = this.tBase, wob = kw > 0 ? wig(kw, 14, 0.35) : 0;
    const active = a > 0.002 || Math.abs(wob) > 0.002;
    if (active || this.tongue.userData.dirty !== false) {
      for (let i = 0; i < P.count; i++) {
        const x = B[i * 3], y = B[i * 3 + 1], z = B[i * 3 + 2];
        if (y > -0.12) {
          const k = (y + 0.12) / 0.17, dent = 0.035 * Math.exp(-((x / 0.08) ** 2)) * k;
          P.setY(i, y - dent + k * this.ripple(x, z, t, a, wob));
        } else P.setY(i, y);
      }
      P.needsUpdate = true; this.tongue.geometry.computeVertexNormals(); this.tongue.userData.dirty = active;
    }
    // runway lights ride the surface; a soft travelling chase while the jaw is open
    const on = sm((j - 0.15) / 0.3);
    this.lightP.forEach(([x, z], i) => {
      const e = 1 - (x / 1.32) ** 2 - ((z + 1.78) / 1.42) ** 2, y = -0.12 + 0.17 * Math.sqrt(Math.max(0, e)) + this.ripple(x, z, t, a, wob) - 0.004;
      this.m4.makeTranslation(x, y, z); this.lights.setMatrixAt(i, this.m4);
      const k = i % 7, b = on * (0.5 + 0.5 * Math.cos(TAU * (k / 7 + t * 1.4)));
      this.col.set("#7a4a3a").lerp(this.col.clone().set(k === 0 ? "#ffffff" : "#ffe27a"), 0.25 + 0.75 * b); this.lights.setColorAt(i, this.col);
    });
    this.lights.instanceMatrix.needsUpdate = true; if (this.lights.instanceColor) this.lights.instanceColor.needsUpdate = true;
    // ---- the pistons: from the floor anchor to the jaw lug ----
    this.lower.updateMatrix();
    for (const p of this.pistons) {
      const lug = new THREE.Vector3(p.side * (JAW_W / 2 + 0.01), -0.22, -1.8).applyMatrix4(this.lower.matrix);
      const d = lug.clone().sub(p.a), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      p.body.position.copy(p.a); p.body.quaternion.copy(q);
      p.rod.position.copy(p.a).addScaledVector(d, 0.78); p.rod.quaternion.copy(q); p.rod.scale.set(1, Math.max(0.05, L - 0.78), 1);
    }
    // ---- the uvula: idle sway, blown toward the camera (+z) in the blast with a flag flutter, a wobble on the clang ----
    const sway = 0.05 * Math.sin(t * 1.7), blow = 0.24 * sm(a * 1.3), flut = a * 0.08 * Math.sin(t * 23) + a * 0.04 * Math.sin(t * 37 + 1);
    this.uvula.rotation.x = -(sway + blow + flut) - (kw > 0 ? 0.18 * wig(kw, 9, 0.5) : 0);
    // the flag flap: a big lateral whip in the gale (two frequencies, never a per-frame flip)
    this.uvula.rotation.z = 0.05 * Math.sin(t * 1.1 + 0.5) + a * (0.3 * Math.sin(t * 13) + 0.1 * Math.sin(t * 29 + 0.7));
    this.bag.rotation.x = -(blow * 0.4 + flut * 1.2);
    this.bag.rotation.z = a * 0.25 * Math.sin(t * 13 - 1.2);
    void hash;
  }
}
