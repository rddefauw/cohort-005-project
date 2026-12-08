import { describe, it, expect } from "vitest";
import { parseQuery } from "./parseQuery";

describe("parseQuery", () => {
  it("returns an empty object for an empty string", () => {
    expect(parseQuery("")).toEqual({});
  });

  it("returns an empty object for a lone question mark", () => {
    expect(parseQuery("?")).toEqual({});
  });

  it("parses key-value pairs with a leading question mark", () => {
    expect(parseQuery("?a=1&b=two")).toEqual({ a: "1", b: "two" });
  });

  it("parses key-value pairs without a leading question mark", () => {
    expect(parseQuery("a=1&b=two")).toEqual({ a: "1", b: "two" });
  });

  it("decodes percent-encoded keys and values and plus signs", () => {
    expect(parseQuery("?q=hello+world&name%20x=caf%C3%A9")).toEqual({
      q: "hello world",
      "name x": "café",
    });
  });

  it("maps keys without values to an empty string", () => {
    expect(parseQuery("?flag&empty=")).toEqual({ flag: "", empty: "" });
  });

  it("uses the last value when a key repeats", () => {
    expect(parseQuery("?a=1&a=2")).toEqual({ a: "2" });
  });

  it("keeps everything after the first equals sign in the value", () => {
    expect(parseQuery("?token=abc=def")).toEqual({ token: "abc=def" });
  });
});
