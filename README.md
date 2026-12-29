# deliver-scratch

Small string functions.

## Functions

- `countWords(text)` in `src/countWords.mjs`: counts the words separated by whitespace.
- `reverse(text)` in `src/reverse.mjs`: reverses a string by code point.
- `repeat(text, count, separator)` in `src/repeat.mjs`: the text repeated, with a separator.
- `truncate(text, max)` in `src/truncate.mjs`: the text cut to at most `max` characters, ending in `…` when it was cut.
- `initials(name)` in `src/initials.mjs`: the upper-case first letter of each word.
- `capitalize(text)` in `src/capitalize.mjs`: the text with its first letter in upper case and the rest unchanged.
- `isPalindrome(text)` in `src/isPalindrome.mjs`: whether the text reads the same both ways, ignoring case and whitespace.
- `kebabCase(text)` in `src/kebabCase.mjs`: joins whitespace-separated words in lower case with hyphens.
- `swapCase(text)` in `src/swapCase.mjs` swaps upper and lower case.
- `reverseWords(text)` in `src/reverseWords.mjs` joins whitespace-separated words in reverse order with one space.
- `squeeze(text)` in `src/squeeze.mjs` trims both ends and replaces each run of whitespace with one space.
- `countVowels(text)` in `src/countVowels.mjs` counts occurrences of a, e, i, o and u in either case.
- `padCenter(text, width)` in `src/padCenter.mjs`: the text centred with spaces to `width` characters, any odd space on the right.
- `banner(text, width)` in `src/banner.mjs`: the text centred with `padCenter` between two lines of `width` equals signs.
- `isBlank(text)` in `src/isBlank.mjs`: whether the text is empty or holds only whitespace.
- `firstWord(text)` in `src/firstWord.mjs` returns the first run of non-whitespace characters or an empty string if there is none.
