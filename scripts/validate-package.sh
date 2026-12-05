#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
component="$repo_root/custom_components/homeos"

required=(
  "$repo_root/hacs.json"
  "$repo_root/brand/icon.png"
  "$repo_root/README.md"
  "$repo_root/LICENSE"
  "$component/manifest.json"
  "$component/__init__.py"
  "$component/config_flow.py"
  "$component/frontend/dist/homeos-panel.js"
  "$component/translations/en.json"
)

for path in "${required[@]}"; do
  if [[ ! -s "$path" ]]; then
    echo "Missing or empty package artifact: $path" >&2
    exit 1
  fi
done

python3 -m json.tool "$repo_root/hacs.json" >/dev/null
python3 -m json.tool "$component/manifest.json" >/dev/null
python3 -m json.tool "$component/translations/en.json" >/dev/null

if rg -n --hidden --glob '!frontend/node_modules/**' --glob '!uv.lock' \
  '(access_token|long_lived_access_token|Bearer [A-Za-z0-9._-]+)' "$component" "$repo_root/frontend/src"; then
  echo "Potential embedded credential found" >&2
  exit 1
fi

echo "HomeOS Phase 0 package structure is valid."
