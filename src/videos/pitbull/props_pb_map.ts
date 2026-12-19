// OWNER: agent b (props). THE MAP props of "Pitbull" (shots 2, 4, 5; world coordinates via story mapPt / pinPt / kodiakPt):
//   THE STORE PINS (pinAt): 16 fat glossy TEARDROP markers (brand-free blue, a round point: never a needle), each with a round white button
//     on its head carrying a tiny blue store icon (faces the lens), springy pop 261 + 2.5 i.
//   THE HEART COUNTERS (counterAt): a round white pill badge above each pin (ink rim, a red HEART icon: NEVER a thumb, rolling digits that
//     always tick a little: never a frozen exact count). Pops 318-326, rolls 356-436.
//   THE KODIAK PIN (kodiakPinAt): a 1.6x snowy-white pin with a glossy red HEART button; it DROPS + SLAMS in ON "Kodiak," 714 (a snow ring
//     bursts out over the sea); its badge reads 0 in shot 4 (the gag), then ROCKETS in shot 5 (a red-hot badge, a pulse on every beat, a bump
//     ON "off." 903); the badge pops away as THE TROPHY pops in (943-950).
//   THE DOTTED PATH (pathAt): round white dots hopping in little arcs over the sea from the mainland's north-west corner to Kodiak, 668-704.
//   THE TROPHY (trophyAt): a chunky glossy golden cup (round handles, a star, a round base; no text) over the Kodiak pin, a warm glow ON 957.
// Pins, badges and dots keep a readable SCREEN size: they grow with the camera distance (the zoom-out 650-690 keeps them legible).
import * as THREE from "three";
import {
  PINS, pinPt, kodiakPt, pinAt, counterAt, kodiakPinAt, pathAt, trophyAt, mapPt, PATH_LL, MAP_LAND_Y, PB_PAL, WF, spring, k1, wob, beatPh,
  hash2, V3, smooth,
} from "./story";
import { Batch, rbox, sph, lathe, T, extrude, ringY, Dyn, decal, glowSprite, cylY } from "./props_kit";

const P = PB_PAL;
/** the pin's local sizes (m): head radius, head centre height, the badge's centre height + size */
const PIN_R = 0.27, PIN_C = 0.58, BADGE_Y = 1.18, BADGE_W = 1.15, BADGE_H = 0.5;
const KOD_S = 1.6;

/** a fat teardrop (lathe about y): the round point at y 0, the head (radius R) centred at y C */
const teardrop = (R: number, C: number) => {
  const phi = Math.asin(R / C), L = Math.sqrt(C * C - R * R), pts: [number, number][] = [[0.0001, 0], [R * 0.09, R * 0.06]];
  const tx = L * Math.sin(phi), ty = L * Math.cos(phi);
  for (let i = 1; i <= 5; i++) { const u = i / 5; pts.push([R * 0.09 + (tx - R * 0.09) * u, R * 0.06 + (ty - R * 0.06) * u]); }
  const a0 = Math.atan2(ty - C, tx);
  for (let i = 1; i <= 18; i++) { const a = a0 + ((Math.PI / 2 - a0) * i) / 18; pts.push([R * Math.cos(a), C + R * Math.sin(a)]); }
  return lathe(pts, 40);
};
const heartShape = (s: number) => {
  const h = new THREE.Shape();
  h.moveTo(0, -0.86 * s);
  h.bezierCurveTo(-0.35 * s, -0.6 * s, -1.08 * s, -0.12 * s, -0.98 * s, 0.36 * s);
  h.bezierCurveTo(-0.9 * s, 0.86 * s, -0.25 * s, 0.98 * s, 0, 0.5 * s);
  h.bezierCurveTo(0.25 * s, 0.98 * s, 0.9 * s, 0.86 * s, 0.98 * s, 0.36 * s);
  h.bezierCurveTo(1.08 * s, -0.12 * s, 0.35 * s, -0.6 * s, 0, -0.86 * s);
  return h;
};
const starShape = (r: number) => {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.48 : r; if (i) s.lineTo(rr * Math.cos(a), rr * Math.sin(a)); else s.moveTo(rr * Math.cos(a), rr * Math.sin(a)); }
  s.closePath(); return s;
};

