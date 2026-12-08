import { describe, it, expect } from "vitest";
import { groupBy } from "./groupBy";

describe("groupBy", () => {
  it("groups objects by a string property", () => {
    const items = [
      { id: 1, kind: "a" },
      { id: 2, kind: "b" },
      { id: 3, kind: "a" },
    ];
    expect(groupBy(items, "kind")).toEqual({
      a: [
        { id: 1, kind: "a" },
        { id: 3, kind: "a" },
      ],
      b: [{ id: 2, kind: "b" }],
    });
  });

  it("groups by a numeric property using its string form as key", () => {
    const items = [
      { name: "x", level: 1 },
      { name: "y", level: 2 },
      { name: "z", level: 1 },
    ];
    const result = groupBy(items, "level");
    expect(Object.keys(result).sort()).toEqual(["1", "2"]);
    expect(result["1"].map((i) => i.name)).toEqual(["x", "z"]);
  });

  it("returns an empty record for an empty array", () => {
    expect(groupBy([] as { k: string }[], "k")).toEqual({});
  });

  it("preserves original order within each group", () => {
    const items = [
      { g: "a", n: 3 },
      { g: "a", n: 1 },
      { g: "a", n: 2 },
    ];
    expect(groupBy(items, "g").a.map((i) => i.n)).toEqual([3, 1, 2]);
  });

  it("handles keys that collide with Object.prototype names", () => {
    const items = [{ k: "constructor" }, { k: "toString" }, { k: "constructor" }];
    const result = groupBy(items, "k");
    expect(result.constructor).toHaveLength(2);
    expect(result.toString).toHaveLength(1);
  });

  it("does not mutate the input array", () => {
    const items = [{ k: "a" }, { k: "b" }];
    const copy = [...items];
    groupBy(items, "k");
    expect(items).toEqual(copy);
  });
});
