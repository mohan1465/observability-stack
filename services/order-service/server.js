const express = require('express');
const { initTracer } = require('./tracer');

const app = express();
const PORT = 3002;

initTracer('order-service');
app.use(express.json());

const orders = [
  { id: 1, userId: 1, product: 'Docker Book', amount: 499, status: 'delivered' },
  { id: 2, userId: 2, product: 'Linux Course', amount: 999, status: 'processing' },
  { id: 3, userId: 3, product: 'DevOps Tools', amount: 1499, status: 'shipped' },
  { id: 4, userId: 4, product: 'Cloud Guide', amount: 799, status: 'pending' },
];

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'order-service', timestamp: new Date().toISOString() });
});

app.get('/orders', (req, res) => {
  console.log('Fetching all orders');
  res.json({ orders, total: orders.length, service: 'order-service' });
});

app.get('/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

app.get('/metrics', (req, res) => {
  res.set('Content-Type', 'text/plain');
  res.send('# HELP order_requests_total Total order requests\n# TYPE order_requests_total counter\norder_requests_total{service="order-service"} 1\n');
});

app.listen(PORT, () => console.log('Order Service running on port ' + PORT));
