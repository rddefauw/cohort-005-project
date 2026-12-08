const UNITS = ["B", "KB", "MB", "GB"] as const;
const BASE = 1024;

/**
 * Formats a byte count as a human-readable string using B, KB, MB or GB
 * (binary multiples, 1 KB = 1024 B).
 *
 * Bytes are shown as whole numbers; larger units are rounded to at most one
 * decimal place, with a trailing ".0" dropped (e.g. "1.5 KB", "2 MB").
 * Values beyond the GB range stay in GB.
 * Throws a RangeError for negative or non-finite input.
 */
export function formatBytes(n: number): string {
  if (!Number.isFinite(n) || n < 0) {
    throw new RangeError(`formatBytes: expected a non-negative finite number, got ${n}`);
  }

  if (n < BASE) {
    return `${Math.round(n)} B`;
  }

  let unitIndex = 0;
  let value = n;
  while (value >= BASE && unitIndex < UNITS.length - 1) {
    value /= BASE;
    unitIndex++;
  }

  let rounded = Math.round(value * 10) / 10;
  // Rounding can carry over into the next unit (e.g. 1023.96 KB -> 1024 KB).
  if (rounded >= BASE && unitIndex < UNITS.length - 1) {
    unitIndex++;
    rounded = Math.round((value / BASE) * 10) / 10;
  }

  return `${rounded} ${UNITS[unitIndex]}`;
}
