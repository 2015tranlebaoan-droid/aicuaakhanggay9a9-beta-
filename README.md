# AI của BKhang gầy 9A9 (Beta)

Vietnamese AI assistant web app starter with a responsive interface and a Cloudflare Worker API gateway.

## Included
- Responsive chat interface, local conversation history, and selectable modes.
- Server-side OpenAI-compatible chat-completions adapter.
- Image generation route that forwards requests to a configured image endpoint.
- Video route that forwards requests to a configured provider endpoint.
- Basic TXT, MD, JSON, CSV attachments, up to 2 MB.

## Limitations
This repository is an integration scaffold, not a provisioned frontier AI service. It contains no API credentials, subscriptions, or compute. Provider compatibility depends on each vendor's API format and account permissions. The browser currently selects the default provider alias. PDF/DOCX parsing, streaming, voice, authentication, cloud-synced memory, database, billing controls, and production abuse protection are not implemented. Video APIs have different request and polling schemas; adapt the Worker to your vendor.

## Setup
1. Deploy index.html, styles.css, and app.js to Cloudflare Pages or another static host.
2. Deploy worker.js with Wrangler.
3. Set ALLOWED_ORIGIN to the exact frontend origin. Do not use wildcard origins for a public production service.
4. Set PROVIDERS_JSON as a Cloudflare Worker secret. Example value:

{
  "default": {
    "base_url": "https://api.openai.com/v1",
    "api_key": "YOUR_SECRET_KEY"
  },
  "other_gateway": {
    "base_url": "https://YOUR_OPENAI_COMPATIBLE_GATEWAY/v1",
    "api_key": "YOUR_GATEWAY_KEY"
  }
}

Use only providers that support the OpenAI chat-completions schema. Configure with:
wrangler secret put PROVIDERS_JSON

5. For image generation, set IMAGE_API_URL and optionally IMAGE_MODEL as Worker variables, then set IMAGE_API_KEY as a Worker secret. The URL should be the documented image-generation endpoint of your provider.
6. For video, set VIDEO_API_URL and VIDEO_API_KEY. The current Worker forwards prompt, aspect_ratio, and duration. Change the adapter if your vendor expects a different body or async polling.
7. Deploy:

npm install -g wrangler
wrangler login
wrangler deploy

8. In the website's Cài đặt API, enter the Worker URL and exact model ID.

## Security
- Never commit API keys or put them in frontend code/localStorage.
- The Worker has no user authentication or per-user rate limiting. Anyone who can access an exposed endpoint could spend configured API quota. Add authentication, quotas, request limits, monitoring, and abuse protection before public launch.
- This brand is independent and does not imply official access to any OpenAI model.
