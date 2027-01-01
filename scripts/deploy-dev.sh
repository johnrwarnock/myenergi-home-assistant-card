#!/bin/bash
# Build the dev card and copy it to HA's /config/www/myenergi-dev/.
# Needs SSH access to HA: ssh_host in scripts/local.json is an ~/.ssh/config alias.
# Then points the dashboard resource at it with a new ?v= (HA caches /local for 31 days),
# so a refresh picks up each deploy.
set -euo pipefail
cd "$(dirname "$0")/.."
HOST="${HA_SSH_HOST:-$(python3 -c 'import json;print(json.load(open("scripts/local.json"))["ssh_host"])')}"

npm run --silent typecheck
npm run --silent build:dev

# Copy over plain SSH (the add-on runs with SFTP off, which modern scp needs).
DEST=/config/www/myenergi-dev
ssh "$HOST" "mkdir -p $DEST"
for f in myenergi-flow-card-dev.js; do
  ssh "$HOST" "cat > $DEST/$f.tmp && mv $DEST/$f.tmp $DEST/$f" < "dist-dev/$f"
done
ssh "$HOST" "rm -f $DEST/loader.js"
./scripts/bump-resource.py
echo "Deployed dev card at $(date '+%H:%M:%S'). Refresh the dashboard to see it."
