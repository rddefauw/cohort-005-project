/**
 * Returns the arithmetic mean of `numbers`, or 0 for an empty array.
 */
export function average(numbers: readonly number[]): number {
  if (numbers.length === 0) {
    return 0;
  }
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total / numbers.length;
}
