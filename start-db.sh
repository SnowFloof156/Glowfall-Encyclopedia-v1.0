#!/usr/bin/env bash
set -euo pipefail

# Run this script from any directory; Docker Compose uses this project's file.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker was not found. Install/start Docker Desktop, then try again."
  exit 1
fi

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env with default local development credentials."
  echo "Edit .env and change the passwords before exposing this database."
fi

docker compose up -d db
echo
echo "MySQL container started. Database: ${MYSQL_DATABASE:-glowfall_encyclopedia}"
echo "Connect on localhost:${MYSQL_PORT:-3308}."
