// OWNER: agent b (interior). THE FAT LAB's gag machines (roots LOCAL to LAB; body.ts adds them to the lab group).
//   Campfire     a little white enamel camping TRAY (a red rim) at FIRE_L on the lab table: a ring of round pebbles, three cartoon logs
//                (bark + cream end rings) stacked in a teepee, FLAMES = two friendly flame drawings alternating on frame PAIRS
//                (labAt.flame), sized on labAt.fire (they grow in 582-590, never pop, die down 616-624), an orange EMBER glow, and a soft
//                SMOKE CURL rising as it dies (612-648). Unlit (logs only) before 582.
//   PipeDoor     the windpipe's arched DOOR at its base (PIPEDOOR_L): brass posts + a round arch + a keystone, the two little doors swung
//                open INWARD, a brass threshold + a doormat with a drawn arrow (no words) where the trios walk in.
//   PipeBoards   THE "CO2" BOARD (CO2SIGN_L: a brass-framed smoked-glass board on two brackets: UNLIT + UNREADABLE (no letters drawn)
//                until labAt.co2 (652-660): then the glowing letters fade in on a 6 mm overlay + a soft cyan halo) + THE EXIT SIGN (EXIT_L:
//                a green lightbox "EXIT", a big UP arrow, a little drawn mouth: dim until labAt.exit, which blinks on frame PAIRS 660-668).
import * as THREE from "three";
import { FIRE_L, PIPEDOOR_L, PIPE_L, PIPE_R, CO2SIGN_L, CO2SIGN_W, CO2SIGN_H, EXIT_L, TABLE_Y } from "./story";
import { Batch, cylY, cylX, cylZ, sph, rod3, glowSprite } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { NOINK } from "../bridge/ink";
import { flameTex, smokeTex, co2Tex, exitTex, EXIT_PX, clampT, INK } from "./body_art";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";

const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

// ===================================================================== THE CAMPFIRE TRAY
export class Campfire {
  root = new THREE.Group();
  private flames: THREE.Mesh[] = []; private ember: THREE.Sprite; private smoke: THREE.Mesh;
  constructor() {
    const R = this.root, B = new Batch(0.3), [fx, fy, fz] = FIRE_L, y0 = fy;
    // the tray: a shallow white enamel dish with a red rim + two little handles
    B.add(rbox(0.4, 0.035, 0.3, 0.012).translate(fx, y0 + 0.0175, fz), "#f4f0e8", "gloss");
    B.add(rbox(0.42, 0.012, 0.32, 0.006).translate(fx, y0 + 0.036, fz), "#e0404a", "gloss");
    for (const s of [-1, 1]) B.add(new THREE.TorusGeometry(0.03, 0.007, 6, 14, Math.PI).translate(fx + s * 0.225, y0 + 0.03, fz).rotateY(0), "#c8ccd8", "chrome");
    // a ring of pebbles
    for (let k = 0; k < 11; k++) {
      const a = (k / 11) * TAU, rx = 0.15, rz = 0.1;
      B.add(sph(0.026 + 0.006 * ((k * 7) % 3), fx + Math.cos(a) * rx, y0 + 0.05, fz + Math.sin(a) * rz, 1.2, 0.75, 1, 10), ["#9a98a8", "#b8b4c0", "#82808e"][k % 3], "matte");
    }
    // three logs in a teepee (bark brown, cream end rings)
    const logs: [number[], number[]][] = [[[fx - 0.1, y0 + 0.05, fz + 0.04], [fx + 0.02, y0 + 0.17, fz - 0.01]], [[fx + 0.11, y0 + 0.05, fz + 0.05], [fx - 0.01, y0 + 0.17, fz - 0.01]], [[fx, y0 + 0.05, fz - 0.1], [fx, y0 + 0.17, fz]]];
    for (const [a, b] of logs) {
      B.add(rod3(a as [number, number, number], b as [number, number, number], 0.026, 10), "#8a5432", "paint");
      B.add(sph(0.024, a[0], a[1], a[2], 1, 1, 1, 8), "#f0d8a8", "matte");
    }
    B.add(rod3([fx - 0.14, y0 + 0.055, fz + 0.08], [fx + 0.14, y0 + 0.055, fz + 0.08], 0.024, 10), "#9a6038", "paint");
    for (const s of [-1, 1]) B.add(cylX(0.023, 0.01, fx + s * 0.145, y0 + 0.055, fz + 0.08, 12), "#f0d8a8", "matte");
    B.build(R);
    // the flames: two drawings (frame PAIRS), self-lit, NOINK, rising from the logs
    for (const k of [0, 1] as const) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.25).translate(0, 0.625, 0), new THREE.MeshBasicMaterial({ map: flameTex(k), transparent: true, alphaTest: 0.05, toneMapped: false, depthWrite: false }));
      m.position.set(fx, y0 + 0.04, fz + 0.02); m.layers.set(NOINK); m.renderOrder = 5; this.flames.push(m); R.add(m);
    }
    this.ember = glowSprite("wtb_ember", "rgba(255,190,90,0.85)", "rgba(255,110,40,0.3)"); this.ember.position.set(fx, y0 + 0.12, fz + 0.03); R.add(this.ember);
    this.smoke = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.32).translate(0, 0.16, 0), new THREE.MeshBasicMaterial({ map: smokeTex(), transparent: true, depthWrite: false, opacity: 0 }));
    this.smoke.position.set(fx + 0.01, y0 + 0.16, fz + 0.02); this.smoke.layers.set(NOINK); this.smoke.renderOrder = 5; R.add(this.smoke);
    fin(R);
  }
  /** fire 0..1 (labAt.fire), flame 0/1 (labAt.flame), f = the global frame (the ember + smoke curl after it dies) */
  update(fire: number, flame: number, f: number) {
    const s = sm(fire / 0.85);
    this.flames.forEach((m, k) => { m.visible = s > 0.02 && k === flame; m.scale.set(0.34 * s, 0.38 * s * (k ? 1.04 : 0.97), 1); });
    const ember = f >= 582 ? Math.max(s, sm((f - 582) / 6) * (1 - sm((f - 630) / 16)) * 0.45) : 0;
    this.ember.visible = ember > 0.01; this.ember.scale.setScalar(0.25 + 0.45 * ember); (this.ember.material as THREE.SpriteMaterial).opacity = 0.75 * ember;
    const sk = sm((f - 612) / 8) * (1 - sm((f - 636) / 12));
    this.smoke.visible = sk > 0.01; (this.smoke.material as THREE.MeshBasicMaterial).opacity = 0.85 * sk;
    const rise = Math.max(0, f - 612) / 36;
    this.smoke.position.y = FIRE_L[1] + 0.12 + 0.18 * rise; this.smoke.scale.set(1 + 0.4 * rise, 1 + 0.5 * rise, 1);
  }
}

