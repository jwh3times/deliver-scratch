# Squeezing stored strings

`squeeze(text)` trims whitespace from both ends and replaces each run of whitespace
between words with a single space.

```text
Before: "  New   York  "
After:  "New York"
```

The input `"New York"` gives the same result, so the normalized string alone
cannot tell you how much whitespace was there or where. Keep a copy of the
original before overwriting a stored value if you need to restore its spacing.
