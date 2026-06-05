import nodemailer from "nodemailer";
import { normalizeError } from "@proton-raycast/shared/errors";
import { ensureBridgeRunning } from "./imap-client";
import { getBridgeConfig } from "./preferences";

export type SendMailInput = {
  to: string;
  subject: string;
  body: string;
  cc?: string;
  bcc?: string;
};

export async function sendMail(input: SendMailInput): Promise<void> {
  await ensureBridgeRunning();
  const config = getBridgeConfig();

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: false,
    auth: {
      user: config.username,
      pass: config.password,
    },
  });

  try {
    await transporter.sendMail({
      from: config.username,
      to: input.to,
      cc: input.cc,
      bcc: input.bcc,
      subject: input.subject,
      text: input.body,
    });
  } catch (error) {
    throw normalizeError(error);
  }
}
