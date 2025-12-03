import { pickRandomCellIndexExcept } from "../js/app";

describe("game grid utilities", () => {
  test("pickRandomCellIndexExcept never returns the excluded index", () => {
    const total = 16;
    const except = 5;
    for (let i = 0; i < 100; i++) {
      const idx = pickRandomCellIndexExcept(total, except);
      expect(idx).not.toBe(except);
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(total);
    }
  });
});
