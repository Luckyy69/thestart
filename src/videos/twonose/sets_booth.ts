// OWNER: agent a (sets). THE PHOTO BOOTH (local to BOOTH; shot 6 THE MEME; look "meme"). Contract: sets_layout BOOTHD; story BOOTH_*.
// A plain, pale-blue passport-photo BACKDROP at backZ filling C6meme edge to edge: a soft painted hot spot behind his head fading to a
// gently darker rim, a faint paper grain (NO height chart, NO text, nothing busy). Booth side walls at +-hw (pale grey-blue felt), a floor,
// a ceiling, a front wall with a gathered CURTAIN edge (seen only if the camera moves: never a void). The flat frontal FLASH key (look
// "meme") throws BEAN's soft card shadow onto the backdrop (the only shadow receiver that shows). Nothing in the watermark corner.
import * as THREE from "three";
import { BOOTH } from "./story";
import { BOOTHD } from "./sets_layout";
import { Bat, TRS } from "./sets_kit";
import { tm } from "./sets_tnmat";
import { ctex } from "../bridge/paint";

const backTex = () => ctex("tnBoothBack", 1024, 1024, (g, r) => {
  const gr = g.createRadialGradient(512, 430, 40, 512, 470, 720);
  gr.addColorStop(0, "#e8f2fc"); gr.addColorStop(0.45, "#cfe2f4"); gr.addColorStop(1, "#a8c4e2");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (let k = 0; k < 4000; k++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(70,100,150,0.04)"; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 3, 2 + r() * 3); }
});
const feltTex = () => ctex("tnBoothFelt", 256, 256, (g, r) => {
  g.fillStyle = "#b8c6d8"; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 2500; k++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.06)" : "rgba(40,60,90,0.06)"; g.fillRect(r() * 256, r() * 256, 2, 2); }
});

export class BoothShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...BOOTH); this.root.add(g);
    const { backZ, hw } = BOOTHD, FZ = 1.9, H = 2.5;
    const N = new Bat();
    const back = tm("tnBoothBack", { map: backTex() });
    const felt = tm("tnBoothFelt", { vertexColors: true, map: feltTex() });
    N.add(new THREE.PlaneGeometry(2 * hw, H + 0.3), back, TRS(0, (H + 0.3) / 2 - 0.15, backZ), "#ffffff");
    for (const s of [-1, 1]) N.add(new THREE.PlaneGeometry(FZ - backZ, H), felt, TRS(s * hw, H / 2, (FZ + backZ) / 2, -s * Math.PI / 2), "#e0e8f4");
    N.add(new THREE.PlaneGeometry(2 * hw, FZ - backZ).rotateX(-Math.PI / 2), felt, TRS(0, 0, (FZ + backZ) / 2), "#8a96b0");
    N.add(new THREE.PlaneGeometry(2 * hw, FZ - backZ).rotateX(Math.PI / 2), felt, TRS(0, H, (FZ + backZ) / 2), "#f4f8ff");
    N.add(new THREE.PlaneGeometry(2 * hw, H).rotateY(Math.PI), felt, TRS(0, H / 2, FZ), "#c8d4e8");
    // the curtain edge (gathered folds on a rail) inside the front opening, screen-left
    {
      const nx = 40, ny = 20, pos: number[] = [], idx: number[] = [];
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, x = -hw + 0.02 + u * 0.5, z = FZ - 0.12 + 0.05 * Math.sin(u * Math.PI * 7); pos.push(x, 0.02 + (j / ny) * (H - 0.1), z); }
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; idx.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); }
      const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); cg.setIndex(idx); cg.computeVertexNormals();
      N.add(cg, tm("tnBoothCurtain", { vertexColors: true, side: THREE.DoubleSide }), undefined, "#5a6ab8");
      N.rod(tm("tnBoothRail", { color: "#c8ccd4" }), new THREE.Vector3(-hw, H - 0.06, FZ - 0.12), new THREE.Vector3(hw, H - 0.06, FZ - 0.12), 0.012, 8, "#ffffff");
    }
    N.build(g, false);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* static: the meme's deadpan lives in the stillness */ }
}
