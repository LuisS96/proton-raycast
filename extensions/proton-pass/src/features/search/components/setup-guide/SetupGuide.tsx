import { Action, ActionPanel, Detail } from "@raycast/api";
import type { ProtonError } from "@proton-raycast/shared/errors";

type SetupGuideProps = {
  error: Error;
  onRetry: () => void;
};

export function SetupGuide({ error, onRetry }: SetupGuideProps) {
  const message = error instanceof Error && "userMessage" in error ? (error as ProtonError).userMessage : error.message;

  return (
    <Detail
      markdown={`# Proton Pass Setup Required

${message}

## Setup Steps

1. Install [pass-cli](https://protonpass.github.io/pass-cli/)
2. Run \`pass-cli login\` in Terminal
3. Set the pass-cli path in extension preferences if needed
4. Retry loading items

Requires Pass Plus or higher plan.`}
      actions={
        <ActionPanel>
          <Action title="Retry" onAction={onRetry} />
        </ActionPanel>
      }
    />
  );
}
