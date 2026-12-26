// Joins lower-case words with hyphens.
export function kebabCase(text) {
  return text.trim().toLowerCase().replace(/\s+/g, "-");
}
