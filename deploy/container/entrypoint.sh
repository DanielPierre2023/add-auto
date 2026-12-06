#!/bin/bash
# Container entrypoint: the first argument picks the process. The commands match the systemd units.
#   dashboard   add-auto-server dash serve
#   runner      add-auto-server runner serve (also serves the worker API)
#   sync        add-auto-server sync [args]             one-shot
#   backup      deploy/backup.sh [PREFIX [KEEP]]  one-shot, default "daily"
#   periodic    add-auto-server periodic          sync every minute and the daily backup, while this copy leads them
#   anything else is passed to the add-auto-server CLI.
set -euo pipefail
cd /app
mkdir -p "${HOME:?}"
cli=(node --no-warnings src/cli.ts)
cmd="${1:-dashboard}"
[ "$#" -gt 0 ] && shift
case "$cmd" in
dashboard) exec "${cli[@]}" dash serve "$@" ;;
runner) exec "${cli[@]}" runner serve "$@" ;;
sync) exec "${cli[@]}" sync "$@" ;;
backup) exec bash deploy/backup.sh "${@:-daily}" ;;
periodic) exec "${cli[@]}" periodic "$@" ;;
*) exec "${cli[@]}" "$cmd" "$@" ;;
esac
