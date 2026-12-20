// OWNER: agent b (interior / props + overlays). The THINGS in "Tongue"'s bookshop, pure functions of (id, t). The spec (lead):
//   THE BOOKSHOP (every shot, local to SHOP; loop-safe):
//     THE ARMCHAIR (CHAIR_C): a SQUASHY sage-green velvet armchair facing the lens (chair / chairDk / chairHi): a plump seat cushion (top at
//       SEAT_H), FAT ROUND arms (ARM_H high, ARM_DX either side: BEAN's forearms rest ON them), a tall ROUND-TOPPED back up to CHAIR_BACK_H
//       behind BEAN, a few round buttons tufted on the back, short round bun feet. BEAN's card sits IN it (his seat point BEAN_SEAT): keep the
//       seat + arm tops exactly at the contract heights.
//     THE ROUND RUG (RUG_C, RUG_R): a big round rug (rugA / rugB / rugC rings + a dotted border), flat on the boards under the armchair.
//     THE PLANT (PLANT_C): a fat round terracotta pot + ROUND leaf balls (never a stick or a trunk showing at belly height).
//     THE READING LAMP (LAMPS[0], on the low bookcase top): a ROUND GREEN glass shade (lampGreen) on a FAT ROUND brass base (no thin stem at
//       belly height: it stands on the chest-high bookcase), a round brass BUTTON on the base front (LAMP_BTN: PAL taps it ON 379); its glass
//       glows warm when on (lampOn(t, 0)).
//     THE PENDANTS (LAMPS[1], LAMPS[2]): round warm glass GLOBES on SHORT fat round stems from the ceiling (no cords, no chains); globeOff ->
//       globeOn by lampOn(t, 1 / 2).
//     THE SLEEPY CAT (CAT_PT, on the top of the left shelves): a round ginger LOAF-CAT curled up asleep (round body, round head, round ears, a
//       round tail curled round it, closed eye arcs); ONE eye OPENS ON "ceiling" 281 (story ceilingAt.cat) and closes again by 294; a slow
//       loop-safe breathing swell (cyc). (A camera-facing card for the face is fine.)
//     a couple of loose BOOK STACKS (chunky round-cornered books, blank spines) on the floor by the armchair (screen-left, never in front of
//       BEAN's legs or PAL), a round side cushion.
// Rules: nothing pops on one frame; NO words anywhere (book spines blank / stripes / dots); nothing in the watermark corner; nothing tube-,
// hose-, stick-, straw- or pipe-shaped anywhere; nothing at belly height that reads as a stick or knob; no brands; nothing between PAL and
// BEAN's armchair that touches either (a clear gap).
// BUILT (agent b): the armchair (a plump cushion, a front skirt, fat round arm rolls with round end caps, a tall round-topped tufted back with
// round buttons + a piping roll, bun feet), the round rug (three rings + a dotted border), the plant (a banded pot + lush leaf balls), the
// reading lamp (a fat brass base, a round green glass DOME shade with a warm inner glass, its round brass push BUTTON on a little round wooden
// plinth at LAMP_BTN), the pendants (a round ceiling cup, a short fat stem, a brass cap, the globe), THE SLEEPY CAT (a round loaf, round head
// + round ears, a fat curled tail, a round muzzle; closed eye arcs, ONE eye opening by ceilingAt.cat; a loop-safe breathing swell), two book
// stacks (blank chunky books: plain colours + one stripe). The cat is turned toward the room (its face toward the C2 lens below), its
// head at the shelf's front lip so it reads from the low ceiling-stare camera; pointed soft cone ears (a cat, not a teddy).
import * as THREE from "three";
import { SHOTS, SHOP, TG_PAL, CHAIR_C, SEAT_H, ARM_H, ARM_DX, CHAIR_BACK_H, RUG_C, RUG_R, PLANT_C, LAMPS, LAMP_R, LAMP_BTN, CAT_PT, CEIL_Y, LOWCASE_H, LOWCASE_X1, lampOn, ceilingAt, cycSin, FPS } from "./story";
import { Batch, T, lathe, sph, rbox, cylY, hotMat, ringY, TAU } from "./props_kit";

const P = TG_PAL;

