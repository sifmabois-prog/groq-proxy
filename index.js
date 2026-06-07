const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());

// CORS - allow all origins (needed for Janitor AI browser requests)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

// Parameters that Groq does NOT support - strip these out
const UNSUPPORTED_PARAMS = [
  "repetition_penalty",
  "frequency_penalty",
  "presence_penalty",
  "best_of",
  "logit_bias",
  "suffix",
];

app.post("/v1/chat/completions", async (req, res) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ error: "Missing Authorization header" });
    }

    // Clean the request body by removing unsupported params
    const cleanBody = { ...req.body };
    UNSUPPORTED_PARAMS.forEach((param) => {
      delete cleanBody[param];
    });

    const isStreaming = cleanBody.stream === true;

    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader,
      },
      body: JSON.stringify(cleanBody),
    });

    if (isStreaming) {
      // Pass streaming response straight through
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      response.body.pipe(res);
    } else {
      const data = await response.json();
      return res.status(response.status).json(data);
    }
  } catch (err) {
    console.error("Proxy error:", err);
    return res.status(500).json({ error: "Proxy internal error", details: err.message });
  }
});

// Health check
app.get("/", (req, res) => {
  res.json({ status: "Groq proxy is running!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Groq proxy running on port ${PORT}`);
});
