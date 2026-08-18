const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders');

// Get all orders
router.get('/', ordersController.getAllOrders);

// Create a new order
router.post('/', ordersController.createOrder);

module.exports = router;
