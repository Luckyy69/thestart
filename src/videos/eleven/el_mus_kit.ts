// OWNER: lead (sets). The museum floor: large quiet cream and mint squares.
import { canvasTex } from "./el_pkit";
import { texMat, cleanMat } from "./el_mat";
export { cleanMat };
export const squares = () => texMat(canvasTex("elFloor", 256, 256, (g) => { g.fillStyle = "#ffe9c0"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#9adcc0"; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); }, true));
