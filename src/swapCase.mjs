// Swaps upper and lower case, leaving uncased characters unchanged.
export function swapCase(text) {
  let result = "";
  for (const char of text) {
    const lower = char.toLowerCase();
    result += char === lower ? char.toUpperCase() : lower;
  }
  return result;
}
