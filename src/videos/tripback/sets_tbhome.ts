// OWNER: agent a (sets). HOME + THE WINDMILL of THE COUNTRY ROAD.
//   HOME         a SQUAT ROUND FARMHOUSE on HOME_C (footprint HOME_R): a warm stone plinth, round cream plaster walls (2.1 m), a fat round
//                DOME ROOF of scalloped terracotta tiles (top ~4 m: low enough that C4home / C5ask keep sky + hills above it, never a wall
//                of roof), a round chimney pot, ROUND WINDOWS with cream frames + a cross of glazing bars glowing warm (brighter under THE
//                CLOUD: winGlow), a an arched round-top blue DOOR facing the driveway (+x) on a half-round stone step, and a
//                ring of round lavender + green bushes round the base (none in front of the door). No text, no sign, no knob, no pole.
//   THE WINDMILL a round tapering plaster tower on its hill (WINDMILL_C), a terracotta dome cap, a round door + round windows, and FOUR
//                CHUNKY sails with ROUND tips (lattice canvas inside a fat rounded frame) on a round hub facing the road; turned by
//                story windmillAt(t) (sails group: spin(t)).
import * as THREE from "three";
import { HOME_C, HOME_R, WINDMILL_C, WINDMILL_SAIL, windmillAt } from "./story";
import { Bat, TRS } from "./sets_kit";
import { hm, rimMat } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { groundH } from "./sets_tbfield";

const WALL_H = 2.0, EAVE_R = HOME_R + 0.55, ROOF_TOP = 3.75;
/** the dome roof profile: radius -> height (y) */
const domeY = (r: number) => { const u = Math.min(1, r / EAVE_R); return WALL_H - 0.05 + (ROOF_TOP - WALL_H + 0.05) * Math.pow(1 - u * u, 0.62); };

const tileTex = () => ctex("tbRoofTiles", 512, 512, (g, r) => {
  g.fillStyle = "#e07a4a"; g.fillRect(0, 0, 512, 512);
  const rows = 8, cols = 8, w = 512 / cols, h = 512 / rows;
  for (let j = rows; j >= -1; j--) for (let i = -1; i <= cols; i++) {
    const x = (i + (j % 2 ? 0.5 : 0)) * w, y = j * h;
    const l = 0.92 + 0.16 * r();
    const gr = g.createLinearGradient(0, y - h * 0.2, 0, y + h);
    gr.addColorStop(0, `rgb(${Math.round(250 * l)},${Math.round(150 * l)},${Math.round(98 * l)})`);
    gr.addColorStop(0.75, `rgb(${Math.round(226 * l)},${Math.round(112 * l)},${Math.round(70 * l)})`);
    gr.addColorStop(1, `rgb(${Math.round(176 * l)},${Math.round(76 * l)},${Math.round(52 * l)})`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(x, y - h * 0.15); g.lineTo(x + w, y - h * 0.15); g.lineTo(x + w, y + h * 0.55);
    g.arc(x + w / 2, y + h * 0.55, w / 2, 0, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = "rgba(120,44,30,0.55)"; g.lineWidth = 3; g.beginPath(); g.arc(x + w / 2, y + h * 0.55, w / 2 - 1.5, 0.05, Math.PI - 0.05); g.stroke();
  }
});
const plasterTex = (key: string, base: string) => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.12)" : "rgba(180,140,100,0.08)"; g.beginPath(); g.ellipse(r() * 256, r() * 256, 6 + r() * 22, 4 + r() * 12, r() * 3, 0, 7); g.fill(); }
});
const stoneTex = () => ctex("tbPlinth", 512, 128, (g, r) => {
  g.fillStyle = "#c9b090"; g.fillRect(0, 0, 512, 128);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) {
    const x = i * 58 + (row % 2) * 29 + r() * 6, y = row * 43 + 3, w = 50 + r() * 8;
    g.fillStyle = `hsl(${30 + r() * 10},${22 + r() * 12}%,${66 + r() * 12}%)`; g.beginPath(); g.ellipse(x + w / 2, y + 19, w / 2, 18, 0, 0, 7); g.fill();
    g.strokeStyle = "rgba(90,64,50,0.6)"; g.lineWidth = 2.5; g.stroke();
  }
});
const doorTex = () => ctex("tbDoor", 128, 256, (g) => {
  g.fillStyle = "#3a8ae8"; g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? "rgba(20,60,140,0.18)" : "rgba(255,255,255,0.08)"; g.fillRect(i * 25.6, 0, 25.6, 256); g.fillStyle = "rgba(16,40,100,0.5)"; g.fillRect(i * 25.6, 0, 2.5, 256); }
});
const latticeTex = () => ctex("tbSailLattice", 256, 512, (g) => {
  g.fillStyle = "#f6ead0"; g.fillRect(0, 0, 256, 512);
  g.fillStyle = "rgba(210,180,140,0.35)"; for (let i = 0; i < 20; i++) g.fillRect(0, i * 26 + 12, 256, 6);
  g.strokeStyle = "#8a5a3a"; g.lineWidth = 9;
  for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo((i * 256) / 3, 0); g.lineTo((i * 256) / 3, 512); g.stroke(); }
  for (let j = 1; j < 6; j++) { g.beginPath(); g.moveTo(0, (j * 512) / 6); g.lineTo(256, (j * 512) / 6); g.stroke(); }
});

