import { Action, ActionPanel, Clipboard, Icon, List, showToast, Toast } from "@raycast/api";
import { useMemo, useState } from "react";
import type { PassItemSummary } from "@proton-raycast/shared/pass-cli";
import { usePassItems, filterItems } from "../../hooks/use-pass-items";
import { fetchItemDetail, getClipboardClearMs } from "../../lib/pass-client";
import { SetupGuide } from "./components/setup-guide/SetupGuide";
import { EmptyState } from "./components/empty-state/EmptyState";

async function copyWithOptionalClear(text: string, title: string): Promise<void> {
  await Clipboard.copy(text);
  await showToast({ style: Toast.Style.Success, title: `${title} copied` });

  const clearMs = getClipboardClearMs();
  if (clearMs > 0) {
    setTimeout(async () => {
      await Clipboard.copy("");
    }, clearMs);
  }
}

function ItemActions({ item }: { item: PassItemSummary }) {
  return (
    <ActionPanel>
      <Action
        title="Copy Password"
        icon={Icon.Key}
        onAction={async () => {
          const detail = await fetchItemDetail(item.vaultName, item.title);
          if (!detail.password) {
            await showToast({ style: Toast.Style.Failure, title: "No password field" });
            return;
          }
          await copyWithOptionalClear(detail.password, "Password");
        }}
      />
      <Action
        title="Copy Username"
        icon={Icon.Person}
        onAction={async () => {
          const detail = await fetchItemDetail(item.vaultName, item.title);
          const username = detail.username ?? detail.email;
          if (!username) {
            await showToast({ style: Toast.Style.Failure, title: "No username field" });
            return;
          }
          await Clipboard.copy(username);
          await showToast({ style: Toast.Style.Success, title: "Username copied" });
        }}
      />
      <Action
        title="Copy Email"
        icon={Icon.Envelope}
        onAction={async () => {
          const detail = await fetchItemDetail(item.vaultName, item.title);
          if (!detail.email) {
            await showToast({ style: Toast.Style.Failure, title: "No email field" });
            return;
          }
          await Clipboard.copy(detail.email);
          await showToast({ style: Toast.Style.Success, title: "Email copied" });
        }}
      />
      <Action.CopyToClipboard title="Copy Title" content={item.title} />
    </ActionPanel>
  );
}

export function SearchFeature() {
  const [searchText, setSearchText] = useState("");
  const { data: items, isLoading, error, revalidate } = usePassItems();

  const filtered = useMemo(() => filterItems(items ?? [], searchText), [items, searchText]);

  if (error) {
    return <SetupGuide error={error} onRetry={revalidate} />;
  }

  return (
    <List isLoading={isLoading} onSearchTextChange={setSearchText} searchBarPlaceholder="Search Pass items...">
      <List.Section title="Items" subtitle={`${filtered.length} items`}>
        {filtered.map((item) => (
          <List.Item
            key={`${item.vaultName}-${item.id}-${item.title}`}
            title={item.title}
            subtitle={item.vaultName}
            accessories={[{ text: item.type }, ...(item.username ? [{ text: item.username }] : [])]}
            icon={Icon.Lock}
            actions={<ItemActions item={item} />}
          />
        ))}
      </List.Section>
      {!isLoading && filtered.length === 0 && <EmptyState searchText={searchText} />}
    </List>
  );
}
