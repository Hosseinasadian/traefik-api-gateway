const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
const PORT = process.env.PORT || 8401;

const SECRET_KEY = 'my-super-secret-key-12345';

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Users Service - Root', path: req.path });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === 'admin' && password === '123456') {
    const token = jwt.sign(
      { userId: 1, username: 'admin', role: 'admin', email: 'admin@example.com' },
      SECRET_KEY,
      { expiresIn: '24h' }
    );
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/profile', (req, res) => {
  res.json({ message: 'User profile endpoint', userId: 123 });
});

app.post('/create', (req, res) => {
  res.json({ message: 'Create new user', data: req.body });
});

app.listen(PORT, () => {
  console.log(`Users service running on port ${PORT}`);
});