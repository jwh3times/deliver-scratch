// The text cut to at most `max` code points, ending in `…` when it was cut.
export function truncate(text, max) {
  const chars = [...text];
  if (chars.length <= max) return text;
  return max < 1 ? "" : chars.slice(0, max - 1).join("") + "…";
}
