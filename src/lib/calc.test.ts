import { describe, expect, it } from "vitest";
import { calculate, sheetsNeeded } from "./calc";

const SHEET_FIXTURE = { width: 1220, height: 3000 }; // Test dimensions only; not Alfix specifications.

describe("calculator", () => {
  it.each([
    [10, 11, 4, 30000],
    [20, 22, 7, 52500],
    [25, 27.5, 8, 60000],
  ])("net %s m² + 10%% → %s m², %s sheets", (net, purchase, sheets, cost) => {
    const r = calculate({ walls: [{ width: net, height: 1 }], openings: [], waste: 10 });
    expect(r.purchase).toBeCloseTo(purchase, 6);
    const n = sheetsNeeded(r.purchase, SHEET_FIXTURE);
    expect(n).toBe(sheets);
    expect(n * 7500).toBe(cost);
  });

  it("subtracts openings and sums walls", () => {
    const r = calculate({ walls: [{ width: 4, height: 2.7 }, { width: 3, height: 2.7 }], openings: [{ width: 0.9, height: 2 }, { width: 1.5, height: 1.4 }], waste: 10 });
    expect(r.gross).toBeCloseTo(18.9);
    expect(r.net).toBeCloseTo(18.9 - 1.8 - 2.1);
    expect(r.purchase).toBeCloseTo(15 * 1.1);
  });

  it("rounds sheets up and handles exact fits", () => {
    expect(sheetsNeeded(3.67, SHEET_FIXTURE)).toBe(2);
    expect(sheetsNeeded(7.32, SHEET_FIXTURE)).toBe(2);
    expect(sheetsNeeded(0, SHEET_FIXTURE)).toBe(0);
  });
});
