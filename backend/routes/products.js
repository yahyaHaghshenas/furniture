const express = require('express');
const router = express.Router();
const productController = require('../controllers/products');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Get all products
router.get('/', productController.getAllProducts);

// Persist a new display order for products
router.put('/reorder', authenticate, requireAdmin, productController.reorderProducts);

// Get a single product by ID
router.get('/:id', productController.getProductById);

// Create a new product
router.post('/', authenticate, requireAdmin, productController.createProduct);

// Update a product
router.put('/:id', authenticate, requireAdmin, productController.updateProduct);

// Delete a product
router.delete('/:id', authenticate, requireAdmin, productController.deleteProduct);

module.exports = router;
