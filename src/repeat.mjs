// The text repeated `count` times, with `separator` between the copies.
export function repeat(text, count, separator = "") {
  return Array(count).fill(text).join(separator);
}
