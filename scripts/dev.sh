#!/usr/bin/env bash
# Start the KKR dashboard in local development mode (no Docker).
# Validates env files, installs dependencies if missing, runs the dev
# server(s) concurrently, and stops everything cleanly on exit.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$PROJECT_ROOT"

HOST="${HOST:-0.0.0.0}"
PORT="${PORT:-26061}"

# --- Validate required environment files ---
if [ ! -f "env/.env.example" ]; then
  echo "Missing env/.env.example — repository appears incomplete." >&2
  exit 1
fi

if [ ! -f ".env" ]; then
  echo "No .env found at repo root; creating one from env/.env.example."
  cp env/.env.example .env
fi

# --- Install missing dependencies ---
if [ ! -d "node_modules" ] || [ ! -x "node_modules/.bin/vite" ]; then
  echo "Dependencies missing or incomplete; running npm install..."
  npm install
fi

# --- Track background service PIDs so we can stop everything cleanly ---
PIDS=()
CLEANED_UP=0

cleanup() {
  if [ "$CLEANED_UP" -eq 1 ]; then
    return
  fi
  CLEANED_UP=1
  echo
  echo "Stopping development services..."
  for pid in "${PIDS[@]}"; do
    if kill -0 "$pid" 2>/dev/null; then
      kill -TERM "$pid" 2>/dev/null || true
    fi
  done
  for pid in "${PIDS[@]}"; do
    for _ in 1 2 3 4 5; do
      kill -0 "$pid" 2>/dev/null || break
      sleep 0.5
    done
    if kill -0 "$pid" 2>/dev/null; then
      kill -KILL "$pid" 2>/dev/null || true
    fi
    wait "$pid" 2>/dev/null || true
  done
}
trap cleanup EXIT INT TERM

# --- Start required services concurrently ---
# The dashboard currently has a single service: the Vite dev server.
# It's launched via its binary directly (not `npm run dev`) so the PID
# we track is the real process, not an npm wrapper that may not forward
# signals to it. Additional dev-only services can be backgrounded the
# same way and appended to PIDS below.
node_modules/.bin/vite --config config/vite.config.mjs --host "$HOST" --port "$PORT" &
PIDS+=("$!")

LOCAL_IP="$(hostname -I 2>/dev/null | awk '{print $1}')"
LOCAL_IP="${LOCAL_IP:-<server-ip>}"

echo "KKR dashboard is starting in development mode."
echo "Local:   http://localhost:${PORT}"
echo "Network: http://${LOCAL_IP}:${PORT}"

wait "${PIDS[@]}"
