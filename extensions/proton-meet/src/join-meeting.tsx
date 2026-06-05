import { Action, ActionPanel, Form, Icon, open, showToast, Toast } from "@raycast/api";
import { useState } from "react";
import { isMeetLink } from "@proton-raycast/shared/deep-links";

export default function Command() {
  const [link, setLink] = useState("");

  return (
    <Form
      actions={
        <ActionPanel>
          <Action
            title="Join Meeting"
            icon={Icon.Video}
            onAction={async () => {
              if (!isMeetLink(link)) {
                await showToast({ style: Toast.Style.Failure, title: "Enter a valid meet.proton.me link" });
                return;
              }
              await open(link);
            }}
          />
        </ActionPanel>
      }
    >
      <Form.TextField id="link" title="Meet Link" placeholder="https://meet.proton.me/..." value={link} onChange={setLink} />
    </Form>
  );
}
