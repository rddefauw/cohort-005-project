/**
 * Returns a debounced version of `fn` that delays invoking it until `ms`
 * milliseconds have passed without another call. Each call restarts the
 * wait; when it fires, `fn` receives the arguments (and `this`) of the most
 * recent call.
 * Throws a RangeError if `ms` is negative or not a finite number.
 */
export function debounce<This, Args extends unknown[]>(
  fn: (this: This, ...args: Args) => unknown,
  ms: number,
): (this: This, ...args: Args) => void {
  if (!Number.isFinite(ms) || ms < 0) {
    throw new RangeError(
      `debounce: ms (${ms}) must be a non-negative finite number`,
    );
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  return function (this: This, ...args: Args): void {
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      fn.apply(this, args);
    }, ms);
  };
}
