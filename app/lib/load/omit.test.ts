import { describe, it, expect } from "vitest";
import { omit } from "./omit";

describe("omit", () => {
  it("removes the named properties", () => {
    expect(omit({ a: 1, b: 2, c: 3 }, ["a", "c"])).toEqual({ b: 2 });
  });

  it("returns a copy of everything when no keys are given", () => {
    const input = { a: 1, b: 2 };
    const result = omit(input, []);
    expect(result).toEqual({ a: 1, b: 2 });
    expect(result).not.toBe(input);
  });

  it("does not mutate the original object", () => {
    const input = { a: 1, b: 2 };
    omit(input, ["a"]);
    expect(input).toEqual({ a: 1, b: 2 });
  });

  it("can omit every property", () => {
    expect(omit({ a: 1, b: 2 }, ["a", "b"])).toEqual({});
  });

  it("keeps properties whose values are undefined or null", () => {
    expect(omit({ a: undefined, b: null, c: 1 }, ["c"])).toEqual({
      a: undefined,
      b: null,
    });
  });

  it("makes a shallow copy", () => {
    const nested = { x: 1 };
    const result = omit({ a: nested, b: 2 }, ["b"]);
    expect(result.a).toBe(nested);
  });
});
