# Setup

## Prerequisites

- macOS with Raycast 1.26+
- Node.js 22.14+
- pnpm 9+

## Proton Pass (pass-cli)

1. Install [pass-cli](https://protonpass.github.io/pass-cli/)
2. Run `pass-cli login`
3. Configure path in **Proton Pass** extension preferences if not on default path:
   - `/opt/homebrew/bin/pass-cli`
   - `/usr/local/bin/pass-cli`
   - `~/.local/bin/pass-cli`

Requires Pass Plus or higher.

## Proton Mail (Bridge)

1. Install [Proton Mail Bridge](https://proton.me/mail/bridge)
2. Sign in and keep Bridge running
3. Open **Mailbox details** in Bridge and copy IMAP/SMTP settings
4. Configure **Proton Mail** extension preferences:
   - Email address
   - Bridge-generated password (**not** your account password)
   - IMAP `127.0.0.1:1143`, SMTP `127.0.0.1:1025` (defaults)

Requires paid Proton Mail plan with Bridge.

## Verify Bridge

```bash
pnpm check-bridge
```

## Proton Calendar (Phase 2)

Add ICS subscription URL from Proton Calendar settings to extension preferences.

## Advanced: CalDAV

Unofficial CalDAV bridges exist but are not supported in the default setup path.
