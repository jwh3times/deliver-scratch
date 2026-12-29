// Returns the first run of non-whitespace characters.
export function firstWord(text) {
  return text.match(/\S+/)?.[0] ?? "";
}
