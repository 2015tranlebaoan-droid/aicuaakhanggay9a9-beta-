# AI của BKhang gầy 9A9 (Beta)

A lightweight Vietnamese AI chat web app starter with a configurable OpenAI-compatible provider.

## Current capabilities
- Responsive chat interface and local conversation history.
- Configurable API base URL, API key, and exact model ID.
- Basic chat-completions integration for OpenAI-compatible endpoints.
- Text/Markdown/JSON/CSV file reading in the browser (2 MB cap).

## Important limitations
- This repository does not include API credentials or paid model access.
- Provider support depends on API compatibility, account access, CORS policy, model availability, and billing.
- Image and video buttons are UI entry points only; image/video generation APIs are not yet integrated.
- PDF/DOCX parsing, authentication, cloud-synced history, production database, rate limiting, and provider-specific adapters remain to be implemented.
- The browser-only prototype stores API credentials and chat history in localStorage. Use only on a trusted personal device. Do not deploy this version for public use with personal API keys.

## Run locally
Open `index.html` in a modern browser. Some API providers block browser requests through CORS. If so, use the Worker backend below rather than calling the provider directly.

## Cloudflare Worker starter
1. Install Wrangler and authenticate with Cloudflare.
2. Set `OPENAI_API_KEY` as a Worker secret.
3. Optionally set `OPENAI_BASE_URL` and `ALLOWED_ORIGIN` as Worker variables.
4. Deploy `worker.js` with Wrangler.
5. Point a production frontend at `/api/chat` after adapting the frontend request to the Worker route.

Example:
```bash
npm install -g wrangler
wrangler login
wrangler secret put OPENAI_API_KEY
wrangler deploy
```

Do not commit secrets. Configure the exact model ID supported by your provider. The product name is a brand label, not a claim that it runs an official OpenAI GPT-6 model.
