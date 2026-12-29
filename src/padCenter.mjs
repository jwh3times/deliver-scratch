// The text centred with spaces to `width` code points; an odd space goes on the right.
export function padCenter(text, width) {
  const missing = Math.max(0, width - [...text].length);
  const left = Math.floor(missing / 2);
  return " ".repeat(left) + text + " ".repeat(missing - left);
}
