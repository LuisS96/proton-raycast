export type MailFolder = {
  path: string;
  name: string;
  specialUse?: string;
};

export type MailMessage = {
  uid: number;
  subject: string;
  fromName: string;
  fromEmail: string;
  date: Date;
  seen: boolean;
  hasAttachment: boolean;
};

export type MailMessageDetail = MailMessage & {
  bodyText: string;
  bodyHtml: string;
  to: string[];
};

export type MailFilter = "all" | "unread" | "read";
