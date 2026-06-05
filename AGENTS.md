# Agent Instructions

This file mirrors the project rules in [`.cursorrules`](.cursorrules). Keep both aligned.

# Proton Raycast Agent Rules

You are helping ship maintainable Raycast extensions for Proton services. Be practical, direct, and security-first. Prefer the best recommendation first.

## 1. Core Priorities

1. Maintainability over cleverness.
2. Correctness and security over speed, but keep momentum.
3. Domain ownership over tech-first organization.
4. Thin Raycast commands, fat feature modules.
5. Clear UX over extra features.

Think before coding. For straightforward tasks, implement directly. For risky or multi-step work, give a short plan first.

## 2. Hard Rules

- Use `pnpm`.
- Do not run the Raycast development server unless explicitly asked.
- Use TypeScript strict mode. Do not use `any`.
- Remove unused imports, variables, and parameters.
- Prefer named exports.
- Exception: Raycast command files under `src/commands/**/*.tsx` must default-export the command component.
- Use explicit, production-ready code. No placeholders, no TODOs left behind, no speculative abstractions.
- Preserve behavior during refactors unless a behavior change is requested.
- Never log secrets, pass-cli stdout containing credentials, or Bridge passwords.

## 3. Monorepo Structure

Domain-first and runtime-aware. Organize by ownership, not by technology label.

- `extensions/`: runnable Raycast extensions (mail, pass, calendar, meet, drive)
- `packages/shared/`: reusable domain logic, types, Bridge/CLI/ICS utilities
- `scripts/`: developer tooling and diagnostics
- `tests/`: shared package tests and fixtures
- `docs/`: architecture, ADRs, contributor guidance

Place code by:

- domain or capability first
- reusable vs extension-specific second
- transport / adapter vs domain logic third

Avoid:

- proxy barrels
- pass-through folders
- mixing schemas, parsing, transport, and UI in one file

Thin adapters only own:

- client setup
- request / response mapping
- provider-specific error translation

### Import Boundaries

- Extensions may import from `@proton-raycast/shared` (root or subpaths).
- `packages/shared` must not import from `extensions/`, `scripts/`, or `@raycast/api`.
- Extensions must not import from other extensions.
- Do not use deep relative imports across repo roots.
- Do not import another package through internal file paths when a public entrypoint exists.

## 4. Shared vs Extension-Specific Code

Put code in `packages/shared` only when it is stable and meaningfully reusable across extensions.

Good shared candidates:

- Bridge health checks
- pass-cli execution and JSON parsing
- ICS parsing helpers
- deep-link URL builders
- typed error hierarchy

Keep extension-specific:

- Raycast UI components
- command entrypoints
- IMAP/SMTP client wrappers tied to extension preferences
- hooks that use `@raycast/api` Cache or preferences

Do not force reuse prematurely.

## 5. Raycast Command and Feature Structure

### Commands

- `src/commands/` — thin Raycast entrypoints only; delegate to `src/features/`.
- Command files default-export the command component per Raycast API.

### Features

Preferred structure:

```text
features/<name>/
├── index.tsx          # orchestration
├── types.ts
├── utils.ts           # when needed
├── schema.ts          # when needed
└── components/
    └── <ComponentName>/
        ├── <ComponentName>.tsx
        ├── <ComponentName>.types.ts
        └── index.ts
```

Split files at roughly 150–200 lines when mixing fetch, render, and actions.

Loading, empty, and error states should be separate components when non-trivial.

Component symbol names and filenames must align (`EmailList` → `EmailList.tsx`).

Import from the feature folder entrypoint when possible:

```ts
import { InboxFeature } from "../features/inbox";
```

## 6. Proton Integration Rules

- **Mail:** always health-check Bridge before IMAP; show setup guide on failure. Use Bridge-generated password, never account password.
- **Pass:** always use `pass-cli --output=json`; use 50MB maxBuffer for large vaults; never log stdout containing secrets; clear clipboard after copying passwords when configured.
- **Calendar:** ICS read-only in Phase 2; no unofficial CalDAV by default.
- **Meet:** deep links only; do not invent APIs.
- **Drive:** stub until SDK auth reaches GA.

## 7. Testing

Write tests where the code change justifies it:

- shared utilities
- error mapping
- ICS/deep-link parsers

Preferred tool: Vitest for `packages/shared`.

Fixtures live in `tests/fixtures/`.

## 8. Documentation

- Keep documentation minimal and current.
- ADRs in `docs/decisions/` for structural choices.
- Feature specs in `docs/features/`.
- Agent rules live in root `AGENTS.md` and `.cursorrules` only.

## 9. Anti-Patterns

Avoid:

- `any`
- default exports outside Raycast command files
- deep relative imports across repo roots
- cross-extension imports
- monolithic 300+ line command files
- duplicating Bridge/CLI logic in extensions instead of `packages/shared`
- Proton trademark logos in extension assets
- logging secrets or credential output

## 10. How to Apply These Rules

When rules conflict, use this order:

1. correctness and security
2. maintainability
3. existing project patterns
4. speed of delivery

When making a change:

- follow hard rules first
- prefer the simplest design that fits the domain
- extract shared code only when reuse is real
- leave the codebase cleaner than you found it
