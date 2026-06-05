import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { CliExecutionError, CliNotFoundError, ParseError } from "../errors/proton-error";
import {
  DEFAULT_MAX_BUFFER,
  DEFAULT_PASS_CLI_PATHS,
  type PassCliExecOptions,
  type PassItemDetail,
  type PassItemSummary,
  type PassVault,
} from "./types";

const execFileAsync = promisify(execFile);

export async function execPassCli(options: PassCliExecOptions): Promise<string> {
  const { binary, args, maxBuffer = DEFAULT_MAX_BUFFER } = options;

  try {
    const { stdout, stderr } = await execFileAsync(binary, args, { maxBuffer });
    if (stderr && stderr.trim().length > 0 && !stdout) {
      throw new CliExecutionError(stderr.trim());
    }
    return stdout;
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      throw new CliNotFoundError(binary);
    }
    if (error instanceof CliExecutionError) {
      throw error;
    }
    const message = error instanceof Error ? error.message : "pass-cli execution failed";
    throw new CliExecutionError(message, error);
  }
}

function parseJson<T>(stdout: string, context: string): T {
  try {
    return JSON.parse(stdout) as T;
  } catch (error) {
    throw new ParseError(context, error);
  }
}

type VaultListResponse = { vaults?: PassVault[] } | PassVault[];

export function parseVaultList(stdout: string): PassVault[] {
  const parsed = parseJson<VaultListResponse>(stdout, "vault list");
  if (Array.isArray(parsed)) {
    return parsed;
  }
  return parsed.vaults ?? [];
}

type ItemListResponse = { items?: PassItemSummary[] } | PassItemSummary[];

export function parseItemList(stdout: string, vaultName: string): PassItemSummary[] {
  const parsed = parseJson<ItemListResponse>(stdout, "item list");
  const items = Array.isArray(parsed) ? parsed : (parsed.items ?? []);
  return items.map((item) => ({
    ...item,
    vaultName: item.vaultName ?? vaultName,
  }));
}

export function parseItemDetail(stdout: string): PassItemDetail {
  return parseJson<PassItemDetail>(stdout, "item detail");
}

export async function listVaults(binary: string): Promise<PassVault[]> {
  const stdout = await execPassCli({ binary, args: ["vault", "list", "--output=json"] });
  return parseVaultList(stdout);
}

export async function listItems(binary: string, vaultName: string): Promise<PassItemSummary[]> {
  const stdout = await execPassCli({ binary, args: ["item", "list", vaultName, "--output=json"] });
  return parseItemList(stdout, vaultName);
}

export async function viewItem(binary: string, vaultName: string, itemTitle: string): Promise<PassItemDetail> {
  const stdout = await execPassCli({
    binary,
    args: ["item", "view", vaultName, itemTitle, "--output=json"],
  });
  return parseItemDetail(stdout);
}

export async function getTotp(binary: string, vaultName: string, itemTitle: string): Promise<string> {
  const stdout = await execPassCli({
    binary,
    args: ["item", "totp", vaultName, itemTitle, "--output=json"],
  });
  const parsed = parseJson<{ code?: string; totp?: string } | string>(stdout, "totp");
  if (typeof parsed === "string") {
    return parsed.trim();
  }
  return (parsed.code ?? parsed.totp ?? "").trim();
}

export async function generatePassword(binary: string): Promise<string> {
  const stdout = await execPassCli({ binary, args: ["generate", "password"] });
  return stdout.trim();
}

export function resolvePassCliPath(configuredPath?: string): string {
  if (configuredPath && configuredPath.trim().length > 0) {
    return configuredPath.trim();
  }
  return DEFAULT_PASS_CLI_PATHS[0];
}
