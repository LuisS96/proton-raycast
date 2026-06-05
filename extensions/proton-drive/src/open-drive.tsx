import { open } from "@raycast/api";
import { buildDriveUrl } from "@proton-raycast/shared/deep-links";

export default async function Command() {
  await open(buildDriveUrl());
}
