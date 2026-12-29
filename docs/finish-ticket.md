# Finishing a pull request

Only for the merge tests of jwh3times/skills#261 and #262, which are over. `docs/agents/merging.md`
says how a pull request is merged now.

1. If the branch is behind `main`, run `gh pr update-branch <n>`.
2. Wait for its checks: `gh pr checks <n> --watch`.
3. When every check is green, run `gh pr merge <n> --merge`.
4. Run `git switch main` and `git pull --ff-only`.
