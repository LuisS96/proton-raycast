/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** pass-cli Path - Path to the pass-cli binary */
  "cliPath": string,
  /** Default Vault - Optional vault name to filter by default */
  "defaultVault"?: string,
  /** Clear Clipboard After (seconds) - Auto-clear copied passwords after this many seconds (0 to disable) */
  "clipboardClearSeconds": string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `search-items` command */
  export type SearchItems = ExtensionPreferences & {}
  /** Preferences accessible in the `get-totp` command */
  export type GetTotp = ExtensionPreferences & {}
  /** Preferences accessible in the `generate-password` command */
  export type GeneratePassword = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `search-items` command */
  export type SearchItems = {}
  /** Arguments passed to the `get-totp` command */
  export type GetTotp = {}
  /** Arguments passed to the `generate-password` command */
  export type GeneratePassword = {}
}

