// OWNER: agent b (interior / props + overlays). The PROPS of "Stomach Eats Itself", pure functions of (id, t). BUILT (agent b). The spec:
//   THE PICNIC (1, 5; all STILL = loop-safe): the red-and-cream check BLANKET (BLANKET_C, BLANKET_W x BLANKET_D, soft folds) with a wicker
//     BASKET (BASKET_C, lid half open, a check cloth peeking out, a round handle arch), two cream plates (one with a second 3D burger, one
//     with apple slices), a LEMONADE jug (clear glass, pale-yellow lemonade, lemon slices) + two cups, a few daisies, a frisbee. All BEHIND
//     BEAN (z <= -0.45), low (< 0.45 m): never between the lens and his face / the burger / the thought bubble / the FOLLOW board; nothing in
//     the watermark corner; nothing long + rounded near BEAN.
//   THE STOMACH (2-4): a neat STACK of spare pink tiles + a lidded bucket of slime (walkway, far left, off the crew's line), two orange safety
//     cones (front corners), a round red toolbox (by the monitor cart), a wordless hazard pictogram (three round lime bubbles) on a short
//     post (front-left corner), a numberless wall clock on the left side wall. NO pipes, hoses, tubes or cables.
//   OVERLAYS (ov_*.tsx): THE CLOUD WIPE (ov_cloud.tsx). No other overlay.
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, PARK, STOMACH, Place, SM_PAL, BLANKET_C, BLANKET_W, BLANKET_D, BASKET_C, WALK_Z, SM_X0, hash2 } from "./story";
import { Batch, tmat, cylY, cylX, sph, torusZ, glassMesh } from "./body_mat";
import { rbox } from "./body_kit";
import { checkTex, wickerTex, pictoTex, clockTex } from "./body_smtex";

