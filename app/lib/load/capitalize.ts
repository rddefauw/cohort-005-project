/**
 * Upper-cases the first character of `word`, leaving the rest unchanged.
 */
export function capitalize(word: string): string {
  if (word.length === 0) return word;
  return word.charAt(0).toUpperCase() + word.slice(1);
}
