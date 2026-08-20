const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth');
const { authenticate } = require('../middleware/auth');

// Register a new user
router.post('/register', authController.register);

// Log in an existing user
router.post('/login', authController.login);

// Log in (or register) via a Google ID token
router.post('/google', authController.googleLogin);

// Get the logged-in user's profile
router.get('/me', authenticate, authController.getMe);

// Update the logged-in user's profile
router.put('/me', authenticate, authController.updateMe);

module.exports = router;