export class HomeSet {
  root = new THREE.Group();
  private winMat: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, B = new Bat(), [hx, , hz] = HOME_C;
    const vc = hm("tbHomeVC", { color: "#ffffff", vertexColors: true });
    // the plinth (warm round stones) + the walls (slightly bellied round plaster)
    const plM = hm("tbHomePlinth", { map: stoneTex() });
    B.add(new THREE.CylinderGeometry(HOME_R + 0.16, HOME_R + 0.22, 0.42, 48, 1, true), plM, TRS(hx, 0.2, hz));
    const wallM = hm("tbHomeWall", { map: plasterTex("tbPlaster", "#fff0da") });
    B.lathe(wallM, [[HOME_R + 0.02, 0.38], [HOME_R + 0.09, 0.9], [HOME_R + 0.08, 1.6], [HOME_R + 0.0, WALL_H + 0.05]], TRS(hx, 0, hz), 56);
    // the eave ring + the dome roof (scalloped tiles)
    B.torus(vc, EAVE_R - 0.08, 0.15, TRS(hx, WALL_H - 0.02, hz, 0, Math.PI / 2), "#b8563a", Math.PI * 2, 10);
    const prof: [number, number][] = [];
    for (let i = 0; i <= 16; i++) { const r = EAVE_R * (1 - i / 16); prof.push([Math.max(0.001, r), domeY(r)]); }
    const roofG = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 56);
    { const uv = roofG.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 9, uv.getY(i) * 4.2); }
    const tm = tileTex().clone(); tm.wrapS = tm.wrapT = THREE.RepeatWrapping; tm.needsUpdate = true;
    // the lathe's last ring points up (r -> 0): flip the order so the outside faces out
    roofG.scale(1, 1, 1);
    B.add(roofG, hm("tbHomeRoof", { map: tm, side: THREE.DoubleSide }), TRS(hx, 0, hz));
    // a round finial knob on the very top is NOT drawn (no knobs); the CHIMNEY POT (round, cream band) on the north-west shoulder
    { const a = -2.2, r = 1.55, cx = hx + Math.cos(a) * r, cz = hz + Math.sin(a) * r, y = domeY(r);
      B.cyl(vc, 0.3, 0.34, 1.0, 20, TRS(cx, y + 0.35, cz), "#d07a52"); B.cyl(vc, 0.37, 0.37, 0.16, 20, TRS(cx, y + 0.86, cz), "#fff0da");
      B.cyl(vc, 0.2, 0.2, 0.06, 16, TRS(cx, y + 0.95, cz), "#4a3030"); }
    // the ARCHED round-top DOOR on +x (the driveway side) + its cream frame + a half-round stone step
    {
      const dw = 0.98, dh = 1.62, sh = new THREE.Shape();
      sh.moveTo(-dw / 2, 0); sh.lineTo(dw / 2, 0); sh.lineTo(dw / 2, dh - dw / 2); sh.absarc(0, dh - dw / 2, dw / 2, 0, Math.PI, false); sh.lineTo(-dw / 2, 0);
      const dg = new THREE.ShapeGeometry(sh, 16), uv = dg.getAttribute("uv") as THREE.BufferAttribute, p = dg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + dw / 2) / dw, p.getY(i) / dh);
      const mx = TRS(hx + HOME_R + 0.14, 0.4, hz, Math.PI / 2);
      B.add(dg, hm("tbHomeDoor", { map: doorTex() }), mx);
      const fr = new THREE.Shape(), fw = dw + 0.26, fh = dh + 0.13;
      fr.moveTo(-fw / 2, 0); fr.lineTo(fw / 2, 0); fr.lineTo(fw / 2, fh - fw / 2); fr.absarc(0, fh - fw / 2, fw / 2, 0, Math.PI, false); fr.lineTo(-fw / 2, 0);
      fr.holes.push(new THREE.Path().setFromPoints(sh.getPoints(16)));
      const fg = new THREE.ExtrudeGeometry(fr, { depth: 0.1, bevelEnabled: false, curveSegments: 16 });
      B.add(fg, vc, TRS(hx + HOME_R + 0.08, 0.4, hz, Math.PI / 2), "#fff6e6");
      B.add(new THREE.CylinderGeometry(0.85, 0.9, 0.22, 28, 1, false, 0, Math.PI), vc, TRS(hx + HOME_R + 0.12, 0.11, hz, 0), "#d8c4a4");
    }
    // ROUND WINDOWS (cream torus frames + a glazing cross; the glass glows) + the round DORMER on the roof
    this.winMat = new THREE.MeshBasicMaterial({ color: "#ffe6a0", toneMapped: false });
    const glass: THREE.BufferGeometry[] = [];
    const win = (a: number, y: number, r: number, out: number, tilt = 0) => {
      const cx = hx + Math.cos(a) * out, cz = hz + Math.sin(a) * out, yaw = Math.PI / 2 - a;
      const mx = TRS(cx, y, cz, yaw, -tilt);
      B.add(new THREE.TorusGeometry(r, 0.075, 10, 32), vc, mx, "#fff6e6");
      B.add(new THREE.BoxGeometry(r * 2, 0.06, 0.05), vc, mx, "#fff6e6");
      B.add(new THREE.BoxGeometry(0.06, r * 2, 0.05), vc, mx, "#fff6e6");
      const gg = new THREE.CircleGeometry(r, 28); gg.applyMatrix4(MMi(mx, -0.03)); glass.push(gg);
    };
    for (const a of [-0.72, 0.72, -1.75, 1.75, 2.75, -2.75]) win(a, 1.28, 0.42, HOME_R + 0.1);
    // round bushes round the base (lavender + green), none in front of the door (+x)
    const bushM = rimMat("tbHomeBush", { vertexColors: true, rim: 0.9, trans: 0.35, rimCol: "#ffb878", transCol: "#d8ff80" });
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + 0.11;
      if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.5) continue;
      const lav = i % 3 !== 1, r0 = HOME_R + 0.55 + 0.12 * Math.sin(i * 2.3), s = lav ? 0.42 + 0.08 * Math.sin(i * 1.7) : 0.5;
      B.add(new THREE.SphereGeometry(1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), bushM, TRS(hx + Math.cos(a) * r0, 0.0, hz + Math.sin(a) * r0, i, 0, 0, [s, s * (lav ? 1.15 : 1.0), s]), lav ? (i % 2 ? "#9a78e0" : "#8a68d4") : "#5aa848");
    }
    B.build(R, true);
    const gm = new THREE.Mesh(mergeG(glass), this.winMat); gm.layers.set(NOINK); R.add(gm);
  }
  /** the windows glow brighter under THE CLOUD (D = dusk 0..1) */
  update(D: number) { this.winMat.color.set("#ffe2a0").multiplyScalar(0.85 + 0.55 * D); }
}
const MMi = (mx: THREE.Matrix4, dz: number) => new THREE.Matrix4().multiplyMatrices(mx, new THREE.Matrix4().makeTranslation(0, 0, dz + 0.04));
const mergeG = (list: THREE.BufferGeometry[]) => {
  const pos: number[] = [];
  for (const g of list) { const s = g.index ? g.toNonIndexed() : g, p = s.getAttribute("position"); for (let i = 0; i < p.count; i++) pos.push(p.getX(i), p.getY(i), p.getZ(i)); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); return g;
};

