/**
 * Returns the integers from `start` up to, but not including, `end`.
 * Returns an empty array when `end` is less than or equal to `start`.
 * Throws if either bound is not an integer.
 */
export function range(start: number, end: number): number[] {
  if (!Number.isInteger(start) || !Number.isInteger(end)) {
    throw new RangeError(
      `range: start (${start}) and end (${end}) must be integers`,
    );
  }
  const result: number[] = [];
  for (let i = start; i < end; i++) {
    result.push(i);
  }
  return result;
}
