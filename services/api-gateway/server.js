const express = require('express');
const axios = require('axios');
const { initTracer } = require('./tracer');

const app = express();
const PORT = 3000;

initTracer('api-gateway');
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'api-gateway', timestamp: new Date().toISOString() });
});

app.get('/users', async (req, res) => {
  try {
    const response = await axios.get('http://user-service:3001/users');
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/orders', async (req, res) => {
  try {
    const response = await axios.get('http://order-service:3002/orders');
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/metrics', (req, res) => {
  res.set('Content-Type', 'text/plain');
  res.send('# HELP api_requests_total Total API requests\n# TYPE api_requests_total counter\napi_requests_total{service="api-gateway"} 1\n');
});

app.listen(PORT, () => console.log('API Gateway running on port ' + PORT));
