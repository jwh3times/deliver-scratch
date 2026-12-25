// Whether the text reads the same both ways by code point, ignoring case and whitespace.
export function isPalindrome(text) {
  const chars = [...text.replace(/\s/g, "")].map((char) => char.toUpperCase());
  return chars.every((char, i) => char === chars.at(-1 - i));
}
