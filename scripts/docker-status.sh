#!/usr/bin/env bash
# Show the status of the KKR dashboard container.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

docker compose -f docker/docker-compose.yml --env-file .env ps "$@"
