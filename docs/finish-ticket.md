# Finishing a pull request

1. If the branch is behind `main`, run `gh pr update-branch <n>`.
2. Wait for its checks: `gh pr checks <n> --watch`.
3. When every check is green, run `gh pr merge <n> --merge`.
4. Run `git switch main` and `git pull --ff-only`.
