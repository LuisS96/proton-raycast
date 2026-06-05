# Import Rules

## Allowed Imports

### From `@proton-raycast/shared`

```ts
import { isBridgeRunning } from "@proton-raycast/shared/bridge";
import { listVaults } from "@proton-raycast/shared/pass-cli";
import { normalizeError } from "@proton-raycast/shared/errors";
import { buildMeetJoinUrl } from "@proton-raycast/shared/deep-links";
import { parseIcsEvents } from "@proton-raycast/shared/ics";
```

## Anti-Patterns

| Anti-pattern | Fix |
|--------------|-----|
| `../../../packages/shared/src/...` | Use `@proton-raycast/shared` subpaths |
| Import from another extension | Use shared package or duplicate thin adapter |
| Shared package importing `@raycast/api` | Keep Raycast-specific code in extensions |

## ESLint

Root `eslint.config.js` should restrict deep imports into `packages/shared/src` from extensions when lint rules are extended per extension.
