/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** IMAP Host - undefined */
  "imapHost": string,
  /** IMAP Port - undefined */
  "imapPort": string,
  /** SMTP Host - undefined */
  "smtpHost": string,
  /** SMTP Port - undefined */
  "smtpPort": string,
  /** Email Address - Your Proton Mail address */
  "username": string,
  /** Bridge Password - Bridge-generated password (not your Proton account password) */
  "password": string,
  /** Emails Per Page - undefined */
  "emailsPerPage": "25" | "50" | "100" | "200"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `inbox` command */
  export type Inbox = ExtensionPreferences & {}
  /** Preferences accessible in the `compose` command */
  export type Compose = ExtensionPreferences & {}
  /** Preferences accessible in the `unread-count` command */
  export type UnreadCount = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `inbox` command */
  export type Inbox = {}
  /** Arguments passed to the `compose` command */
  export type Compose = {}
  /** Arguments passed to the `unread-count` command */
  export type UnreadCount = {}
}

