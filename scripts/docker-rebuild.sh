#!/usr/bin/env bash
# Rebuild the KKR dashboard image from scratch and restart the container.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

COMPOSE=(docker compose -f docker/docker-compose.yml --env-file .env)

"${COMPOSE[@]}" down
"${COMPOSE[@]}" build --no-cache
"${COMPOSE[@]}" up -d

echo "KKR dashboard rebuilt and restarted."
