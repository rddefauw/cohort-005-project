/**
 * Returns true if `text` reads the same forwards and backwards,
 * ignoring case and any character that is not a letter.
 * Text with no letters (including the empty string) counts as a palindrome.
 */
export function isPalindrome(text: string): boolean {
  const letters = Array.from(text.toLowerCase().replace(/\P{L}/gu, ""));
  for (let i = 0, j = letters.length - 1; i < j; i++, j--) {
    if (letters[i] !== letters[j]) return false;
  }
  return true;
}
