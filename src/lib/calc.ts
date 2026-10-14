export interface CalcInput {
  width: number;
  height: number;
  walls: number;
  openings: number; // m²
  waste: number; // %
}

const nn = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function calculate(i: CalcInput) {
  const gross = nn(i.width) * nn(i.height) * Math.max(1, Math.floor(nn(i.walls)) || 1);
  const net = Math.max(0, gross - nn(i.openings));
  const purchase = net * (1 + Math.min(50, nn(i.waste)) / 100);
  return { gross, net, purchase };
}

/** Sheets needed, rounding up. dims in mm. */
export function sheetsNeeded(purchaseM2: number, dims: { width: number; height: number }) {
  const sheet = (dims.width / 1000) * (dims.height / 1000);
  return sheet > 0 ? Math.ceil(purchaseM2 / sheet) : 0;
}
