import {
  Action,
  ActionPanel,
  Clipboard,
  Icon,
  List,
  showToast,
  Toast,
  useNavigation,
} from "@raycast/api";
import { useMemo, useState } from "react";
import { useMailFolders, useMailMessages } from "../../hooks/use-bridge-connection";
import { deleteMessage, fetchMessageDetail, setMessageSeen } from "../../lib/imap-client";
import { filterMessages } from "./utils";
import type { MailFilter, MailMessage } from "./types";
import { BridgeSetupGuide } from "./components/bridge-setup-guide/BridgeSetupGuide";
import { EmailDetail } from "./components/email-detail/EmailDetail";

function MessageActions({
  message,
  folder,
  onUpdate,
}: {
  message: MailMessage;
  folder: string;
  onUpdate: () => void;
}) {
  const { push } = useNavigation();

  return (
    <ActionPanel>
      <Action
        title="Open Email"
        icon={Icon.Eye}
        onAction={async () => {
          const detail = await fetchMessageDetail(folder, message.uid);
          push(<EmailDetail detail={detail} folder={folder} onUpdate={onUpdate} />);
        }}
      />
      <Action
        title={message.seen ? "Mark as Unread" : "Mark as Read"}
        icon={message.seen ? Icon.Circle : Icon.CheckCircle}
        onAction={async () => {
          await setMessageSeen(folder, message.uid, !message.seen);
          await showToast({ style: Toast.Style.Success, title: message.seen ? "Marked unread" : "Marked read" });
          onUpdate();
        }}
      />
      <Action
        title="Delete"
        icon={Icon.Trash}
        style={Action.Style.Destructive}
        onAction={async () => {
          await deleteMessage(folder, message.uid);
          await showToast({ style: Toast.Style.Success, title: "Message deleted" });
          onUpdate();
        }}
      />
      <Action.CopyToClipboard title="Copy Subject" content={message.subject} />
      <Action
        title="Copy Sender"
        icon={Icon.Person}
        onAction={async () => {
          await Clipboard.copy(message.fromEmail);
          await showToast({ style: Toast.Style.Success, title: "Sender copied" });
        }}
      />
    </ActionPanel>
  );
}

export function InboxFeature() {
  const [folder, setFolder] = useState("INBOX");
  const [filter, setFilter] = useState<MailFilter>("all");
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(0);

  const folders = useMailFolders();
  const messages = useMailMessages(folder, page);

  const filtered = useMemo(
    () => filterMessages(messages.data ?? [], filter, searchText),
    [messages.data, filter, searchText],
  );

  const revalidate = () => {
    void folders.revalidate();
    void messages.revalidate();
  };

  if (folders.error || messages.error) {
    const error = folders.error ?? messages.error;
    if (error) {
      return <BridgeSetupGuide error={error} onRetry={revalidate} />;
    }
  }

  const folderOptions = (folders.data ?? [{ path: "INBOX", name: "INBOX" }]).map((f) => ({
    title: f.name,
    value: f.path,
  }));

  return (
    <List
      isLoading={folders.isLoading || messages.isLoading}
      onSearchTextChange={setSearchText}
      searchBarPlaceholder="Search emails..."
      searchBarAccessory={
        <List.Dropdown tooltip="Folder" value={folder} onChange={setFolder}>
          {folderOptions.map((option) => (
            <List.Dropdown.Item key={option.value} title={option.title} value={option.value} />
          ))}
        </List.Dropdown>
      }
    >
      <List.Section title="Messages" subtitle={`${filtered.length} · ${filter}`}>
        {filtered.map((message) => (
          <List.Item
            key={message.uid}
            title={message.subject}
            subtitle={message.fromName}
            accessories={[
              { date: message.date },
              ...(message.hasAttachment ? [{ icon: Icon.Paperclip }] : []),
              ...(!message.seen ? [{ icon: Icon.Circle, tooltip: "Unread" }] : []),
            ]}
            icon={message.seen ? Icon.Envelope : Icon.Circle}
            actions={<MessageActions message={message} folder={folder} onUpdate={revalidate} />}
          />
        ))}
      </List.Section>
      <List.Item
        title="Load More Emails"
        icon={Icon.ArrowDown}
        actions={
          <ActionPanel>
            <Action title="Load More" onAction={() => setPage((p) => p + 1)} />
            <Action title="Refresh" icon={Icon.ArrowClockwise} onAction={revalidate} />
          </ActionPanel>
        }
      />
      <List.Item
        title={`Filter: ${filter}`}
        icon={Icon.Filter}
        actions={
          <ActionPanel>
            <Action title="All" onAction={() => setFilter("all")} />
            <Action title="Unread" onAction={() => setFilter("unread")} />
            <Action title="Read" onAction={() => setFilter("read")} />
          </ActionPanel>
        }
      />
    </List>
  );
}