// ===================================================================== THE WINDPIPE DOOR
const matTex = () => clampT(ctex("wtb_doormat", 512, 256, (g) => {
  g.fillStyle = "#c86a3a"; g.fillRect(0, 0, 512, 256);
  for (let x = 0; x < 512; x += 10) { g.fillStyle = "rgba(0,0,0,0.1)"; g.fillRect(x, 0, 4, 256); }
  g.strokeStyle = "#ffe8b8"; g.lineWidth = 16; g.strokeRect(18, 18, 476, 220);
  g.fillStyle = "#ffe8b8"; g.beginPath(); g.moveTo(256, 50); g.lineTo(330, 130); g.lineTo(285, 130); g.lineTo(285, 206); g.lineTo(227, 206); g.lineTo(227, 130); g.lineTo(182, 130); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
}));
export const DOOR = { hw: 0.34, postH: 0.78 };
export class PipeDoor {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), [px, , pz] = PIPEDOOR_L, hw = DOOR.hw, ph = DOOR.postH, z = pz + 0.02;
    // the brass frame: two posts, a half-round arch, a keystone, two base blocks
    for (const s of [-1, 1]) {
      B.add(rbox(0.08, ph, 0.12, 0.02).translate(px + s * (hw + 0.04), ph / 2, z), "#e2b04a", "brass");
      B.add(rbox(0.12, 0.08, 0.15, 0.015).translate(px + s * (hw + 0.04), 0.04, z), "#c8923a", "brass");
    }
    const arch = new THREE.TorusGeometry(hw + 0.04, 0.045, 10, 36, Math.PI).scale(1, 1, 1.35).translate(px, ph, z); B.add(arch, "#e2b04a", "brass");
    B.add(rbox(0.11, 0.13, 0.14, 0.02).translate(px, ph + hw + 0.05, z + 0.005), "#ff9ab0", "gloss");
    // the two little doors swung open INWARD (inside the tube, at an angle: they never block the path)
    for (const s of [-1, 1]) {
      const g = rbox(hw * 0.95, ph + hw * 0.55, 0.035, 0.012).translate(-s * hw * 0.475, (ph + hw * 0.55) / 2, 0);
      g.rotateY(-s * 1.25); g.translate(px + s * hw, 0, z - 0.04); B.add(g, "#c8607a", "paint");
    }
    // the threshold
    B.add(rbox(hw * 2 + 0.1, 0.025, 0.16, 0.008).translate(px, 0.0125, z + 0.02), "#c8923a", "brass");
    B.build(R);
    const mat = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.35), twoTone(new THREE.MeshPhongMaterial({ map: matTex(), shininess: 5, emissive: new THREE.Color(0.25, 0.25, 0.25), emissiveMap: matTex() })));
    mat.rotation.x = -Math.PI / 2; mat.position.set(px - 0.05, 0.004, z + 0.3); mat.receiveShadow = true; R.add(mat);
    fin(R);
  }
}

