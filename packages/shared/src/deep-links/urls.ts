const MEET_BASE = "https://meet.proton.me";
const MAIL_BASE = "https://mail.proton.me";
const DRIVE_BASE = "https://drive.proton.me";
const CALENDAR_BASE = "https://calendar.proton.me";

export function buildMeetJoinUrl(roomSlug: string): string {
  const slug = roomSlug.replace(/^\/+/, "");
  return `${MEET_BASE}/${slug}`;
}

export function buildMeetPersonalRoomUrl(roomSlug: string): string {
  return buildMeetJoinUrl(roomSlug);
}

export function buildMailInboxUrl(): string {
  return MAIL_BASE;
}

export function buildDriveUrl(): string {
  return DRIVE_BASE;
}

export function buildCalendarUrl(): string {
  return CALENDAR_BASE;
}

export function extractMeetLinks(text: string): string[] {
  const pattern = /https?:\/\/meet\.proton\.me\/[^\s"'<>]+/gi;
  const matches = text.match(pattern) ?? [];
  return [...new Set(matches.map((url) => url.replace(/[.,;:!?)]+$/, "")))];
}

export function isMeetLink(url: string): boolean {
  return /^https?:\/\/meet\.proton\.me(\/|$)/i.test(url.trim());
}
