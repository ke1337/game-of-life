#!/bin/bash

# Game of Life Runner Script

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

usage() {
  echo "Usage: ./run.sh [option]"
  echo ""
  echo "Options:"
  echo "  ts        Run the TypeScript version"
  echo "  html      Open the HTML version in browser"
  echo "  serve     Serve the HTML version on localhost:8000"
  echo "  help      Show this help message"
  echo ""
  echo "If no option is provided, defaults to 'html'"
}

case "${1:-html}" in
  ts)
    echo "Running TypeScript version..."
    bun run game-of-life.ts
    ;;
  html)
    echo "Opening HTML version in browser..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
      open game-of-life.html
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
      xdg-open game-of-life.html
    elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "win32" ]]; then
      start game-of-life.html
    else
      echo "Could not detect OS. Please open game-of-life.html manually."
    fi
    ;;
  serve)
    echo "Serving HTML version on http://localhost:8000..."
    echo "Press Ctrl+C to stop"
    python3 -m http.server 8000
    ;;
  help|--help|-h)
    usage
    ;;
  *)
    echo "Unknown option: $1"
    usage
    exit 1
    ;;
esac