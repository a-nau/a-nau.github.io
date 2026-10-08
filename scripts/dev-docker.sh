#!/usr/bin/env bash
# Run the Astro dev server in Docker (no local Node.js/pnpm needed).
#
#   scripts/dev-docker.sh          start (or restart) and follow logs; Ctrl+C stops following, server keeps running
#   scripts/dev-docker.sh stop     stop and remove the container
#   scripts/dev-docker.sh logs     follow logs of the running container
#
# The repo is mounted into the container, so edits hot-reload. node_modules
# lives in a named Docker volume so it never mixes with a host install.
# Set PORT to use another port.
set -euo pipefail

NAME=a-nau-site
IMAGE=node:22-bookworm-slim
PORT="${PORT:-4321}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

case "${1:-start}" in
  stop)
    docker rm -f "$NAME" >/dev/null 2>&1 && echo "Stopped $NAME" || echo "$NAME is not running"
    exit 0
    ;;
  logs)
    exec docker logs -f "$NAME"
    ;;
  start) ;;
  *)
    echo "Usage: $0 [start|stop|logs]" >&2
    exit 1
    ;;
esac

docker rm -f "$NAME" >/dev/null 2>&1 || true
# .astro/dev.json is Astro's "dev server already running" lock. It lives in the
# mounted repo, so a previous container can leave it behind; remove it first.
docker run -d --name "$NAME" \
  -p "$PORT:4321" \
  -v "$ROOT":/site \
  -v "$NAME-node-modules":/site/node_modules \
  -w /site \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
  -e CI=true \
  -e npm_config_store_dir=/site/node_modules/.pnpm-store \
  "$IMAGE" \
  sh -c "corepack enable && pnpm install --frozen-lockfile \
    && rm -f .astro/dev.json \
    && pnpm dev --host 0.0.0.0" >/dev/null

echo "Starting $NAME on http://localhost:$PORT (first run installs dependencies, takes a few minutes)"
echo "Stop with: scripts/dev-docker.sh stop"
exec docker logs -f "$NAME"
