/**
 * Keys of `T` whose values are numbers.
 */
export type NumericKeys<T> = {
  [K in keyof T]-?: T[K] extends number ? K : never;
}[keyof T];

/**
 * Sums the numeric property `key` across every object in `items`.
 * Returns 0 for an empty list. The input is not mutated.
 */
export function sumBy<T, K extends NumericKeys<T>>(
  items: readonly T[],
  key: K,
): number {
  let total = 0;
  for (const item of items) {
    total += item[key] as number;
  }
  return total;
}
