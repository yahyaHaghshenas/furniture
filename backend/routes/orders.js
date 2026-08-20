const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Get all orders
router.get('/', authenticate, requireAdmin, ordersController.getAllOrders);

// Create a new order
router.post('/', ordersController.createOrder);

module.exports = router;
