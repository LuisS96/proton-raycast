import { Action, ActionPanel, Clipboard, Icon, List, showToast, Toast } from "@raycast/api";
import { useMemo, useState } from "react";
import { usePassItems, filterItems } from "../../hooks/use-pass-items";
import { fetchTotp } from "../../lib/pass-client";
import { SetupGuide } from "../search/components/setup-guide/SetupGuide";

export function TotpFeature() {
  const [searchText, setSearchText] = useState("");
  const { data: items, isLoading, error, revalidate } = usePassItems();

  const filtered = useMemo(() => {
    return filterItems(items ?? [], searchText).filter((item) => item.type.toLowerCase().includes("login"));
  }, [items, searchText]);

  if (error) {
    return <SetupGuide error={error} onRetry={revalidate} />;
  }

  return (
    <List isLoading={isLoading} onSearchTextChange={setSearchText} searchBarPlaceholder="Search items with TOTP...">
      {filtered.map((item) => (
        <List.Item
          key={`${item.vaultName}-${item.id}-${item.title}`}
          title={item.title}
          subtitle={item.vaultName}
          icon={Icon.Clock}
          actions={
            <ActionPanel>
              <Action
                title="Copy TOTP Code"
                icon={Icon.Clipboard}
                onAction={async () => {
                  try {
                    const code = await fetchTotp(item.vaultName, item.title);
                    if (!code) {
                      await showToast({ style: Toast.Style.Failure, title: "No TOTP configured" });
                      return;
                    }
                    await Clipboard.copy(code);
                    await showToast({ style: Toast.Style.Success, title: "TOTP copied", message: code });
                  } catch (err) {
                    const message = err instanceof Error ? err.message : "Failed to get TOTP";
                    await showToast({ style: Toast.Style.Failure, title: message });
                  }
                }}
              />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}
