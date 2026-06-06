const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

// Manual CORS — covers preflight OPTIONS and all origins
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'RocketAPI proxy running' });
});

// Proxy endpoint
app.post('/proxy', async (req, res) => {
  const { apiKey, endpoint, params } = req.body;

  if (!apiKey || !endpoint) {
    return res.status(400).json({ error: 'Missing apiKey or endpoint' });
  }

  try {
    const url = `https://v1.rocketapi.io/${endpoint}`;
    console.log(`[proxy] → ${endpoint}`, JSON.stringify(params || {}));

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params || {}),
    });

    const data = await response.json();
    console.log(`[proxy] ← ${endpoint} HTTP ${response.status} | keys: ${Object.keys(data).join(', ')}`);

    res.json(data);
  } catch (err) {
    console.error(`[proxy] Exception:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
