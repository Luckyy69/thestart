// OWNER: agent a (sets). GUT TOWN (local to GUT, sets_layout GUTD; shots 2, 5, 6 "gut", 8 "gut" -> "night" 446-458 = THE TURN).
// The STOMACH's cosy little storybook town in a soft pink-peach valley, lit by the WORLD rig (two-tone + the world sun = the SUN LAMP's
// bearing: long shadows toward camera-left, blue shade; "night" re-lights it navy):
//   THE SQUARE (SQUARE_L, r SQUARE_R): warm apricot / rose cobbles + a pale kerb ring; the centre stays clear (stomach, manhole, cars).
//   HOUSES round it: soft pink / peach / apricot plaster with rounded corners, round windows with window boxes, rounded-top doors,
//     half-round SCALLOPED roofs (terracotta, rose, plum, teal) with little round "villi" knobs on the ridges, chimneys. No words.
//   THE BELL TOWER (BELLTOWER_L): a skinny plaster tower, an open belfry (4 corner posts) round body's bell at BELL_Y, a dome cap; its
//     front face stays flat + plain round BELLSIGN_L (body's STRESS ALARM sign).
//   THE GATEHOUSE (GATE_L): a rounded storybook gate over ROAD_MAIN (props hang the STOMACH sign on its face at y 2.35: face z -3.45).
//     ITS LOW ARCHED PASSAGE (crown 1.12) + the house row left of it + a low coped wall right of it HIDE THE ARMS / LEGS SIGNS from the
//     square cameras (C2square, C6square, C8turn: every eye ray to a sign meets plaster), while C5fork (high) sees them over the top. The
//     right side stays LOW (a coped wall top 1.73, hedges, houses only at x > 2.6) so C8turn sees the SUN LAMP over it.
//   THE HIGHWAY (ROAD_MAIN -> FORK_L -> ROAD_ARMS / ROAD_LEGS): plum asphalt, cream kerb lines, dashed centre line; a park of round
//     shrubs + lollipop trees between the gate and the fork; each road ends in a stone TUNNEL PORTAL in a soft hill (the cars fade out
//     inside its dark mouth).
//   THE VALLEY: soft lining-pink ground, rounded hills (low on the lamp's bearing so the lamp sits on the skyline), peach CLOUDS (they
//     dim to navy at night), STARS that fade in as the lamp dies.
//   THE HIDDEN NERVE NETWORK (THE TURN): thin circuit-like traces with forks + nodes running from the manhole across the cobbles, along
//     the streets and UP the house walls: invisible in "gut", they spread out from the grate + glow CYAN on gutAt.net (450-470), with
//     firing pulses running outward (gutAt.pulse, 30-frame phase: no wrap jump). Additive, NOINK, <= 1.2, never white.
import * as THREE from "three";
import { GUT, gutAt, GRATE_L } from "./story";
import { GUTD } from "./sets_layout";
import { Bat, TRS, MM, V3, lump, ribbon } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { ctex, rng, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const D = GUTD, TAU = Math.PI * 2;
/** the gatehouse: front face z, back z, the passage (centre x, half width, springing y, crown y), the block's x span, the right wing */
const GF = -3.45, GB = -3.8, PX = D.gate[0], PHW = 0.72, PSP = 0.72, PCR = 1.12, GX0 = -0.35, GX1 = 1.45, GTOP = 2.72, WX1 = 1.98, WTOP = 1.6;

// ---------------------------------------------------------------- painted textures (bfGt prefix)
/** warm cobbles (2 x 2 m tile): rounded apricot / rose / cream setts in dark plum joints, soft highlights */
const cobbleTex = () => ctex("bfGtCobble", 1024, 1024, (g, r) => {
  g.fillStyle = "#6a4050"; g.fillRect(0, 0, 1024, 1024);
  const cols = ["#f0b890", "#e8a088", "#f4c8a0", "#e09080", "#f0d0b0", "#d89078"];
  const rows = 18, rh = 1024 / rows;
  for (let j = 0; j < rows; j++) {
    let x = -r() * 40;
    while (x < 1024) {
      const w = 44 + r() * 26, cx = x + w / 2, cy = j * rh + rh / 2;
      for (const dx of [-1024, 0, 1024]) {
        const gr = g.createRadialGradient(cx + dx - w * 0.15, cy - rh * 0.2, 2, cx + dx, cy, w * 0.6);
        const c = cols[Math.floor(r() * cols.length)];
        gr.addColorStop(0, "#fff0e0"); gr.addColorStop(0.25, c); gr.addColorStop(1, c);
        g.fillStyle = gr; g.beginPath(); g.ellipse(cx + dx, cy, w / 2 - 3, rh / 2 - 3, 0, 0, TAU); g.fill();
        g.strokeStyle = "rgba(80,40,50,0.35)"; g.lineWidth = 2; g.stroke();
      }
      x += w;
    }
  }
  for (let i = 0; i < 60; i++) { const x = r() * 1024, y = r() * 1024, gr = g.createRadialGradient(x, y, 0, x, y, 60 + r() * 90); gr.addColorStop(0, `rgba(${r() < 0.5 ? "255,230,210" : "90,50,60"},0.08)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - 160, y - 160, 320, 320); }
});
/** the valley's soft LINING ground (4 x 4 m tile): velvety pink-peach with broad soft blotches + a fine stipple (never noisy) */
const liningTex = () => ctex("bfGtLining", 1024, 1024, (g, r) => {
  g.fillStyle = "#f2b8a8"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90; i++) { const x = r() * 1024, y = r() * 1024, rad = 60 + r() * 160; for (const dx of [-1024, 0, 1024]) for (const dy of [-1024, 0, 1024]) { const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad); gr.addColorStop(0, `rgba(${r() < 0.5 ? "255,200,170" : "200,110,110"},0.12)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2); } }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,220,200" : "170,90,90"},${0.06 * r()})`; g.fillRect(r() * 1024, r() * 1024, 2, 3); }
});
/** the road (1.3 m across x 2 m along): plum asphalt, cream kerb lines, a dashed warm-white centre line */
const roadTex = () => ctex("bfGtRoad", 512, 788, (g, r) => {
  g.fillStyle = "#5e4656"; g.fillRect(0, 0, 512, 788);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "200,170,190" : "30,15,25"},${0.1 * r()})`; g.fillRect(r() * 512, r() * 788, 2, 2); }
  g.fillStyle = "#f4dcc4"; g.fillRect(0, 0, 26, 788); g.fillRect(486, 0, 26, 788);
  g.fillStyle = "rgba(60,30,40,0.6)"; g.fillRect(26, 0, 4, 788); g.fillRect(482, 0, 4, 788);
  for (let y = 0; y < 788; y += 131) { g.fillStyle = "rgba(160,120,110,0.8)"; g.fillRect(0, y, 26, 3); g.fillRect(486, y, 26, 3); }
  g.fillStyle = "#fff0d8"; g.fillRect(246, 120, 20, 300);
});
/** soft plaster (1 x 1 face tile, multiplied by the vertex colour): faint mottling, a darker skirt */
const plasterTex = () => ctex("bfGtPlaster", 256, 256, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { const x = r() * 256, y = r() * 256, gr = g.createRadialGradient(x, y, 0, x, y, 20 + r() * 40); gr.addColorStop(0, `rgba(${r() < 0.5 ? "255,255,255" : "190,150,140"},0.12)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - 60, y - 60, 120, 120); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(150,110,100,${0.05 * r()})`; g.fillRect(r() * 256, r() * 256, 2, 2); }
});
/** fish-scale SCALLOP roof tiles (white-ish, multiplied by the vertex colour) */
const scallopTex = () => ctex("bfGtScallop", 512, 512, (g) => {
  g.fillStyle = "#e8e0e0"; g.fillRect(0, 0, 512, 512);
  const s = 64;
  for (let row = 0; row < 512 / (s / 2) + 1; row++) for (let i = -1; i < 512 / s + 1; i++) {
    const x = i * s + (row % 2) * (s / 2), y = row * (s / 2);
    const gr = g.createRadialGradient(x + s / 2, y + s * 0.15, 4, x + s / 2, y, s * 0.6); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#c8b8b8");
    g.fillStyle = gr; g.beginPath(); g.arc(x + s / 2, y, s / 2 - 2, 0, Math.PI); g.fill();
    g.strokeStyle = "rgba(70,40,50,0.55)"; g.lineWidth = 4; g.beginPath(); g.arc(x + s / 2, y, s / 2 - 2, 0, Math.PI); g.stroke();
  }
});
/** dressed stone blocks (2 x 2 m), white-ish (x vertex colour): the gatehouse, the portals, the tower plinth */
const blockTex = () => ctex("bfGtBlock", 512, 512, (g, r) => {
  g.fillStyle = "#b8a8a0"; g.fillRect(0, 0, 512, 512);
  const rh = 512 / 8;
  for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) {
    const x = i * 128 + (j % 2) * 64, y = j * rh, v = 0.9 + 0.1 * r();
    g.fillStyle = `rgb(${Math.round(250 * v)},${Math.round(240 * v)},${Math.round(232 * v)})`; g.beginPath(); g.roundRect(x + 4, y + 4, 120, rh - 8, 10); g.fill();
    g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(x + 10, y + 7, 100, 4);
  }
});
/** the dark tunnel mouth (vertical gradient into black) */
const mouthTex = () => ctex("bfGtMouth", 128, 256, (g) => {
  const gr = g.createLinearGradient(0, 256, 0, 0); gr.addColorStop(0, "#3a2030"); gr.addColorStop(1, "#120810");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
});

// ---------------------------------------------------------------- the hidden NERVE NETWORK geometry (traces + nodes)
type Obst = { cx: number; cz: number; yaw: number; hw: number; hd: number; h: number };
class NetGeo {
  pos: number[] = []; dd: number[] = []; uu: number[] = [];
  /** a flat trace along pts (each with its distance from the grate), lying in the plane with normal n, width w */
  trace(pts: THREE.Vector3[], ds: number[], n: THREE.Vector3, w: number) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], t = b.clone().sub(a).normalize(), s = new THREE.Vector3().crossVectors(t, n).normalize().multiplyScalar(w / 2);
      const a0 = a.clone().sub(s), a1 = a.clone().add(s), b0 = b.clone().sub(s), b1 = b.clone().add(s);
      for (const [p, d, u] of [[a0, ds[i], -1], [b0, ds[i + 1], -1], [b1, ds[i + 1], 1], [a0, ds[i], -1], [b1, ds[i + 1], 1], [a1, ds[i], 1]] as [THREE.Vector3, number, number][]) { this.pos.push(p.x, p.y, p.z); this.dd.push(d); this.uu.push(u); }
    }
  }
  /** a round node (u = radius fraction) */
  node(c: THREE.Vector3, n: THREE.Vector3, r: number, d: number) {
    const a = Math.abs(n.y) > 0.9 ? V3(1, 0, 0) : V3(0, 1, 0), U = new THREE.Vector3().crossVectors(n, a).normalize(), W = new THREE.Vector3().crossVectors(n, U);
    const seg = 14;
    for (let i = 0; i < seg; i++) {
      const t0 = (i / seg) * TAU, t1 = ((i + 1) / seg) * TAU;
      const p0 = c.clone().addScaledVector(U, Math.cos(t0) * r).addScaledVector(W, Math.sin(t0) * r), p1 = c.clone().addScaledVector(U, Math.cos(t1) * r).addScaledVector(W, Math.sin(t1) * r);
      for (const [p, u] of [[c, 0], [p0, 1], [p1, 1]] as [THREE.Vector3, number][]) { this.pos.push(p.x, p.y, p.z); this.dd.push(d); this.uu.push(u); }
    }
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute("aD", new THREE.Float32BufferAttribute(this.dd, 1)); g.setAttribute("aU", new THREE.Float32BufferAttribute(this.uu, 1));
    return g;
  }
}
/** grows the network from the grate: 45-degree circuit traces with forks + nodes; a trace that runs into a wall climbs it */
const growNet = (obst: Obst[]) => {
  const N = new NetGeo(), q = rng(4471), up = V3(0, 1, 0), Y = 0.009;
  const inside = (x: number, z: number): Obst | null => {
    for (const o of obst) { const dx = x - o.cx, dz = z - o.cz, c = Math.cos(o.yaw), s = Math.sin(o.yaw), lx = dx * c - dz * s, lz = dx * s + dz * c; if (Math.abs(lx) < o.hw + 0.015 && Math.abs(lz) < o.hd + 0.015) return o; }
    return null;
  };
  const climb = (o: Obst, px: number, pz: number, d0: number, w: number) => {
    const c = Math.cos(o.yaw), s = Math.sin(o.yaw), dx = px - o.cx, dz = pz - o.cz, lx = dx * c - dz * s, lz = dx * s + dz * c;
    // the face it hits + that face's frame (outward normal n, along-face axis a), in world
    const xFace = Math.abs(lx) / o.hw > Math.abs(lz) / o.hd;
    const toW = (ax: number, az: number) => V3(o.cx + ax * c + az * s, 0, o.cz - ax * s + az * c);
    const nl = xFace ? [Math.sign(lx), 0] : [0, Math.sign(lz)], n = toW(nl[0], nl[1]).sub(V3(o.cx, 0, o.cz)).normalize();
    const half = xFace ? o.hd : o.hw, off = 0.014;
    let sAlong = Math.max(-half + 0.1, Math.min(half - 0.1, xFace ? lz : lx));
    const at = (sv: number, y: number) => { const l = xFace ? [nl[0] * (o.hw + off), sv] : [sv, nl[1] * (o.hd + off)]; const p = toW(l[0], l[1]); p.y = y; return p; };
    const top = o.h * (0.5 + 0.35 * q()), pts = [at(sAlong, Y)], ds = [d0];
    let y = 0, d = d0;
    while (y < top) {
      const turn = q() < 0.3, ns = turn ? Math.max(-half + 0.08, Math.min(half - 0.08, sAlong + (q() < 0.5 ? -1 : 1) * 0.18)) : sAlong, ny = Math.min(top, y + 0.18);
      d += Math.hypot(ns - sAlong, ny - y); sAlong = ns; y = ny; pts.push(at(sAlong, y)); ds.push(d);
    }
    N.trace(pts, ds, n, w); N.node(pts[pts.length - 1], n, w * 1.6, d);
  };
  const branch = (x: number, z: number, a: number, len: number, d0: number, w: number, depth: number) => {
    const pts = [V3(x, Y, z)], ds = [d0];
    let d = d0, ang = a;
    for (let k = 0; k < len / 0.2; k++) {
      if (q() < 0.22) ang += (q() < 0.5 ? -1 : 1) * (Math.PI / 4);
      const nx = x + Math.cos(ang) * 0.2, nz = z + Math.sin(ang) * 0.2;
      const o = inside(nx, nz);
      if (o) { if (pts.length > 1) N.trace(pts, ds, up, w); climb(o, x, z, d, w * 0.85); return; }
      if (Math.hypot(nx - GRATE_L[0], nz - GRATE_L[2]) < 0.4 || nz > 3.5 || Math.abs(nx) > 9 || nz < -11) break;
      x = nx; z = nz; d += 0.2; pts.push(V3(x, Y, z)); ds.push(d);
      if (depth < 2 && q() < 0.09) { N.node(V3(x, Y + 0.0005, z), up, w * 1.5, d); branch(x, z, ang + (q() < 0.5 ? -1 : 1) * (Math.PI / 4) * (1 + Math.floor(q() * 2)), len * (0.35 + 0.3 * q()), d, w * 0.75, depth + 1); }
    }
    if (pts.length > 1) { N.trace(pts, ds, up, w); N.node(pts[pts.length - 1].clone().setY(Y + 0.0005), up, w * 1.5, d); }
  };
  const [gx, , gz] = GRATE_L;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + 0.2, r0 = 0.4;
    branch(gx + Math.cos(a) * r0, gz + Math.sin(a) * r0, Math.round(a / (Math.PI / 4)) * (Math.PI / 4), 3.5 + 4.5 * q(), 0, 0.04, 0);
  }
  // a ring of nodes round the grate (the network's "hub")
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.2; N.node(V3(gx + Math.cos(a) * 0.4, Y + 0.0005, gz + Math.sin(a) * 0.4), up, 0.05, 0); }
  return N.build();
};

// ---------------------------------------------------------------- the set
export class GutShell {
  root = new THREE.Group();
  private netMat: THREE.ShaderMaterial; private netMesh: THREE.Mesh;
  private winMat: THREE.MeshLambertMaterial;
  private clouds: THREE.MeshBasicMaterial[] = []; private stars: THREE.Points;
  constructor() {
    const R = this.root;
    R.position.set(...GUT);
    const vc = hm("bfGtPlainV", { vertexColors: true }), plaster = hm("bfGtPlasterM", { map: plasterTex(), vertexColors: true });
    const roofM = hm("bfGtRoofM", { map: rep2(scallopTex(), 3, 2), vertexColors: true }), stone = hm("bfGtStoneM", { map: rep2(blockTex(), 0.5, 0.5), vertexColors: true });
    this.winMat = hm("bfGtWin", { color: "#3a4a78", emissive: new THREE.Color("#7ab8e8"), emissiveIntensity: 0.12 });
    const b = new Bat(), nc = new Bat(), obst: Obst[] = [];
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = false, recv = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = recv; ms.frustumCulled = false; R.add(ms); return ms; };
    // ================================================== GROUND: the valley (a big soft disc, its edge lost in the haze), the square, roads
    {
      const g = new THREE.CircleGeometry(160, 64).rotateX(-Math.PI / 2), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      addM(g, hm("bfGtLiningM", { map: rep2(liningTex(), 0.25, 0.25) }));
      const [sx, , sz] = D.sq, sq = new THREE.CircleGeometry(D.sqR, 72).rotateX(-Math.PI / 2).translate(sx, 0.004, sz), sp = sq.getAttribute("position") as THREE.BufferAttribute, su = sq.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < sp.count; i++) su.setXY(i, sp.getX(i), -sp.getZ(i));
      addM(sq, hm("bfGtCobbleM", { map: rep2(cobbleTex(), 0.5, 0.5) }));
      const ring = new THREE.RingGeometry(D.sqR, D.sqR + 0.16, 96, 1).rotateX(-Math.PI / 2).translate(sx, 0.006, sz);
      addM(ring, hm("bfGtKerb", { color: "#f4dcc8" }));
      // the roads (main / arms / legs on 1 cm steps: no coplanar overlap), a plain junction patch over the fork
      const roadM = hm("bfGtRoadM", { map: (() => { const t = rep2(roadTex(), 1 / D.roadW, 0.5); t.offset.set(0.5, 0); return t; })() });
      const rd = (P: number[][], y: number, cut = 0) => {
        const pts = P.map(([x, z]) => new THREE.Vector2(x, z));
        if (cut) { const a = pts[0], bb = pts[1], dir = bb.clone().sub(a).normalize(); pts[0] = a.clone().addScaledVector(dir, cut); }
        // cam pass: the ribbon winds face-DOWN for these (x, z) polylines (culled from above: the roads were invisible): flip it up
        const rg = ribbon(pts, D.roadW, y), ix = rg.getIndex()!;
        for (let i = 0; i < ix.count; i += 3) { const t1 = ix.getX(i + 1); ix.setX(i + 1, ix.getX(i + 2)); ix.setX(i + 2, t1); }
        rg.computeVertexNormals();
        addM(rg, roadM);
      };
      // ROAD_MAIN starts inside the square: begin it at the cobbles' edge
      const m0 = D.roads.main, ax = m0[0][0] - sx, az = m0[0][1] - sz, bx = m0[1][0] - m0[0][0], bz = m0[1][1] - m0[0][1], bl = Math.hypot(bx, bz), ux = bx / bl, uz = bz / bl;
      const bb = ax * ux + az * uz, cc = ax * ax + az * az - (D.sqR + 0.1) ** 2, tcut = -bb + Math.sqrt(bb * bb - cc);
      rd(m0, 0.012, tcut); rd(D.roads.arms, 0.022); rd(D.roads.legs, 0.032);
      addM(new THREE.CircleGeometry(0.66, 40).rotateX(-Math.PI / 2).translate(D.fork[0], 0.042, D.fork[2]), hm("bfGtRoadPlain", { color: "#5e4656" }));
    }
    // ================================================== HOUSES (rounded plaster boxes, scalloped half-round roofs, round windows)
    const house = (x: number, z: number, w: number, d: number, h: number, yaw: number, wall: string, roof: string, seed: number, opt: { door?: boolean; chim?: boolean; side?: boolean } = {}) => {
      const M = TRS(x, 0, z, yaw), L = (mx: THREE.Matrix4) => MM(M, mx), q = rng(seed);
      obst.push({ cx: x, cz: z, yaw, hw: w / 2, hd: d / 2, h });
      b.rbox(plaster, w, h, d, 0.09, L(TRS(0, h / 2, 0)), wall, 3);
      b.box(stone, -w / 2 - 0.02, 0, -d / 2 - 0.02, w / 2 + 0.02, 0.16, d / 2 + 0.02, "#e8d0c4", M);                     // a stone skirt
      // the half-round scalloped roof (axis along x) + its ridge knobs ("villi")
      const rr = d / 2 + 0.1, rh = Math.min(0.75, 0.35 + h * 0.18), roofG = new THREE.CylinderGeometry(rr, rr, w + 0.18, 24, 1, false, 0, Math.PI);
      b.add(roofG, roofM, L(TRS(0, h - 0.02, 0, 0, 0, Math.PI / 2, [rh / rr, 1, 1])), roof);
      const nk = Math.max(2, Math.round(w / 0.4));
      for (let k = 0; k < nk; k++) {
        const kx = -w / 2 + 0.15 + ((w - 0.3) * k) / Math.max(1, nk - 1);
        nc.add(new THREE.CapsuleGeometry(0.035, 0.06, 3, 8), plaster, L(TRS(kx, h - 0.02 + rh + 0.04, 0)), wall);
        nc.sph(plaster, L(TRS(kx, h - 0.02 + rh + 0.11, 0, 0, 0, 0, 0.055)), 10, roof);
      }
      if (opt.chim !== false && q() < 0.75) { const cx = (q() - 0.5) * w * 0.5; b.rbox(plaster, 0.16, 0.42, 0.16, 0.04, L(TRS(cx, h + rh * 0.55, -d * 0.18)), wall); nc.cyl(vc, 0.1, 0.1, 0.05, 12, L(TRS(cx, h + rh * 0.55 + 0.23, -d * 0.18)), roof); }
      // the front: a rounded-top door + a step, round windows with cream frames + window boxes with flowers
      if (opt.door !== false) {
        nc.rbox(vc, 0.34, 0.62, 0.05, 0.14, L(TRS(0, 0.33, d / 2 + 0.01)), ["#7a3a3a", "#3a5a7a", "#5a7a3a", "#8a5a2a"][seed % 4]);
        nc.sph(vc, L(TRS(0.1, 0.32, d / 2 + 0.045, 0, 0, 0, 0.022)), 8, "#f0c050");
        nc.box(stone, -0.24, 0, d / 2, 0.24, 0.05, d / 2 + 0.14, "#e8d0c4", M);
      }
      const wy = h * 0.62, fl = ["#e8403a", "#ffd040", "#ffffff", "#f080b0", "#a060d0"];
      const win = (lx: number, ly: number, lz: number, ry: number) => {
        const W = L(TRS(lx, ly, lz, ry));
        nc.torus(vc, 0.12, 0.025, W, "#fff4e0", TAU, 8);
        nc.add(new THREE.CircleGeometry(0.115, 24), this.winMat, MM(W, TRS(0, 0, 0.003)));
        nc.box(vc, -0.17, -0.2, 0.0, 0.17, -0.13, 0.09, "#a8643a", W);
        for (let k = 0; k < 5; k++) nc.sph(vc, MM(W, TRS(-0.13 + k * 0.065, -0.11, 0.045, 0, 0, 0, 0.035)), 8, fl[(seed + k) % 5]);
      };
      for (const sxw of w > 0.9 ? [-w * 0.3, w * 0.3] : [0]) win(sxw, wy + (opt.door === false ? -0.3 : 0), d / 2 + 0.005, 0);
      if (h > 1.85 && opt.door !== false) win(0, wy + 0.42 > h - 0.18 ? wy : wy + 0.42, d / 2 + 0.005, 0);
      if (opt.side) for (const s of [-1, 1]) win(s * (w / 2 + 0.005), wy, 0, s * Math.PI / 2);
    };
    // round the square (fronts toward its centre)
    const face = (x: number, z: number) => Math.atan2(D.sq[0] - x, D.sq[2] - z);
    house(-3.0, 0.35, 1.25, 1.1, 1.7, face(-3.0, 0.35), "#f6c0b0", "#d0604a", 1, { side: true });
    house(-3.15, -1.65, 1.2, 1.15, 2.0, face(-3.15, -1.65), "#f4d0a8", "#8a4a7a", 2);
    house(2.95, 0.3, 1.2, 1.1, 1.6, face(2.95, 0.3), "#f8c8b8", "#4a8a8a", 3, { side: true });
    house(3.2, -1.85, 1.1, 1.1, 1.7, face(3.2, -1.85), "#f2b8a0", "#c8506a", 4);
    // the row left of the gate: its front on the gate's face line (part of the sign screen), behind the bell tower
    house(-1.725, GF - 0.55, 1.95, 1.1, 2.2, 0, "#f8d4bc", "#d0604a", 5);
    house(-3.55, -4.1, 1.2, 1.2, 1.9, 0.35, "#f6c4b4", "#4a8a8a", 6);
    // the back-right (beyond the low wall, clear of the lamp's sight line) + the edges of the map frame
    house(3.75, -4.4, 1.15, 1.15, 1.55, -0.3, "#f4d0a8", "#c8506a", 7, { side: true });
    house(4.6, -2.9, 1.0, 1.0, 1.5, -0.9, "#f8c8b8", "#8a4a7a", 8);
    house(-4.6, -1.1, 1.1, 1.1, 1.8, 1.4, "#f8d4bc", "#c8506a", 9);
    house(-4.9, -5.6, 1.2, 1.1, 1.7, 0.6, "#f2b8a0", "#d0604a", 10, { side: true });
    house(-2.9, -6.3, 1.0, 1.0, 1.5, 0.3, "#f6c0b0", "#8a4a7a", 11);
    house(4.4, 1.9, 1.1, 1.0, 1.6, -1.9, "#f4d0a8", "#d0604a", 12);
    house(-4.4, 2.0, 1.1, 1.0, 1.6, 1.9, "#f8c8b8", "#4a8a8a", 13);
    // ================================================== THE BELL TOWER (body: the bell + the STRESS ALARM sign on its plain front)
    {
      const [tx, , tz] = D.tower.c, hw = D.tower.w / 2, H = D.tower.h, BF = 2.4, BT = 3.1;
      obst.push({ cx: tx, cz: tz, yaw: 0, hw, hd: hw, h: BF });
      b.box(plaster, tx - hw, 0, tz - hw, tx + hw, BF, tz + hw, "#f6d8c0");
      b.box(stone, tx - hw - 0.04, 0, tz - hw - 0.04, tx + hw + 0.04, 0.3, tz + hw + 0.035, "#e8d0c4");
      b.box(stone, tx - hw - 0.05, BF, tz - hw - 0.05, tx + hw + 0.05, BF + 0.08, tz + hw + 0.05, "#e8c8b8");             // the belfry floor
      for (const [px, pz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box(plaster, tx + px * hw - (px > 0 ? 0.14 : 0), BF + 0.08, tz + pz * hw - (pz > 0 ? 0.14 : 0), tx + px * hw + (px < 0 ? 0.14 : 0), BT, tz + pz * hw + (pz < 0 ? 0.14 : 0), "#f6d8c0");
      // the round-arched tops of the four openings (thin arches between the posts) + the cap slab + the dome + a finial
      for (const [ry, ox, oz] of [[0, 0, hw - 0.07], [0, 0, -hw + 0.07], [Math.PI / 2, hw - 0.07, 0], [Math.PI / 2, -hw + 0.07, 0]] as [number, number, number][])
        nc.torus(plaster, hw - 0.14, 0.05, TRS(tx + ox, BT - (hw - 0.14) - 0.02, tz + oz, ry), "#f6d8c0", Math.PI, 8);
      b.box(stone, tx - hw - 0.06, BT, tz - hw - 0.06, tx + hw + 0.06, BT + 0.08, tz + hw + 0.06, "#e8c8b8");
      b.add(new THREE.SphereGeometry(1, 24, 12, 0, TAU, 0, Math.PI / 2), roofM, TRS(tx, BT + 0.08, tz, 0, 0, 0, [hw + 0.02, H - BT - 0.02, hw + 0.02]), "#d0604a");
      nc.rod(vc, V3(tx, H - 0.05, tz), V3(tx, H + 0.2, tz), 0.015, 6, "#e8b840");
      nc.sph(vc, TRS(tx, H + 0.22, tz, 0, 0, 0, 0.045), 10, "#f0c850");
      // a little round window above the sign (the sign's own patch stays plain)
      nc.torus(vc, 0.1, 0.02, TRS(tx, 2.2, tz + hw + 0.005), "#fff4e0", TAU, 8);
      nc.add(new THREE.CircleGeometry(0.095, 20), this.winMat, TRS(tx, 2.2, tz + hw + 0.004));
    }
    // ================================================== THE GATEHOUSE (the low arched passage) + the left turret + the right low wall
    {
      const sh = new THREE.Shape(), arch: [number, number][] = [];
      for (let i = 0; i <= 24; i++) { const a = Math.PI - (i / 24) * Math.PI; arch.push([PX + Math.cos(a) * PHW, PSP + Math.sin(a) * (PCR - PSP)]); }
      sh.moveTo(GX0, 0); sh.lineTo(PX - PHW, 0);
      for (const [x, y] of arch) sh.lineTo(x, y);
      sh.lineTo(PX + PHW, 0); sh.lineTo(GX1, 0); sh.lineTo(GX1, GTOP);
      // a scalloped parapet (three soft bumps)
      const nb = 3, bw = (GX1 - GX0) / nb;
      for (let k = nb - 1; k >= 0; k--) { const x0 = GX0 + k * bw; for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI; sh.lineTo(x0 + bw / 2 + Math.cos(a) * bw / 2, GTOP + Math.sin(a) * 0.13); } }
      sh.lineTo(GX0, 0);
      const eg = new THREE.ExtrudeGeometry(sh, { depth: GF - GB, bevelEnabled: false, curveSegments: 24 }); eg.translate(0, 0, GB);
      const egp = eg.getAttribute("position") as THREE.BufferAttribute, egu = eg.getAttribute("uv") as THREE.BufferAttribute, egn = (eg.computeVertexNormals(), eg.getAttribute("normal") as THREE.BufferAttribute);
      for (let i = 0; i < egp.count; i++) { const nx = Math.abs(egn.getX(i)), ny = Math.abs(egn.getY(i)); egu.setXY(i, nx > 0.5 ? egp.getZ(i) : egp.getX(i), ny > 0.7 ? egp.getZ(i) : egp.getY(i)); }
      b.add(eg, stone, undefined, "#f8d8c4");
      obst.push({ cx: (GX0 + PX - PHW) / 2, cz: (GF + GB) / 2, yaw: 0, hw: (PX - PHW - GX0) / 2, hd: (GB - GF) / -2, h: GTOP });
      obst.push({ cx: (PX + PHW + WX1) / 2, cz: (GF + GB) / 2, yaw: 0, hw: (WX1 - PX - PHW) / 2, hd: (GB - GF) / -2, h: WTOP });
      // the arch's voussoir ring (in front of the face) + a keystone
      const ring: THREE.Vector3[] = arch.map(([x, y]) => V3(x, y, GF + 0.03));
      nc.tube(stone, [V3(PX - PHW, 0.02, GF + 0.03), ...ring, V3(PX + PHW, 0.02, GF + 0.03)], 0.05, 64, "#e8b8a0", 8);
      nc.rbox(stone, 0.16, 0.22, 0.1, 0.03, TRS(PX, PCR + 0.06, GF + 0.03), "#e0a890");
      // the left round TURRET (it closes the gap to the house row) with a scalloped cone cap + finial
      const tx = -0.45, tzz = -3.62, tr = 0.32, th = 2.95;
      b.cyl(plaster, tr, tr + 0.02, th, 28, TRS(tx, th / 2, tzz), "#f6d0b8");
      b.cyl(stone, tr + 0.05, tr + 0.05, 0.2, 28, TRS(tx, 0.1, tzz), "#e8d0c4");
      b.add(new THREE.ConeGeometry(tr + 0.08, 0.7, 28), roofM, TRS(tx, th + 0.35, tzz), "#c8506a");
      nc.sph(vc, TRS(tx, th + 0.75, tzz, 0, 0, 0, 0.05), 10, "#f0c850");
      nc.torus(vc, 0.09, 0.02, TRS(tx, 1.9, tzz + 0.345), "#fff4e0", TAU, 8);
      nc.add(new THREE.CircleGeometry(0.085, 20), this.winMat, TRS(tx, 1.9, tzz + 0.343));
      obst.push({ cx: tx, cz: tzz, yaw: 0, hw: tr, hd: tr, h: th });
      // the right LOW WALL (to x WX1; a rounded coping, top 1.73) + a low hedge beyond it
      b.box(stone, GX1, 0, GF - 0.05, WX1, WTOP, GB + 0.05, "#f8d8c4");
      b.cyl(stone, 0.15, 0.15, WX1 - GX1 + 0.04, 16, TRS((GX1 + WX1) / 2, WTOP, (GF + GB) / 2, 0, 0, Math.PI / 2, [1, 0.87, 1]), "#e8c8b0");
      for (let k = 0; k < 6; k++) nc.sph(hm("bfGtHedge", { color: "#c86a7a", vertexColors: true }), TRS(WX1 + 0.18 + k * 0.17, 0.25, (GF + GB) / 2 + (k % 2) * 0.05, 0, 0, 0, [0.16, 0.28, 0.2]), 12, k % 2 ? "#d8788a" : "#c86a7a");
    }
    // ================================================== THE PARK (gate -> fork): round shrubs + lollipop trees (below the sign + lamp lines)
    {
      const leaf = hm("bfGtLeaf", { color: "#ffffff", vertexColors: true }), trunk = hm("bfGtTrunk", { color: "#8a5a4a" }), q = rng(4481);
      const tree = (x: number, z: number, h: number, col: string) => {
        b.cyl(trunk, 0.035, 0.05, h * 0.55, 8, TRS(x, h * 0.27, z), "#ffffff");
        b.add(lump(h * 0.3, h * 0.34, h * 0.3, Math.floor(q() * 999), 0.08, 16, false), leaf, TRS(x, h * 0.72, z), col);
      };
      const shrub = (x: number, z: number, s: number, col: string) => b.add(lump(s, s * 0.8, s, Math.floor(q() * 999), 0.1, 14, true), leaf, TRS(x, 0, z), col);
      for (const [x, z, h] of [[-1.7, -5.1, 1.2], [-2.2, -4.95, 0.9], [-1.2, -5.7, 0.9], [2.5, -4.6, 0.85], [-2.6, -8.0, 1.1], [3.2, -6.6, 0.8], [-0.6, -9.8, 1.2], [1.5, -10.2, 1.0], [6.5, -7.6, 0.9], [-5.6, -8.6, 1.2]] as [number, number, number][])
        tree(x, z, h, ["#ffb0b8", "#ffc4b0", "#f8a8bc", "#ffd0a8"][Math.floor(q() * 4)]);
      for (const [x, z, s] of [[-0.6, -4.9, 0.22], [2.0, -4.3, 0.2], [-0.8, -5.4, 0.18], [2.15, -5.5, 0.22], [-2.6, -3.0, 0.25], [2.3, -3.1, 0.22], [-3.8, -2.9, 0.3], [0.6, -8.0, 0.25], [4.4, -8.3, 0.25], [-3.0, -8.6, 0.25], [0.6, -9.0, 0.22]] as [number, number, number][])
        shrub(x, z, s, ["#f0a0a8", "#f8b0b0", "#e898a8"][Math.floor(q() * 3)]);
    }
    // ================================================== THE TUNNEL PORTALS at the road ends (the cars fade out in their dark mouths)
    const hillM = hm("bfGtHillM", { map: rep2(liningTex(), 0.35, 0.35), vertexColors: true });
    {
      const portal = (P: number[][], seed: number) => {
        const [x1, z1] = P[P.length - 1], [x0, z0] = P[P.length - 2], l = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / l, dz = (z1 - z0) / l;
        const px = x1 - dx * 0.55, pz = z1 - dz * 0.55, yaw = Math.atan2(-dx, -dz), M = TRS(px, 0, pz, yaw);
        // the portal face (local: front = +z toward the oncoming road), an arch opening 1.5 wide x 1.15 high
        const sh = new THREE.Shape(); sh.moveTo(-1.05, 0); sh.lineTo(-0.75, 0); sh.lineTo(-0.75, 0.7);
        for (let i = 0; i <= 20; i++) { const a = Math.PI - (i / 20) * Math.PI; sh.lineTo(Math.cos(a) * 0.75, 0.7 + Math.sin(a) * 0.45); }
        sh.lineTo(0.75, 0); sh.lineTo(1.05, 0); sh.lineTo(1.05, 1.35);
        for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI; sh.lineTo(Math.cos(a) * 1.05, 1.35 + Math.sin(a) * 0.22); }
        sh.lineTo(-1.05, 0);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: false, curveSegments: 20 }); eg.translate(0, 0, -0.3);
        const p = eg.getAttribute("position") as THREE.BufferAttribute, uv = eg.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + p.getZ(i), p.getY(i));
        b.add(eg, stone, M, "#f0d0c0");
        // the dark mouth: a half-tube going in (back side) + its end wall, a little road running in
        const mouth = hm("bfGtMouthM", { map: mouthTex(), side: THREE.BackSide });
        const tub = new THREE.CylinderGeometry(0.74, 0.74, 2.2, 20, 1, true, -Math.PI / 2, Math.PI);
        nc.add(tub, mouth, MM(M, TRS(0, 0.7, -1.4, 0, -Math.PI / 2, 0)));
        nc.box(mouth, -0.74, 0, -0.32, -0.73, 0.7, -2.5, "#ffffff", M); nc.box(mouth, 0.73, 0, -0.32, 0.74, 0.7, -2.5, "#ffffff", M);
        nc.add(new THREE.PlaneGeometry(1.5, 1.2), hm("bfGtMouthEnd", { color: "#120810" }), MM(M, TRS(0, 0.6, -2.45)));
        // the hill it is cut into (a soft lump behind the portal)
        b.add(lump(2.4, 1.55, 2.0, seed, 0.1, 24, true), hillM, MM(M, TRS(0, -0.05, -2.15)), "#fff4f0");
      };
      portal(D.roads.arms, 31); portal(D.roads.legs, 32);
    }
    // ================================================== THE VALLEY'S HILLS (soft lumps; LOW on the sun lamp's bearing)
    {
      const q = rng(4491), hills: [number, number, number, number, number][] = [
        [-9.5, -11, 3.6, 1.7, 2.8], [-8, -15, 4.2, 2.0, 3.2], [-12.5, -7, 3.4, 1.5, 3.6], [9.5, -12, 3.0, 0.8, 2.6], [12.5, -7.5, 3.4, 1.2, 3.0],
        [11.5, -3.5, 2.8, 1.0, 2.6], [-11.5, -2, 3.0, 1.2, 2.8],
        [-20, -26, 11, 5, 7], [-9, -34, 12, 4, 7], [22, -18, 8, 2.2, 6], [27, -7, 7, 2.6, 6], [-25, -12, 8, 3.8, 6], [-3, -46, 14, 3.2, 8], [16, -38, 9, 1.4, 6],
      ];
      hills.forEach(([x, z, r, h, d], i) => b.add(lump(r, h, d, 900 + i, 0.08, 28, true), hillM, TRS(x, -0.06, z, q() * TAU), ["#fff4f0", "#ffffff", "#f8ece8", "#fff8f4"][i % 4]));
    }
    // ================================================== THE SKY DRESSING: peach clouds (dim at night) + stars (fade in as the lamp dies)
    {
      const q = rng(4501);
      for (let i = 0; i < 9; i++) {
        const m = new THREE.MeshBasicMaterial({ map: cloudHD(60 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false });
        const a = -Math.PI / 2 + (i - 4) * 0.28 + (q() - 0.5) * 0.1, dist = 90 + q() * 30, w = 26 + q() * 18, y = 10 + q() * 20;
        const ms = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), m);
        ms.position.set(Math.cos(a) * dist, y, Math.sin(a) * dist); R.add(ms); ms.lookAt(GUT[0], GUT[1] + y, GUT[2]); ms.layers.set(NOINK); ms.renderOrder = -1; ms.frustumCulled = false;
        this.clouds.push(m);
      }
      const n = 700, P = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const az = -Math.PI / 2 + (q() - 0.5) * Math.PI * 1.3, el = Math.asin(0.06 + 0.94 * Math.pow(q(), 0.8)), r = 400;
        P.set([Math.cos(az) * Math.cos(el) * r, Math.sin(el) * r, Math.sin(az) * Math.cos(el) * r], i * 3);
      }
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
      this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: new THREE.Color(0.85, 0.92, 1.2), size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
      this.stars.layers.set(NOINK); this.stars.renderOrder = -1; this.stars.frustumCulled = false; R.add(this.stars);
    }
    b.build(R, true); nc.build(R, false);
    // ================================================== THE HIDDEN NETWORK (additive cyan traces; spreads out from the grate on net)
    this.netMat = new THREE.ShaderMaterial({
      uniforms: { uNet: { value: 0 }, uPulse: { value: 0 }, uC: { value: new THREE.Color(0.22, 0.85, 1.05) }, uP: { value: new THREE.Color(0.55, 0.95, 1.1) } },
      vertexShader: `attribute float aD; attribute float aU; varying float vD; varying float vU; void main(){ vD = aD; vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `uniform float uNet; uniform float uPulse; uniform vec3 uC; uniform vec3 uP; varying float vD; varying float vU;
        void main(){
          float reach = uNet * 12.0;
          float on = smoothstep(vD - 0.6, vD, reach) * smoothstep(0.0, 0.25, uNet);
          float edge = 1.0 - smoothstep(0.35, 1.0, abs(vU));
          float ph = fract(vD * 0.5 - uPulse);
          float pulse = smoothstep(0.78, 0.95, ph) * (1.0 - smoothstep(0.95, 1.0, ph));
          float front = exp(-pow((vD - reach) * 2.2, 2.0)) * (1.0 - uNet);
          vec3 c = uC * (0.55 + 0.25 * edge) + uP * (0.65 * pulse + 0.8 * front);
          gl_FragColor = vec4(min(c * edge * on, vec3(1.2)), 1.0);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    });
    this.netMesh = new THREE.Mesh(growNet(obst), this.netMat);
    this.netMesh.layers.set(NOINK); this.netMesh.renderOrder = 4; this.netMesh.frustumCulled = false; this.netMesh.visible = false; R.add(this.netMesh);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const G = gutAt(id, t), dark = 1 - G.lamp;
    this.netMat.uniforms.uNet.value = G.net; this.netMat.uniforms.uPulse.value = G.pulse;
    this.netMesh.visible = G.net > 0.002;
    // the windows: a faint sky sheen by day, a cyan reflection of the network at night
    this.winMat.emissive.setRGB(0.48 * G.lamp + 0.2 * dark, 0.72 * G.lamp + 0.75 * dark, 0.9 * G.lamp + 1.0 * dark);
    this.winMat.emissiveIntensity = 0.12 * G.lamp + 0.22 * G.net;
    // the clouds dim to navy shapes; the stars come out
    for (const m of this.clouds) { m.color.setRGB(1 - 0.84 * dark, 1 - 0.8 * dark, 1 - 0.66 * dark); m.opacity = 1 - 0.35 * dark; }
    (this.stars.material as THREE.PointsMaterial).opacity = Math.max(0, (dark - 0.3) / 0.7) * 0.9;
    this.stars.visible = dark > 0.3;
  }
}
