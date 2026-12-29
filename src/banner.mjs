import { padCenter } from "./padCenter.mjs";

// The text centred between two lines of `width` equals signs.
export function banner(text, width) {
  const rule = "=".repeat(width);
  return [rule, padCenter(text, width), rule].join("\n");
}
