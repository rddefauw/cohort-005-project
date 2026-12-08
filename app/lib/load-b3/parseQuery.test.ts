import { describe, it, expect } from "vitest";
import { parseQuery } from "./parseQuery";

describe("parseQuery", () => {
  it("returns an empty object for an empty string", () => {
    expect(parseQuery("")).toEqual({});
  });

  it("returns an empty object for a lone question mark", () => {
    expect(parseQuery("?")).toEqual({});
  });

  it("parses pairs with a leading question mark", () => {
    expect(parseQuery("?a=1&b=two")).toEqual({ a: "1", b: "two" });
  });

  it("parses pairs without a leading question mark", () => {
    expect(parseQuery("a=1&b=two")).toEqual({ a: "1", b: "two" });
  });

  it("decodes percent-encoding and plus signs", () => {
    expect(parseQuery("?q=hello+world&name=J%C3%BCrgen%20M")).toEqual({
      q: "hello world",
      name: "Jürgen M",
    });
  });

  it("decodes encoded keys", () => {
    expect(parseQuery("?first%20name=Ada")).toEqual({ "first name": "Ada" });
  });

  it("maps keys without a value to an empty string", () => {
    expect(parseQuery("?flag&empty=")).toEqual({ flag: "", empty: "" });
  });

  it("keeps the last value when a key is repeated", () => {
    expect(parseQuery("?a=1&a=2")).toEqual({ a: "2" });
  });

  it("keeps everything after the first equals sign in the value", () => {
    expect(parseQuery("?expr=a=b")).toEqual({ expr: "a=b" });
  });

  it("ignores empty segments", () => {
    expect(parseQuery("?a=1&&b=2&")).toEqual({ a: "1", b: "2" });
  });

  it("does not let __proto__ pollute the prototype", () => {
    const result = parseQuery("?__proto__=x");
    expect(Object.getOwnPropertyDescriptor(result, "__proto__")?.value).toBe(
      "x",
    );
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
  });
});