/** a small 3D burger (bun, patty, cheese, lettuce, tomato, sesame) centred on its bottom at (x, y, z), scale s (1 = 0.15 m wide) */
const burger3 = (B: Batch, x: number, y: number, z: number, s = 1) => {
  let h = y;
  const L = (r: number, t: number, col: string, k: "paint" | "gloss" = "paint") => { B.add(cylY(r * s, t * s, x, h + (t * s) / 2, z, 24), col, k); h += t * s; };
  L(0.07, 0.028, SM_PAL.bun); L(0.075, 0.026, SM_PAL.patty);
  B.add(rbox(0.13 * s, 0.008 * s, 0.13 * s, 0.003).rotateY(0.6).translate(x, h + 0.002, z), SM_PAL.cheese, "gloss"); h += 0.008 * s;
  L(0.078, 0.01, SM_PAL.lettuce); L(0.066, 0.012, SM_PAL.tomato, "gloss");
  B.add(sph(0.072 * s, x, h, z, 1, 0.62, 1, 22).translate(0, 0, 0), SM_PAL.bun, "gloss");
  for (let i = 0; i < 7; i++) { const a = hash2(i, 2) * 6.28, r = 0.045 * s * Math.sqrt(hash2(i, 3)); const yy = h + 0.044 * s * Math.sqrt(Math.max(0, 1 - (r / (0.072 * s)) ** 2)); B.add(sph(0.007 * s, x + Math.cos(a) * r, yy, z + Math.sin(a) * r, 1.4, 0.6, 1, 6), SM_PAL.sesame, "paint"); }
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), stomach: new THREE.Group() };
  constructor() {
    const p = this.groups.park, s = this.groups.stomach;
    this.root.add(p, s); p.position.set(...PARK); s.position.set(...STOMACH);
    this.buildPicnic(p);
    this.buildStomach(s);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE PICNIC =======================
  private buildPicnic(p: THREE.Group) {
    const [bx, , bz] = BLANKET_C;
    // the blanket: soft folds, a check pattern, slightly lifted corners
    const bg = new THREE.PlaneGeometry(BLANKET_W, BLANKET_D, 24, 18); bg.rotateX(-Math.PI / 2);
    const pa = bg.getAttribute("position");
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i), z = pa.getZ(i), ex = Math.abs(x) / (BLANKET_W / 2), ez = Math.abs(z) / (BLANKET_D / 2);
      pa.setY(i, 0.006 * Math.sin(x * 9 + z * 4) + 0.004 * Math.sin(z * 13) + 0.03 * Math.pow(Math.max(ex, ez), 6) * (0.5 + 0.5 * Math.sin(x * 3 + z * 5)));
    }
    bg.computeVertexNormals();
    const blanket = new THREE.Mesh(bg, tmat(checkTex("blanket", 8, SM_PAL.blanket, SM_PAL.blanketB), "matte", 0.25, { side: THREE.DoubleSide }));
    blanket.position.set(bx, 0.018, bz); blanket.rotation.y = 0.06; blanket.receiveShadow = true; p.add(blanket);
    // the wicker basket (lid half open, a cloth peeking out, a round handle arch)
    const [kx, , kz] = BASKET_C, KW = 0.46, KH = 0.26, KD = 0.32, ry = -0.25;
    const kg = new THREE.Group(); kg.position.set(kx, 0.02, kz); kg.rotation.y = ry; p.add(kg);
    const body = new THREE.Mesh(rbox(KW, KH, KD, 0.04), tmat(wickerTex(), "matte", 0.25)); body.position.y = KH / 2; body.castShadow = body.receiveShadow = true; kg.add(body);
    const KB = new Batch(0.25);
    KB.add(rbox(KW + 0.02, 0.035, KD + 0.02, 0.015).translate(0, KH, 0), SM_PAL.basketDk, "paint");
    KB.add(torusZ(KW * 0.34, 0.014, 0, 0, 0, 32, 8).translate(0, KH, 0), SM_PAL.basketDk, "paint");   // the handle arch (a half shows above the rim)
    KB.build(kg);
    const lid = new THREE.Group(); lid.position.set(0, KH + 0.02, -KD / 2); lid.rotation.x = -0.95; kg.add(lid);
    const lm = new THREE.Mesh(rbox(KW + 0.02, 0.035, KD + 0.02, 0.015), tmat(wickerTex(), "matte", 0.25)); lm.position.set(0, 0, KD / 2); lm.castShadow = true; lid.add(lm);
    const cloth = new THREE.Mesh(rbox(KW * 0.7, 0.07, KD * 0.55, 0.03), tmat(checkTex("cloth", 6, SM_PAL.blanket, SM_PAL.blanketB), "matte", 0.25));
    cloth.position.set(0.05, KH + 0.025, 0.04); cloth.rotation.set(0.15, 0.2, -0.1); kg.add(cloth);
    // plates, the second burger, apple slices, the lemonade jug + cups, daisies, a frisbee
    const B = new Batch(0.28);
    const plate = (x: number, z: number) => { B.add(cylY(0.13, 0.014, x, 0.027, z, 32, 0.11), SM_PAL.plate, "gloss"); B.add(torusZ(0.115, 0.008, 0, 0, 0, 32, 6).rotateX(Math.PI / 2).translate(x, 0.036, z), SM_PAL.plateRim, "gloss"); };
    plate(bx - 0.42, bz + 0.3); burger3(B, bx - 0.42, 0.034, bz + 0.3, 1.05);
    plate(bx + 0.05, bz + 0.42);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3, x = bx + 0.05 + Math.cos(a) * 0.055, z = bz + 0.42 + Math.sin(a) * 0.055;
      B.add(sph(0.045, x, 0.04, z, 1, 0.35, 0.45, 12).rotateY(0).translate(0, 0, 0), "#fff2d0", "paint");
      B.add(sph(0.046, x, 0.046, z - 0.012, 1, 0.18, 0.2, 12), "#e8303a", "gloss");
    }
    // cups (cream with a lemonade top)
    for (const [x, z] of [[bx + 0.42, bz + 0.18], [bx + 0.6, bz + 0.38]] as [number, number][]) {
      B.add(cylY(0.045, 0.11, x, 0.075, z, 20, 0.038), SM_PAL.plate, "gloss");
      B.add(cylY(0.041, 0.004, x, 0.124, z, 20), SM_PAL.lemonade, "paint");
    }
    // daisies on the grass round the blanket
    const daisy = (x: number, z: number, s: number) => {
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; B.add(sph(0.017 * s, x + Math.cos(a) * 0.018 * s, 0.03, z + Math.sin(a) * 0.018 * s, 1.2, 0.3, 0.6, 8).rotateY(0), "#ffffff", "paint"); }
      B.add(sph(0.011 * s, x, 0.034, z, 1, 0.6, 1, 8), SM_PAL.hazard, "paint");
    };
    for (let i = 0; i < 14; i++) {
      const a = hash2(i, 41) * Math.PI * 2, r = 1.0 + 0.6 * hash2(i, 42), x = bx + Math.cos(a) * r * 1.1, z = bz + Math.sin(a) * r * 0.8;
      if (z > -0.5 || (Math.abs(x) < 0.5 && z > -0.9)) continue;
      daisy(x, z, 0.9 + 0.4 * hash2(i, 43));
    }
    // the frisbee (lying on the grass, screen-right behind the blanket)
    B.add(cylY(0.13, 0.018, bx + 1.15, 0.02, bz - 0.25, 32, 0.12), SM_PAL.lampShade, "gloss");
    B.add(torusZ(0.125, 0.014, 0, 0, 0, 32, 8).rotateX(Math.PI / 2).translate(bx + 1.15, 0.028, bz - 0.25), SM_PAL.lampShadeDk, "gloss");
    // the lemonade jug: liquid + lemon slices inside, a glass body + handle (NOINK glass)
    const [jx, jz] = [bx + 0.3, bz - 0.15];
    B.add(cylY(0.072, 0.2, jx, 0.13, jz, 24, 0.066), SM_PAL.lemonade, "gloss");
    for (const [dx, dy, a] of [[0.03, 0.14, 0.4], [-0.025, 0.08, -0.6]] as [number, number, number][]) B.add(cylY(0.035, 0.008, 0, 0, 0, 16).rotateZ(Math.PI / 2 - 0.2).rotateY(a).translate(jx + dx, dy + 0.03, jz + 0.02), "#ffe23a", "gloss");
    B.build(p);
    const jug = glassMesh(new THREE.CylinderGeometry(0.082, 0.078, 0.28, 32, 1, true).translate(jx, 0.16, jz), "#eef8ff", 0.18, 0.55); p.add(jug);
    const jb = glassMesh(new THREE.CircleGeometry(0.078, 32).rotateX(-Math.PI / 2).translate(jx, 0.025, jz), "#eef8ff", 0.25, 0.4); p.add(jb);
    const handle = glassMesh(new THREE.TorusGeometry(0.06, 0.012, 8, 20, Math.PI).rotateZ(-Math.PI / 2).translate(jx + 0.08, 0.17, jz), "#eef8ff", 0.35, 0.5); p.add(handle);
  }

  // ======================= THE STOMACH dressing =======================
  private buildStomach(s: THREE.Group) {
    const B = new Batch(0.3), zw = WALK_Z + 0.5;
    // the spare tile stack (walkway far left, in front of the crew's line)
    for (let i = 0; i < 7; i++) B.add(rbox(0.29, 0.035, 0.29, 0.012).rotateY((hash2(i, 5) - 0.5) * 0.25).translate(-2.75 + (hash2(i, 6) - 0.5) * 0.02, 0.02 + 0.018 + i * 0.037, zw), i % 2 ? SM_PAL.tile : SM_PAL.tileDk, "gloss");
    // the lidded slime bucket (+ a glossy coat lip under the lid, a round handle arch)
    const ux = -3.2;
    B.add(cylY(0.17, 0.34, ux, 0.19, zw, 28, 0.14), SM_PAL.cart, "gloss");
    B.add(torusZ(0.17, 0.018, 0, 0, 0, 28, 8).rotateX(Math.PI / 2).translate(ux, 0.33, zw), SM_PAL.cartDk, "gloss");
    B.add(cylY(0.185, 0.035, ux, 0.37, zw, 28), SM_PAL.slime, "gloss");
    B.add(cylY(0.19, 0.03, ux, 0.395, zw, 28), SM_PAL.slimeDk, "gloss");
    B.add(cylY(0.04, 0.03, ux, 0.42, zw, 12), SM_PAL.slimeHi, "gloss");
    B.add(torusZ(0.17, 0.01, 0, 0, 0, 24, 6, ).translate(ux, 0.36, zw).rotateY(0), SM_PAL.steelDk, "chrome");
    // two orange safety cones (front corners of the room, low)
    for (const [x, z] of [[-2.9, 1.0], [3.0, 0.95]] as [number, number][]) {
      B.add(rbox(0.36, 0.04, 0.36, 0.015).translate(x, 0.02, z), SM_PAL.vestDk, "paint");
      B.add(cylY(0.13, 0.5, x, 0.29, z, 24, 0.03), SM_PAL.vest, "gloss");
      B.add(cylY(0.1, 0.08, x, 0.25, z, 24, 0.085), "#ffffff", "gloss");
      B.add(sph(0.035, x, 0.54, z, 1, 0.7, 1, 12), SM_PAL.vest, "gloss");
    }
    // the round red toolbox (beside the monitor cart, on the floor)
    B.add(rbox(0.5, 0.24, 0.28, 0.1).translate(2.65, 0.13, 0.95), SM_PAL.stampRed, "gloss");
    B.add(rbox(0.52, 0.03, 0.3, 0.012).translate(2.65, 0.19, 0.95), "#a8182a", "gloss");
    B.add(torusZ(0.1, 0.018, 0, 0, 0, 24, 8, ).translate(2.65, 0.25, 0.95), SM_PAL.steelDk, "chrome");
    for (const sx of [-1, 1]) B.add(rbox(0.05, 0.04, 0.03, 0.01).translate(2.65 + sx * 0.12, 0.17, 1.1), SM_PAL.brass, "brass");
    // the hazard pictogram on a short post (front-left corner, nobody near it)
    const [hx, hz] = [-2.55, 0.5];
    B.add(cylY(0.16, 0.05, hx, 0.025, hz, 24, 0.13), SM_PAL.steelDk, "chrome");
    B.add(cylY(0.03, 1.2, hx, 0.62, hz, 14), SM_PAL.steel, "chrome");
    B.add(rbox(0.06, 0.06, 0.04, 0.01).translate(hx, 1.2, hz + 0.02), SM_PAL.steelDk, "chrome");
    // the wall clock (left side wall)
    const cxw = SM_X0 + 0.03;
    B.add(cylX(0.36, 0.05, cxw + 0.01, 2.9, -0.9, 40), SM_PAL.lampShadeDk, "gloss");
    B.build(s);
    const picto = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), tmat(pictoTex(), "paint", 0.35, { alphaTest: 0.5, side: THREE.DoubleSide }));
    picto.position.set(hx, 1.2, hz + 0.045); picto.rotation.y = 0.35; s.add(picto);
    const clock = new THREE.Mesh(new THREE.CircleGeometry(0.34, 48), tmat(clockTex(), "gloss", 0.35)); clock.rotation.y = Math.PI / 2; clock.position.set(cxw + 0.04, 2.9, -0.9); s.add(clock);
  }

  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
  }
}
