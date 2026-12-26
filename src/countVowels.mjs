// Counts occurrences of a, e, i, o and u in either case.
export function countVowels(text) {
  return (text.match(/[aeiou]/gi) ?? []).length;
}
