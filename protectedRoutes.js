const express = require('express');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/profile', auth, async (req, res) => {
  res.json({
    message: 'Protected profile data',
    userId: req.user.id
  });
});

module.exports = router;
