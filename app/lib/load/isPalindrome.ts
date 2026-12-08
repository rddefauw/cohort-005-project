/**
 * Returns true when `text` reads the same forwards and backwards,
 * ignoring letter case and any character that is not a letter
 * (spaces, punctuation, digits, symbols).
 */
export function isPalindrome(text: string): boolean {
  const letters = Array.from(text.toLowerCase()).filter((char) =>
    /\p{L}/u.test(char)
  );
  for (let i = 0, j = letters.length - 1; i < j; i++, j--) {
    if (letters[i] !== letters[j]) return false;
  }
  return true;
}
