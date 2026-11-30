// OWNER: agent b (interior). BRAIN HQ props (EAR place, y 7.6; shots 2 + 5): the operator's switchboard DESK (toggles, lamps that
// flash in the panic, patch jacks, plates), the two big desk PHONES (red EARS / blue EYES: receivers hop + ring lamps, curly cords
// to the held receivers), the big EYES SCREEN (redraws on change), the brass SPIN-O-METER (needle), the EAR CAM monitor, the jack
// PLUGS (shot 5: the EAR plug pulled out, dangling on the nerve's loose end), the dancer-operator's swivel chair + the tea tray.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import {
  FPS, W, EAR, V3, hqAt, earAt, DESK_L, DESK_TOP, PHONE_EAR_L, PHONE_EYE_L, EYES_L, EYES_W, EYES_H, SPINO_L, SPINO_D, EARCAM_L, EARCAM_W, EARCAM_H, PLUG_EAR_L, PLUG_EYE_L, OPCHAIR_L,
} from "./story";
import { Dyn } from "./props_tex";
import { Batch, pmat, tmat } from "./body_mat";
import { rbox, TAU, sm, cl01, hash } from "./body_kit";
import { buildPhone, Phone, phoneLamp, phoneHop, Rope, cordPath } from "./body_phone";
import { nerveAt, NERVE_WALL_S } from "./body_geo";
import { nerveMat, NERVE_U, NERVE_R } from "./body_nerve";
import { drawRoomView, drawStageView, drawScan, drawEarCam, spinoFaceTex, stickerTex, plaqueTex } from "./props_draw";
import { headAt, handAt } from "./cast";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const DESK_AT = at(EAR, ...DESK_L), EYES_AT = at(EAR, ...EYES_L), SPINO_AT = at(EAR, ...SPINO_L), EARCAM_AT = at(EAR, ...EARCAM_L);
const PHONE_EAR_AT = at(EAR, ...PHONE_EAR_L), PHONE_EYE_AT = at(EAR, ...PHONE_EYE_L), PLUG_EAR_AT = at(EAR, ...PLUG_EAR_L), PLUG_EYE_AT = at(EAR, ...PLUG_EYE_L), OPCHAIR_AT = at(EAR, ...OPCHAIR_L);
const TOP = DESK_AT[1] + DESK_TOP;
const V = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);

