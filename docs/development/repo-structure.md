# Repo Structure

Target layout, ownership, and boundaries for the proton-raycast monorepo.

## Target Layout

```
proton-raycast/
├── extensions/          # Runnable Raycast extensions
├── packages/shared/     # @proton-raycast/shared
├── scripts/             # Dev tooling
├── tests/               # Shared tests and fixtures
└── docs/                # Documentation
```

## Ownership

| Boundary | Owns |
|----------|------|
| `extensions/*` | Raycast UI, commands, feature composition, extension-local adapters |
| `packages/shared` | Bridge/CLI/ICS utilities, types, errors — no Raycast UI |
| `scripts/` | Diagnostics and dev helpers |
| `tests/` | Unit tests and fixtures |
| `docs/` | ADRs, contributor guidance, feature specs |

## Boundaries

- Extensions may import from `@proton-raycast/shared`.
- `packages/shared` must not import from extensions or `@raycast/api`.
- Extensions must not import from sibling extensions.

See [import-rules.md](./import-rules.md).
