#!/usr/bin/env bash
# Tail logs for the KKR dashboard container.
# Usage: scripts/docker-logs.sh [extra docker compose logs args]
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

COMPOSE=(docker compose -f docker/docker-compose.yml --env-file .env)

if [ "$#" -eq 0 ]; then
  "${COMPOSE[@]}" logs -f --tail=100
else
  "${COMPOSE[@]}" logs "$@"
fi
