# Contributing

Thanks for contributing to Proton Raycast Suite.

## Setup

```bash
git clone https://github.com/LuisS96/proton-raycast.git
cd proton-raycast
pnpm install
```

Read [AGENTS.md](AGENTS.md) before making changes.

## Develop an Extension

```bash
cd extensions/proton-pass   # or proton-mail, etc.
pnpm dev
```

## Tests

```bash
pnpm test
```

## Pull Requests

1. Branch from `main`
2. Keep changes focused
3. Update docs if behavior or setup changes
4. Describe test plan in PR

## Code Style

- TypeScript strict, no `any`
- Thin command files, logic in `features/`
- Shared logic in `packages/shared`

See [docs/development/](docs/development/).
