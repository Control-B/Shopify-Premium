#!/usr/bin/env bash
set -euo pipefail

if ! command -v shopify >/dev/null 2>&1; then
  echo "Shopify CLI is required. Install it first."
  exit 1
fi

echo "Running Shopify Theme Check..."
shopify theme check
