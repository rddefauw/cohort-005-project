const UNITS = ["B", "KB", "MB", "GB"] as const;
const BASE = 1024;

/**
 * Formats a byte count as a human-readable string using binary (1024) steps,
 * e.g. `512 B`, `1.5 KB`, `20 MB`, `3.2 GB`.
 *
 * - Bytes are shown as whole numbers; larger units use at most one decimal
 *   place, with a trailing `.0` dropped.
 * - GB is the largest unit, so very large counts are shown as e.g. `2048 GB`.
 * - Throws a RangeError if `n` is negative or not a finite number.
 */
export function formatBytes(n: number): string {
  if (!Number.isFinite(n) || n < 0) {
    throw new RangeError(
      `formatBytes: expected a non-negative finite number, got ${n}`,
    );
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
  // Rounding can push a value up to the next unit (e.g. 1023.96 KB -> 1 MB).
  if (rounded >= BASE && unitIndex < UNITS.length - 1) {
    unitIndex++;
    rounded = Math.round((value / BASE) * 10) / 10;
  }

  return `${rounded} ${UNITS[unitIndex]}`;
}
