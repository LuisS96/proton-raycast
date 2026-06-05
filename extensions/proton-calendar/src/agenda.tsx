import { Detail, getPreferenceValues } from "@raycast/api";
import { useCachedPromise } from "@raycast/utils";
import { fetchAndParseEvents, filterEventsInRange } from "@proton-raycast/shared/ics";

type Preferences = { icsUrl: string };

export default function Command() {
  const { icsUrl } = getPreferenceValues<Preferences>();

  const { data, isLoading, error } = useCachedPromise(
    async (url: string) => {
      if (!url) {
        return [];
      }
      const events = await fetchAndParseEvents(url);
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(end.getDate() + 2);
      return filterEventsInRange(events, start, end);
    },
    [icsUrl],
  );

  if (!icsUrl) {
    return (
      <Detail
        markdown={`# Proton Calendar — Setup Required

Add your Proton Calendar **ICS subscription URL** in extension preferences.

Phase 2 extension — read-only agenda via ICS feed.`}
      />
    );
  }

  if (error) {
    return <Detail markdown={`# Error\n\n${error.message}`} />;
  }

  const events = data ?? [];
  const lines = events.map((e) => `- **${e.title}** — ${e.start.toLocaleString()}${e.meetLinks.length ? ` · [Meet](${e.meetLinks[0]})` : ""}`);

  return (
    <Detail
      isLoading={isLoading}
      markdown={`# Today's Agenda

${lines.length ? lines.join("\n") : "No upcoming events in the next 2 days."}`}
    />
  );
}
