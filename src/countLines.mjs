// Counts the lines in a string. A line break ends a line, so a trailing one adds no extra line.
export function countLines(text) {
  return (text.match(/[^\n]*\n|[^\n]+/g) ?? []).length;
}
