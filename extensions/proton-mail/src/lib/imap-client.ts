import { ImapFlow } from "imapflow";
import { simpleParser, type AddressObject } from "mailparser";
import { isBridgeRunning } from "@proton-raycast/shared/bridge";
import { BridgeNotRunningError, normalizeError } from "@proton-raycast/shared/errors";
import { getBridgeConfig } from "./preferences";
import type { MailFolder, MailMessage, MailMessageDetail } from "../features/inbox/types";

function getMailboxExists(mailbox: false | { exists?: number } | undefined): number {
  if (mailbox === false || mailbox === undefined) {
    return 0;
  }
  return mailbox.exists ?? 0;
}

function getFirstAddress(field: AddressObject | AddressObject[] | undefined) {
  if (!field) {
    return undefined;
  }
  if (Array.isArray(field)) {
    return field[0]?.value?.[0];
  }
  return field.value?.[0];
}

function getAddressList(field: AddressObject | AddressObject[] | undefined): string[] {
  if (!field) {
    return [];
  }
  if (Array.isArray(field)) {
    return field.flatMap((entry) => entry.value?.map((v) => v.address ?? "").filter(Boolean) ?? []);
  }
  return field.value?.map((v) => v.address ?? "").filter(Boolean) ?? [];
}

function createClient(): ImapFlow {
  const config = getBridgeConfig();
  return new ImapFlow({
    host: config.imapHost,
    port: config.imapPort,
    secure: false,
    auth: {
      user: config.username,
      pass: config.password,
    },
    logger: false,
  });
}

export async function ensureBridgeRunning(): Promise<void> {
  const config = getBridgeConfig();
  const running = await isBridgeRunning({ host: config.imapHost, port: config.imapPort });
  if (!running) {
    throw new BridgeNotRunningError(config.imapHost, config.imapPort);
  }
}

export async function listFolders(): Promise<MailFolder[]> {
  await ensureBridgeRunning();
  const client = createClient();

  try {
    await client.connect();
    const mailboxes = await client.list();
    return mailboxes
      .filter((box) => !box.flags?.has("\\Noselect"))
      .map((box) => ({
        path: box.path,
        name: box.name,
        specialUse: box.specialUse,
      }));
  } catch (error) {
    throw normalizeError(error);
  } finally {
    await client.logout().catch(() => undefined);
  }
}

export async function fetchMessages(folder: string, limit: number, offset = 0): Promise<MailMessage[]> {
  await ensureBridgeRunning();
  const client = createClient();

  try {
    await client.connect();
    const lock = await client.getMailboxLock(folder);
    try {
      const exists = getMailboxExists(client.mailbox);
      if (exists === 0) {
        return [];
      }

      const start = Math.max(1, exists - offset - limit + 1);
      const end = Math.max(1, exists - offset);
      const range = `${start}:${end}`;

      const messages: MailMessage[] = [];
      for await (const msg of client.fetch(range, { envelope: true, flags: true, uid: true, bodyStructure: true })) {
        const from = msg.envelope?.from?.[0];
        messages.push({
          uid: msg.uid,
          subject: msg.envelope?.subject ?? "(No subject)",
          fromName: from?.name ?? from?.address ?? "Unknown",
          fromEmail: from?.address ?? "",
          date: msg.envelope?.date ?? new Date(),
          seen: msg.flags?.has("\\Seen") ?? false,
          hasAttachment: hasAttachment(msg.bodyStructure),
        });
      }

      return messages.reverse();
    } finally {
      lock.release();
    }
  } catch (error) {
    throw normalizeError(error);
  } finally {
    await client.logout().catch(() => undefined);
  }
}

function hasAttachment(bodyStructure: unknown): boolean {
  if (!bodyStructure || typeof bodyStructure !== "object") {
    return false;
  }
  const node = bodyStructure as { disposition?: string; childNodes?: unknown[] };
  if (node.disposition === "attachment") {
    return true;
  }
  return (node.childNodes ?? []).some((child) => hasAttachment(child));
}

export async function fetchMessageDetail(folder: string, uid: number): Promise<MailMessageDetail> {
  await ensureBridgeRunning();
  const client = createClient();

  try {
    await client.connect();
    const lock = await client.getMailboxLock(folder);
    try {
      const downloaded = await client.download(uid.toString(), "1:*", { uid: true });
      if (!downloaded?.content) {
        throw new Error("Message not found");
      }

      const chunks: Buffer[] = [];
      for await (const chunk of downloaded.content) {
        chunks.push(Buffer.from(chunk));
      }
      const raw = Buffer.concat(chunks).toString("utf-8");
      const parsed = await simpleParser(raw);
      const from = getFirstAddress(parsed.from);

      return {
        uid,
        subject: parsed.subject ?? "(No subject)",
        fromName: from?.name ?? from?.address ?? "Unknown",
        fromEmail: from?.address ?? "",
        date: parsed.date ?? new Date(),
        seen: true,
        hasAttachment: (parsed.attachments?.length ?? 0) > 0,
        bodyText: parsed.text ?? "",
        bodyHtml: typeof parsed.html === "string" ? parsed.html : "",
        to: getAddressList(parsed.to),
      };
    } finally {
      lock.release();
    }
  } catch (error) {
    throw normalizeError(error);
  } finally {
    await client.logout().catch(() => undefined);
  }
}

export async function setMessageSeen(folder: string, uid: number, seen: boolean): Promise<void> {
  await ensureBridgeRunning();
  const client = createClient();

  try {
    await client.connect();
    const lock = await client.getMailboxLock(folder);
    try {
      if (seen) {
        await client.messageFlagsAdd({ uid }, ["\\Seen"], { uid: true });
      } else {
        await client.messageFlagsRemove({ uid }, ["\\Seen"], { uid: true });
      }
    } finally {
      lock.release();
    }
  } catch (error) {
    throw normalizeError(error);
  } finally {
    await client.logout().catch(() => undefined);
  }
}

export async function deleteMessage(folder: string, uid: number): Promise<void> {
  await ensureBridgeRunning();
  const client = createClient();

  try {
    await client.connect();
    const lock = await client.getMailboxLock(folder);
    try {
      await client.messageDelete({ uid }, { uid: true });
    } finally {
      lock.release();
    }
  } catch (error) {
    throw normalizeError(error);
  } finally {
    await client.logout().catch(() => undefined);
  }
}

export async function getUnreadCount(folder = "INBOX"): Promise<number> {
  await ensureBridgeRunning();
  const client = createClient();

  try {
    await client.connect();
    const lock = await client.getMailboxLock(folder);
    try {
      const unseenUids = await client.search({ seen: false }, { uid: true });
      return Array.isArray(unseenUids) ? unseenUids.length : 0;
    } finally {
      lock.release();
    }
  } catch (error) {
    throw normalizeError(error);
  } finally {
    await client.logout().catch(() => undefined);
  }
}
