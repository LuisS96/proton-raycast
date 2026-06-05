# Git Workflow

1. Branch from `main` for features/fixes.
2. Run `pnpm install` at repo root.
3. Develop extension: `cd extensions/<name> && pnpm dev`
4. Run tests: `pnpm test`
5. Open PR with description and test plan.

## Commits

Use concise messages focused on why:

- `Add proton-pass search command`
- `Fix Bridge health check timeout`
