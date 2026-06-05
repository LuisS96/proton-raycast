/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Personal Room Slug - Your personal meeting room slug (from meet.proton.me) */
  "personalRoomSlug"?: string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `join-meeting` command */
  export type JoinMeeting = ExtensionPreferences & {}
  /** Preferences accessible in the `personal-room` command */
  export type PersonalRoom = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `join-meeting` command */
  export type JoinMeeting = {}
  /** Arguments passed to the `personal-room` command */
  export type PersonalRoom = {}
}

