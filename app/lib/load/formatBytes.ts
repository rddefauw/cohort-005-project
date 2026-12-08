const UNITS = ["B", "KB", "MB", "GB"] as const;
const STEP = 1024;

/**
 * Formats a byte count as a human-readable string using binary (1024-based)
 * units: B, KB, MB or GB.
 *
 * Bytes are shown as whole numbers ("512 B"). Larger units are shown with at
 * most one decimal place, dropping a trailing ".0" ("1 KB", "1.5 MB").
 * Values beyond the GB range stay in GB ("2048 GB").
 *
 * @throws RangeError if `n` is negative, NaN or infinite.
 */
export function formatBytes(n: number): string {
  if (!Number.isFinite(n) || n < 0) {
    throw new RangeError(`formatBytes expects a non-negative finite number, got ${n}`);
  }

  if (n < STEP) {
    return `${Math.round(n)} B`;
  }

  let unitIndex = 0;
  let value = n;
  while (value >= STEP && unitIndex < UNITS.length - 1) {
    value /= STEP;
    unitIndex++;
  }

  let rounded = Math.round(value * 10) / 10;
  // Rounding can push a value up to the next unit (e.g. 1023.96 KB -> 1024 KB).
  if (rounded >= STEP && unitIndex < UNITS.length - 1) {
    rounded = Math.round((value / STEP) * 10) / 10;
    unitIndex++;
  }

  return `${rounded} ${UNITS[unitIndex]}`;
}
