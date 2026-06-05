import ical from "node-ical";
import { extractMeetLinks } from "../deep-links/urls";

export type CalendarEvent = {
  uid: string;
  title: string;
  start: Date;
  end: Date;
  location?: string;
  description?: string;
  url?: string;
  meetLinks: string[];
};

export async function fetchIcsContent(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ICS feed: ${response.status} ${response.statusText}`);
  }
  return response.text();
}

export function parseIcsEvents(icsContent: string): CalendarEvent[] {
  const parsed = ical.parseICS(icsContent);
  const events: CalendarEvent[] = [];

  for (const value of Object.values(parsed)) {
    if (!value || typeof value !== "object" || value.type !== "VEVENT") {
      continue;
    }

    const event = value as {
      uid?: string;
      summary?: string;
      start?: Date;
      end?: Date;
      location?: string;
      description?: string;
      url?: string;
    };

    if (!event.start) {
      continue;
    }

    const description = event.description ?? "";
    const location = event.location ?? "";
    const url = event.url ?? "";
    const combined = `${description} ${location} ${url}`;
    const meetLinks = extractMeetLinks(combined);

    events.push({
      uid: event.uid ?? `${event.summary ?? "event"}-${event.start.toISOString()}`,
      title: event.summary ?? "(No title)",
      start: event.start,
      end: event.end ?? event.start,
      location: event.location,
      description: event.description,
      url: event.url,
      meetLinks,
    });
  }

  return events.sort((a, b) => a.start.getTime() - b.start.getTime());
}

export async function fetchAndParseEvents(url: string): Promise<CalendarEvent[]> {
  const content = await fetchIcsContent(url);
  return parseIcsEvents(content);
}

export function filterEventsInRange(events: CalendarEvent[], start: Date, end: Date): CalendarEvent[] {
  return events.filter((event) => event.start >= start && event.start <= end);
}

export function getUpcomingEvents(events: CalendarEvent[], limit = 10): CalendarEvent[] {
  const now = new Date();
  return events.filter((event) => event.end >= now).slice(0, limit);
}
