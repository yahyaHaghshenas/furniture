const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Get orders — admins see all, customers see only their own
router.get('/', authenticate, ordersController.getOrders);

// Create a new order for the logged-in user
router.post('/', authenticate, ordersController.createOrder);

// Get a single order — customers can only fetch their own
router.get('/:id', authenticate, ordersController.getOrderById);

// Advance an order's fulfillment status (admin only)
router.put('/:id/status', authenticate, requireAdmin, ordersController.updateOrderStatus);

module.exports = router;
