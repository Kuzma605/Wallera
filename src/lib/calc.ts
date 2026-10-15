export interface Rect {
  width: number;
  height: number;
}

export interface CalcInput {
  walls: Rect[]; // m
  openings: Rect[]; // m
  waste: number; // %
}

const nn = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
const area = (r: Rect) => nn(r.width) * nn(r.height);

export function calculate(i: CalcInput) {
  const gross = i.walls.reduce((s, w) => s + area(w), 0);
  const openings = i.openings.reduce((s, o) => s + area(o), 0);
  const net = Math.max(0, gross - openings);
  const purchase = net * (1 + Math.min(50, nn(i.waste)) / 100);
  return { gross, openings, net, purchase };
}

/** Sheet area in m² from mm dimensions. */
export const sheetArea = (dims: { width: number; height: number }) => (dims.width / 1000) * (dims.height / 1000);

/** Whole sheets needed, rounding up. dims in mm. */
export function sheetsNeeded(purchaseM2: number, dims: { width: number; height: number }) {
  const s = sheetArea(dims);
  // small epsilon avoids 3.0000000001 → 4 from float error
  return s > 0 && purchaseM2 > 0 ? Math.ceil(purchaseM2 / s - 1e-9) : 0;
}
