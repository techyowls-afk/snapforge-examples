// Take a screenshot of any URL using SnapForge API.
// Run: SNAPFORGE_API_KEY=your_key go run main.go
package main

import (
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
)

func main() {
	apiKey := os.Getenv("SNAPFORGE_API_KEY")
	if apiKey == "" {
		apiKey = "YOUR_API_KEY"
	}

	params := url.Values{
		"url":       {"https://example.com"},
		"format":    {"png"},
		"width":     {"1280"},
		"height":    {"720"},
		"block_ads": {"true"},
	}

	req, err := http.NewRequest("GET", "https://api.snapforge.techyowls.io/v1/screenshot?"+params.Encode(), nil)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: %v\n", err)
		os.Exit(1)
	}
	req.Header.Set("Authorization", "Bearer "+apiKey)

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: %v\n", err)
		os.Exit(1)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		body, _ := io.ReadAll(resp.Body)
		fmt.Fprintf(os.Stderr, "Error %d: %s\n", resp.StatusCode, body)
		os.Exit(1)
	}

	out, _ := os.Create("screenshot.png")
	defer out.Close()
	io.Copy(out, resp.Body)
	fmt.Println("Saved screenshot.png")
}
