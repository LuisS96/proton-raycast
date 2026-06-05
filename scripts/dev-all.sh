#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

usage() {
  echo "Usage: $0 [pass|mail|all]"
  exit 1
}

dev_pass() {
  cd "$ROOT/extensions/proton-pass"
  pnpm dev
}

dev_mail() {
  cd "$ROOT/extensions/proton-mail"
  pnpm dev
}

case "${1:-}" in
  pass) dev_pass ;;
  mail) dev_mail ;;
  all)
    echo "Start each extension in a separate terminal:"
    echo "  $0 pass"
    echo "  $0 mail"
    ;;
  *) usage ;;
esac
