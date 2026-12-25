// The text with its first letter in upper case and the rest unchanged.
export function capitalize(text) {
  return text.replace(/\p{L}/u, (letter) => letter.toUpperCase());
}
