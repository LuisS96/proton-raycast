import { Action, ActionPanel, Form, Icon, popToRoot, showToast, Toast } from "@raycast/api";
import { useState } from "react";
import { sendMail } from "../../lib/smtp-client";
import { BridgeSetupGuide } from "../inbox/components/bridge-setup-guide/BridgeSetupGuide";

export function ComposeFeature() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [cc, setCc] = useState("");
  const [error, setError] = useState<Error | null>(null);
  const [isSending, setIsSending] = useState(false);

  if (error) {
    return <BridgeSetupGuide error={error} onRetry={() => setError(null)} />;
  }

  return (
    <Form
      isLoading={isSending}
      actions={
        <ActionPanel>
          <Action
            title="Send Email"
            icon={Icon.Airplane}
            onAction={async () => {
              if (!to.trim()) {
                await showToast({ style: Toast.Style.Failure, title: "Recipient required" });
                return;
              }
              setIsSending(true);
              try {
                await sendMail({ to, subject, body, cc: cc || undefined });
                await showToast({ style: Toast.Style.Success, title: "Email sent" });
                await popToRoot();
              } catch (err) {
                setError(err instanceof Error ? err : new Error("Failed to send email"));
              } finally {
                setIsSending(false);
              }
            }}
          />
        </ActionPanel>
      }
    >
      <Form.TextField id="to" title="To" value={to} onChange={setTo} />
      <Form.TextField id="cc" title="CC" value={cc} onChange={setCc} />
      <Form.TextField id="subject" title="Subject" value={subject} onChange={setSubject} />
      <Form.TextArea id="body" title="Body" value={body} onChange={setBody} />
    </Form>
  );
}
