export type BridgeConnectionConfig = {
  imapHost: string;
  imapPort: number;
  smtpHost: string;
  smtpPort: number;
  username: string;
  password: string;
};

export const DEFAULT_BRIDGE_IMAP = {
  host: "127.0.0.1",
  port: 1143,
} as const;

export const DEFAULT_BRIDGE_SMTP = {
  host: "127.0.0.1",
  port: 1025,
} as const;
