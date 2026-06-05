export type PassVault = {
  id: string;
  name: string;
  shareId?: string;
};

export type PassItemSummary = {
  id: string;
  title: string;
  type: string;
  vaultId: string;
  vaultName: string;
  urls?: string[];
  email?: string;
  username?: string;
};

export type PassItemDetail = PassItemSummary & {
  password?: string;
  note?: string;
  totpUri?: string;
  customFields?: Record<string, string>;
};

export type PassCliExecOptions = {
  binary: string;
  args: string[];
  maxBuffer?: number;
};

export const DEFAULT_PASS_CLI_PATHS = [
  "/usr/local/bin/pass-cli",
  "/opt/homebrew/bin/pass-cli",
  `${process.env.HOME ?? ""}/.local/bin/pass-cli`,
] as const;

export const DEFAULT_MAX_BUFFER = 50 * 1024 * 1024;
