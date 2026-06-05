# Proton Raycast Suite

Unofficial Raycast extensions for [Proton](https://proton.me/) services: Mail, Pass, Calendar, Meet, and Drive.

> **Disclaimer:** This is a community project and is not affiliated with, endorsed by, or sponsored by Proton AG.

## Extensions

| Extension | Status | Backend |
|-----------|--------|---------|
| [proton-pass](extensions/proton-pass/) | Phase 1 | [pass-cli](https://protonpass.github.io/pass-cli/) |
| [proton-mail](extensions/proton-mail/) | Phase 1 | [Proton Mail Bridge](https://proton.me/mail/bridge) (IMAP/SMTP) |
| [proton-calendar](extensions/proton-calendar/) | Phase 2 stub | ICS subscription URL |
| [proton-meet](extensions/proton-meet/) | Phase 3 stub | Deep links |
| [proton-drive](extensions/proton-drive/) | Phase 4 stub | Drive SDK (when GA) |

## Prerequisites

- macOS with [Raycast](https://raycast.com/) 1.26+
- Node.js 22.14+
- pnpm 9+
- **Proton Pass:** Pass Plus+ plan, `pass-cli` installed and logged in
- **Proton Mail:** Paid Proton Mail plan, Proton Mail Bridge installed and running

See [docs/development/setup.md](docs/development/setup.md) for detailed setup.

## Quick Start

```bash
git clone https://github.com/LuisS96/proton-raycast.git
cd proton-raycast
pnpm install
```

### Proton Pass

```bash
cd extensions/proton-pass
pnpm install
pnpm dev
```

### Proton Mail

```bash
cd extensions/proton-mail
pnpm install
pnpm dev
```

Import each extension in Raycast via **Manage Extensions → Import Extension** if needed.

## Repository Layout

```
proton-raycast/
├── extensions/       # Raycast extensions
├── packages/shared/  # @proton-raycast/shared
├── docs/             # Architecture and contributor docs
├── scripts/          # Dev tooling
└── tests/            # Shared tests and fixtures
```

See [docs/development/repo-structure.md](docs/development/repo-structure.md) for ownership boundaries.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

Secrets stay on your device (Bridge password in Raycast preferences, pass-cli session). See [SECURITY.md](SECURITY.md).

## License

MIT — see [LICENSE](LICENSE).
