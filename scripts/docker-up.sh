#!/usr/bin/env bash
# Start the KKR dashboard container in the background.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

PORT="${PORT:-26061}"

docker compose -f docker/docker-compose.yml --env-file .env up -d "$@"

echo "KKR dashboard is starting."
echo "Local:   http://localhost:${PORT}"
echo "Network: http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo '<server-ip>'):${PORT}"
