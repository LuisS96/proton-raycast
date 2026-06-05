import { Action, ActionPanel, Clipboard, Detail, Icon, showToast, Toast } from "@raycast/api";
import { setMessageSeen } from "../../../../lib/imap-client";
import type { MailMessageDetail } from "../../types";

type EmailDetailProps = {
  detail: MailMessageDetail;
  folder: string;
  onUpdate: () => void;
};

export function EmailDetail({ detail, folder, onUpdate }: EmailDetailProps) {
  const body = detail.bodyText || detail.bodyHtml.replace(/<[^>]+>/g, " ") || "(Empty message)";

  return (
    <Detail
      markdown={`# ${detail.subject}

**From:** ${detail.fromName} <${detail.fromEmail}>  
**Date:** ${detail.date.toLocaleString()}

---

${body}`}
      actions={
        <ActionPanel>
          <Action
            title={detail.seen ? "Mark as Unread" : "Mark as Read"}
            icon={detail.seen ? Icon.Circle : Icon.CheckCircle}
            onAction={async () => {
              await setMessageSeen(folder, detail.uid, !detail.seen);
              await showToast({ style: Toast.Style.Success, title: "Updated read status" });
              onUpdate();
            }}
          />
          <Action.CopyToClipboard title="Copy Subject" content={detail.subject} />
          <Action.CopyToClipboard title="Copy Body" content={body} />
          <Action
            title="Copy Sender Email"
            icon={Icon.Person}
            onAction={async () => {
              await Clipboard.copy(detail.fromEmail);
              await showToast({ style: Toast.Style.Success, title: "Sender copied" });
            }}
          />
        </ActionPanel>
      }
    />
  );
}
