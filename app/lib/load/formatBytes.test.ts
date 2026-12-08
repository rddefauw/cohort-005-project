import { describe, it, expect } from "vitest";
import { formatBytes } from "./formatBytes";

const KB = 1024;
const MB = KB * 1024;
const GB = MB * 1024;

describe("formatBytes", () => {
  it("formats zero as bytes", () => {
    expect(formatBytes(0)).toBe("0 B");
  });

  it("formats values below 1 KB as whole bytes", () => {
    expect(formatBytes(1)).toBe("1 B");
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(1023)).toBe("1023 B");
  });

  it("rounds fractional byte counts", () => {
    expect(formatBytes(10.6)).toBe("11 B");
  });

  it("formats kilobytes", () => {
    expect(formatBytes(KB)).toBe("1 KB");
    expect(formatBytes(1536)).toBe("1.5 KB");
    expect(formatBytes(1100)).toBe("1.1 KB");
  });

  it("formats megabytes", () => {
    expect(formatBytes(MB)).toBe("1 MB");
    expect(formatBytes(2.5 * MB)).toBe("2.5 MB");
  });

  it("formats gigabytes", () => {
    expect(formatBytes(GB)).toBe("1 GB");
    expect(formatBytes(3.25 * GB)).toBe("3.3 GB");
  });

  it("keeps values beyond the GB range in GB", () => {
    expect(formatBytes(2048 * GB)).toBe("2048 GB");
  });

  it("moves up a unit when rounding reaches the next boundary", () => {
    expect(formatBytes(MB - 1)).toBe("1 MB");
    expect(formatBytes(GB - 1)).toBe("1 GB");
  });

  it("throws on negative or non-finite input", () => {
    expect(() => formatBytes(-1)).toThrow(RangeError);
    expect(() => formatBytes(NaN)).toThrow(RangeError);
    expect(() => formatBytes(Infinity)).toThrow(RangeError);
  });
});
