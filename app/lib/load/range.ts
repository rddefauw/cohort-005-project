/**
 * Returns the integers from `start` up to `end`, exclusive.
 * Returns an empty array when `end <= start`.
 */
export function range(start: number, end: number): number[] {
  const result: number[] = [];
  for (let i = start; i < end; i++) {
    result.push(i);
  }
  return result;
}
