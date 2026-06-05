# ADR 001: Monorepo Structure

**Status:** active  
**Date:** 2026-06-04

## Context

Multiple Proton Raycast extensions share Bridge health checks, pass-cli execution, ICS parsing, and error handling. A flat or per-extension copy would duplicate logic and confuse contributors and AI agents.

## Decision

Adopt a domain-first monorepo:

- `extensions/` for runnable Raycast packages
- `packages/shared/` for `@proton-raycast/shared` with subpath exports
- TrueWear-style import boundaries and mirrored `AGENTS.md` / `.cursorrules`
- Extension internal layout: thin commands + `features/` modules

## Consequences

- More folders upfront, easier to add Calendar/Meet/Drive without duplication
- Shared package must stay free of `@raycast/api` imports
- Raycast bundler must resolve workspace dependencies at build time
