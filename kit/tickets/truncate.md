## What to build

`truncate(text, max)` in `src/truncate.mjs`: the text cut to at most `max` characters, ending in `…` when it was cut.

## Acceptance criteria

- [ ] `truncate("abcdef", 4)` is `abc…` and `truncate("abc", 4)` is `abc`.
- [ ] One test file covers it, and `README.md` lists it under Functions.
- [ ] `npm run check` passes.

## Blocked by

None.
