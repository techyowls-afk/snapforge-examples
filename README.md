# SnapForge API Examples

**SnapForge** is a screenshot API and AI data extraction service for developers. Capture any URL as PNG, JPEG, WebP, or PDF with a single API call. Extract structured JSON data from any webpage using AI.

- **API Base URL:** `https://api.snapforge.techyowls.io/v1`
- **Dashboard:** [app.snapforge.techyowls.io](https://app.snapforge.techyowls.io)
- **Docs:** [snapforge.techyowls.io/docs](https://snapforge.techyowls.io/docs.html)

## Quick Start

Sign up at [app.snapforge.techyowls.io](https://app.snapforge.techyowls.io) to get your API key. Free tier includes 50 requests/day.

### Take a Screenshot (cURL)

```bash
curl "https://api.snapforge.techyowls.io/v1/screenshot?url=https://example.com&format=png" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  --output screenshot.png
```

### Take a Screenshot (Python)

```python
import requests

response = requests.get(
    "https://api.snapforge.techyowls.io/v1/screenshot",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    params={"url": "https://example.com", "format": "png"}
)

with open("screenshot.png", "wb") as f:
    f.write(response.content)
```

### Take a Screenshot (Node.js)

```javascript
const response = await fetch(
  "https://api.snapforge.techyowls.io/v1/screenshot?url=https://example.com&format=png",
  { headers: { Authorization: "Bearer YOUR_API_KEY" } }
);

const buffer = await response.arrayBuffer();
fs.writeFileSync("screenshot.png", Buffer.from(buffer));
```

### Take a Screenshot (Go)

```go
req, _ := http.NewRequest("GET", "https://api.snapforge.techyowls.io/v1/screenshot?url=https://example.com&format=png", nil)
req.Header.Set("Authorization", "Bearer YOUR_API_KEY")

resp, _ := http.DefaultClient.Do(req)
defer resp.Body.Close()

out, _ := os.Create("screenshot.png")
io.Copy(out, resp.Body)
```

## AI Data Extraction

Extract structured data from any webpage with one API call. Three modes available:

### Extract as Markdown

```bash
curl "https://api.snapforge.techyowls.io/v1/extract" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com", "mode": "markdown"}'
```

### Extract with JSON Schema

Define the shape of data you want and SnapForge extracts it:

```bash
curl "https://api.snapforge.techyowls.io/v1/extract" \
  -H "Authorization: Bearer YOUR_API_KEY" \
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
              "url": {"type": "string"},
              "points": {"type": "number"}
            }
          }
        }
      }
    }
  }'
```

### Ask a Question About Any Webpage

```bash
curl "https://api.snapforge.techyowls.io/v1/extract" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com", "mode": "prompt", "prompt": "What is the main product and its pricing?"}'
```

## Full Page Screenshot

```bash
curl "https://api.snapforge.techyowls.io/v1/screenshot?url=https://example.com&format=png&full_page=true" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  --output full-page.png
```

## URL to PDF

```bash
curl "https://api.snapforge.techyowls.io/v1/screenshot?url=https://example.com&format=pdf" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  --output page.pdf
```

## Screenshot Options

| Parameter | Description | Example |
|-----------|-------------|---------|
| `url` | Target URL (required) | `https://example.com` |
| `format` | Output format: `png`, `jpeg`, `webp`, `pdf` | `png` |
| `full_page` | Capture entire page | `true` |
| `width` | Viewport width in pixels | `1920` |
| `height` | Viewport height in pixels | `1080` |
| `block_ads` | Block ads and trackers | `true` |
| `stealth` | Stealth mode to bypass bot detection | `true` |
| `delay` | Wait before capture (ms) | `2000` |
| `dark_mode` | Force dark mode | `true` |

## Pricing

| Plan | Price | Daily Limit | Rate Limit |
|------|-------|-------------|------------|
| Free | $0/mo | 50 requests | 5/min |
| Starter | $7/mo | 500 requests | 15/min |
| Pro | $29/mo | 3,000 requests | 30/min |
| Business | $49/mo | 10,000 requests | 60/min |

## Example Scripts

See the [`examples/`](./examples) directory for complete, runnable scripts:

- [`examples/python/`](./examples/python/) — Screenshot, PDF, AI Extract
- [`examples/node/`](./examples/node/) — Screenshot, PDF, AI Extract
- [`examples/go/`](./examples/go/) — Screenshot, PDF, AI Extract
- [`examples/curl/`](./examples/curl/) — Shell scripts for all endpoints

## Links

- [API Documentation](https://snapforge.techyowls.io/docs.html)
- [Dashboard & Sign Up](https://app.snapforge.techyowls.io)
- [Landing Page](https://snapforge.techyowls.io)
