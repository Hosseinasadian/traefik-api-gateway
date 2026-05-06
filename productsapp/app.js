const express = require('express');
const app = express();
const PORT = process.env.PORT || 8402;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Products Service - Root', path: req.path });
});

app.get('/list', (req, res) => {
  res.json({ products: ['Laptop', 'Phone', 'Tablet'] });
});

app.get('/details/:id', (req, res) => {
  res.json({ productId: req.params.id, name: 'Sample Product' });
});

app.listen(PORT, () => {
  console.log(`Products service running on port ${PORT}`);
});