/**
 * Returns a debounced version of `fn` that delays invoking it until `ms`
 * milliseconds have passed since the last call. Each new call resets the
 * timer; when `fn` finally runs it receives the arguments (and `this`) of
 * the most recent call.
 */
export function debounce<This, Args extends unknown[]>(
  fn: (this: This, ...args: Args) => unknown,
  ms: number
): (this: This, ...args: Args) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return function (this: This, ...args: Args): void {
    if (timer !== undefined) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      timer = undefined;
      fn.apply(this, args);
    }, ms);
  };
}
