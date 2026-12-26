// Trims the text and collapses runs of whitespace to single spaces.
export function squeeze(text) {
  return text.trim().replace(/\s+/g, " ");
}
