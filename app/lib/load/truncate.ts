const ELLIPSIS = "…";

/**
 * Shortens `text` so the result is at most `length` characters long,
 * including a trailing ellipsis ("…") when shortening was needed.
 * Text that already fits is returned unchanged.
 */
export function truncate(text: string, length: number): string {
  if (!Number.isFinite(length) || length < 0) {
    throw new RangeError("length must be a non-negative finite number");
  }
  const max = Math.floor(length);
  const chars = Array.from(text);
  if (chars.length <= max) return text;
  if (max === 0) return "";
  return chars.slice(0, max - 1).join("") + ELLIPSIS;
}
