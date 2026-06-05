import { Action, ActionPanel, Detail } from "@raycast/api";
import type { ProtonError } from "@proton-raycast/shared/errors";

type BridgeSetupGuideProps = {
  error: Error;
  onRetry: () => void;
};

export function BridgeSetupGuide({ error, onRetry }: BridgeSetupGuideProps) {
  const message = error instanceof Error && "userMessage" in error ? (error as ProtonError).userMessage : error.message;

  return (
    <Detail
      markdown={`# Proton Mail Bridge Setup Required

${message}

## Setup Steps

1. Install [Proton Mail Bridge](https://proton.me/mail/bridge)
2. Sign in with your Proton account in Bridge
3. Copy IMAP/SMTP settings from Bridge (Mailbox details)
4. Enter Bridge-generated password in extension preferences — **not** your account password
5. Ensure Bridge is running, then retry

Default IMAP: \`127.0.0.1:1143\`  
Default SMTP: \`127.0.0.1:1025\`

Requires a paid Proton Mail plan with Bridge access.`}
      actions={
        <ActionPanel>
          <Action title="Retry" onAction={onRetry} />
        </ActionPanel>
      }
    />
  );
}
