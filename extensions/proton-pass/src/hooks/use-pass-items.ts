import { useCachedPromise } from "@raycast/utils";
import type { PassItemSummary } from "@proton-raycast/shared/pass-cli";
import { fetchAllItems, getPassPreferences } from "../lib/pass-client";

const CACHE_KEY = "pass-items";

export function usePassItems() {
  const { defaultVault } = getPassPreferences();

  return useCachedPromise(
    async () => fetchAllItems(defaultVault || undefined),
    [],
    {
      keepPreviousData: true,
      initialData: [],
    },
  );
}

export function filterItems(items: PassItemSummary[], searchText: string): PassItemSummary[] {
  const query = searchText.trim().toLowerCase();
  if (!query) {
    return items;
  }

  return items.filter((item) => {
    const haystack = [item.title, item.vaultName, item.username, item.email, ...(item.urls ?? [])]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

export { CACHE_KEY };
