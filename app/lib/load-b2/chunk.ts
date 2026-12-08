/**
 * Splits `items` into consecutive arrays of at most `size` items.
 * The last chunk holds the remainder and may be shorter.
 * Throws if `size` is not a positive integer.
 */
export function chunk<T>(items: readonly T[], size: number): T[][] {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError(`chunk: size (${size}) must be a positive integer`);
  }
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size));
  }
  return result;
}