export type EyesMode = "whirl" | "still" | "scan" | "stage";
/** a rounded-rect slab (front face at z = 0, back at z = -d) with an optional rounded-rect hole */
export const frameGeo = (w: number, h: number, d: number, r: number, hole?: [number, number, number]) => {
  const path = (P: THREE.Shape | THREE.Path, w2: number, h2: number, r2: number) => {
    const x0 = -w2 / 2, y0 = -h2 / 2;
    P.moveTo(x0 + r2, y0); P.lineTo(x0 + w2 - r2, y0); P.quadraticCurveTo(x0 + w2, y0, x0 + w2, y0 + r2); P.lineTo(x0 + w2, y0 + h2 - r2);
    P.quadraticCurveTo(x0 + w2, y0 + h2, x0 + w2 - r2, y0 + h2); P.lineTo(x0 + r2, y0 + h2); P.quadraticCurveTo(x0, y0 + h2, x0, y0 + h2 - r2);
    P.lineTo(x0, y0 + r2); P.quadraticCurveTo(x0, y0, x0 + r2, y0);
  };
  const s = new THREE.Shape(); path(s, w, h, r);
  if (hole) { const p = new THREE.Path(); path(p, hole[0], hole[1], hole[2]); s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
  g.translate(0, 0, -d);
  return g;
};
const setLamp = (m: THREE.MeshPhongMaterial, hex: string, k: number) => { const c = new THREE.Color(hex); m.color.set("#2c2c34").lerp(c, k); m.emissive.copy(c).multiplyScalar(1.5 * k); };

export class HqProps {
  root = new THREE.Group();
  private lamps: THREE.MeshPhongMaterial[] = [];
  private phoneE: Phone; private phoneY: Phone; private cordE: Rope; private cordY: Rope; private cpE: THREE.Vector3[]; private cpY: THREE.Vector3[];
  private eyes = new Dyn(2048, 1152); private earcam = new Dyn(512, 362);
  private spino = new THREE.Group(); private spinoSticker: THREE.Mesh;
  private opChair = new THREE.Group(); private tea = new THREE.Group(); private mug = new THREE.Group();
  private plugE = new THREE.Group(); private plugY = new THREE.Group(); private loose: Rope; private looseP: THREE.Vector3[] = []; private eyeCable: THREE.Mesh;
  private muffled: THREE.Mesh;

  constructor() {
    const R = this.root, B = new Batch();
    const dx = DESK_AT[0], dz = DESK_AT[2];
    // ================= the DESK: a switchboard console =================
    B.add(rbox(2.14, 0.07, 0.56, 0.025).translate(dx, TOP - 0.035, dz - 0.2), "#c98542", "gloss");              // the top, overhanging the fascia
    B.add(rbox(2.14, 0.022, 0.03, 0.01).translate(dx, TOP - 0.01, dz + 0.075), "#e8b84a", "brass");             // brass front edge
    B.add(rbox(2.0, 0.66, 0.1, 0.05).translate(dx, DESK_AT[1] + 0.4, dz - 0.04), "#2f7f86", "gloss");          // the fascia (front face at dz + 0.01)
    B.add(rbox(2.04, 0.07, 0.12, 0.03).translate(dx, DESK_AT[1] + 0.04, dz - 0.04), "#a86a34", "paint");       // the plinth
    for (const sx of [-1, 1]) B.add(rbox(0.05, 0.74, 0.5, 0.02).translate(dx + sx * 1.0, DESK_AT[1] + 0.4, dz - 0.27), "#c98542", "gloss"); // end cheeks (the back is open: a kneehole)
    // toggle switches (2 rows), chrome stems + coloured tips
    const Fz = dz + 0.012;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) {
      const x = dx - 0.84 + i * 0.129 + (r ? 0.0 : 0.0), y = DESK_AT[1] + 0.4 - r * 0.15, tilt = hash(i + r * 14, 3.3) > 0.5 ? 0.55 : -0.2;
      if (Math.abs(x - dx) < 0.3 && r === 0) continue;
      B.add(new THREE.CylinderGeometry(0.03, 0.03, 0.016, 12).rotateX(Math.PI / 2).translate(x, y, Fz), "#e8c56a", "brass");
      const stem = new THREE.CylinderGeometry(0.011, 0.014, 0.075, 8); stem.translate(0, 0.0375, 0); stem.rotateX(Math.PI / 2 + tilt); stem.translate(x, y, Fz + 0.01); B.add(stem, "#dfe4ee", "chrome");
      B.add(new THREE.SphereGeometry(0.02, 10, 8).translate(x + 0, y + Math.sin(tilt - 0.0) * 0.0, Fz + 0.07 * Math.cos(tilt) + 0.01), ["#ff5a4a", "#ffd23a", "#58d27a", "#5a9aff"][(i + r) % 4], "gloss");
    }
    // patch-jack field: 2 rows x 12 jacks + three short patch cords
    for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) {
      const x = dx - 0.82 + i * 0.149, y = DESK_AT[1] + 0.2 - r * 0.1;
      B.add(new THREE.TorusGeometry(0.027, 0.008, 6, 14).translate(x, y, Fz + 0.004), "#e8c56a", "brass"); B.add(new THREE.CircleGeometry(0.02, 12).translate(x, y, Fz + 0.006), "#1a1420", "matte");
    }
    // nameplates on the fascia (EARS red, EYES blue, brass centre)
    const plate = (key: string, text: string, bg: string, fg: string, x: number, w: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.25), tmat(plaqueTex(key, text, bg, fg, 512, 128), "paint", 0.5)); m.position.set(x, DESK_AT[1] + 0.63, Fz + 0.007); R.add(m);
    };
    plate("ears", "EARS DEPT.", "#e8453c", "#ffffff", dx - 0.55, 0.5); plate("eyes", "EYES DEPT.", "#3a7ae8", "#ffffff", dx + 0.55, 0.5); plate("brain", "BRAIN: HELP DESK", "#e8c56a", "#3a2412", dx, 0.46);
    // lamp row (8 lamps, each its own emissive material), brass bezels
    for (let i = 0; i < 8; i++) {
      const x = dx - 0.84 + i * 0.24 + (i > 3 ? 0.0 : 0.0), y = DESK_AT[1] + 0.5;
      if (Math.abs(x - dx) < 0.12) { /* keep the centre lamps */ }
      B.add(new THREE.TorusGeometry(0.045, 0.012, 8, 18).translate(x, y, Fz + 0.006), "#e8c56a", "brass");
      const m = twoTone(new THREE.MeshPhongMaterial({ color: "#2c2c34", specular: new THREE.Color(1, 1, 1), shininess: 100, emissive: new THREE.Color(0, 0, 0) }));
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 10, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2), m); l.position.set(x, y, Fz + 0.004); R.add(l); this.lamps.push(m);
    }
    B.build(R);
    // desk top: a green blotter + paper, the mug (shot 2), the tea tray (shot 5)
    const Bt = new Batch();
    Bt.add(rbox(0.8, 0.012, 0.3, 0.005).translate(dx + 0.0, TOP + 0.006, dz - 0.3), "#2e6a4a", "matte");
    for (const [x, y, a] of [[-0.1, 0.0, 0.1], [0.05, 0.02, -0.15]]) Bt.add(rbox(0.22, 0.008, 0.3, 0.004).rotateY(a).translate(dx + x, TOP + 0.016 + y * 0.2, dz - 0.3), "#fffaf0", "paint");
    Bt.build(R);
    const Bm = new Batch();
    Bm.add(new THREE.CylinderGeometry(0.06, 0.055, 0.12, 18).translate(0, 0.06, 0), "#fff6e2", "gloss"); Bm.add(new THREE.TorusGeometry(0.04, 0.012, 8, 16, Math.PI).rotateZ(-Math.PI / 2).translate(0.06, 0.06, 0), "#fff6e2", "gloss");
    Bm.add(new THREE.CylinderGeometry(0.052, 0.052, 0.01, 18).translate(0, 0.113, 0), "#6a3a1a", "gloss");
    Bm.build(this.mug);
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.07), tmat(plaqueTex("mug", "OK-ISH", "#ffd23a", "#3a2412", 256, 128), "paint", 0.4)); lab.position.set(0, 0.06, 0.0605); this.mug.add(lab);
    this.mug.position.set(dx + 0.86, TOP, dz - 0.38); R.add(this.mug);
    // shot 5: the tea tray with a round teapot (polka dots), a cup + two cookies
    const Bp = new Batch();
    Bp.add(rbox(0.5, 0.025, 0.34, 0.012).translate(0, 0.0125, 0), "#fff0d8", "gloss"); Bp.add(rbox(0.46, 0.012, 0.3, 0.006).translate(0, 0.028, 0), "#e8b0c8", "gloss");
    Bp.add(new THREE.SphereGeometry(0.095, 20, 14).scale(1, 0.85, 1).translate(-0.08, 0.125, 0), "#8ad0e8", "gloss");
    for (let k = 0; k < 9; k++) { const a = k * 2.4, e = 0.4 + (k % 4) * 0.3; Bp.add(new THREE.SphereGeometry(0.014, 8, 6).translate(-0.08 + Math.sin(e) * Math.cos(a) * 0.097, 0.125 + Math.cos(e) * 0.08, Math.sin(e) * Math.sin(a) * 0.097), "#ffffff", "gloss"); }
    Bp.add(new THREE.SphereGeometry(0.028, 10, 8).translate(-0.08, 0.215, 0), "#fff0d8", "gloss"); Bp.add(new THREE.CylinderGeometry(0.05, 0.06, 0.02, 14).translate(-0.08, 0.2, 0), "#6ab8d4", "gloss");
    Bp.add(new THREE.CylinderGeometry(0.008, 0.026, 0.1, 8).rotateZ(-1.0).translate(0.04, 0.15, 0), "#8ad0e8", "gloss");
    Bp.add(new THREE.TorusGeometry(0.045, 0.012, 8, 14, Math.PI).rotateZ(Math.PI / 2 + 0.3).translate(-0.18, 0.13, 0), "#6ab8d4", "gloss");
    Bp.add(new THREE.CylinderGeometry(0.04, 0.03, 0.05, 14).translate(0.16, 0.06, 0.06), "#fff6e2", "gloss");
    for (const [x, z] of [[0.15, -0.08], [0.2, -0.04]]) Bp.add(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 14).translate(x, 0.037, z), "#c98a4a", "gloss");
    Bp.build(this.tea); this.tea.position.set(dx + 0.7, TOP, dz - 0.27); R.add(this.tea);
    // ================= the phones + cords =================
    this.phoneE = buildPhone("#e8302a", "#8a1a1a", 0.9); this.phoneE.group.position.set(PHONE_EAR_AT[0], PHONE_EAR_AT[1] - 0.02, PHONE_EAR_AT[2]); R.add(this.phoneE.group);
    this.phoneY = buildPhone("#2a6ae8", "#1a3a8a", 0.9); this.phoneY.group.position.set(PHONE_EYE_AT[0], PHONE_EYE_AT[1] - 0.02, PHONE_EYE_AT[2]); R.add(this.phoneY.group);
    this.cpE = Array.from({ length: 141 }, () => new THREE.Vector3()); this.cpY = Array.from({ length: 141 }, () => new THREE.Vector3());
    this.cordE = new Rope(pmat("rubber", THREE.FrontSide, 0.2), 140, 5, "#7a1a1a"); this.cordY = new Rope(pmat("rubber", THREE.FrontSide, 0.2), 140, 5, "#1a2a7a"); R.add(this.cordE.mesh, this.cordY.mesh);
    // ================= the EYES screen =================
    const bez = new THREE.Mesh(frameGeo(EYES_W + 0.26, EYES_H + 0.26, 0.09, 0.07, [EYES_W, EYES_H, 0.02]), pmat("gloss", THREE.FrontSide, 0.3)); tintAll(bez.geometry, "#3a4256"); bez.position.set(EYES_AT[0], EYES_AT[1], EYES_AT[2] + 0.02); bez.castShadow = true; R.add(bez);
    const Bs = new Batch();
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) Bs.add(new THREE.SphereGeometry(0.028, 10, 8).translate(EYES_AT[0] + sx * (EYES_W / 2 + 0.09), EYES_AT[1] + sy * (EYES_H / 2 + 0.09), EYES_AT[2] + 0.03), "#dfe4ee", "chrome");
    Bs.add(new THREE.SphereGeometry(0.018, 8, 6).translate(EYES_AT[0] + EYES_W / 2 + 0.05, EYES_AT[1] - EYES_H / 2 - 0.1, EYES_AT[2] + 0.025), "#58ff8a", "gloss");
    Bs.build(R);
    const backd = new THREE.Mesh(new THREE.PlaneGeometry(EYES_W + 0.02, EYES_H + 0.02), new THREE.MeshBasicMaterial({ color: "#04060c" })); backd.position.set(EYES_AT[0], EYES_AT[1], EYES_AT[2] - 0.004); R.add(backd);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(EYES_W, EYES_H), new THREE.MeshBasicMaterial({ map: this.eyes.tex, toneMapped: false })); scr.position.set(...EYES_AT); R.add(scr);
    const eyeTag = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.1), tmat(plaqueTex("eyesscr", "EYES CAM", "#3a4256", "#9ff0ff", 512, 128), "paint", 0.6)); eyeTag.position.set(EYES_AT[0] - 0.35, EYES_AT[1] - EYES_H / 2 - 0.2, EYES_AT[2] + 0.115); R.add(eyeTag);
    // ================= the SPIN-O-METER =================
    const rS = SPINO_D / 2, Bd = new Batch();
    Bd.add(new THREE.TorusGeometry(rS * 0.99, 0.03, 10, 48).translate(0, 0, 0.03), "#e8c56a", "brass"); Bd.add(new THREE.CylinderGeometry(rS * 1.06, rS * 1.06, 0.05, 40).rotateX(Math.PI / 2).translate(0, 0, -0.005), "#8a5a2a", "paint");
    for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; Bd.add(new THREE.SphereGeometry(0.016, 8, 6).translate(Math.cos(a) * rS * 1.04, Math.sin(a) * rS * 1.04, 0.035), "#fff6e0", "chrome"); }
    const dialG = new THREE.Group(); dialG.position.set(...SPINO_AT); R.add(dialG); Bd.build(dialG);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(rS * 2 * 1.008, rS * 2 * 1.008), new THREE.MeshBasicMaterial({ map: spinoFaceTex(), transparent: true, alphaTest: 0.4, toneMapped: false })); face.position.z = 0.02; dialG.add(face);
    const needle = new THREE.Group(); needle.position.z = 0.045; dialG.add(needle);
    const Bn = new Batch(); Bn.add(new THREE.ConeGeometry(0.02, rS * 0.9, 4).translate(0, rS * 0.45, 0), "#e8302a", "gloss"); Bn.add(new THREE.CylinderGeometry(0.012, 0.02, rS * 0.28, 6).translate(0, -rS * 0.14, 0), "#e8302a", "gloss");
    Bn.add(new THREE.SphereGeometry(0.03, 12, 8).translate(0, -rS * 0.3, 0), "#2a2a30", "gloss"); Bn.build(needle);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 10), pmat("brass", THREE.FrontSide, 0.2)); tintAll(cap.geometry, "#e8c56a"); cap.position.z = 0.05; dialG.add(cap);
    const glass = new THREE.Mesh(new THREE.CircleGeometry(rS * 0.97, 40), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.1, depthWrite: false })); glass.position.z = 0.075; glass.layers.set(NOINK); dialG.add(glass);
    this.spino = needle;
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.13), tmat(plaqueTex("spino", "SPIN-O-METER", "#e8c56a", "#3a2412", 512, 128), "paint", 0.5)); sp.position.set(SPINO_AT[0], SPINO_AT[1] - rS - 0.12, SPINO_AT[2] + 0.02); R.add(sp);
    this.spinoSticker = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ map: stickerTex("meh", "MEH", "#ffd23a", "#3a2412"), transparent: true, alphaTest: 0.3, toneMapped: false }));
    this.spinoSticker.position.set(SPINO_AT[0] + rS * 0.42, SPINO_AT[1] - rS * 0.34, SPINO_AT[2] + 0.095); R.add(this.spinoSticker);
    // ================= the EAR CAM monitor =================
    const ecB = new THREE.Mesh(frameGeo(EARCAM_W + 0.12, EARCAM_H + 0.12, 0.1, 0.05, [EARCAM_W, EARCAM_H, 0.02]), pmat("gloss", THREE.FrontSide, 0.3)); tintAll(ecB.geometry, "#586072"); ecB.position.set(EARCAM_AT[0], EARCAM_AT[1], EARCAM_AT[2] + 0.04); R.add(ecB);
    const ecBack = new THREE.Mesh(new THREE.PlaneGeometry(EARCAM_W + 0.01, EARCAM_H + 0.01), new THREE.MeshBasicMaterial({ color: "#04060c" })); ecBack.position.set(EARCAM_AT[0], EARCAM_AT[1], EARCAM_AT[2] - 0.004); R.add(ecBack);
    const ecS = new THREE.Mesh(new THREE.PlaneGeometry(EARCAM_W, EARCAM_H), new THREE.MeshBasicMaterial({ map: this.earcam.tex, toneMapped: false })); ecS.position.set(...EARCAM_AT); R.add(ecS);
    this.muffled = ecS;
    // ================= the jack PLUGS + the loose end of the nerve cable =================
    const mkPlug = (hex: string, g: THREE.Group, r = 0.1) => {
      const Bq = new Batch();
      Bq.add(new THREE.CylinderGeometry(0.035, 0.035, 0.1, 12).rotateX(Math.PI / 2).translate(0, 0, -0.09), "#dfe4ee", "chrome");
      Bq.add(new THREE.CylinderGeometry(r, r, 0.22, 18).rotateX(Math.PI / 2).translate(0, 0, 0.1), hex, "gloss"); Bq.add(new THREE.TorusGeometry(r, 0.016, 8, 22).translate(0, 0, 0.03), "#fff6e0", "gloss");
      Bq.add(new THREE.CylinderGeometry(r * 0.9, r * 0.55, 0.12, 14).rotateX(Math.PI / 2).translate(0, 0, 0.27), "#2a2630", "rubber");
      Bq.build(g);
    };
    mkPlug("#e8302a", this.plugE); mkPlug("#2a6ae8", this.plugY);
    this.plugE.position.set(PLUG_EAR_AT[0], PLUG_EAR_AT[1], PLUG_EAR_AT[2]); this.plugY.position.set(PLUG_EYE_AT[0], PLUG_EYE_AT[1], PLUG_EYE_AT[2]); R.add(this.plugE, this.plugY);
    this.loose = new Rope(nerveMat(NERVE_U), 80, 12, "#ffffff", NERVE_WALL_S); R.add(this.loose.mesh);
    this.looseP = Array.from({ length: 81 }, () => new THREE.Vector3());
    const ec = new THREE.CatmullRomCurve3([V(at(PLUG_EYE_AT, 0, -0.05, 0.3)), V(at(PLUG_EYE_AT, 0.08, 0.3, 0.2)), V(at(PLUG_EYE_AT, 0.32, 0.75, -0.0)), V(at(PLUG_EYE_AT, 0.52, 1.1, -0.1))], false, "centripetal");
    this.eyeCable = new THREE.Mesh(new THREE.TubeGeometry(ec, 40, 0.06, 10), pmat("rubber", THREE.FrontSide, 0.25)); tintAll(this.eyeCable.geometry, "#2f6ae0"); this.eyeCable.castShadow = true; R.add(this.eyeCable);
    // ================= the dancer-operator's swivel chair (shot 5) =================
    const Bc = new Batch(), C0 = "#b07ad8";
    for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + 0.3, x = Math.cos(a) * 0.3, z = Math.sin(a) * 0.3; Bc.add(new THREE.CylinderGeometry(0.03, 0.04, 0.34, 8).rotateZ(Math.PI / 2).rotateY(-a).translate(x / 2, 0.075, z / 2), "#3a3444", "paint"); Bc.add(new THREE.SphereGeometry(0.045, 10, 8).translate(x, 0.045, z), "#2a2630", "rubber"); Bc.add(new THREE.SphereGeometry(0.02, 8, 6).translate(x, 0.045, z), "#ffd23a", "gloss"); }
    Bc.add(new THREE.CylinderGeometry(0.05, 0.05, 0.32, 12).translate(0, 0.28, 0), "#dfe4ee", "chrome"); Bc.add(new THREE.CylinderGeometry(0.075, 0.09, 0.1, 12).translate(0, 0.12, 0), "#2a2630", "rubber");
    Bc.add(rbox(0.56, 0.12, 0.52, 0.05).translate(0, 0.44, 0), C0, "gloss"); Bc.add(rbox(0.5, 0.06, 0.46, 0.03).translate(0, 0.5, 0), "#c898ec", "gloss");
    Bc.add(rbox(0.54, 0.62, 0.1, 0.05).rotateX(-0.12).translate(0, 0.85, -0.28), C0, "gloss"); Bc.add(rbox(0.44, 0.1, 0.06, 0.03).translate(0, 1.2, -0.3), "#c898ec", "gloss");
    for (const sx of [-1, 1]) { Bc.add(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 8).translate(sx * 0.31, 0.58, -0.02), "#dfe4ee", "chrome"); Bc.add(rbox(0.07, 0.04, 0.3, 0.02).translate(sx * 0.31, 0.7, -0.02), "#3a3444", "rubber"); }
    Bc.build(this.opChair); this.opChair.position.set(...OPCHAIR_AT); R.add(this.opChair);
    R.traverse((o) => { o.frustumCulled = false; });
    void sm; void cl01; void W;
  }

  update(id: number, t: number, f: number) {
    const H = hqAt(id, t), E = earAt(id, t), d5 = id === 5, d2 = id === 2;
    // ---------------- desk lamps ----------------
    const calm = d5;
    this.lamps.forEach((m, i) => {
      if (H.panic > 0.05) { const blk = (Math.floor(f / 5) + i) % 2, k = Math.min(1, H.panic * 1.4); setLamp(m, blk ? "#ff3a2a" : "#ffb23a", k); }
      else if (calm) setLamp(m, i % 3 === 0 ? "#58d27a" : "#ffb25a", i % 3 === 0 ? 0.55 : 0.22);
      else if (H.pa > 0.05) setLamp(m, (Math.floor(f / 6) + i) % 3 === 0 ? "#ffd23a" : "#58d27a", 0.8);
      else setLamp(m, i % 2 ? "#58d27a" : "#3a7a4a", i % 2 ? 0.7 : 0.25);
    });
    this.tea.visible = d5; this.mug.visible = !d5; this.opChair.visible = d5; this.spinoSticker.visible = d5;
    const oc = this.opChair; oc.rotation.y = 2 * Math.PI * H.chair;
    // ---------------- the EYES screen ----------------
    const mode: EyesMode = d5 ? (f < 1084 ? "scan" : "stage") : H.whirl > 0.02 ? "whirl" : "still", v = mode === "whirl" ? Math.floor(f / 2) % 4 : 0;
    this.eyes.set(`${mode}|${v}`, (g) => { if (mode === "whirl" || mode === "still") drawRoomView(g, 2048, 1152, mode, v); else if (mode === "scan") drawScan(g, 2048, 1152, 1); else drawStageView(g, 2048, 1152); });
    // ---------------- the SPIN-O-METER ----------------
    const ang = d5 ? 0.15 * Math.sin(t * 1.3) : 1.2 * Math.max(-1, Math.min(1, H.ear + 0.35 * H.panic * Math.sin(t * 23)));
    this.spino.rotation.z = -ang;
    // ---------------- the EAR CAM ----------------
    const ph = ((E.phase % 1) + 1) % 1, qph = Math.round(ph * 36) / 36, qb = Math.round(E.bend * 8) / 8, blink = Math.floor(f / 15) % 2;
    this.earcam.set(`${d5 ? "m" : qph}|${qb}|${blink}`, (g) => drawEarCam(g, 512, 362, d5 ? 0 : qph, d5 ? 0 : qb, blink, d5));
    // ---------------- the phones ----------------
    const opHead = headAt(id, t, "op"), eyeHold = d2 && H.eyeYell > 0.02, opHold = d2 && H.panic > 0.05;
    this.phone(this.phoneE, this.cordE, this.cpE, id, t, { squawk: d2 ? H.squawk : d5 ? 0.3 : 0, hold: opHold ? ([opHead[0] - 0.24, opHead[1] - 0.02, opHead[2] + 0.06] as V3) : null, dangle: d5, base: "#ff3a2a", beat: f });
    this.phone(this.phoneY, this.cordY, this.cpY, id, t, { squawk: d2 ? H.eyeYell : 0, hold: eyeHold ? handAt(id, t, "eyeguy") : opHold ? ([opHead[0] + 0.24, opHead[1] - 0.02, opHead[2] + 0.06] as V3) : null, dangle: false, base: "#3a8aff", beat: f });
    // ---------------- the plugs + the loose end of the nerve ----------------
    const out = d5 ? 1 : 0;
    this.drawLoose(t, out);
    void this.muffled;
  }

  private phone(P: Phone, cord: Rope, pts: THREE.Vector3[], id: number, t: number, o: { squawk: number; hold: V3 | null; dangle: boolean; base: string; beat: number }) {
    const held = !!o.hold, sk = o.squawk, pulse = Math.floor(o.beat / 4) % 2;
    P.handset.visible = !held;
    const gp = P.group.position, rest = P.restPos;
    if (o.dangle) {
      // off the hook (shot 5): the receiver hangs over the desk's front edge on its cord, swinging a little, a tiny muffled squawk
      const sw = Math.sin(t * 1.9) * 0.05, jig = 0.006 * Math.sin(t * 40) * sk;
      P.handset.position.set(rest.x + 0.3 + sw + jig, rest.y - 0.6, rest.z + 0.36 + 0.02 * Math.sin(t * 1.3)); P.handset.rotation.set(0.1, 0, 1.5 + sw * 2.5);
    } else phoneHop(P, t, sk);
    phoneLamp(P, o.base, o.dangle ? 0.25 + 0.1 * pulse : sk * (0.45 + 0.55 * pulse));
    const from = new THREE.Vector3().copy(P.cordFrom).add(gp);
    let to: THREE.Vector3;
    if (o.hold) to = new THREE.Vector3(o.hold[0], o.hold[1], o.hold[2]);
    else to = new THREE.Vector3().copy(P.handset.position).add(gp).add(new THREE.Vector3(-0.13 * P.sc * (o.dangle ? 0.0 : 1), o.dangle ? 0.08 : 0, 0));
    cordPath(from, to, o.hold ? 0.22 : o.dangle ? 0.12 : 0.06, 140, { turns: 15, r: 0.022 * P.sc }, pts);
    cord.set(pts, 0.0085 * P.sc);
  }

  private drawLoose(t: number, out: number) {
    const N = 80, sw = Math.sin(t * 1.4) * 0.06 * out;
    // the plugged path rides nerveAt (the signal glow carries on through the wall); unplugged it droops from the wall hole
    const hang = new THREE.CatmullRomCurve3([V(nerveAt(NERVE_WALL_S)), V(at(EAR, 2.15, 8.3, -1.68)), V(at(EAR, 1.85 + sw, 7.98, -1.6)), V(at(EAR, 1.62 + sw * 1.4, 7.7, -1.5))], false, "centripetal");
    for (let i = 0; i <= N; i++) {
      const u = i / N, a = V(nerveAt(NERVE_WALL_S + (1 - NERVE_WALL_S) * u)), b = hang.getPoint(u);
      this.looseP[i].lerpVectors(a, b, out);
    }
    this.loose.set(this.looseP, NERVE_R, 0.3);
    // the EAR plug: in its jack (axis -z) or hanging by its cable (axis down)
    const tipE = this.looseP[N], pe = this.plugE;
    pe.position.set(tipE.x, tipE.y, tipE.z + (1 - out) * 0.0);
    if (out < 0.5) pe.position.set(PLUG_EAR_AT[0], PLUG_EAR_AT[1], PLUG_EAR_AT[2]);
    pe.rotation.set(out * (-Math.PI / 2 + 0.0), 0, out * sw * 3);
    if (out >= 0.5) pe.position.set(tipE.x, tipE.y - 0.02, tipE.z);
  }
}
const tintAll = (g: THREE.BufferGeometry, hex: string) => { const c = new THREE.Color(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); };
