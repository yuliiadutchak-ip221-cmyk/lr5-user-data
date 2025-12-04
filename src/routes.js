const express = require('express');
const { validateUserData } = require('./validators');

const router = express.Router();

router.post('/submit', (req, res) => {
  const validation = validateUserData(req.body);

  if (!validation.valid) {
    return res.status(400).json({ message: 'Дані не валідні', errors: validation.errors });
  }

  req.session.user = validation.data;
  return res.json({ message: 'Дані отримано та збережено у сесії', user: validation.data });
});

router.get('/user', (req, res) => {
  res.json(req.session.user || {});
});

module.exports = router;
