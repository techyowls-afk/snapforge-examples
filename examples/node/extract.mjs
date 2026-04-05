/**
 * Extract structured data from any URL using SnapForge AI Extract API.
 * Run: node extract.mjs
 */
const API_KEY = process.env.SNAPFORGE_API_KEY || "YOUR_API_KEY";
const API_URL = "https://api.snapforge.techyowls.io/v1/extract";

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
};

// Mode 1: Markdown
const markdown = await fetch(API_URL, {
  method: "POST",
  headers,
  body: JSON.stringify({ url: "https://example.com", mode: "markdown" }),
}).then((r) => r.json());

console.log("=== Markdown ===");
console.log(JSON.stringify(markdown, null, 2));

// Mode 2: Schema extraction
const schema = await fetch(API_URL, {
  method: "POST",
  headers,
  body: JSON.stringify({
    url: "https://news.ycombinator.com",
    mode: "schema",
    schema: {
      type: "object",
      properties: {
        top_stories: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              points: { type: "number" },
            },
          },
        },
      },
    },
  }),
}).then((r) => r.json());

console.log("\n=== Schema Extract ===");
console.log(JSON.stringify(schema, null, 2));

// Mode 3: Ask a question
const prompt = await fetch(API_URL, {
  method: "POST",
  headers,
  body: JSON.stringify({
    url: "https://example.com",
    mode: "prompt",
    prompt: "What is this website about?",
  }),
}).then((r) => r.json());

console.log("\n=== Prompt ===");
console.log(JSON.stringify(prompt, null, 2));
