"""Take a screenshot of any URL using SnapForge API."""
import os
import requests

API_KEY = os.environ.get("SNAPFORGE_API_KEY", "YOUR_API_KEY")
API_URL = "https://api.snapforge.techyowls.io/v1/screenshot"

response = requests.get(
    API_URL,
    headers={"Authorization": f"Bearer {API_KEY}"},
    params={
        "url": "https://example.com",
        "format": "png",
        "width": 1280,
        "height": 720,
        "block_ads": True,
    },
)

if response.status_code == 200:
    with open("screenshot.png", "wb") as f:
        f.write(response.content)
    print("Saved screenshot.png")
else:
    print(f"Error {response.status_code}: {response.text}")
