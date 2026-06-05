import { getPreferenceValues } from "@raycast/api";
import {
  DEFAULT_BRIDGE_IMAP,
  DEFAULT_BRIDGE_SMTP,
  type BridgeConnectionConfig,
} from "@proton-raycast/shared/bridge";

export type MailPreferences = {
  imapHost: string;
  imapPort: string;
  smtpHost: string;
  smtpPort: string;
  username: string;
  password: string;
  emailsPerPage: string;
};

export function getMailPreferences(): MailPreferences {
  return getPreferenceValues<MailPreferences>();
}

export function getBridgeConfig(): BridgeConnectionConfig {
  const prefs = getMailPreferences();
  return {
    imapHost: prefs.imapHost || DEFAULT_BRIDGE_IMAP.host,
    imapPort: Number(prefs.imapPort) || DEFAULT_BRIDGE_IMAP.port,
    smtpHost: prefs.smtpHost || DEFAULT_BRIDGE_SMTP.host,
    smtpPort: Number(prefs.smtpPort) || DEFAULT_BRIDGE_SMTP.port,
    username: prefs.username,
    password: prefs.password,
  };
}

export function getEmailsPerPage(): number {
  const value = Number(getMailPreferences().emailsPerPage);
  return Number.isNaN(value) ? 50 : value;
}
