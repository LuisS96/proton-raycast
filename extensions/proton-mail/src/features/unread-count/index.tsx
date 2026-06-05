import { MenuBarExtra, openExtensionPreferences } from "@raycast/api";
import { useUnreadCount } from "../../hooks/use-bridge-connection";

export function UnreadCountFeature() {
  const { data, isLoading, error } = useUnreadCount();

  if (error) {
    return (
      <MenuBarExtra icon="extension-icon.png" tooltip="Proton Mail — Bridge unavailable">
        <MenuBarExtra.Item title="Bridge unavailable — check preferences" onAction={openExtensionPreferences} />
      </MenuBarExtra>
    );
  }

  const count = data ?? 0;

  return (
    <MenuBarExtra icon="extension-icon.png" isLoading={isLoading} tooltip={`Proton Mail — ${count} unread`}>
      <MenuBarExtra.Item title={`${count} unread`} />
      <MenuBarExtra.Item title="Open Preferences" onAction={openExtensionPreferences} />
    </MenuBarExtra>
  );
}
