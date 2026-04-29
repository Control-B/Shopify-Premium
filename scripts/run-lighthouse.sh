#!/usr/bin/env bash
set -euo pipefail

if ! command -v lighthouse >/dev/null 2>&1; then
  echo "Lighthouse CLI is required: npm i -g lighthouse"
  exit 1
fi

if [ $# -lt 1 ]; then
  echo "Usage: ./scripts/run-lighthouse.sh <url>"
  exit 1
fi

URL="$1"
OUT_DIR="./reports/lighthouse"
mkdir -p "$OUT_DIR"

lighthouse "$URL" \
  --preset=desktop \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=html \
  --output-path="$OUT_DIR/report.html"

echo "Report generated at $OUT_DIR/report.html"
