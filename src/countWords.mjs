// Counts the words in a string, separated by whitespace.
export function countWords(text) {
  return (text.match(/\S+/g) ?? []).length;
}
