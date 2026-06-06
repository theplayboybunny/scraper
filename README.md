# RocketAPI Proxy

A lightweight CORS proxy to use RocketAPI from a browser-based scraper.

## Deploy to Render (free, ~2 min)

1. Push this folder to a GitHub repo (or zip upload)
2. Go to https://render.com → New → Web Service
3. Connect your GitHub repo (or use "Deploy from existing code")
4. Settings:
   - **Build command:** `npm install`
   - **Start command:** `node server.js`
   - **Plan:** Free
5. Click Deploy — Render gives you a URL like `https://rocketapi-proxy.onrender.com`
6. Paste that URL into the scraper UI

## Deploy to Railway (alternative)

1. Go to https://railway.app → New Project → Deploy from GitHub
2. Connect this repo
3. Railway auto-detects Node and deploys
4. Get your URL from the Railway dashboard

## Test it's working

Visit `https://your-proxy-url.onrender.com/` — you should see:
```json
{ "status": "ok", "message": "RocketAPI proxy running" }
```

## How it works

The scraper sends requests to your proxy at `/proxy` with:
- `apiKey` — your RocketAPI key (stays in the browser, never stored)
- `endpoint` — the RocketAPI endpoint (e.g. `instagram/user/get_followers`)
- `params` — the request body

The proxy forwards the request server-side (no CORS restriction) and returns the result.
