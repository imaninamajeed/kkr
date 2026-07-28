#!/usr/bin/env bash
# Restart the KKR dashboard container without rebuilding the image.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

docker compose -f docker/docker-compose.yml --env-file .env restart "$@"
