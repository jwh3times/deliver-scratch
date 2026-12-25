// The upper-case first letter of each word, words being separated by whitespace.
export function initials(name) {
  const words = name.match(/\S+/g) ?? [];
  return words.map((word) => word.match(/\p{L}/u)?.[0] ?? "").join("").toUpperCase();
}
