# CI/CD Pipeline Documentation

The framework integrates with **GitHub Actions** via [`.github/workflows/playwright-tests.yml`](../.github/workflows/playwright-tests.yml).

## Pipeline Workflow

1. **Trigger**: Pull requests, commits pushed to `main`/`master`, or manual `workflow_dispatch`.
2. **Environment**: `ubuntu-latest` with Node.js LTS (20.x).
3. **Dependency Caching**: Caches `~/.npm` to accelerate build steps.
4. **Browser Provisioning**: `npx playwright install --with-deps` installs required browser binaries.
5. **Typecheck & Execution**: Validates TypeScript compilation and executes parallel test suites.
6. **Artifact Archiving**: Uploads the HTML report (`playwright-report/`) and trace artifacts (`test-results/`) for post-run analysis.
