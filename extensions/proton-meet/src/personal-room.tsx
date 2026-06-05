import { getPreferenceValues, open, showToast, Toast } from "@raycast/api";
import { buildMeetPersonalRoomUrl } from "@proton-raycast/shared/deep-links";

type Preferences = { personalRoomSlug: string };

export default async function Command() {
  const { personalRoomSlug } = getPreferenceValues<Preferences>();
  if (!personalRoomSlug) {
    await showToast({ style: Toast.Style.Failure, title: "Set personal room slug in preferences" });
    return;
  }
  await open(buildMeetPersonalRoomUrl(personalRoomSlug));
}
