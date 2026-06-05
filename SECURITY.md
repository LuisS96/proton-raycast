# Security Policy

## Scope

This project integrates with Proton services via local tools (Proton Mail Bridge, pass-cli). No credentials are stored in this repository.

## Secrets Handling

- **Never commit** Bridge passwords, pass-cli tokens, `.env` files with secrets, or exported vault data.
- Bridge credentials are stored in Raycast extension preferences on your Mac.
- pass-cli authentication is managed by the CLI on your device.
- Extension code must not log stdout/stderr from pass-cli when it may contain secrets.

## Reporting Vulnerabilities

If you discover a security issue in this project, please open a private security advisory on GitHub or contact the repository owner directly. Do not open public issues for undisclosed vulnerabilities.

## Dependencies

Keep dependencies updated. Run `pnpm audit` periodically. Raycast extensions bundle dependencies at build time.
