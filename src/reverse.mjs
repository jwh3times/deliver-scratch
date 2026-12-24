// Reverses a string by code point, so an emoji stays whole.
export function reverse(text) {
  return [...text].reverse().join("");
}
