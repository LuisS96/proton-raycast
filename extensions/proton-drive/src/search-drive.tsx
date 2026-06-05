import { Detail } from "@raycast/api";

export default function Command() {
  return (
    <Detail
      markdown={`# Proton Drive — Coming Soon

The [Proton Drive SDK](https://github.com/ProtonDriveApps/sdk) is in preview. Standalone authentication for third-party apps is not yet available.

This extension will gain file search and browse when Proton ships SDK auth GA.

For now, use **Open Proton Drive** to open the web app.`}
    />
  );
}
