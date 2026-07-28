# Docker Usage

The dashboard runs in a container via `docker/Dockerfile` and `docker/docker-compose.yml`. The build context is the repository root, so the compose file references the Dockerfile as `docker/Dockerfile` and the image gets access to `package.json`, `src/`, and `config/`.

## Quick start (recommended)

Use the wrapper scripts in [`scripts/`](../scripts/) — they `cd` to the repo root and always point `docker compose` at `docker/docker-compose.yml` and the root `.env` file, so they work from any directory:

```bash
scripts/docker-build.sh      # build the image
scripts/docker-up.sh         # start the container (detached)
scripts/docker-status.sh     # show container status
scripts/docker-health.sh     # verify the container is running and HTTP-reachable
scripts/docker-logs.sh       # follow logs (or pass args, e.g. --tail=20)
scripts/docker-restart.sh    # restart without rebuilding
scripts/docker-rebuild.sh    # rebuild from scratch (--no-cache) and restart
scripts/docker-down.sh       # stop and remove the container
```

## Manual `docker compose` usage

If you invoke `docker compose` directly instead of the scripts, run it from the repository root and point it at the compose file and env file explicitly:

```bash
docker compose -f docker/docker-compose.yml --env-file .env up -d
```

## Configuration

- **Port**: the app is exposed on host port `26061` (`ports: ["26061:26061"]` in `docker/docker-compose.yml`).
- **Environment variables**: `VITE_GOOGLE_MAPS_API_KEY` is read from the root `.env` file (copy `env/.env.example` to `.env` at the repo root first) and passed into the container. Changing it requires restarting the container — see the root [README.md](../README.md#environment-variables) for details.
- **Restart policy**: `restart: unless-stopped`, so the container survives host reboots and Docker daemon restarts unless explicitly stopped.
- **Network access**: the app binds to `0.0.0.0` inside the container, so once running it's reachable from other devices at `http://<server-ip>:26061`.
