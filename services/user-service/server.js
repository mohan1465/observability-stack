const express = require('express');
const { initTracer } = require('./tracer');

const app = express();
const PORT = 3001;

initTracer('user-service');
app.use(express.json());

const users = [
  { id: 1, name: 'Mohan M', email: 'mohan@arcbyte.com', role: 'DevOps Engineer' },
  { id: 2, name: 'Arjun K', email: 'arjun@arcbyte.com', role: 'Backend Developer' },
  { id: 3, name: 'Priya S', email: 'priya@arcbyte.com', role: 'Frontend Developer' },
  { id: 4, name: 'Rahul V', email: 'rahul@arcbyte.com', role: 'Full Stack Developer' },
];

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'user-service', timestamp: new Date().toISOString() });
});

app.get('/users', (req, res) => {
  console.log('Fetching all users');
  res.json({ users, total: users.length, service: 'user-service' });
});

app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

app.get('/metrics', (req, res) => {
  res.set('Content-Type', 'text/plain');
  res.send('# HELP user_requests_total Total user requests\n# TYPE user_requests_total counter\nuser_requests_total{service="user-service"} 1\n');
});

app.listen(PORT, () => console.log('User Service running on port ' + PORT));
