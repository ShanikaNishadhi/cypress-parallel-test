# Cypress parallel test

Times `cypress run --workers` and `--shard` (new in Cypress 16.7.0) on GitHub's standard Linux machine for public repositories (4 CPU cores, 16 GB of memory).

- `cypress/e2e/independent`: 8 spec files with 20 tests each. Tests don't share data.
- `cypress/e2e/shared`: 8 spec files that all reset the same list.
- `cypress/e2e/shared-fixed`: the same tests with a separate list for each worker.
- `cypress/e2e/uneven`: two long files and two short ones, to see how `--shard` divides them.
- `cypress/e2e/text`: `cy.getByText()` compared with `cy.contains()`.

Every result is in the Actions tab, on lines that start with `RESULT`.
- `cov-demo`: four specs that each cover one file, run with `@cypress/code-coverage` 4.1.3.
