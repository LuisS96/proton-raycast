import { getPreferenceValues } from "@raycast/api";
import {
  generatePassword,
  getTotp,
  listItems,
  listVaults,
  resolvePassCliPath,
  viewItem,
  type PassItemDetail,
  type PassItemSummary,
  type PassVault,
} from "@proton-raycast/shared/pass-cli";
import { normalizeError } from "@proton-raycast/shared/errors";

export type PassPreferences = {
  cliPath: string;
  defaultVault: string;
  clipboardClearSeconds: string;
};

export function getPassPreferences(): PassPreferences {
  return getPreferenceValues<PassPreferences>();
}

export function getCliPath(): string {
  const { cliPath } = getPassPreferences();
  return resolvePassCliPath(cliPath);
}

export async function fetchVaults(): Promise<PassVault[]> {
  try {
    return await listVaults(getCliPath());
  } catch (error) {
    throw normalizeError(error);
  }
}

export async function fetchAllItems(vaultFilter?: string): Promise<PassItemSummary[]> {
  try {
    const vaults = await fetchVaults();
    const filtered = vaultFilter ? vaults.filter((v) => v.name === vaultFilter) : vaults;
    const results = await Promise.all(filtered.map((vault) => listItems(getCliPath(), vault.name)));
    return results.flat();
  } catch (error) {
    throw normalizeError(error);
  }
}

export async function fetchItemDetail(vaultName: string, itemTitle: string): Promise<PassItemDetail> {
  try {
    return await viewItem(getCliPath(), vaultName, itemTitle);
  } catch (error) {
    throw normalizeError(error);
  }
}

export async function fetchTotp(vaultName: string, itemTitle: string): Promise<string> {
  try {
    return await getTotp(getCliPath(), vaultName, itemTitle);
  } catch (error) {
    throw normalizeError(error);
  }
}

export async function createPassword(): Promise<string> {
  try {
    return await generatePassword(getCliPath());
  } catch (error) {
    throw normalizeError(error);
  }
}

export function getClipboardClearMs(): number {
  const seconds = Number(getPassPreferences().clipboardClearSeconds);
  if (Number.isNaN(seconds) || seconds <= 0) {
    return 0;
  }
  return seconds * 1000;
}
