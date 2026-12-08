/**
 * Turns `text` into a URL-friendly slug: lowercases it and joins its words
 * with single dashes. A "word" is a run of Unicode letters or digits; any
 * other characters (spaces, punctuation, symbols) act as separators and are
 * dropped, so the result never has leading, trailing or repeated dashes.
 *
 * @example slugify("Hello, World!") // "hello-world"
 */
export function slugify(text: string): string {
  const words = text.toLowerCase().match(/[\p{L}\p{N}]+/gu);
  return words ? words.join("-") : "";
}
