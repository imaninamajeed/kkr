#!/usr/bin/env bash
# Check that the KKR dashboard container is running and serving HTTP.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

PORT="${PORT:-26061}"
URL="http://localhost:${PORT}/"

STATE="$(docker compose -f docker/docker-compose.yml --env-file .env ps --format '{{.State}}' kkr-dashboard 2>/dev/null || true)"

if [ -z "$STATE" ]; then
  echo "UNHEALTHY: container is not running (no state reported)"
  exit 1
fi

if [ "$STATE" != "running" ]; then
  echo "UNHEALTHY: container state is '${STATE}'"
  exit 1
fi

HTTP_CODE="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$URL" || echo "000")"

if [ "$HTTP_CODE" = "200" ]; then
  echo "HEALTHY: container is running and ${URL} responded with 200"
  exit 0
else
  echo "UNHEALTHY: container is running but ${URL} responded with HTTP ${HTTP_CODE}"
  exit 1
fi
