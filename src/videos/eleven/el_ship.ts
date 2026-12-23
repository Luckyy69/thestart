// OWNER: lead (sets). THE RESCUE SHIP: one enormous friendly wall of a ship: a cream hull, a raspberry foot, a wide solid railing with square bunting, a warm deckhouse behind the passengers; on its side in huge digits: 11:12.
import * as THREE from "three";
import { Bat, TRS } from "./el_bat";
import { cleanMat } from "./el_mat";
import { extrude, rbox } from "./el_pkit";
import { ramp } from "./el_skit";
import { layTime } from "./el_digits";
import { shipAt, SHIP, LOOK_RAMPS, smooth } from "./story";
/** the colour of the square clouds while the day runs to its evening */
export const lookAtC = (f: number) => { const r = LOOK_RAMPS.find((q) => q[0] === 4)!; return new THREE.Color("#ffffff").lerp(new THREE.Color("#ffc89a"), 0.8 * smooth((f - r[3]) / (r[4] - r[3]))); };
export class Ship {
  g = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); const C = cleanMat(), b = new Bat(), { L, H } = SHIP, x0 = -L / 2, x1 = L / 2;
    const side = (y0: number, y1: number, rake: number, cut: number) => { const s = new THREE.Shape(), bow = (y: number) => x0 - rake * (y / H) + (1 - y / H) * cut; s.moveTo(bow(y0), y0); s.lineTo(bow(y1), y1); s.lineTo(x1 + 0.3 * (y1 / H), y1); s.lineTo(x1 + 0.3 * (y0 / H) - 0.2, y0); s.closePath(); return s; };
    b.add(ramp(extrude(side(-0.6, H, 1.2, 0.5), 3.2, 0.12, 4), TRS(0, 0, -1.72), "#ffe2b8", "#fffaf0"), C); b.add(ramp(extrude(side(-0.6, 0.95, 1.2, 0.5), 3.3, 0.1, 3), TRS(0, 0, -1.7), "#a81e5c", "#e8386e"), C); b.add(extrude(side(1.0, 1.16, 1.2, 0.5), 3.28, 0.03, 2), C, TRS(0, 0, -1.7), "#ffc23a");
    // the railing: a solid wall with a rounded blue top
    b.rbox(C, L + 1.6, 0.16, 0.3, 0.07, TRS(-0.4, H + 0.02, -0.12), "#2a5ae0", 4);
    // the deckhouse behind the passengers: calm, warm, no windows at head height
    b.add(ramp(rbox(L * 0.8, 4.6, 1.2, 0.2, 4), TRS(0.2, H + 1.4, -2.2), "#ffb84a", "#ffd878"), C); b.rbox(C, L * 0.84, 0.3, 1.5, 0.1, TRS(0.2, H + 1.75, -2.1), "#e8386e", 3); b.build(this.g, true);
    // 11:12
    const D = layTime("11:12"), h = 1.82, n = new Bat(); for (const { r } of D) n.add(rbox((r[2] - r[0]) * h, (r[3] - r[1]) * h, 0.1, 0.03, 3), C, TRS(((r[0] + r[2]) / 2 - D.w / 2) * h, SHIP.dig + (0.5 - (r[1] + r[3]) / 2) * h, 0.03), "#2a3fc8"); n.build(this.g, false);
    // THE BUNTING: square flags under the rail
    const f = new Bat(), FC = ["#ff4f7a", "#ffc23a", "#22c4c0", "#8a5ae0", "#ff8a2e"]; for (let i = 0; i < 38; i++) { const x = -6.6 + i * 0.35; f.rbox(C, 0.25, 0.25, 0.04, 0.02, TRS(x, H - 0.17 - 0.035 * Math.abs(Math.sin(i * 0.52)), 0.06, 0, 0, 0.05 * Math.sin(i * 2.1)), FC[i % 5], 2); } f.build(this.g, false);
  }
  update(f: number) { const s = shipAt(f); this.g.visible = s.on; if (!s.on) return; this.g.position.set(...s.p); this.g.rotation.set(0, s.yaw, s.roll); }
}
