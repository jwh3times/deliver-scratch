// Reverses the order of words in a string.
export function reverseWords(text) {
  return (text.match(/\S+/g) ?? []).reverse().join(" ");
}
