# Merging

A pull request is merged when the maintainer says so. A delivery run's grant covers the pull requests it opens.

GitHub requires the `Check` job, a branch that is up to date with `main`, and every review thread
resolved. `Check` waits two minutes on a pull request before it runs the tests. There are no known
false reds.

## Deploys

- `deploy.yml`