export class WindmillSet {
  root = new THREE.Group();
  private sails = new THREE.Group();
  constructor() {
    const R = this.root, B = new Bat(), wx = WINDMILL_C[0], wz = WINDMILL_C[2], wy = groundH(wx, wz) - 0.3;
    const vc = hm("tbMillVC", { color: "#ffffff", vertexColors: true });
    const TH = 8.2;
    B.lathe(hm("tbMillWall", { map: plasterTex("tbMillPlaster", "#fff4e2") }), [[2.15, 0], [2.05, 1.2], [1.75, TH * 0.6], [1.5, TH]], TRS(wx, wy, wz), 40);
    B.torus(vc, 1.85, 0.12, TRS(wx, wy + TH * 0.42, wz, 0, Math.PI / 2), "#d8c4a4");
    B.torus(vc, 1.56, 0.14, TRS(wx, wy + TH, wz, 0, Math.PI / 2), "#b8563a");
    B.lathe(hm("tbMillCap", { map: tileTex() }), Array.from({ length: 11 }, (_, i) => { const u = i / 10; return [Math.max(0.001, 1.75 * Math.cos((u * Math.PI) / 2)), TH - 0.05 + 1.7 * Math.sin((u * Math.PI) / 2)] as [number, number]; }), TRS(wx, wy, wz), 32);
    // facing the road (east, a little south): the round door + windows + the sails
    const face = Math.atan2(-40 - wz, 12 - wx), yaw = Math.PI / 2 - face;
    const onWall = (h: number, r: number) => [wx + Math.cos(face) * r, wy + h, wz + Math.sin(face) * r] as const;
    { const [x, y, z] = onWall(0.0, 2.08), sh = new THREE.Shape(), dw = 0.9, dh = 1.5;
      sh.moveTo(-dw / 2, 0); sh.lineTo(dw / 2, 0); sh.lineTo(dw / 2, dh - dw / 2); sh.absarc(0, dh - dw / 2, dw / 2, 0, Math.PI, false); sh.lineTo(-dw / 2, 0);
      B.add(new THREE.ShapeGeometry(sh, 12), vc, TRS(x, y + 0.02, z, yaw), "#7a4a30"); }
    for (const [h, r, off] of [[3.4, 0.32, 0], [5.6, 0.28, 0.5], [5.6, 0.28, -0.5]] as const) {
      const a = face + off, x = wx + Math.cos(a) * (2.06 - h * 0.065), z = wz + Math.sin(a) * (2.06 - h * 0.065);
      B.add(new THREE.TorusGeometry(r, 0.06, 8, 24), vc, TRS(x, wy + h, z, Math.PI / 2 - a), "#fff6e6");
      B.add(new THREE.CircleGeometry(r, 20), vc, TRS(x, wy + h, z, Math.PI / 2 - a), "#5a4a6a");
    }
    B.build(R, true);
    // the SAILS: a round hub + 4 chunky rounded sails (lattice) on a round boss, facing the road
    const hubP = new THREE.Vector3(wx + Math.cos(face) * 1.75, wy + TH + 0.55, wz + Math.sin(face) * 1.75);
    this.sails.position.copy(hubP); this.sails.rotation.set(0, yaw, 0, "YXZ");
    const S = new Bat(), latM = hm("tbMillLattice", { map: latticeTex(), side: THREE.DoubleSide }), frM = hm("tbMillFrame", { color: "#9a6a44" });
    for (let k = 0; k < 4; k++) {
      const rot = new THREE.Matrix4().makeRotationZ((k * Math.PI) / 2 + 0.3);
      const L = WINDMILL_SAIL, W = 1.45, c = 0.75 + L / 2;
      S.rbox(frM, 0.32, L + 0.7, 0.22, 0.14, mul(rot, TRS(0, (L + 0.7) / 2 + 0.2, 0.06)));
      S.rbox(frM, W + 0.2, L + 0.2, 0.12, 0.6, mul(rot, TRS(W / 2 - 0.05, c, 0.02)));
      const pg = new THREE.ShapeGeometry(roundRect(W - 0.14, L - 0.1, 0.52), 8), uv = pg.getAttribute("uv") as THREE.BufferAttribute, p = pg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + (W - 0.14) / 2) / (W - 0.14), (p.getY(i) + (L - 0.1) / 2) / (L - 0.1));
      S.add(pg, latM, mul(rot, TRS(W / 2 - 0.05, c, 0.1)));
    }
    S.add(new THREE.SphereGeometry(0.55, 18, 12), hm("tbMillHub", { color: "#b8563a" }), TRS(0, 0, 0.2, 0, 0, 0, [1, 1, 0.8]));
    S.build(this.sails, true);
    R.add(this.sails);
  }
  update(t: number) { this.sails.rotation.z = -windmillAt(t); }
}
const mul = (a: THREE.Matrix4, b: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b);
const roundRect = (w: number, h: number, r: number) => {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false); s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false); return s;
};
