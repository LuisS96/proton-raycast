# Component Structure (Raycast)

## Commands vs Features

- **`src/<command-name>.tsx`** — Raycast entrypoint (default export). Keep thin.
- **`src/features/<name>/`** — orchestration, types, utils, components.
- **`src/lib/`** — extension-local adapters (IMAP, pass-cli wrapper).
- **`src/hooks/`** — data hooks using `@raycast/utils`.

## Feature Folder

```text
features/inbox/
├── index.tsx
├── types.ts
├── utils.ts
└── components/
    └── email-detail/
        └── EmailDetail.tsx
```

## Rules

- Split files at ~150–200 lines when mixing fetch + render + actions.
- Loading/empty/error states as separate components when non-trivial.
- Component symbol matches filename (`EmailDetail.tsx` exports `EmailDetail`).
