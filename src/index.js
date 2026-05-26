const express = require('express');
const { login, verifyToken } = require('./auth');

const app = express();
app.use(express.json());

app.post('/api/login', (req, res) => {
  try {
    const { email, password } = req.body;
    const result = login(email, password);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/me', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });
  res.json(user);
});

app.listen(3000, () => console.log('Server running on :3000'));
