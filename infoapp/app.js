const express = require('express');
const app = express();
const PORT = process.env.PORT || 8404;

app.get('/', (req, res) => {
  const userId = req.headers['x-user-id'];
  const userRole = req.headers['x-user-role'];
  const userEmail = req.headers['x-user-email'];
  
  res.json({
    message: 'Protected data',
    user: { id: userId, role: userRole, email: userEmail },
    data: ['secret1', 'secret2', 'secret3']
  });
});

app.listen(PORT, () => {
  console.log(`API service running on port ${PORT}`);
});