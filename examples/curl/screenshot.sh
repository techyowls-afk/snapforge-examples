#!/bin/bash
# Take a screenshot of any URL using SnapForge API.
# Usage: SNAPFORGE_API_KEY=your_key ./screenshot.sh

API_KEY="${SNAPFORGE_API_KEY:-YOUR_API_KEY}"

curl -s "https://api.snapforge.techyowls.io/v1/screenshot?url=https://example.com&format=png&width=1280&height=720&block_ads=true" \
  -H "Authorization: Bearer $API_KEY" \
  --output screenshot.png

echo "Saved screenshot.png"
