// OWNER: lead. THE PICTURE IN THE PICTURE: Cringe.tsx renders the memory first (story feedAt = the memory's own clock) and copies the finished frame here; the screens (the thought over the bed, the owl's screen, the night shift's wall) show it.
import * as THREE from "three";
export const FEED = { cv: null as HTMLCanvasElement | null, sq: null as HTMLCanvasElement | null, tex: null as THREE.CanvasTexture | null };
/** copy the drawn GL frame: cv = the whole frame, sq = its square middle (BEAN's face in the centre) */
export const grab = (src: HTMLCanvasElement) => {
  if (!FEED.cv) { FEED.cv = document.createElement("canvas"); FEED.sq = document.createElement("canvas"); FEED.sq.width = FEED.sq.height = 720; FEED.tex = new THREE.CanvasTexture(FEED.sq); FEED.tex.colorSpace = THREE.SRGBColorSpace; FEED.tex.anisotropy = 8; }
  const c = FEED.cv; if (c.width !== src.width || c.height !== src.height) { c.width = src.width; c.height = src.height; } c.getContext("2d")!.drawImage(src, 0, 0); FEED.sq!.getContext("2d")!.drawImage(c, 0, src.height * SQ_Y, src.width, src.width, 0, 0, 720, 720); FEED.tex!.needsUpdate = true;
};
/** the top of the square crop as a share of the frame height */
export const SQ_Y = 0.24;
export const feedTex = () => { if (!FEED.tex) { const c = document.createElement("canvas"); c.width = c.height = 4; grab(c); } return FEED.tex!; };
