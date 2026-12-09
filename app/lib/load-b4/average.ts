/**
 * Returns the arithmetic mean of `numbers`, or 0 for an empty array.
 */
export function average(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  let sum = 0;
  for (const n of numbers) sum += n;
  return sum / numbers.length;
}
