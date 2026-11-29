#!/usr/bin/env bash
set -euo pipefail

base_url="http://127.0.0.1:4173"
npm run start -- --hostname 127.0.0.1 --port 4173 &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT

overview=$(curl --silent --show-error --fail --retry 5 --retry-connrefused "$base_url/")
[[ "$overview" == *"Cycle overview"* && "$overview" == *"Fictional data"* ]]

reviewed=$(curl --silent --show-error --fail "$base_url/weeks/3")
[[ "$reviewed" == *"Daily ratings"* && "$reviewed" == *"No check-in"* ]]

planned=$(curl --silent --show-error --fail "$base_url/weeks/4")
[[ "$planned" == *"Planned goals"* && "$planned" != *"Daily ratings"* ]]

for invalid in 13 03 3x; do
  status=$(curl --silent --show-error --output /dev/null --write-out '%{http_code}' "$base_url/weeks/$invalid")
  [[ "$status" == "404" ]]
done

echo "Overview, reviewed and planned weeks, and invalid week routes passed."

if [[ -n "${STUDIO_SNAPSHOT_DIR:-}" ]]; then
  mkdir -p "$STUDIO_SNAPSHOT_DIR"
  chrome_flags=(--headless --no-sandbox --disable-dev-shm-usage --hide-scrollbars --force-device-scale-factor=1)
  google-chrome "${chrome_flags[@]}" --window-size=1440,1000 \
    --screenshot="$STUDIO_SNAPSHOT_DIR/overview-desktop.png" "$base_url/"
  google-chrome "${chrome_flags[@]}" --window-size=390,1000 \
    --screenshot="$STUDIO_SNAPSHOT_DIR/week-mobile.png" "$base_url/weeks/3"
fi
