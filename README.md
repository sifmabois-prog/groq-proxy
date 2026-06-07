# Groq Proxy for Janitor AI

A simple proxy server that strips unsupported parameters (like `repetition_penalty`) before forwarding requests to Groq, making it compatible with Janitor AI.

## Deploy to Railway (Step by Step)

### Step 1 — Upload to GitHub
1. Go to [github.com](https://github.com) and sign in (or create a free account)
2. Click the **+** button → **New repository**
3. Name it `groq-proxy`, set it to **Public**, click **Create repository**
4. Upload these files: `index.js`, `package.json`, `.gitignore`

### Step 2 — Deploy on Railway
1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click **New Project** → **Deploy from GitHub repo**
3. Select your `groq-proxy` repo
4. Railway will auto-detect it's a Node.js app and deploy it
5. Once deployed, click your project → **Settings** → **Networking** → **Generate Domain**
6. Copy your Railway URL (looks like `https://groq-proxy-xxxx.up.railway.app`)

### Step 3 — Set up Janitor AI
In Janitor AI API settings, use:
- **API URL:** `https://your-railway-url.up.railway.app/v1/chat/completions`
- **Model:** `llama-3.3-70b-versatile`
- **API Key:** your Groq API key from [console.groq.com](https://console.groq.com)

## That's it!
The proxy will automatically strip any unsupported parameters before sending to Groq.
