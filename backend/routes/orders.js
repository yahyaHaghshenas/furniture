const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders');
const { authenticate } = require('../middleware/auth');

// Get orders — admins see all, customers see only their own
router.get('/', authenticate, ordersController.getOrders);

// Create a new order for the logged-in user
router.post('/', authenticate, ordersController.createOrder);

module.exports = router;