// ===================================================================== THE CO2 BOARD + THE EXIT SIGN
export const EXIT_SZ = { w: 0.76, h: (0.76 * EXIT_PX.h) / EXIT_PX.w };   // (QA-B fix B6) beside the trios' lane
export class PipeBoards {
  root = new THREE.Group();
  private co2Lit: THREE.Mesh; private halo: THREE.Sprite; private exit: THREE.Mesh; private exitHalo: THREE.Sprite;
  private exitMats: THREE.MeshBasicMaterial[];
  constructor() {
    const R = this.root, B = new Batch(0.3), [cx, cy, cz] = CO2SIGN_L, [ex, ey, ez] = EXIT_L, pipeFront = PIPE_L[2] + PIPE_R;
    // ---- the CO2 board: a backing slab + two brass brackets back to the tube ----
    B.add(rbox(CO2SIGN_W + 0.02, CO2SIGN_H + 0.02, 0.04, 0.05).translate(cx, cy, cz - 0.026), "#5a3a2a", "paint");
    for (const s of [-1, 1]) B.add(rbox(0.05, 0.05, cz - pipeFront + 0.06, 0.01).translate(cx + s * 0.3, cy, (cz + pipeFront - 0.06) / 2 - 0.02), "#c8923a", "brass");
    // ---- the EXIT lightbox: a dark green housing + two hanger rods to the tube ----
    B.add(rbox(EXIT_SZ.w + 0.04, EXIT_SZ.h + 0.04, 0.07, 0.03).translate(ex, ey, ez - 0.04), "#1a3a26", "gloss");
    for (const s of [-1, 1]) B.add(rbox(0.04, 0.04, ez - pipeFront + 0.06, 0.01).translate(ex + s * 0.3, ey, (ez + pipeFront - 0.06) / 2 - 0.03), "#c8923a", "brass");
    B.build(R);
    const base = new THREE.Mesh(new THREE.PlaneGeometry(CO2SIGN_W, CO2SIGN_H), twoTone(new THREE.MeshPhongMaterial({ map: co2Tex(false), alphaTest: 0.5, shininess: 90, specular: new THREE.Color(0.5, 0.5, 0.5), emissive: new THREE.Color(0.3, 0.3, 0.3), emissiveMap: co2Tex(false) })));
    base.position.set(cx, cy, cz); R.add(base);
    this.co2Lit = new THREE.Mesh(new THREE.PlaneGeometry(CO2SIGN_W, CO2SIGN_H), new THREE.MeshBasicMaterial({ map: co2Tex(true), transparent: true, opacity: 0, toneMapped: false, depthWrite: false }));
    this.co2Lit.position.set(cx, cy, cz + 0.006); this.co2Lit.layers.set(NOINK); this.co2Lit.renderOrder = 5; R.add(this.co2Lit);
    this.halo = glowSprite("wtb_co2halo", "rgba(150,245,255,0.5)", "rgba(80,200,255,0.16)"); this.halo.position.set(cx, cy, cz + 0.03); this.halo.scale.set(1.6, 1.0, 1); R.add(this.halo);
    this.exitMats = [new THREE.MeshBasicMaterial({ map: exitTex(false), alphaTest: 0.5 }), new THREE.MeshBasicMaterial({ map: exitTex(true), alphaTest: 0.5, toneMapped: false })];
    this.exit = new THREE.Mesh(new THREE.PlaneGeometry(EXIT_SZ.w, EXIT_SZ.h), this.exitMats[0]); this.exit.position.set(ex, ey, ez); R.add(this.exit);
    this.exitHalo = glowSprite("wtb_exithalo", "rgba(140,255,170,0.45)", "rgba(60,220,110,0.14)"); this.exitHalo.position.set(ex, ey, ez + 0.03); this.exitHalo.scale.set(1.5, 0.9, 1); R.add(this.exitHalo);
    fin(R);
  }
  update(co2: number, exit: number) {
    (this.co2Lit.material as THREE.MeshBasicMaterial).opacity = co2; this.co2Lit.visible = co2 > 0.005;
    (this.halo.material as THREE.SpriteMaterial).opacity = 0.8 * co2; this.halo.visible = co2 > 0.005;
    this.exit.material = this.exitMats[exit > 0.5 ? 1 : 0];
    this.exitHalo.visible = exit > 0.5; (this.exitHalo.material as THREE.SpriteMaterial).opacity = 0.7;
  }
}
void cylY; void cylZ; void TABLE_Y;
