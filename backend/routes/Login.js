
const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === '123') {
    res.json({ success: true, message: 'Login successful' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

module.exports = router; 
