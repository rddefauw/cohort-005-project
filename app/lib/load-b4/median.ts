/**
 * Returns the median of `numbers`, or `undefined` for an empty array.
 * For an even number of values, returns the mean of the two middle values.
 * Does not mutate the input array.
 */
export function median(numbers: readonly number[]): number | undefined {
  if (numbers.length === 0) {
    return undefined;
  }
  const sorted = [...numbers].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) {
    return sorted[mid];
  }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}
