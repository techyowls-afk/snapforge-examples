/**
 * Take a screenshot of any URL using SnapForge API.
 * Run: node screenshot.mjs
 */
import { writeFileSync } from "fs";

const API_KEY = process.env.SNAPFORGE_API_KEY || "YOUR_API_KEY";

const params = new URLSearchParams({
  url: "https://example.com",
  format: "png",
  width: "1280",
  height: "720",
  block_ads: "true",
});

const response = await fetch(
  `https://api.snapforge.techyowls.io/v1/screenshot?${params}`,
  { headers: { Authorization: `Bearer ${API_KEY}` } }
);

if (response.ok) {
  const buffer = Buffer.from(await response.arrayBuffer());
  writeFileSync("screenshot.png", buffer);
  console.log("Saved screenshot.png");
} else {
  console.error(`Error ${response.status}: ${await response.text()}`);
}
