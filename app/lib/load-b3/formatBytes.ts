const UNITS = ["B", "KB", "MB", "GB"] as const;
const BASE = 1024;

/**
 * Formats a byte count as a human-readable string using binary (1024-based)
 * units: B, KB, MB or GB. Bytes are shown as whole numbers; larger units are
 * rounded to at most one decimal place, with a trailing ".0" dropped.
 * Values of 1024 GB or more stay in GB.
 * Throws if `n` is negative or not a finite number.
 *
 * @example formatBytes(512) // "512 B"
 * @example formatBytes(1536) // "1.5 KB"
 * @example formatBytes(1048576) // "1 MB"
 */
export function formatBytes(n: number): string {
  if (!Number.isFinite(n) || n < 0) {
    throw new RangeError(
      `formatBytes: n (${n}) must be a non-negative finite number`,
    );
  }

  const wholeBytes = Math.round(n);
  // Rounding can push a byte count up to 1 KB (e.g. 1023.6 B -> 1 KB).
  if (wholeBytes < BASE) {
    return `${wholeBytes} B`;
  }

  let unit = 0;
  let value = Math.max(n, wholeBytes);
  while (value >= BASE && unit < UNITS.length - 1) {
    value /= BASE;
    unit++;
  }

  let rounded = Math.round(value * 10) / 10;
  // Rounding can push a value up to the next unit (e.g. 1023.96 KB -> 1 MB).
  if (rounded >= BASE && unit < UNITS.length - 1) {
    rounded = Math.round((value / BASE) * 10) / 10;
    unit++;
  }

  return `${rounded} ${UNITS[unit]}`;
}
