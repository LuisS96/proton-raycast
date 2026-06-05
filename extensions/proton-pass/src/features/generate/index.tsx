import { Action, ActionPanel, Clipboard, Detail, Icon, showToast, Toast } from "@raycast/api";
import { useEffect, useState } from "react";
import { createPassword } from "../../lib/pass-client";
import { SetupGuide } from "../search/components/setup-guide/SetupGuide";

export function GeneratePasswordFeature() {
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<Error | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    void (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const generated = await createPassword();
        setPassword(generated);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to generate password"));
      } finally {
        setIsLoading(false);
      }
    })();
  }, [reloadKey]);

  if (error) {
    return <SetupGuide error={error} onRetry={() => setReloadKey((k) => k + 1)} />;
  }

  return (
    <Detail
      isLoading={isLoading}
      markdown={`# Generated Password

\`\`\`
${password || "Generating..."}
\`\`\`

Copy the password and store it in Proton Pass.`}
      actions={
        <ActionPanel>
          <Action
            title="Copy Password"
            icon={Icon.Clipboard}
            onAction={async () => {
              await Clipboard.copy(password);
              await showToast({ style: Toast.Style.Success, title: "Password copied" });
            }}
          />
          <Action
            title="Regenerate"
            icon={Icon.ArrowClockwise}
            onAction={async () => {
              setIsLoading(true);
              try {
                const generated = await createPassword();
                setPassword(generated);
                await showToast({ style: Toast.Style.Success, title: "New password generated" });
              } catch (err) {
                const message = err instanceof Error ? err.message : "Failed to regenerate";
                await showToast({ style: Toast.Style.Failure, title: message });
              } finally {
                setIsLoading(false);
              }
            }}
          />
        </ActionPanel>
      }
    />
  );
}
