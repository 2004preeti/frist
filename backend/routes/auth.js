const express = require('express');
const router = express.Router();

router.post('/index', (req, res) => {
  const { username, password } = req.body;

  if (username === 'Ryujk' && password === 'Afg13@') {
    return res.status(200).json({ success: true, message: 'Login successful' });
  }

  return res
    .status(401)
    .json({ success: false, message: 'Invalid credentials' });
});

module.exports = router;
