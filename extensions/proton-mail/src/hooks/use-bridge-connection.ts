import { useCachedPromise } from "@raycast/utils";
import { fetchMessages, listFolders } from "../lib/imap-client";
import { getEmailsPerPage } from "../lib/preferences";

export function useMailFolders() {
  return useCachedPromise(listFolders, [], { keepPreviousData: true });
}

export function useMailMessages(folder: string, page: number) {
  const limit = getEmailsPerPage();
  const offset = page * limit;

  return useCachedPromise(
    async (selectedFolder: string, selectedOffset: number) => fetchMessages(selectedFolder, limit, selectedOffset),
    [folder, offset],
    { keepPreviousData: true },
  );
}

export function useUnreadCount() {
  return useCachedPromise(async () => {
    const { getUnreadCount } = await import("../lib/imap-client");
    return getUnreadCount();
  }, []);
}
