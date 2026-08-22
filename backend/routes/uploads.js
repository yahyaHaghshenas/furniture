const express = require('express');
const router = express.Router();
const uploadsController = require('../controllers/uploads');
const { authenticate } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', authenticate, (req, res, next) => {
  upload.array('files', 5)(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    next();
  });
}, uploadsController.uploadMedia);

module.exports = router;
