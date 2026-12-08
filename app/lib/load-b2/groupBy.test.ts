import { describe, it, expect } from "vitest";
import { groupBy } from "./groupBy";

describe("groupBy", () => {
  it("returns an empty object for empty input", () => {
    expect(groupBy([] as { type: string }[], "type")).toEqual({});
  });

  it("groups objects by a string property", () => {
    const items = [
      { type: "fruit", name: "apple" },
      { type: "veg", name: "carrot" },
      { type: "fruit", name: "banana" },
    ];
    expect(groupBy(items, "type")).toEqual({
      fruit: [
        { type: "fruit", name: "apple" },
        { type: "fruit", name: "banana" },
      ],
      veg: [{ type: "veg", name: "carrot" }],
    });
  });

  it("preserves input order within each group", () => {
    const items = [
      { g: "a", n: 1 },
      { g: "a", n: 2 },
      { g: "a", n: 3 },
    ];
    expect(groupBy(items, "g").a.map((i) => i.n)).toEqual([1, 2, 3]);
  });

  it("converts non-string property values to string keys", () => {
    const items = [
      { id: 1, v: "x" },
      { id: 2, v: "y" },
      { id: 1, v: "z" },
    ];
    expect(groupBy(items, "id")).toEqual({
      "1": [
        { id: 1, v: "x" },
        { id: 1, v: "z" },
      ],
      "2": [{ id: 2, v: "y" }],
    });
  });

  it("handles keys that collide with Object.prototype names", () => {
    const items = [{ k: "constructor" }, { k: "toString" }, { k: "constructor" }];
    const result = groupBy(items, "k");
    expect(result.constructor).toHaveLength(2);
    expect(result.toString).toHaveLength(1);
  });

  it("keeps the same object references", () => {
    const item = { k: "a" };
    expect(groupBy([item], "k").a[0]).toBe(item);
  });

  it("does not mutate the input", () => {
    const input = [{ k: "a" }, { k: "b" }];
    groupBy(input, "k");
    expect(input).toEqual([{ k: "a" }, { k: "b" }]);
  });
});
