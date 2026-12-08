/**
 * Returns `word` with its first character upper-cased. The rest of the
 * string is left unchanged. Handles characters outside the Basic
 * Multilingual Plane without splitting surrogate pairs.
 */
export function capitalize(word: string): string {
  const [first, ...rest] = Array.from(word);
  if (first === undefined) return "";
  return first.toUpperCase() + rest.join("");
}
