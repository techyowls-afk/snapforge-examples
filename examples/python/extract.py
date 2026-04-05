"""Extract structured data from any URL using SnapForge AI Extract API."""
import os
import json
import requests

API_KEY = os.environ.get("SNAPFORGE_API_KEY", "YOUR_API_KEY")
API_URL = "https://api.snapforge.techyowls.io/v1/extract"

# Mode 1: Extract as markdown
response = requests.post(
    API_URL,
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    },
    json={"url": "https://example.com", "mode": "markdown"},
)
print("=== Markdown ===")
print(json.dumps(response.json(), indent=2))

# Mode 2: Extract with JSON schema
response = requests.post(
    API_URL,
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    },
    json={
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
                            "points": {"type": "number"},
                        },
                    },
                }
            },
        },
    },
)
print("\n=== Schema Extract ===")
print(json.dumps(response.json(), indent=2))

# Mode 3: Ask a question
response = requests.post(
    API_URL,
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    },
    json={
        "url": "https://example.com",
        "mode": "prompt",
        "prompt": "What is this website about?",
    },
)
print("\n=== Prompt ===")
print(json.dumps(response.json(), indent=2))
