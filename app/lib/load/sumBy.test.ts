import { describe, it, expect } from "vitest";
import { sumBy } from "./sumBy";

describe("sumBy", () => {
  it("sums a numeric property across objects", () => {
    const items = [{ price: 10 }, { price: 20 }, { price: 5 }];
    expect(sumBy(items, "price")).toBe(35);
  });

  it("returns 0 for an empty array", () => {
    const items: { price: number }[] = [];
    expect(sumBy(items, "price")).toBe(0);
  });

  it("handles negative and decimal values", () => {
    const items = [{ n: -4 }, { n: 1.5 }, { n: 0.5 }];
    expect(sumBy(items, "n")).toBe(-2);
  });

  it("only sums the chosen key", () => {
    const items = [
      { a: 1, b: 100 },
      { a: 2, b: 200 },
    ];
    expect(sumBy(items, "a")).toBe(3);
    expect(sumBy(items, "b")).toBe(300);
  });

  it("does not mutate the input", () => {
    const items = [{ x: 1 }, { x: 2 }];
    const copy = structuredClone(items);
    sumBy(items, "x");
    expect(items).toEqual(copy);
  });
});