/** a blank chunky book (w x h x d) lying flat at (x, y, z) turned by ry: its cover colour + one pale stripe band on the spine side */
const book = (B: Batch, w: number, h: number, d: number, x: number, y: number, z: number, ry: number, hex: string) => {
  B.add(T(rbox(w, h, d, 0.012), x, y + h / 2, z, 0, ry), hex, "paint");
  B.add(T(rbox(w * 0.96, h * 0.7, d * 0.93, 0.008), x, y + h / 2, z + 0.006, 0, ry), P.bookF, "matte");
};

export class Props {
  root = new THREE.Group();
  private shop = new THREE.Group();
  private glass: THREE.MeshBasicMaterial[] = [];
  private cat = new THREE.Group();
  private catEyeShut: THREE.Object3D;
  private catEyeOpen: THREE.Object3D;
  private lampLit = new THREE.Group();
  private lampShade: THREE.MeshBasicMaterial;
  constructor() {
    this.root.add(this.shop); this.shop.position.set(...SHOP);
    const B = new Batch(0.25);
    const [cx, , cz] = CHAIR_C;
    // ---- THE ROUND RUG: three rings + a dotted border ----
    B.add(cylY(RUG_R, 0.012, RUG_C[0], 0.006, RUG_C[2], 72), P.rugA, "matte");
    B.add(cylY(RUG_R * 0.8, 0.014, RUG_C[0], 0.008, RUG_C[2], 72), P.rugB, "matte");
    B.add(cylY(RUG_R * 0.56, 0.016, RUG_C[0], 0.01, RUG_C[2], 72), P.rugC, "matte");
    B.add(cylY(RUG_R * 0.3, 0.018, RUG_C[0], 0.012, RUG_C[2], 48), P.rugB, "matte");
    for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU; B.add(cylY(0.035, 0.016, RUG_C[0] + Math.cos(a) * RUG_R * 0.9, 0.012, RUG_C[2] + Math.sin(a) * RUG_R * 0.9, 12), P.rugC, "matte"); }
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + 0.17; B.add(cylY(0.028, 0.018, RUG_C[0] + Math.cos(a) * RUG_R * 0.68, 0.014, RUG_C[2] + Math.sin(a) * RUG_R * 0.68, 12), P.rugA, "matte"); }
    // ---- THE ARMCHAIR ----
    // the base + its front skirt
    B.add(T(rbox(0.84, 0.26, 0.74, 0.08), cx, 0.07 + 0.13, cz), P.chairDk, "soft");
    // the plump seat cushion (top exactly at SEAT_H)
    B.add(T(rbox(0.66, 0.16, 0.68, 0.075), cx, SEAT_H - 0.08, cz + 0.02), P.chair, "soft");
    B.add(T(rbox(0.6, 0.02, 0.6, 0.008), cx, SEAT_H - 0.004, cz + 0.03), P.chairHi, "soft");
    // the fat round arms: a block + a round roll on top (top at ARM_H) + round end caps at the front
    for (const sd of [-1, 1]) {
      const ax = cx + sd * ARM_DX;
      B.add(T(rbox(0.2, ARM_H - 0.16, 0.72, 0.08), ax, (ARM_H - 0.16) / 2 + 0.07, cz), P.chairDk, "soft");
      B.add(T(new THREE.CylinderGeometry(0.1, 0.1, 0.72, 24).rotateX(Math.PI / 2), ax, ARM_H - 0.1, cz), P.chair, "soft");
      B.add(sph(0.1, ax, ARM_H - 0.1, cz + 0.36, 1, 1, 0.45, 20), P.chairHi, "soft");
      B.add(sph(0.032, ax, ARM_H - 0.1, cz + 0.405, 1, 1, 0.6, 12), P.chairDk, "soft");
    }
    // the tall round-topped back (behind BEAN), its piping roll + tufted round buttons
    const bz = cz - 0.33;
    B.add(T(rbox(0.86, CHAIR_BACK_H - 0.32, 0.2, 0.09), cx, (CHAIR_BACK_H - 0.32) / 2 + 0.07, bz), P.chairDk, "soft");
    B.add(sph(0.43, cx, CHAIR_BACK_H - 0.16, bz, 1, 0.46, 0.25, 32), P.chairDk, "soft");
    B.add(sph(0.38, cx, CHAIR_BACK_H - 0.19, bz + 0.03, 1, 0.42, 0.22, 32), P.chair, "soft");
    B.add(T(rbox(0.72, CHAIR_BACK_H - 0.5, 0.06, 0.03), cx, (CHAIR_BACK_H - 0.5) / 2 + SEAT_H - 0.02, bz + 0.09), P.chair, "soft");
    for (const [dx, dy] of [[-0.22, 0.98], [0, 1.02], [0.22, 0.98], [-0.11, 0.9], [0.11, 0.9]]) B.add(sph(0.022, cx + dx, (dy / 1.05) * CHAIR_BACK_H, bz + 0.12, 1, 1, 0.6, 10), P.chairDk, "soft");
    // round bun feet
    for (const [dx, dz] of [[-0.34, -0.3], [0.34, -0.3], [-0.34, 0.3], [0.34, 0.3]]) B.add(sph(0.055, cx + dx, 0.05, cz + dz, 1, 0.9, 1, 14), P.woodDk, "paint");
    // ---- THE PLANT: a banded terracotta pot + lush round leaf balls (no stems) ----
    B.add(T(lathe([[0, 0], [0.15, 0], [0.19, 0.26], [0.2, 0.26], [0, 0.26]], 32), PLANT_C[0], 0, PLANT_C[2]), P.pot, "paint");
    B.add(ringY(0.2, 0.035, PLANT_C[0], 0.27, PLANT_C[2], 32, 10), P.potDk, "paint");
    B.add(cylY(0.18, 0.02, PLANT_C[0], 0.28, PLANT_C[2], 24), P.woodDk, "matte");
    for (let i = 0; i < 11; i++) {
      const a = i * 2.39, rr = i < 4 ? 0.06 : 0.17, y = i < 4 ? 0.72 + 0.06 * i : 0.42 + 0.1 * (i % 3);
      B.add(sph(0.14 + 0.03 * (i % 2), PLANT_C[0] + Math.cos(a) * rr, y, PLANT_C[2] + Math.sin(a) * rr * 0.8, 1, 0.85, 1, 16), i % 3 ? P.foliage : P.foliageDk, "soft");
    }
    // ---- THE READING LAMP: a fat round brass base, a round green glass DOME shade, its round push BUTTON on a little wooden plinth ----
    const L0 = LAMPS[0];
    B.add(T(lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.1, 0.06], [0.06, 0.09], [0.05, L0[1] - LOWCASE_H - 0.12], [0, L0[1] - LOWCASE_H - 0.12]], 32), L0[0], LOWCASE_H, L0[2]), P.lampBrass, "gloss");
    B.add(sph(0.05, L0[0], L0[1] - 0.12, L0[2], 1, 0.8, 1, 16), P.lampBrass, "gloss");
    B.add(T(lathe([[0.2, -0.05], [0.19, -0.01], [0.15, 0.05], [0.09, 0.09], [0.02, 0.1], [0, 0.1]], 40), L0[0], L0[1] - 0.06, L0[2]), P.lampGreen, "gloss");
    B.add(ringY(0.195, 0.014, L0[0], L0[1] - 0.11, L0[2], 40, 8), P.lampBrass, "gloss");
    B.add(sph(0.025, L0[0], L0[1] + 0.06, L0[2], 1, 1, 1, 10), P.lampBrass, "gloss");
    B.add(cylY(0.05, 0.035, LAMP_BTN[0], LOWCASE_H + 0.0175, LAMP_BTN[2], 20), P.woodDk, "paint");
    B.add(sph(0.032, LAMP_BTN[0], LOWCASE_H + 0.035, LAMP_BTN[2], 1, 0.65, 1, 14), P.lampBrass, "gloss");
    // ---- THE PENDANTS: a round ceiling cup, a short fat stem, a brass cap (the globes separately, below) ----
    for (const L of [LAMPS[1], LAMPS[2]]) {
      const top = L[1] + LAMP_R * 0.85;
      B.add(sph(0.09, L[0], CEIL_Y, L[2], 1, 0.45, 1, 18), P.lampBrass, "gloss");
      B.add(cylY(0.045, CEIL_Y - top, L[0], (CEIL_Y + top) / 2, L[2], 16), P.lampBrass, "gloss");
      B.add(sph(0.07, L[0], top, L[2], 1, 0.55, 1, 18), P.lampBrass, "gloss");
    }
    // ---- BOOK STACKS (blank) + a round floor pouf ----
    const bk = [P.bookA, P.bookB, P.bookC, P.bookD, P.bookE];
    let y = 0;
    for (let i = 0; i < 4; i++) { const h = 0.05 + 0.012 * (i % 2); book(B, 0.3 - 0.03 * i, h, 0.22 - 0.015 * i, -1.02, y, 0.5, 0.25 * Math.sin(i * 2.1), bk[i]); y += h; }
    y = LOWCASE_H;
    for (let i = 0; i < 3; i++) { const h = 0.045; book(B, 0.26 - 0.03 * i, h, 0.19, LOWCASE_X1 - 0.25, y, -2.3, 0.3 * Math.sin(i * 1.7 + 1), bk[(i + 2) % 5]); y += h; }
    B.build(this.shop);
    // ---- THE SLEEPY CAT (own group: breathing + one eye) ----
    const C = new Batch(0.3), [kx, ky, kz] = CAT_PT;
    C.add(sph(0.17, 0, 0.1, 0, 1.35, 0.68, 1, 24), P.cat, "soft");
    C.add(sph(0.11, 0, 0.07, 0.1, 1.2, 0.5, 0.6, 18), P.catBelly, "soft");
    C.add(T(new THREE.TorusGeometry(0.17, 0.045, 12, 28, Math.PI * 1.1), 0, 0.04, 0.02, Math.PI / 2, 0, 0.3), P.catDk, "soft");
    C.add(sph(0.05, -0.15, 0.04, 0.12, 1, 0.9, 1, 12), P.catDk, "soft");
    // the head (screen-right end, facing the lens)
    const hx = 0.17, hy = 0.21, hz = 0.1;
    C.add(sph(0.11, hx, hy, hz, 1.1, 0.95, 0.95, 22), P.cat, "soft");
    for (const sd of [-1, 1]) {
      C.add(T(new THREE.ConeGeometry(0.042, 0.085, 14), hx + sd * 0.062, hy + 0.105, hz - 0.01, 0, 0, -sd * 0.32), P.cat, "soft");
      C.add(T(new THREE.ConeGeometry(0.024, 0.05, 10), hx + sd * 0.06, hy + 0.1, hz + 0.012, 0, 0, -sd * 0.32), P.catBelly, "soft");
    }
    // two soft darker stripes over the back
    for (const dx of [-0.07, 0.03]) C.add(sph(0.06, dx, 0.2, -0.01, 0.45, 0.32, 1.25, 12), P.catDk, "soft");
    C.add(sph(0.045, hx, hy - 0.035, hz + 0.085, 1.3, 0.8, 0.6, 14), P.catBelly, "soft");
    C.add(sph(0.016, hx, hy - 0.012, hz + 0.118, 1.3, 0.9, 0.8, 8), "#ff8a9a", "paint");
    // the right eye: always a closed arc
    C.add(T(new THREE.TorusGeometry(0.026, 0.0065, 6, 14, Math.PI), hx + 0.042, hy + 0.024, hz + 0.095, Math.PI, 0, 0), P.ink, "paint");
    C.build(this.cat);
    // the left eye: a closed arc <-> an OPEN round eye (ceilingAt.cat)
    const inkM = hotMat(P.ink, 1), whiteM = hotMat("#ffffff", 1);
    this.catEyeShut = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.0065, 6, 14, Math.PI).rotateZ(Math.PI), inkM);
    this.catEyeShut.position.set(hx - 0.042, hy + 0.024, hz + 0.095);
    // (QA A4) a CUTE open eye: a white round sclera with a thin ink rim, a SMALLER dark pupil looking at the lens, a BIG white highlight
    const open = new THREE.Group();
    open.add(new THREE.Mesh(new THREE.SphereGeometry(0.034, 16, 12).scale(1, 1.1, 0.35), inkM));
    const scl = new THREE.Mesh(new THREE.SphereGeometry(0.029, 16, 12).scale(1, 1.1, 0.35), whiteM); scl.position.set(0, 0, 0.004); open.add(scl);
    const pup = new THREE.Mesh(new THREE.SphereGeometry(0.016, 14, 10).scale(1, 1.15, 0.35), hotMat("#3a2418", 1)); pup.position.set(0.003, -0.003, 0.009); open.add(pup);
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 10, 8).scale(1, 1, 0.4), whiteM); sh.position.set(0.008, 0.007, 0.013); open.add(sh);
    open.position.set(hx - 0.042, hy + 0.022, hz + 0.095);
    this.catEyeOpen = open;
    this.cat.add(this.catEyeShut, this.catEyeOpen);
    this.cat.position.set(kx, ky, kz);
    this.cat.rotation.y = 0.22;   // (QA B4) turned toward the C2ceil lens (below, front-right)
    this.shop.add(this.cat);
    // ---- the lamp GLASS: off-cream -> warm by lampOn (unlit, blooms a touch when on) ----
    const g0 = hotMat(P.globeOff, 1); this.glass.push(g0);
    this.shop.add(new THREE.Mesh(sph(0.15, L0[0], L0[1] - 0.075, L0[2], 1.2, 0.3, 1.2, 24), g0));
    // (QA B2) THE READING LAMP visibly LIGHTS ON 379: its green glass dome glows (a lit shell over the shade) + a bright round bulb peeks
    // under the rim (both hidden while off)
    this.lampShade = hotMat("#9af0b0", 1);
    const shell = new THREE.Mesh(lathe([[0.205, -0.05], [0.195, -0.01], [0.155, 0.052], [0.093, 0.093], [0.02, 0.104], [0, 0.104]], 40), this.lampShade);
    shell.position.set(L0[0], L0[1] - 0.06, L0[2]);
    const bulb = new THREE.Mesh(sph(0.06, L0[0], L0[1] - 0.115, L0[2] + 0.02, 1.15, 0.7, 1.15, 20), hotMat("#fff6c8", 1.6));
    this.lampLit.add(shell, bulb); this.lampLit.visible = false; this.shop.add(this.lampLit);
    for (const L of [LAMPS[1], LAMPS[2]]) { const g = hotMat(P.globeOff, 1); this.glass.push(g); this.shop.add(new THREE.Mesh(sph(LAMP_R, L[0], L[1], L[2], 1, 1, 1, 28), g)); }
  }
  update(id: number, t: number, f: number, _cam?: THREE.Camera) {
    this.shop.visible = SHOTS[id - 1].place === "shop";
    { const f0 = t * FPS, k = f0 >= 379 && f0 < 660 ? Math.max(1, lampOn(t, 0)) : lampOn(t, 0);
      // (QA B2) lit ON the tap frame 379
      this.lampLit.visible = k > 0.01; this.lampShade.color.set("#5ac882").lerp(new THREE.Color("#b8ffc8"), Math.min(1, k)).multiplyScalar(0.9 + 0.35 * k); }
    this.glass.forEach((m, i) => { const k = lampOn(t, i); m.color.set(P.globeOff).lerp(new THREE.Color(P.globeOn), Math.min(1, k)).multiplyScalar(1 + 0.6 * k); });
    // the cat: a slow loop-safe breathing swell; ONE eye opens on "ceiling"
    // (the ceiling stare's cat: only while the lens is UP (from the whip-up frame 256 to the whip-down frame 302): never in the C2face / C2blank
    // corner (the watermark), never in the wide shots)
    this.cat.visible = id === 2 && f >= 256 && f <= 302;
    const br = 1 + 0.035 * cycSin(f), CS = 2.0;   // (QA B4) a BIGGER cat: it carries the "ceiling" beat
    this.cat.scale.set(CS * (1 + 0.01 * (br - 1)), CS * br, CS);
    const c = ceilingAt(f / FPS).cat;
    this.catEyeShut.visible = c < 0.5;
    this.catEyeShut.scale.set(1, Math.max(0.01, 1 - 2 * c), 1);
    this.catEyeOpen.visible = c > 0.02;
    this.catEyeOpen.scale.set(1, Math.max(0.01, c), 1);
  }
}
