#!/usr/bin/env bash
# Build the Docker image for the KKR dashboard.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

docker compose -f docker/docker-compose.yml --env-file .env build "$@"
