#!/bin/bash
# Logs then runs a command from the site folder. Usage: bash "not upload/_tools/run.sh" "description" <<'CMD' ... CMD
SITE="/c/Users/Admin/Desktop/xenia holdings"
desc="$1"; cmd="$(cat)"
{ printf '\n[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$desc"; printf '%s\n' "$cmd" | sed 's/^/    /'; } >> "$SITE/not upload/command-log.txt"
cd "$SITE" && bash -c "$cmd"
