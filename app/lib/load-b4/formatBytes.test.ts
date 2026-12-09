import { describe, it, expect } from "vitest";
import { formatBytes } from "./formatBytes";

const KB = 1024;
const MB = KB * 1024;
const GB = MB * 1024;

describe("formatBytes", () => {
  it("formats values below 1 KB as bytes", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(1)).toBe("1 B");
    expect(formatBytes(1023)).toBe("1023 B");
  });

  it("rounds fractional byte counts to whole bytes", () => {
    expect(formatBytes(512.4)).toBe("512 B");
  });

  it("formats kilobytes", () => {
    expect(formatBytes(KB)).toBe("1 KB");
    expect(formatBytes(1536)).toBe("1.5 KB");
    expect(formatBytes(1000 * KB)).toBe("1000 KB");
  });

  it("formats megabytes", () => {
    expect(formatBytes(MB)).toBe("1 MB");
    expect(formatBytes(2.25 * MB)).toBe("2.3 MB");
    expect(formatBytes(20 * MB)).toBe("20 MB");
  });

  it("formats gigabytes", () => {
    expect(formatBytes(GB)).toBe("1 GB");
    expect(formatBytes(3.2 * GB)).toBe("3.2 GB");
  });

  it("keeps GB as the largest unit", () => {
    expect(formatBytes(2048 * GB)).toBe("2048 GB");
  });

  it("moves to the next unit when rounding reaches 1024", () => {
    expect(formatBytes(MB - 1)).toBe("1 MB");
    expect(formatBytes(GB - 1)).toBe("1 GB");
  });

  it("throws for negative or non-finite input", () => {
    expect(() => formatBytes(-1)).toThrow(RangeError);
    expect(() => formatBytes(NaN)).toThrow(RangeError);
    expect(() => formatBytes(Infinity)).toThrow(RangeError);
  });
});
