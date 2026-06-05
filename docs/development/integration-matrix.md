# Integration Matrix

| Extension | Backend | Requires | Status |
|-----------|---------|----------|--------|
| proton-mail | Bridge IMAP/SMTP | Paid Mail + Bridge running | Phase 1 |
| proton-pass | pass-cli JSON | Pass Plus+, CLI logged in | Phase 1 |
| proton-calendar | ICS URL | Calendar ICS subscription | Phase 2 |
| proton-meet | Deep links | Optional Meet plan | Phase 3 |
| proton-drive | Drive SDK | SDK auth GA | Phase 4 stub |

## Limitations

- **Mail:** Bridge must be running; one account per preferences profile.
- **Pass:** No public REST API; CLI only.
- **Calendar:** No official CalDAV in Bridge; ICS read-only by default.
- **Meet:** No room creation API.
- **Drive:** SDK preview without standalone auth.
