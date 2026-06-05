import type { MailFilter, MailMessage } from "./types";

export function filterMessages(messages: MailMessage[], filter: MailFilter, searchText: string): MailMessage[] {
  let result = messages;

  if (filter === "unread") {
    result = result.filter((m) => !m.seen);
  } else if (filter === "read") {
    result = result.filter((m) => m.seen);
  }

  const query = searchText.trim().toLowerCase();
  if (!query) {
    return result;
  }

  return result.filter((m) => {
    const haystack = `${m.subject} ${m.fromName} ${m.fromEmail}`.toLowerCase();
    return haystack.includes(query);
  });
}

export function formatMailDate(date: Date): string {
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
