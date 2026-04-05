#!/bin/bash
# Extract structured data from any URL using SnapForge AI Extract API.
# Usage: SNAPFORGE_API_KEY=your_key ./extract.sh

API_KEY="${SNAPFORGE_API_KEY:-YOUR_API_KEY}"
API_URL="https://api.snapforge.techyowls.io/v1/extract"

echo "=== Markdown Mode ==="
curl -s "$API_URL" \
  -H "Authorization: Bearer $API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com", "mode": "markdown"}'

echo -e "\n\n=== Schema Mode ==="
curl -s "$API_URL" \
  -H "Authorization: Bearer $API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://news.ycombinator.com",
    "mode": "schema",
    "schema": {
      "type": "object",
      "properties": {
        "top_stories": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "title": {"type": "string"},
              "points": {"type": "number"}
            }
          }
        }
      }
    }
  }'

echo -e "\n\n=== Prompt Mode ==="
curl -s "$API_URL" \
  -H "Authorization: Bearer $API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com", "mode": "prompt", "prompt": "What is this website about?"}'

echo ""
