import { describe, expect, it } from "vitest";
import { extractMeetLinks, isMeetLink, buildMeetJoinUrl } from "../../packages/shared/src/deep-links/urls";
import { parseIcsEvents } from "../../packages/shared/src/ics/parser";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseVaultList } from "../../packages/shared/src/pass-cli/client";

describe("deep-links", () => {
  it("builds meet join url", () => {
    expect(buildMeetJoinUrl("my-room")).toBe("https://meet.proton.me/my-room");
  });

  it("extracts meet links from text", () => {
    const text = "Join https://meet.proton.me/abc-123 for the call.";
    expect(extractMeetLinks(text)).toEqual(["https://meet.proton.me/abc-123"]);
  });

  it("validates meet links", () => {
    expect(isMeetLink("https://meet.proton.me/room")).toBe(true);
    expect(isMeetLink("https://example.com")).toBe(false);
  });
});

describe("ics parser", () => {
  it("parses sample ics and extracts meet links", () => {
    const content = readFileSync(join(__dirname, "../fixtures/sample.ics"), "utf-8");
    const events = parseIcsEvents(content);
    expect(events).toHaveLength(2);
    expect(events[0].title).toBe("Team Standup");
    expect(events[0].meetLinks).toContain("https://meet.proton.me/abc-room-123");
  });
});

describe("pass-cli parsers", () => {
  it("parses vault list json array", () => {
    const content = readFileSync(join(__dirname, "../fixtures/vault-list.json"), "utf-8");
    const vaults = parseVaultList(content);
    expect(vaults).toHaveLength(2);
    expect(vaults[0].name).toBe("Personal");
  });
});