// ---------------- the badge canvas ----------------
const fmt = (n: number) => Math.max(0, Math.floor(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const drawHeart = (g: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string) => {
  g.save(); g.translate(x, y); g.beginPath(); g.moveTo(0, 0.86 * s);
  g.bezierCurveTo(-0.35 * s, 0.6 * s, -1.08 * s, 0.12 * s, -0.98 * s, -0.36 * s); g.bezierCurveTo(-0.9 * s, -0.86 * s, -0.25 * s, -0.98 * s, 0, -0.5 * s);
  g.bezierCurveTo(0.25 * s, -0.98 * s, 0.9 * s, -0.86 * s, 0.98 * s, -0.36 * s); g.bezierCurveTo(1.08 * s, 0.12 * s, 0.35 * s, 0.6 * s, 0, 0.86 * s);
  g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = s * 0.16; g.strokeStyle = P.ink; g.lineJoin = "round"; g.stroke();
  g.beginPath(); g.ellipse(-0.45 * s, -0.42 * s, 0.2 * s, 0.12 * s, -0.5, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.8)"; g.fill();
  g.restore();
};
const BW = 288, BH = 126;
const drawBadge = (g: CanvasRenderingContext2D, txt: string, hot: number) => {
  const r = BH / 2 - 8;
  g.beginPath(); g.roundRect(8, 8, BW - 16, BH - 16, r);
  const bg = hot > 0.01 ? `rgb(255,${Math.round(255 - 70 * hot)},${Math.round(255 - 110 * hot)})` : "#ffffff";
  g.fillStyle = bg; g.fill(); g.lineWidth = 11; g.strokeStyle = P.ink; g.stroke();
  g.beginPath(); g.roundRect(22, 16, BW - 44, 22, 11); g.fillStyle = "rgba(255,255,255,0.55)"; g.fill();
  drawHeart(g, 58, BH / 2 + 2, 30, P.heart);
  g.font = `900 58px 'Inter Display', 'Inter', 'Arial Black', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = P.counterInk;
  const w = g.measureText(txt).width, room = BW - 108 - 18, sx = Math.min(1, room / Math.max(1, w));
  g.save(); g.translate(108 + room / 2, BH / 2 + 3); g.scale(sx, 1); g.fillText(txt, 0, 0); g.restore();
};
const storeIcon = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const cv = document.createElement("canvas"); cv.width = cv.height = 128;
    const g = cv.getContext("2d")!;
    g.beginPath(); g.arc(64, 64, 56, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 8; g.strokeStyle = P.ink; g.stroke();
    g.fillStyle = P.pin; g.strokeStyle = P.ink; g.lineWidth = 5; g.lineJoin = "round";
    // (fix) a chunky SHOPPING BAG (reads as "store" at a glance: never a fork / crown)
    g.lineWidth = 9; g.strokeStyle = P.ink; g.beginPath(); g.arc(64, 52, 16, Math.PI, 0); g.stroke();
    g.lineWidth = 5; g.beginPath(); g.roundRect(34, 48, 60, 50, 8); g.fill(); g.stroke();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(64, 72, 7, 0, Math.PI * 2); g.fill();
    t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };
})();

type PinObj = { g: THREE.Group; head: THREE.Group; badge: THREE.Mesh; dyn: Dyn; base: V3 };
const camQ = new THREE.Quaternion(), tmpV = new THREE.Vector3();

export class MapProps {
  root = new THREE.Group();
  private pins: PinObj[] = [];
  private kod: PinObj;
  private ring: THREE.Mesh;
  private dots: { m: THREE.Mesh; p: V3; f0: number }[] = [];
  private trophy: THREE.Group; private trGlow: THREE.Sprite;
  constructor() {
    PINS.forEach((_, i) => this.pins.push(this.makePin(pinPt(i), false)));
    this.kod = this.makePin(kodiakPt(), true);
    // the slam's snow ring (a flat white torus lying on the sea)
    this.ring = new THREE.Mesh(ringY(1, 0.08, 0, 0, 0, 64, 10), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, depthWrite: false }));
    this.ring.position.set(...kodiakPt()); this.ring.visible = false; this.root.add(this.ring);
    // THE DOTTED PATH: dots along PATH_LL, little hop arcs
    const way = PATH_LL.map(([lo, la]) => new THREE.Vector3(...mapPt(lo, la)));
    const seg = way.slice(1).map((p, i) => p.distanceTo(way[i])), tot = seg.reduce((a, b) => a + b, 0);
    const N = 15, HOP = tot / 6, dotMat = new Batch(0.3);
    void dotMat;
    for (let i = 1; i < N; i++) {
      let s = (tot * i) / N, j = 0;
      while (j < seg.length - 1 && s > seg[j]) { s -= seg[j]; j++; }
      const p = way[j].clone().lerp(way[j + 1], Math.min(1, s / seg[j])), d = (tot * i) / N, ph = (d / HOP) % 1;
      const y = MAP_LAND_Y + 0.12 + 0.55 * Math.sin(Math.PI * ph);
      const b = new Batch(0.35); b.add(sph(0.085, 0, 0, 0, 1, 1, 1, 16), P.path, "gloss");
      const g = new THREE.Group(); b.build(g); g.traverse((o) => { o.castShadow = false; }); g.position.set(p.x, y, p.z); this.root.add(g);
      this.dots.push({ m: g as unknown as THREE.Mesh, p: [p.x, y, p.z], f0: 668 + (36 * i) / N });
    }
    // THE TROPHY
    this.trophy = new THREE.Group();
    const tb = new Batch(0.3);
    tb.add(lathe([[0.0001, 0], [0.3, 0], [0.32, 0.04], [0.3, 0.12], [0.2, 0.14], [0.12, 0.2], [0.08, 0.32], [0.1, 0.4], [0.18, 0.44], [0.3, 0.54], [0.4, 0.72], [0.44, 0.9], [0.46, 0.96], [0.42, 0.98], [0.0001, 0.96]], 40), P.trophy, "gloss");
    tb.add(cylY(0.42, 0.02, 0, 0.975, 0, 32), P.trophyDk, "gloss");
    for (const s of [-1, 1]) tb.add(T(new THREE.TorusGeometry(0.17, 0.055, 12, 24, Math.PI), s * 0.4, 0.72, 0, 0, 0, s > 0 ? -Math.PI / 2 : Math.PI / 2), P.trophy, "gloss");
    tb.add(lathe([[0.0001, -0.1], [0.3, -0.1], [0.33, -0.07], [0.33, -0.02], [0.3, 0.0], [0.0001, 0.0]], 36), P.trophyDk, "gloss");
    tb.add(T(extrude(starShape(0.17), 0.05, 0.015), 0, 0.68, 0.43, -0.12), "#fff2a8", "gloss");
    tb.build(this.trophy);
    this.trGlow = glowSprite("trophy", "rgba(255,240,170,0.9)", "rgba(255,200,80,0.35)");
    this.trGlow.position.set(0, 0.6, -0.2); this.trophy.add(this.trGlow);
    this.trophy.position.set(kodiakPt()[0], kodiakPt()[1] + 1.42, kodiakPt()[2]);
    this.root.add(this.trophy);
  }
  private makePin(p: V3, kodiak: boolean): PinObj {
    const g = new THREE.Group(), head = new THREE.Group(), b = new Batch(0.28);
    g.position.set(...p); this.root.add(g);
    b.add(teardrop(PIN_R, PIN_C), kodiak ? P.pinKodiak : P.pin, "gloss");
    b.add(sph(PIN_R * 0.5, 0, PIN_C * 0.02, 0, 1, 0.3, 1, 18), P.ink, "matte"); // the round foot shadow nub
    b.build(g);
    g.traverse((o) => { o.castShadow = false; }); // (fix) no long dark diagonal pin shadows: the round foot nub is the contact shadow
    head.position.set(0, PIN_C, 0); g.add(head);
    if (kodiak) {
      const hb = new Batch(0.35);
      hb.add(T(extrude(heartShape(0.17), 0.07, 0.025), 0, 0.01, PIN_R * 0.9), P.heart, "gloss");
      hb.add(sph(PIN_R * 0.55, 0, PIN_R * 0.62, -0.02, 1.25, 0.42, 1.25, 18), P.snowHi, "soft"); // a snow cap on the head
      hb.build(head);
    } else {
      const ic = decal(0.3, 0.3, storeIcon(), 4); ic.position.set(0, 0, PIN_R * 1.02); head.add(ic);
    }
    const dyn = new Dyn(BW, BH), badge = decal(BADGE_W, BADGE_W * (BH / BW), dyn.tex, 5);
    badge.position.set(0, BADGE_Y, 0); g.add(badge);
    void BADGE_H;
    return { g, head, badge, dyn, base: p };
  }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    this.root.visible = id === 2 || id === 4 || id === 5;
    if (!this.root.visible) return;
    const cp = cam ? cam.position : new THREE.Vector3(0, 30, 30);
    if (cam) cam.getWorldQuaternion(camQ);
    // the screen-size keeper: grow with the distance beyond ~18 m
    const dk = (p: V3) => Math.min(2.8, Math.max(1, tmpV.set(...p).distanceTo(cp) / 18));
    const face = (o: PinObj) => {
      // the head turns to the lens (yaw); the badge + the icon face it fully
      const dx = cp.x - o.base[0], dz = cp.z - o.base[2];
      o.head.rotation.y = Math.atan2(dx, dz);
      o.badge.quaternion.copy(camQ);
      const ic = o.head.children.find((c) => (c as THREE.Mesh).isMesh && (c as THREE.Mesh).geometry.type === "PlaneGeometry");
      if (ic) { ic.quaternion.copy(o.head.quaternion).invert().multiply(camQ); }
    };
    this.pins.forEach((o, i) => {
      const s = pinAt(i, t), C = counterAt(i, t), d = dk(o.base);
      o.g.visible = s > 0.002;
      if (!o.g.visible) return;
      o.g.scale.setScalar(Math.max(1e-3, s) * d);
      face(o);
      o.badge.visible = C.k > 0.002;
      o.badge.scale.setScalar(Math.max(1e-3, (id === 2 ? 0.8 : 1) * C.k / Math.max(0.3, s)));
      // the count: grows with roll, always ticking a little (never a frozen exact number)
      const n = 120 + C.roll * (1500 + 2600 * hash2(i, 7)) + (f * (0.4 + hash2(i, 9))) % 40;
      o.dyn.set(fmt(n), (g) => drawBadge(g, fmt(n), 0));
    });
    // THE KODIAK PIN
    const K = kodiakPinAt(t), ko = this.kod, kd = dk(ko.base);
    const sl = id === 4 ? K.slam : id === 5 ? 1 : 0;
    ko.g.visible = sl > 0.002;
    if (ko.g.visible) {
      const fall = id === 4 ? 3.2 * (1 - smooth((f - (WF.kodiak - 7)) / 2)) * (f < WF.kodiak - 4 ? 1 : 0) : 0;
      ko.g.position.set(ko.base[0], ko.base[1] + fall * kd, ko.base[2]);
      // (fix) the island is the hero of the push-in (768-784: the pin shrinks to ~1/3); THE STORM swells it back (814-834, a spring)
      const shrink = id === 4 ? 0.62 - 0.24 * smooth((f - 768) / 16) : 0.38 + 0.62 * Math.min(1.08, spring(f, 816, 0.5, 4));
      ko.g.scale.setScalar(Math.max(1e-3, sl) * KOD_S * kd * shrink);
      face(ko);
      const hot = id === 5 ? smooth((K.counter - 0.5) / 0.4) : 0;
      const pulse = id === 5 ? 0.06 * K.counter * (1 - smooth(beatPh(f) * 3)) + 0.22 * wob(f, WF.off, 1, 5) : 0;
      const away = id === 4 ? 0 : (1 - K.win) * Math.min(1, Math.max(0, (f - 818) / 5)); // (fix) no counter in shot 4 (labels never cover it)
      ko.badge.visible = away > 0.002;
      ko.badge.scale.setScalar(Math.max(1e-3, (1 + pulse) * Math.min(1, away * 1.15)));
      // shot 4: "0" (the gag); shot 5: rockets (the last digits always spin: no frozen count)
      const n = id === 5 ? K.counter * 52000 + (K.counter > 0.02 ? (f * 37) % 997 : 0) : 0;
      const txt = fmt(n);
      ko.dyn.set(txt + "|" + hot.toFixed(2), (g) => drawBadge(g, txt, hot));
    }
    // the slam's snow ring (714-730)
    const rf = f - (WF.kodiak - 5);
    this.ring.visible = id === 4 && rf >= 0 && rf < 18;
    if (this.ring.visible) {
      const u = rf / 18;
      this.ring.scale.setScalar((0.6 + 3.4 * Math.sqrt(u)) * kd);
      (this.ring.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - u);
    }
    // THE DOTTED PATH
    const pu = pathAt(t).u;
    for (const D of this.dots) {
      // (fix) dainty dots that skip over the sea, gone before the push-in (fade 760-772) and never in the close-ups
      const k = id === 4 ? Math.min(1.15, spring(f, D.f0, 0.6, 2)) * (1 - smooth((f - 760) / 12)) : 0;
      D.m.visible = pu > 0 && k > 0.002;
      if (D.m.visible) D.m.scale.setScalar(Math.max(1e-3, k) * dk(D.p));
    }
    // THE TROPHY (shot 5): a springy pop, a turn to the lens, a warm glow ON 957
    const TR = trophyAt(t);
    this.trophy.visible = TR.k > 0.002;
    if (this.trophy.visible) {
      this.trophy.scale.setScalar(Math.max(1e-3, TR.k) * 0.9);
      this.trophy.rotation.y = Math.atan2(cp.x - this.trophy.position.x, cp.z - this.trophy.position.z) + 0.35 * (1 - Math.min(1, TR.k)) * Math.sin(f * 0.8);
      const sh = TR.shine + 0.25;
      this.trGlow.scale.setScalar(1.4 + 0.8 * TR.shine);
      (this.trGlow.material as THREE.SpriteMaterial).opacity = Math.min(1, sh);
    }
    void k1;
  }
}
