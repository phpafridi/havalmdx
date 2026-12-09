#!/usr/bin/env bash
# Rebuild and restart the site after uploading new files.
# Run as the Hestia user, from the project folder:  bash deploy/update.sh
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
npm run build
pm2 reload ecosystem.config.cjs --update-env || pm2 start ecosystem.config.cjs
pm2 save
echo "✔ GWM Mardan website updated"
